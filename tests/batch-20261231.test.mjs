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

import { dividendTax, mtdEligibility, mtdLatePayment, mtdPoints } from '../src/lib/uk-tools.js';
// Dividend tax 2026/27 (GOV.UK, checked 2026-12-31)
test('dividend: £12,570 salary + £37,700 dividends = £3,999', () => {
  const r = dividendTax({ salary: 12570, dividends: 37700 });
  assert.equal(r.slices.allowance, 500);
  assert.equal(r.slices.basic, 37200);
  assert.equal(r.dividendTax, 3999);
  assert.equal(r.otherTax, 0);
  assert.equal(r.employerNI, 1135.5);
});
test('dividend: £30k salary + £30k dividends slices', () => {
  const r = dividendTax({ salary: 30000, dividends: 30000 });
  assert.equal(r.slices.basic, 19770);
  assert.equal(r.slices.higher, 9730);
  assert.equal(Math.round(r.dividendTax), 5604);
});
test('dividend: £10k gross pension moves £10k from 35.75% to 10.75%', () => {
  const base = dividendTax({ salary: 12570, dividends: 50000 });
  const withPension = dividendTax({ salary: 12570, dividends: 50000, pensionGross: 10000 });
  assert.equal(Math.round(base.dividendTax - withPension.dividendTax), 2500);
});
test('dividend: Scotland salary 42% zone, dividends still UK bands', () => {
  const r = dividendTax({ salary: 45000, dividends: 5000, scotland: true });
  assert.equal(r.slices.basic, 4500);
  assert.equal(r.slices.higher, 0);
  assert.ok(Math.abs(r.dividendTax - 483.75) < 0.01);
});
// MTD (GOV.UK, checked 2026-12-31)
test('MTD eligibility waves', () => {
  assert.equal(mtdEligibility(55000).mandatoryFrom, '6 April 2026');
  assert.equal(mtdEligibility(50000).mandatoryFrom, '6 April 2027');
  assert.equal(mtdEligibility(25000).mandatoryFrom, '6 April 2028');
  assert.equal(mtdEligibility(20000).mandatoryFrom, null);
});
test('MTD points: first year quarterly exempt, £200 at four', () => {
  assert.deepEqual(mtdPoints({ missedQuarterly: 4, firstYear: true }), { points: 0, penalty: 0 });
  assert.deepEqual(mtdPoints({ missedQuarterly: 4 }), { points: 4, penalty: 200 });
  assert.deepEqual(mtdPoints({ missedQuarterly: 4, missedReturns: 1 }), { points: 5, penalty: 400 });
});
test('MTD late payment: £4,000, 45 days, 2027/28', () => {
  const r = mtdLatePayment({ taxOwed: 4000, daysLate: 45, taxYear: '2027/28' });
  assert.equal(r.penalty, 320);
  assert.ok(Math.abs(r.dailyCharge - 16.44) < 0.01);
  assert.ok(Math.abs(r.interest - 39.45) < 0.01);
  assert.equal(mtdLatePayment({ taxOwed: 4000, daysLate: 20, firstYear: true }).penalty, 0);
  assert.equal(mtdLatePayment({ taxOwed: 4000, daysLate: 20, taxYear: '2026/27' }).penalty, 120);
});

import { irmaa2027 } from '../src/lib/us-tax.js';
import { capitalGainsTax } from '../src/lib/uk-tools.js';
// IRMAA 2027 (CMS 17 Nov 2026, checked 2026-12-31)
test('IRMAA: single $113,000 MAGI = tier 1, $1,189.20/year with Part D', () => {
  const r = irmaa2027({ magi: 113000 });
  assert.equal(r.tier, 1);
  assert.equal(r.totalPartB, 293.10);
  assert.ok(Math.abs(r.annualHousehold - 1189.20) < 0.01);
  assert.equal(r.headroom, 28000);
});
test('IRMAA: cliff edges and joint thresholds', () => {
  assert.equal(irmaa2027({ magi: 112000 }).tier, 0);
  assert.equal(irmaa2027({ magi: 112001 }).tier, 1);
  assert.equal(irmaa2027({ magi: 224000, filing: 'joint' }).tier, 0);
  assert.equal(irmaa2027({ magi: 500000 }).tier, 5);
  assert.equal(irmaa2027({ magi: 200000, filing: 'separate' }).tier, 4);
});
// CGT 2026/27 (GOV.UK, checked 2026-12-31)
test('CGT: GOV.UK example £52,600 gain, £20,000 taxable income = £10,842', () => {
  const r = capitalGainsTax({ gains: 52600, taxableIncome: 20000 });
  assert.equal(r.basicSlice, 17700);
  assert.equal(r.higherSlice, 31900);
  assert.equal(r.tax, 10842);
});
test('CGT: loss ordering preserves brought-forward losses', () => {
  const r = capitalGainsTax({ gains: 10000, currentLosses: 4000, broughtForwardLosses: 5000 });
  assert.equal(r.tax, 0);
  assert.equal(r.bfUsed, 3000);
  assert.equal(r.bfRemaining, 2000);
});
test('CGT: BADR gain at 18% even for higher-rate taxpayer', () => {
  const r = capitalGainsTax({ gains: 103000, badrGain: 103000, taxableIncome: 60000 });
  assert.equal(r.badrTaxable, 100000);
  assert.equal(r.tax, 18000);
});
