// U.S. self-employment tax helpers (tax year 2026).
// Sources reviewed 2026-12-14:
// - Standard deduction & brackets: IRS Rev. Proc. 2025-32 (IR-2025-103).
// - SE tax: 15.3% on 92.35% of net profit; Social Security part capped at the
//   2026 wage base of $184,500 (SSA). IRS Topic No. 554 / Schedule SE.
// - Standard mileage 2026 is split: 72.5c Jan-Jun (Notice 2026-10),
//   76c Jul-Dec (Announcement 2026-11); charity 14c all year.

export const TAX_YEAR = 2026;
export const SS_WAGE_BASE_2026 = 184500;
export const SE_NET_FACTOR = 0.9235;

export const STANDARD_DEDUCTION_2026 = {
  single: 16100,
  married_joint: 32200,
  head_household: 24150,
};

// [upper bound of taxable income, rate] — Rev. Proc. 2025-32 §4.01.
export const BRACKETS_2026 = {
  single: [[12400,.10],[50400,.12],[105700,.22],[201775,.24],[256225,.32],[640600,.35],[Infinity,.37]],
  married_joint: [[24800,.10],[100800,.12],[211400,.22],[403550,.24],[512450,.32],[768700,.35],[Infinity,.37]],
  head_household: [[17700,.10],[67450,.12],[105700,.22],[201750,.24],[256200,.32],[640600,.35],[Infinity,.37]],
};

const clamp = (n) => Math.max(0, Number.isFinite(+n) ? +n : 0);

export function federalIncomeTax(taxableIncome, filingStatus = 'single') {
  const brackets = BRACKETS_2026[filingStatus] || BRACKETS_2026.single;
  let income = clamp(taxableIncome), tax = 0, prev = 0;
  for (const [cap, rate] of brackets) {
    if (income <= prev) break;
    tax += (Math.min(income, cap) - prev) * rate;
    prev = cap;
  }
  return tax;
}

export function selfEmploymentTax(netProfit, w2Wages = 0) {
  const netEarnings = clamp(netProfit) * SE_NET_FACTOR;
  const ssRoom = Math.max(0, SS_WAGE_BASE_2026 - clamp(w2Wages));
  const ssPart = Math.min(netEarnings, ssRoom) * 0.124;
  const medicarePart = netEarnings * 0.029;
  return { netEarnings, ssPart, medicarePart, total: ssPart + medicarePart };
}

// Simplified federal estimate for a 1099 worker: SE tax + income tax on
// (profit - half of SE tax - standard deduction). Excludes QBI, credits,
// state tax (optional flat rate on profit) and additional Medicare tax.
export function estimatedTax({ netProfit = 0, filingStatus = 'single', w2Wages = 0, withholding = 0, stateRate = 0 } = {}) {
  const profit = clamp(netProfit);
  const se = selfEmploymentTax(profit, w2Wages);
  const deduction = STANDARD_DEDUCTION_2026[filingStatus] ?? STANDARD_DEDUCTION_2026.single;
  const taxable = Math.max(0, profit - se.total / 2 - deduction);
  const incomeTax = federalIncomeTax(taxable, filingStatus);
  const stateTax = profit * clamp(stateRate);
  const total = se.total + incomeTax + stateTax;
  const due = Math.max(0, total - clamp(withholding));
  return {
    profit, seTax: se.total, netEarnings: se.netEarnings,
    halfSeDeduction: se.total / 2, standardDeduction: deduction,
    taxableIncome: taxable, incomeTax, stateTax, totalTax: total,
    amountDue: due, quarterly: due / 4,
    setAsideRate: profit > 0 ? total / profit : 0,
  };
}

export const MILEAGE_RATES_2026 = {
  businessH1: 0.725, businessH2: 0.76,
  medicalH1: 0.205, medicalH2: 0.235,
  charity: 0.14,
};

export function mileageDeduction({ milesH1 = 0, milesH2 = 0, purpose = 'business', marginalRate = 0 } = {}) {
  const r = purpose === 'charity'
    ? { h1: MILEAGE_RATES_2026.charity, h2: MILEAGE_RATES_2026.charity }
    : purpose === 'medical'
      ? { h1: MILEAGE_RATES_2026.medicalH1, h2: MILEAGE_RATES_2026.medicalH2 }
      : { h1: MILEAGE_RATES_2026.businessH1, h2: MILEAGE_RATES_2026.businessH2 };
  const deduction = clamp(milesH1) * r.h1 + clamp(milesH2) * r.h2;
  return { deduction, rateH1: r.h1, rateH2: r.h2, taxSaved: deduction * clamp(marginalRate) };
}

// Gig driver: platform gross - mileage deduction - other expenses = profit,
// then the same federal estimate. Mileage uses the split 2026 business rates.
export function gigDriverTax({ gross = 0, milesH1 = 0, milesH2 = 0, otherExpenses = 0, filingStatus = 'single' } = {}) {
  const mileage = mileageDeduction({ milesH1, milesH2, purpose: 'business' });
  const profit = Math.max(0, clamp(gross) - mileage.deduction - clamp(otherExpenses));
  const est = estimatedTax({ netProfit: profit, filingStatus });
  return { mileageDeduction: mileage.deduction, profit, ...est };
}

export const QUARTERLY_DUE_DATES_2026 = [
  { label: 'Q1 (Jan 1 – Mar 31)', due: 'April 15, 2026' },
  { label: 'Q2 (Apr 1 – May 31)', due: 'June 15, 2026' },
  { label: 'Q3 (Jun 1 – Aug 31)', due: 'September 15, 2026' },
  { label: 'Q4 (Sep 1 – Dec 31)', due: 'January 15, 2027' },
];

// Form 1099-G unemployment mini estimate (checked 2026-12-31 against IRS
// "Unemployment compensation" and Form 1099-G recipient instructions):
// Box 1 is taxable unemployment compensation (Schedule 1 line 7), Box 4 is
// federal tax withheld (Form 1040 line 25b). Estimated tax here is only
// taxable benefits x the user's marginal rate; actual tax depends on total
// income, deductions and credits. Repayments of benefits reduce the amount
// included only in the year repaid rules; kept as an explicit input.
export function form1099gEstimate({ box1 = 0, box4 = 0, repayments = 0, marginalRate = 0.12 } = {}) {
  const benefits = Math.max(0, Number(box1) || 0);
  const withheld = Math.max(0, Number(box4) || 0);
  const repaid = Math.min(benefits, Math.max(0, Number(repayments) || 0));
  const taxable = benefits - repaid;
  const estimatedTax = taxable * Math.max(0, Number(marginalRate) || 0);
  return { benefits, withheld, repaid, taxable, estimatedTax,
    difference: estimatedTax - withheld,
    withholdingRate: benefits ? withheld / benefits : 0 };
}

// Medicare IRMAA 2027 (checked 2026-12-31 against CMS fact sheet
// "2027 Medicare Parts A & B Premiums and Deductibles", 17 Nov 2026):
// standard Part B $209.40/month; 2027 premiums use 2025 MAGI (AGI plus
// tax-exempt interest). Tiers are cliffs: $1 over a threshold buys the
// whole next surcharge for the year, per person.
export const IRMAA_2027 = {
  standardPartB: 209.40,
  single: [112000, 141000, 177000, 212000, 500000],
  joint: [224000, 282000, 354000, 424000, 750000],
  partB: [0, 83.70, 209.40, 335.00, 460.60, 502.40],
  partD: [0, 15.40, 39.70, 64.00, 88.30, 96.40],
};
export function irmaa2027({ magi = 0, filing = 'single', people = 1, partD = true } = {}) {
  const income = Math.max(0, Number(magi) || 0);
  const count = Math.max(1, Math.round(Number(people) || 1));
  let tier = 0, nextThreshold = null;
  if (filing === 'separate') {
    tier = income >= 388000 ? 5 : income > 112000 ? 4 : 0;
    nextThreshold = tier === 0 ? 112000 : tier === 4 ? 388000 : null;
  } else {
    const limits = filing === 'joint' ? IRMAA_2027.joint : IRMAA_2027.single;
    while (tier < 5 && (tier < 4 ? income > limits[tier] : income >= limits[tier])) tier++;
    nextThreshold = tier < 5 ? limits[tier] : null;
  }
  const partB = IRMAA_2027.partB[tier];
  const partDSurcharge = partD ? IRMAA_2027.partD[tier] : 0;
  const monthlyPerPerson = partB + partDSurcharge;
  return { tier, partB, partD: partDSurcharge,
    totalPartB: IRMAA_2027.standardPartB + partB,
    monthlyPerPerson, annualHousehold: monthlyPerPerson * 12 * count,
    headroom: nextThreshold === null ? null : nextThreshold - income,
    nextThreshold };
}

// No tax on overtime deduction, tax year 2026 (checked 2027-01-02 against
// IRS FS-2026-13, Aug 2026, and the final 2026 Schedule 1-A Part III,
// lines 16-27): only the FLSA section 7 overtime premium (the "half" in
// time-and-a-half) counts, reported for 2026 in W-2 box 12 code TT
// (line 16) or 1099-MISC box 14 / 1099-NEC box 1d (line 18). Line 21 caps
// the total at $12,500 ($25,000 married filing jointly); MAGI (line 22,
// Form 1040 line 11b plus excluded income from Part I) over $150,000
// ($300,000 joint) reduces the deduction by $100 per full $1,000 of excess
// (lines 24-26, excess divided by 1,000 rounded down). Line 27 flows to
// line 44 and Form 1040 line 13a. Tax years 2025-2028; valid SSN required
// and married couples must file jointly. FICA and state tax still apply.
export const OVERTIME_DEDUCTION_2026 = {
  cap: { single: 12500, joint: 25000 },
  magiThreshold: { single: 150000, joint: 300000 },
};
export function noTaxOnOvertime({ qualifiedOvertime = 0, filing = 'single', magi = 0, marginalRate = 0 } = {}) {
  const joint = filing === 'joint';
  const cap = joint ? OVERTIME_DEDUCTION_2026.cap.joint : OVERTIME_DEDUCTION_2026.cap.single;
  const threshold = joint
    ? OVERTIME_DEDUCTION_2026.magiThreshold.joint
    : OVERTIME_DEDUCTION_2026.magiThreshold.single;
  const total = clamp(qualifiedOvertime); // Schedule 1-A line 20
  const capped = Math.min(total, cap); // line 21
  const excess = Math.max(0, clamp(magi) - threshold); // line 24
  const phaseOutSteps = Math.floor(excess / 1000); // line 25
  const phaseOut = phaseOutSteps * 100; // line 26
  const deduction = Math.max(0, capped - phaseOut); // line 27
  return { total, cap, capped, threshold, excess, phaseOutSteps, phaseOut,
    deduction, taxSaved: deduction * clamp(marginalRate) };
}

// Hours-based estimate of the qualified premium: regular rate x overtime
// hours x 0.5. This assumes FLSA time-and-a-half on a single regular rate;
// the amount actually deductible for 2026 is the code TT amount the
// employer reports, so treat this as a planning estimate only.
export function overtimePremiumEstimate({ hourlyRate = 0, overtimeHours = 0 } = {}) {
  return clamp(hourlyRate) * clamp(overtimeHours) * 0.5;
}
