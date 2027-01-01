export const MAX_ESCROW_DOLLARS = 100_000_000;

function toCents(value, label, { signed = false } = {}) {
  if (value === undefined || value === null) return 0;
  if (typeof value !== 'number' || !Number.isFinite(value) || Math.abs(value) > MAX_ESCROW_DOLLARS || (!signed && value < 0)) {
    throw new RangeError(`Enter a valid amount for ${label}.`);
  }
  return Math.round(value * 100) || 0;
}

function annualEscrow({ tax, insurance, other }) {
  return {
    tax: toCents(tax, 'property taxes'),
    insurance: toCents(insurance, 'insurance'),
    other: toCents(other, 'other escrowed bills'),
  };
}

function monthlyEscrow(annual, shortage) {
  const tax = Math.round(annual.tax / 12);
  const insurance = Math.round(annual.insurance / 12);
  const other = Math.round(annual.other / 12);
  const base = Math.round((annual.tax + annual.insurance + annual.other) / 12);
  return { tax, insurance, other, base, shortage, total: base + shortage, rounding: base - tax - insurance - other };
}

export function checkEscrowAnalysis({ previous, updated, shortagePlan, reportedChange, cushion }) {
  const previousAnnual = annualEscrow(previous);
  const updatedAnnual = annualEscrow(updated);
  let updatedShortage;
  if (shortagePlan) {
    const shortage = toCents(shortagePlan.amount, 'total shortage');
    const { months } = shortagePlan;
    if (!Number.isSafeInteger(months) || months < 1 || (shortage > 0 && months > shortage)) {
      throw new RangeError('Enter a whole number of months that gives a payment of at least one cent.');
    }
    updatedShortage = Math.round(shortage / months);
  } else {
    updatedShortage = toCents(updated.shortage, 'new shortage installment');
  }
  const oldMonthly = monthlyEscrow(previousAnnual, toCents(previous.shortage, 'previous shortage installment'));
  const newMonthly = monthlyEscrow(updatedAnnual, updatedShortage);
  const change = Object.fromEntries(Object.keys(oldMonthly).map(key => [key, newMonthly[key] - oldMonthly[key]]));
  const reported = reportedChange == null ? null : toCents(reportedChange, 'reported change', { signed: true });
  const reserve = cushion == null ? null : toCents(cushion, 'reported cushion');
  const cushionReference = Math.round((updatedAnnual.tax + updatedAnnual.insurance + updatedAnnual.other) / 6);

  return {
    oldMonthly,
    newMonthly,
    change,
    discrepancy: reported === null ? null : reported - change.total,
    cushion: reserve === null ? null : { entered: reserve, reference: cushionReference, difference: reserve - cushionReference },
  };
}

// Escrow shortage lump sum vs spread comparison (checked 2026-12-31 against
// CFPB Mortgage Servicing FAQs / Regulation X 12 CFR 1024.17(f)(3)): a
// shortage at or above one month's escrow payment may be required in equal
// monthly payments over at least 12 months; the servicer cannot require a
// lump sum on the annual statement but may accept a voluntary one. Total
// repaid is the same either way (no interest on the shortage itself); the
// difference is monthly cash flow and how soon the installment ends.
export function shortageComparison({ shortage = 0, months = 12, baseMonthlyEscrow = 0 } = {}) {
  const amount = Math.max(0, Number(shortage) || 0);
  const term = Math.max(1, Math.round(Number(months) || 12));
  const base = Math.max(0, Number(baseMonthlyEscrow) || 0);
  const installment = amount / term;
  return { amount, months: term, installment,
    lumpSumNow: amount, totalSpread: amount,
    monthlyWithInstallment: base + installment,
    monthlyAfterLumpSum: base,
    cashKeptBySpreading: amount - installment };
}

// Escrow refund after mortgage payoff. Regulation X 12 CFR 1024.34(b):
// within 20 business days after the borrower pays the loan in full, the
// servicer must refund any escrow balance. "Business day" in Regulation X
// means all calendar days except Sundays and federal legal public holidays.
function federalHolidays(year) {
  const set = new Set();
  const add = (d) => set.add(d.toISOString().slice(0, 10));
  const fixed = [[0, 1], [5, 19], [6, 4], [10, 11], [11, 25]]; // New Year, Juneteenth, Jul 4, Veterans, Christmas
  for (const [m, day] of fixed) {
    const d = new Date(Date.UTC(year, m, day));
    add(d);
    if (d.getUTCDay() === 6) add(new Date(Date.UTC(year, m, day - 1))); // observed Friday
    if (d.getUTCDay() === 0) add(new Date(Date.UTC(year, m, day + 1))); // observed Monday
  }
  const nth = (month, weekday, n) => {
    const d = new Date(Date.UTC(year, month, 1));
    d.setUTCDate(1 + ((weekday - d.getUTCDay() + 7) % 7) + (n - 1) * 7);
    return d;
  };
  const last = (month, weekday) => {
    const d = new Date(Date.UTC(year, month + 1, 0));
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() - weekday + 7) % 7));
    return d;
  };
  add(nth(0, 1, 3)); // MLK Day
  add(nth(1, 1, 3)); // Presidents Day
  add(last(4, 1)); // Memorial Day
  add(nth(8, 1, 1)); // Labor Day
  add(nth(9, 1, 2)); // Columbus Day
  add(nth(10, 4, 4)); // Thanksgiving
  return set;
}
export function escrowRefundDeadline(payoffISO, businessDays = 20) {
  const start = new Date(`${payoffISO}T00:00:00Z`);
  if (Number.isNaN(start.getTime())) return null;
  const holidays = new Set([...federalHolidays(start.getUTCFullYear()), ...federalHolidays(start.getUTCFullYear() + 1)]);
  const d = new Date(start);
  let remaining = businessDays;
  while (remaining > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (d.getUTCDay() !== 0 && !holidays.has(d.toISOString().slice(0, 10))) remaining -= 1;
  }
  return d.toISOString().slice(0, 10);
}
export function escrowRefundEstimate({ balance = 0, monthlyDeposit = 0, paymentsSinceStatement = 0, disbursementsSinceStatement = 0 } = {}) {
  const deposits = Math.max(0, Number(monthlyDeposit) || 0) * Math.max(0, Math.floor(Number(paymentsSinceStatement) || 0));
  const refund = (Number(balance) || 0) + deposits - Math.max(0, Number(disbursementsSinceStatement) || 0);
  return { deposits, refund };
}
