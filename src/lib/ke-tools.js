// Kenya tools: monthly net pay (PAYE / NSSF / SHIF / Affordable Housing
// Levy), employer cost, KUCCPS weighted cluster points and KCSE mean
// grade. Pure functions, unit-tested against the spec vectors.
// Rates checked December 14, 2026 against KRA, SHA and NSSF publications.
//
// Deduction order (Tax Laws (Amendment) Act 2024, from 27 Dec 2024):
// employee NSSF, SHIF and AHL are deducted from gross BEFORE PAYE is
// calculated. Older guides that tax the full gross overstate PAYE.

function num(value, name) {
  const n = Number(value);
  if (!Number.isFinite(n)) throw new Error(`${name} must be a number.`);
  return n;
}
const round2 = (n) => Math.round(n * 100) / 100;
const round3 = (n) => Math.round(n * 1000) / 1000;

// Monthly PAYE bands on taxable pay (Finance Act 2023, from 1 Jul 2023).
export const KE_PAYE_BANDS = [
  { width: 24000, rate: 0.10 },
  { width: 8333, rate: 0.25 },
  { width: 467667, rate: 0.30 },
  { width: 300000, rate: 0.325 },
  { width: Infinity, rate: 0.35 },
];
export const KE_PERSONAL_RELIEF = 2400; // KSh/month, resident individuals

// NSSF employee contribution is 6% of pensionable pay between the Lower
// and Upper Earnings Limits; the employer matches it. Year 4 limits apply
// from the February 2026 payroll; January 2026 still used the old limits.
// Year 5 limits (Feb 2027) are set by Gazette Notice, so months after
// Jan 2027 keep using Year 4 here until the new limits are published.
export const KE_NSSF_LIMITS = {
  beforeFeb2026: { lel: 8000, uel: 72000, maxEmployee: 4320 },
  fromFeb2026: { lel: 9000, uel: 108000, maxEmployee: 6480 },
};

export function nssfLimitsFor(payrollMonth = '2026-02') {
  const m = String(payrollMonth).trim();
  if (!/^\d{4}-\d{2}$/.test(m)) throw new Error('Payroll month must look like 2026-02.');
  return m < '2026-02' ? KE_NSSF_LIMITS.beforeFeb2026 : KE_NSSF_LIMITS.fromFeb2026;
}

/** PAYE on monthly taxable pay, before personal/insurance relief. */
export function kenyaPayeOnTaxable(taxable) {
  taxable = num(taxable, 'Taxable pay');
  if (taxable < 0) throw new Error('Taxable pay cannot be negative.');
  let remaining = taxable, tax = 0;
  const bands = [];
  for (const band of KE_PAYE_BANDS) {
    const inBand = Math.min(remaining, band.width);
    if (inBand > 0) bands.push({ inBand: round2(inBand), rate: band.rate, tax: round2(inBand * band.rate) });
    tax += inBand * band.rate;
    remaining -= inBand;
    if (remaining <= 0) break;
  }
  return { taxBeforeRelief: round2(tax), bands };
}

/**
 * Monthly net pay for a resident employee.
 * gross = basic salary + regular cash allowances.
 * Advanced options (all monthly, default 0):
 *  - extraPension: registered pension on top of NSSF. Cash deducted from
 *    pay; tax-deductible only within the combined cap of the lower of
 *    30% of pensionable pay and KSh 30,000 (NSSF counts inside the cap).
 *  - postRetirementMedical: cash deducted; tax-deductible up to 15,000.
 *  - mortgageInterest: tax deduction only (up to 30,000), not a payroll
 *    cash deduction in this model.
 *  - insurancePremium: relief of 15% of premium, capped at 5,000, taken
 *    off the tax (not off taxable pay). SHIF does not earn this relief.
 *  - otherDeductions: HELB, loans etc. — cash only, after PAYE.
 */
export function kenyaNetPay({
  gross, payrollMonth = '2026-02',
  extraPension = 0, postRetirementMedical = 0, mortgageInterest = 0,
  insurancePremium = 0, otherDeductions = 0,
} = {}) {
  gross = num(gross, 'Gross monthly pay');
  extraPension = num(extraPension, 'Extra pension');
  postRetirementMedical = num(postRetirementMedical, 'Post-retirement medical fund');
  mortgageInterest = num(mortgageInterest, 'Mortgage interest');
  insurancePremium = num(insurancePremium, 'Insurance premium');
  otherDeductions = num(otherDeductions, 'Other deductions');
  if ([gross, extraPension, postRetirementMedical, mortgageInterest, insurancePremium, otherDeductions].some((v) => v < 0)) {
    throw new Error('Amounts cannot be negative.');
  }
  const limits = nssfLimitsFor(payrollMonth);
  const nssf = round2(0.06 * Math.min(gross, limits.uel));
  const shif = gross > 0 ? round2(Math.max(300, 0.0275 * gross)) : 0;
  const ahl = round2(0.015 * gross);

  const pensionCap = Math.min(0.30 * gross, 30000);
  const pensionDeductible = round2(Math.max(0, Math.min(nssf + extraPension, pensionCap) - nssf));
  const medicalDeductible = round2(Math.min(postRetirementMedical, 15000));
  const mortgageDeductible = round2(Math.min(mortgageInterest, 30000));

  const taxable = round2(Math.max(0,
    gross - nssf - shif - ahl - pensionDeductible - medicalDeductible - mortgageDeductible));
  const { taxBeforeRelief, bands } = kenyaPayeOnTaxable(taxable);
  const insuranceRelief = round2(Math.min(0.15 * insurancePremium, 5000));
  const paye = round2(Math.max(0, taxBeforeRelief - KE_PERSONAL_RELIEF - insuranceRelief));
  const net = round2(gross - nssf - shif - ahl - paye
    - extraPension - postRetirementMedical - otherDeductions);
  return {
    gross, payrollMonth, nssfLimits: limits,
    nssf, shif, ahl,
    shifMinimumApplied: gross > 0 && 0.0275 * gross < 300,
    nssfCapped: gross >= limits.uel,
    pensionDeductible, medicalDeductible, mortgageDeductible,
    taxable, taxBeforeRelief, personalRelief: KE_PERSONAL_RELIEF,
    insuranceRelief, paye, bands,
    extraPension, postRetirementMedical, otherDeductions,
    totalDeductions: round2(gross - net),
    net,
    effectiveDeductionRate: gross ? round2(((gross - net) / gross) * 100) : 0,
  };
}

/**
 * Reverse: approximate gross needed for a target take-home pay, solved by
 * bisection and checked by feeding the result back through kenyaNetPay.
 * Labelled approximate because the SHIF minimum and the PAYE zero zone
 * create flat stretches where a range of gross values nets the same.
 */
export function kenyaGrossFromNet({ targetNet, payrollMonth = '2026-02', ...advanced } = {}) {
  targetNet = num(targetNet, 'Target net pay');
  if (targetNet < 0) throw new Error('Target net pay cannot be negative.');
  let lo = targetNet, hi = Math.max(targetNet * 2, targetNet + 1000, 1000);
  while (kenyaNetPay({ gross: hi, payrollMonth, ...advanced }).net < targetNet) {
    hi *= 2;
    if (hi > 1e9) throw new Error('Target net pay is too large to solve.');
  }
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (kenyaNetPay({ gross: mid, payrollMonth, ...advanced }).net < targetNet) lo = mid;
    else hi = mid;
  }
  const gross = round2(hi);
  const check = kenyaNetPay({ gross, payrollMonth, ...advanced });
  return { targetNet, approxGross: gross, netAtApproxGross: check.net, breakdown: check };
}

/**
 * Total cost of employing someone on a gross monthly salary.
 * Employer extras are the matching NSSF contribution and the employer's
 * 1.5% Affordable Housing Levy. SHIF and PAYE are deducted from the
 * employee, so they are remitted by the employer but are not extra cost.
 */
export function employerCost({ gross, payrollMonth = '2026-02', headcount = 1 } = {}) {
  gross = num(gross, 'Gross monthly salary');
  headcount = num(headcount, 'Number of employees');
  if (gross < 0) throw new Error('Gross salary cannot be negative.');
  if (!Number.isInteger(headcount) || headcount < 1) throw new Error('Number of employees must be a whole number of 1 or more.');
  const pay = kenyaNetPay({ gross, payrollMonth });
  const employerNssf = pay.nssf;
  const employerAhl = round2(0.015 * gross);
  const totalCost = round2(gross + employerNssf + employerAhl);
  // Everything the employer hands over to KRA / NSSF / SHA each month.
  const totalRemittance = round2(pay.paye + pay.shif + pay.nssf + employerNssf + pay.ahl + employerAhl);
  return {
    gross, payrollMonth, headcount,
    employerNssf, employerAhl, totalCost,
    extraOverGross: round2(totalCost - gross),
    extraPercent: gross ? round2(((totalCost - gross) / gross) * 100) : 0,
    annualCostPerEmployee: round2(totalCost * 12),
    monthlyCostAllStaff: round2(totalCost * headcount),
    annualCostAllStaff: round2(totalCost * 12 * headcount),
    totalRemittance,
    employee: pay,
  };
}

// --- KCSE / KUCCPS -------------------------------------------------------

export const KCSE_GRADE_POINTS = {
  A: 12, 'A-': 11, 'B+': 10, B: 9, 'B-': 8, 'C+': 7,
  C: 6, 'C-': 5, 'D+': 4, D: 3, 'D-': 2, E: 1,
};

export function kcseGradePoints(grade) {
  const key = String(grade).toUpperCase().trim();
  if (!(key in KCSE_GRADE_POINTS)) throw new Error(`Unknown KCSE grade: ${grade}`);
  return KCSE_GRADE_POINTS[key];
}

const MEAN_GRADE_RANGES = [
  [81, 'A'], [74, 'A-'], [67, 'B+'], [60, 'B'], [53, 'B-'], [46, 'C+'],
  [39, 'C'], [32, 'C-'], [25, 'D+'], [18, 'D'], [11, 'D-'], [7, 'E'],
];

export function kcseMeanGrade(aggregate) {
  aggregate = num(aggregate, 'KCSE aggregate');
  if (aggregate < 7 || aggregate > 84) throw new Error('KCSE aggregate must be between 7 and 84.');
  return MEAN_GRADE_RANGES.find(([min]) => aggregate >= min)[1];
}

/**
 * KCSE aggregate under the 7-subject rule (from 2023): Mathematics always
 * counts, the better of English / Kiswahili / Kenyan Sign Language counts,
 * plus the best five other subjects. Maximum aggregate is 84.
 * otherGrades needs at least five grades; extra subjects are dropped if
 * they are not in the best five.
 */
export function kcsePoints({ mathematics, english, kiswahili, kenyanSignLanguage, otherGrades = [] } = {}) {
  if (!mathematics) throw new Error('Enter your Mathematics grade.');
  const languages = [
    ['English', english], ['Kiswahili', kiswahili], ['Kenyan Sign Language', kenyanSignLanguage],
  ].filter(([, g]) => g);
  if (!languages.length) throw new Error('Enter at least one language grade (English, Kiswahili or Kenyan Sign Language).');
  if (!Array.isArray(otherGrades) || otherGrades.filter(Boolean).length < 5) {
    throw new Error('Enter at least five other subject grades.');
  }
  const entry = (label, grade) => ({ label, grade: String(grade).toUpperCase().trim(), points: kcseGradePoints(grade) });
  const maths = entry('Mathematics', mathematics);
  const language = languages.map(([label, g]) => entry(label, g)).sort((a, b) => b.points - a.points)[0];
  const others = otherGrades.filter(Boolean).map((g, i) => entry(`Other subject ${i + 1}`, g))
    .sort((a, b) => b.points - a.points);
  const counted = [maths, language, ...others.slice(0, 5)];
  const aggregate = counted.reduce((sum, s) => sum + s.points, 0);
  return {
    counted,
    dropped: others.slice(5),
    languageCounted: language.label,
    aggregate,
    maxAggregate: 84,
    meanGrade: kcseMeanGrade(aggregate),
  };
}

/**
 * KUCCPS weighted cluster points: C = sqrt((r / 48) x (t / 84)) x 48,
 * where r is the sum of the four cluster-subject grade points (max 48)
 * and t is the KCSE 7-subject aggregate (max 84). Pass either the four
 * cluster grades or r directly. This is the widely published formula;
 * the figure on the KUCCPS student portal prevails.
 */
export function kuccpsCluster({ clusterGrades, r, aggregate, t } = {}) {
  let clusterPointsSum;
  if (clusterGrades !== undefined) {
    if (!Array.isArray(clusterGrades) || clusterGrades.length !== 4) {
      throw new Error('Enter exactly four cluster subject grades.');
    }
    clusterPointsSum = clusterGrades.reduce((sum, g) => sum + kcseGradePoints(g), 0);
  } else {
    clusterPointsSum = num(r, 'Cluster subject points (r)');
    if (clusterPointsSum < 0 || clusterPointsSum > 48) throw new Error('Cluster subject points (r) must be between 0 and 48.');
  }
  const total = num(t !== undefined ? t : aggregate, 'KCSE aggregate (t)');
  if (total < 0 || total > 84) throw new Error('KCSE aggregate (t) must be between 0 and 84.');
  const weighted = Math.sqrt((clusterPointsSum / 48) * (total / 84)) * 48;
  return {
    r: clusterPointsSum,
    t: total,
    clusterPoints: round3(weighted),
    maxClusterPoints: 48,
  };
}
