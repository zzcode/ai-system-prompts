import test from 'node:test';
import assert from 'node:assert/strict';
import { selfAssessmentPenalties, SA_LATE_INTEREST_RATE } from '../src/lib/uk-tools.js';
import { form1099gEstimate } from '../src/lib/us-tax.js';
import { shortageComparison } from '../src/lib/escrow-analysis.js';

// UK Self Assessment penalties (GOV.UK, checked 2026-12-31)
test('SA: £10k filed and paid 7 months late = £1,500 filing + £1,000 payment + interest', () => {
  const r = selfAssessmentPenalties({ filingDeadline: '2027-01-31', filedDate: '2027-08-31', paymentDeadline: '2027-01-31', paidDate: '2027-08-31', taxDue: 10000 });
  assert.equal(r.filing.initial, 100);
  assert.equal(r.filing.daily, 900); // 90 days cap
  assert.equal(r.filing.sixMonth, 500);
  assert.equal(r.filing.total, 1500);
  assert.equal(r.payment.thirtyDay, 500);
  assert.equal(r.payment.sixMonth, 500);
  assert.equal(r.payment.total, 1000);
  assert.ok(Math.abs(r.payment.interest - 464.66) < 0.01);
  assert.equal(Math.round(r.total), 2965);
});
test('SA: one day late, no tax due = £100 only', () => {
  const r = selfAssessmentPenalties({ filingDeadline: '2027-01-31', filedDate: '2027-02-01', paymentDeadline: '2027-01-31', paidDate: '2027-01-31', taxDue: 0 });
  assert.equal(r.total, 100);
});
test('SA: £2,000 bill 13 months late uses £300 floor twice', () => {
  const r = selfAssessmentPenalties({ filingDeadline: '2027-01-31', filedDate: '2028-02-29', paymentDeadline: '2027-01-31', paidDate: '2028-02-29', taxDue: 2000 });
  assert.equal(r.filing.total, 100 + 900 + 300 + 300);
  assert.equal(r.payment.total, 300); // 3 x 5% of 2000
});
test('SA: paper deadline earlier than payment deadline', () => {
  const r = selfAssessmentPenalties({ filingDeadline: '2026-10-31', filedDate: '2026-11-15', paymentDeadline: '2027-01-31', paidDate: '2027-01-31', taxDue: 5000 });
  assert.equal(r.filing.total, 100);
  assert.equal(r.payment.total, 0);
});
test('SA: interest rate is current 8.00%', () => assert.equal(SA_LATE_INTEREST_RATE, 0.08));

// 1099-G (IRS, checked 2026-12-31)
test('1099-G: $8,000 box 1, $800 withheld, 12% = $160 still to cover', () => {
  const r = form1099gEstimate({ box1: 8000, box4: 800, marginalRate: 0.12 });
  assert.equal(r.taxable, 8000);
  assert.equal(r.estimatedTax, 960);
  assert.equal(r.difference, 160);
  assert.equal(r.withholdingRate, 0.1);
});
test('1099-G: repayments reduce taxable, over-withholding negative', () => {
  const r = form1099gEstimate({ box1: 8000, box4: 800, repayments: 1000, marginalRate: 0.10 });
  assert.equal(r.taxable, 7000);
  assert.equal(r.difference, -100);
});

// Escrow shortage (CFPB Reg X, checked 2026-12-31)
test('escrow shortage: $1,200 over 12 months = $100/mo, same total', () => {
  const r = shortageComparison({ shortage: 1200, months: 12, baseMonthlyEscrow: 450 });
  assert.equal(r.installment, 100);
  assert.equal(r.lumpSumNow, 1200);
  assert.equal(r.totalSpread, 1200);
  assert.equal(r.monthlyWithInstallment, 550);
  assert.equal(r.monthlyAfterLumpSum, 450);
});
