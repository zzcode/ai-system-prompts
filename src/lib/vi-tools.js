// Vietnam tools (Phase 26, 2026-12-19): household-business tax, gross-to-net
// salary, 13th-month/Tet bonus tax and marketplace seller fees.
// Parameters verified 2026-12-19 against official/authority sources; see
// reports and each page's source note for document numbers. Vietnam changed
// several rules in 2026, so every rate lives in PARAMS for fast updates.

export const PARAMS = {
  checkedDate: '2026-12-19',
  // Personal income tax on salary, tax year 2026 onward: 5 brackets
  // (Luật 109/2025/QH15; allowances Nghị quyết 110/2025/UBTVQH15).
  pit2026: {
    brackets: [ // [monthly taxable income ceiling, rate]
      [10_000_000, 0.05],
      [30_000_000, 0.10],
      [60_000_000, 0.20],
      [100_000_000, 0.30],
      [Infinity, 0.35],
    ],
    personalAllowance: 15_500_000,
    dependentAllowance: 6_200_000,
  },
  // Tax year 2025: 7 brackets (Nghị quyết 954/2020/UBTVQH14 allowances).
  pit2025: {
    brackets: [
      [5_000_000, 0.05],
      [10_000_000, 0.10],
      [18_000_000, 0.15],
      [32_000_000, 0.20],
      [52_000_000, 0.25],
      [80_000_000, 0.30],
      [Infinity, 0.35],
    ],
    personalAllowance: 11_000_000,
    dependentAllowance: 4_400_000,
  },
  insurance: {
    employee: { bhxh: 0.08, bhyt: 0.015, bhtn: 0.01 }, // total 10.5%
    employer: { bhxh: 0.175, bhyt: 0.03, bhtn: 0.01 }, // total 21.5%
    unionFee: 0.02, // employer, separate from insurance
    // BHXH/BHYT contribution base cap = 20 x reference wage
    // (2,530,000 from 2026-07-01, Nghị định 161/2026; 2027 reference
    // wage not yet published, so this cap is provisional for 2027).
    bhxhBhytCap: 50_600_000,
  },
  // Regional minimum wage 2027 (Nghị định 399/2026/NĐ-CP); BHTN base cap
  // is 20 x the regional minimum wage.
  minWage2027: { 1: 5_700_000, 2: 5_080_000, 3: 4_450_000, 4: 4_040_000 },
  hoKinhDoanh: {
    exemptRevenue: 1_000_000_000, // <= 1 ty VND/year: no GTGT, no TNCN
    // Direct-method rates by sector: [GTGT % of all revenue,
    // TNCN % of revenue above the exempt threshold]
    sectors: {
      retail: { gtgt: 0.01, tncn: 0.005 },
      production: { gtgt: 0.03, tncn: 0.015 },
      services: { gtgt: 0.05, tncn: 0.02 },
      other: { gtgt: 0.02, tncn: 0.01 },
      rentalDigital: { gtgt: 0.05, tncn: 0.05 },
    },
    // Profit-method TNCN rates by annual revenue band.
    profitRates: [
      [3_000_000_000, 0.15],
      [50_000_000_000, 0.17],
      [Infinity, 0.20],
    ],
    // Revenue ceiling for choosing between the two TNCN methods:
    // 3 ty in 2026, 10 ty from 2027 (Luật 33/2026/QH16).
    choiceCeiling: { 2026: 3_000_000_000, 2027: 10_000_000_000 },
    // 2026-2027: TNCN payable reduced 30% when revenue <= 10 ty
    // (Nghị định 398/2026/NĐ-CP).
    tncnReduction: { rate: 0.30, revenueCeiling: 10_000_000_000, years: [2026, 2027] },
    // 2026 only: GTGT direct-method rate x 80% for eligible invoiced
    // goods/services (Nghị định 174/2025/NĐ-CP, to 2026-12-31).
    gtgtReduction2026: 0.20,
  },
  seller: {
    shopee: {
      transactionFee: 0.06, // from 2026-05-01, incl. VAT
      perOrderFee: 3_000, // infrastructure fee per order
      voucherXtra: { rate: 0.055, cap: 50_000 },
      piship: 2_700,
      // Category fixed fee presets (ordinary shop, 2026-05-23 table,
      // incl. VAT). Ranges use the top of the range; user can edit.
      categories: {
        fashion: 0.165, beauty: 0.17, health: 0.17, food: 0.10,
        motherBaby: 0.105, homeCleaning: 0.105, homeLiving: 0.16,
        phones: 0.02, computers: 0.02, accessories: 0.075,
        appliances: 0.08, books: 0.15, pets: 0.14, motorbike: 0.015,
      },
    },
    tiktok: {
      transactionFee: 0.06, // from 2026-05-09, incl. tax
      perOrderFee: 3_000, // order processing fee
      voucherXtra: { rate: 0.05, cap: 50_000 }, // 4% vs 5% conflict; 5% current page
      defaultCommission: { ordinary: 0.14, mall: 0.16 },
      // Commission presets: top of the published range per category.
      categories: {
        fashion: { ordinary: 0.155, mall: 0.181 },
        beauty: { ordinary: 0.16, mall: 0.198 },
        health: { ordinary: 0.155, mall: 0.188 },
        electronics: { ordinary: 0.14, mall: 0.167 },
        grocery: { ordinary: 0.145, mall: 0.177 },
        homeLiving: { ordinary: 0.16, mall: 0.181 },
      },
    },
    // Platform withholding for household/individual sellers of goods
    // (Nghị định 117/2025/NĐ-CP): GTGT 1% + TNCN 0.5%.
    withholdingGoods: 0.015,
  },
};

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function formatVND(n) {
  const rounded = Math.round(num(n));
  return rounded.toLocaleString('vi-VN') + ' ₫';
}

export function formatPercentVi(rate) {
  const pct = rate * 100;
  return (Number.isInteger(pct) ? String(pct) : pct.toFixed(2).replace(/0$/, '')) + '%';
}

// Progressive tax on monthly taxable income under a bracket table.
export function pitOnTaxable(taxableMonthly, table = PARAMS.pit2026) {
  let tax = 0;
  let prev = 0;
  let marginalRate = 0;
  for (const [ceiling, rate] of table.brackets) {
    if (taxableMonthly <= prev) break;
    tax += (Math.min(taxableMonthly, ceiling) - prev) * rate;
    marginalRate = rate;
    prev = ceiling;
  }
  return { tax, marginalRate };
}

// Employee insurance on an insurance base salary (usually the gross
// contract salary). BHXH/BHYT base capped at 20x reference wage;
// BHTN base capped at 20x regional minimum wage.
export function employeeInsurance(baseSalary, region = 1) {
  const base = num(baseSalary);
  const cappedMain = Math.min(base, PARAMS.insurance.bhxhBhytCap);
  const bhtnCap = 20 * (PARAMS.minWage2027[region] ?? PARAMS.minWage2027[1]);
  const cappedBhtn = Math.min(base, bhtnCap);
  const bhxh = cappedMain * PARAMS.insurance.employee.bhxh;
  const bhyt = cappedMain * PARAMS.insurance.employee.bhyt;
  const bhtn = cappedBhtn * PARAMS.insurance.employee.bhtn;
  return { bhxh, bhyt, bhtn, total: bhxh + bhyt + bhtn, bhtnCap };
}

export function employerCost(baseSalary, region = 1, { union = true } = {}) {
  const base = num(baseSalary);
  const cappedMain = Math.min(base, PARAMS.insurance.bhxhBhytCap);
  const bhtnCap = 20 * (PARAMS.minWage2027[region] ?? PARAMS.minWage2027[1]);
  const bhxh = cappedMain * PARAMS.insurance.employer.bhxh;
  const bhyt = cappedMain * PARAMS.insurance.employer.bhyt;
  const bhtn = Math.min(base, bhtnCap) * PARAMS.insurance.employer.bhtn;
  const unionFee = union ? cappedMain * PARAMS.insurance.unionFee : 0;
  return { bhxh, bhyt, bhtn, unionFee, total: bhxh + bhyt + bhtn + unionFee };
}

// Gross -> net for a resident employee, 2026/2027 rules.
// insuranceBase defaults to gross; bonus is taxed in the month paid but
// is not part of the insurance base (Luật BHXH 41/2024, art. 31).
export function grossToNet({ gross, dependents = 0, region = 1, insuranceBase, bonus = 0, table = PARAMS.pit2026 } = {}) {
  const g = num(gross);
  const b = num(bonus);
  const deps = Math.max(0, Math.min(10, Math.floor(num(dependents))));
  const ins = employeeInsurance(insuranceBase ?? g, region);
  const allowance = table.personalAllowance + deps * table.dependentAllowance;
  const taxable = Math.max(0, g + b - ins.total - allowance);
  const { tax, marginalRate } = pitOnTaxable(taxable, table);
  return {
    gross: g, bonus: b, dependents: deps, allowance,
    insurance: ins, taxable, tax, marginalRate,
    net: g + b - ins.total - tax,
  };
}

// Net -> gross by bisection (net is monotonic in gross).
export function netToGross({ net, dependents = 0, region = 1 } = {}) {
  const target = num(net);
  if (!target) return grossToNet({ gross: 0, dependents, region });
  let lo = target;
  let hi = target * 2 + 100_000_000;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (grossToNet({ gross: mid, dependents, region }).net < target) lo = mid;
    else hi = mid;
  }
  return grossToNet({ gross: Math.round(hi), dependents, region });
}

// 13th-month / Tet bonus tax: withholding in the payment month vs the
// full-year settlement. Bonus is added to the payment month's income,
// taxed progressively, no separate exemption, no insurance on the bonus.
export function bonusTax({ monthlyGross, bonus, dependents = 0, region = 1, payYear = 2026 } = {}) {
  const table = payYear <= 2025 ? PARAMS.pit2025 : PARAMS.pit2026;
  const normal = grossToNet({ gross: monthlyGross, dependents, region, table });
  const withBonus = grossToNet({ gross: monthlyGross, bonus, dependents, region, table });
  const withheldOnBonus = withBonus.tax - normal.tax;
  // Annual settlement: 12 months of salary + bonus, allowances x12,
  // insurance x12 (bonus carries no insurance).
  const annualTaxable = Math.max(0,
    12 * (normal.gross - normal.insurance.total - normal.allowance) + num(bonus));
  const annualTax = pitOnTaxable(annualTaxable / 12, table).tax * 12;
  const annualTaxWithoutBonus = normal.tax * 12;
  return {
    table: payYear <= 2025 ? '2025' : '2026',
    normal, withBonus,
    withheldOnBonus,
    bonusNetWithheld: num(bonus) - withheldOnBonus,
    effectiveWithholdingRate: num(bonus) ? withheldOnBonus / num(bonus) : 0,
    annualTax,
    annualTaxOnBonus: annualTax - annualTaxWithoutBonus,
    // Positive = refund expected at settlement vs 11 normal months +
    // the bonus month withholding.
    settlementRefund: (normal.tax * 11 + withBonus.tax) - annualTax,
  };
}

// Household-business tax (ho kinh doanh) from 2026: no more khoán.
// Revenue <= 1 ty: exempt, only report revenue by Jan 31 next year.
// Above: GTGT = revenue x sector rate; TNCN either (revenue - 1 ty) x
// sector rate (method A) or profit x 15/17/20% (method B), choice
// allowed up to 3 ty (2026) / 10 ty (2027). 2026-2027 TNCN -30% when
// revenue <= 10 ty.
export function hoKinhDoanh({ revenue, sector = 'retail', costs = 0, year = 2026, gtgtReduction = year === 2026 } = {}) {
  const rev = num(revenue);
  const cfg = PARAMS.hoKinhDoanh;
  const rates = cfg.sectors[sector] ?? cfg.sectors.retail;
  if (rev <= cfg.exemptRevenue) {
    return {
      group: 1, exempt: true, revenue: rev, sector,
      gtgt: 0, tncnA: 0, tncnB: null, tncn: 0, total: 0,
      deadline: `31/01/${year + 1}`,
    };
  }
  const gtgtRate = rates.gtgt * (gtgtReduction && year === 2026 ? 1 - cfg.gtgtReduction2026 : 1);
  const gtgt = rev * gtgtRate;
  const reduction = cfg.tncnReduction.years.includes(year) && rev <= cfg.tncnReduction.revenueCeiling
    ? 1 - cfg.tncnReduction.rate : 1;
  const tncnA = (rev - cfg.exemptRevenue) * rates.tncn * reduction;
  const profit = Math.max(0, rev - num(costs));
  const profitRate = cfg.profitRates.find(([ceiling]) => rev <= ceiling)[1];
  const tncnB = profit * profitRate * reduction;
  const choiceCeiling = cfg.choiceCeiling[year] ?? cfg.choiceCeiling[2027];
  const canChoose = rev <= choiceCeiling;
  const best = canChoose ? Math.min(tncnA, tncnB) : tncnB;
  return {
    group: rev <= 3_000_000_000 ? 2 : rev <= 50_000_000_000 ? 3 : 4,
    exempt: false, revenue: rev, sector,
    gtgt, gtgtRate, tncnA, tncnB, profit, profitRate,
    canChoose, choiceCeiling, reductionApplied: reduction < 1,
    bestMethod: canChoose ? (tncnA <= tncnB ? 'A' : 'B') : 'B',
    tncn: best, total: gtgt + best,
    // Break-even cost ratio where method B starts to win (before the
    // 30% reduction, which scales both equally).
    breakEvenCostRatio: rev > 0
      ? 1 - ((rev - cfg.exemptRevenue) * rates.tncn) / (rev * profitRate)
      : null,
  };
}

// Marketplace seller profit per order. Fees are % of price unless noted;
// withholding (1.5% for goods) applies to household/individual sellers.
export function sellerProfit({
  platform = 'shopee', price, cost = 0, categoryRate,
  voucherXtra = false, piship = false, withholding = true,
  shippingSubsidy = 0, adsPerOrder = 0,
} = {}) {
  const p = num(price);
  const cfg = PARAMS.seller[platform] ?? PARAMS.seller.shopee;
  const rate = categoryRate != null ? num(categoryRate) / 100 : 0;
  const categoryFee = p * rate;
  const transactionFee = p * cfg.transactionFee;
  const perOrderFee = p > 0 ? cfg.perOrderFee : 0;
  const voucherFee = voucherXtra ? Math.min(p * cfg.voucherXtra.rate, cfg.voucherXtra.cap) : 0;
  const pishipFee = platform === 'shopee' && piship && p > 0 ? cfg.piship : 0;
  const taxWithheld = withholding ? p * PARAMS.seller.withholdingGoods : 0;
  const fees = categoryFee + transactionFee + perOrderFee + voucherFee + pishipFee + taxWithheld;
  const received = p - fees;
  const profit = received - num(cost) - num(shippingSubsidy) - num(adsPerOrder);
  return {
    platform, price: p, categoryFee, transactionFee, perOrderFee,
    voucherFee, pishipFee, taxWithheld, fees, received, profit,
    margin: p > 0 ? profit / p : 0,
    // Price needed to break even at this cost, ignoring per-order caps.
    breakEvenPrice: (() => {
      const variableRate = rate + cfg.transactionFee
        + (voucherXtra ? cfg.voucherXtra.rate : 0)
        + (withholding ? PARAMS.seller.withholdingGoods : 0);
      const fixed = perOrderFee + pishipFee + num(cost) + num(shippingSubsidy) + num(adsPerOrder);
      return variableRate < 1 ? fixed / (1 - variableRate) : null;
    })(),
  };
}
