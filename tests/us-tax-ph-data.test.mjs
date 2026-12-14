import { test } from 'node:test';
import assert from 'node:assert/strict';
import { federalIncomeTax, selfEmploymentTax, estimatedTax, mileageDeduction, gigDriverTax } from '../src/lib/us-tax.js';
import { sssContribution, sssTable, PH_HOLIDAYS_2026 } from '../src/lib/ph-data.js';

const near = (a, b, eps = 0.01) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

test('2026 brackets single: 10% band and crossing into 22%', () => {
  near(federalIncomeTax(12400, 'single'), 1240);
  near(federalIncomeTax(50400, 'single'), 1240 + 38000 * 0.12);
  near(federalIncomeTax(0, 'single'), 0);
});

test('SE tax: 15.3% of 92.35% below wage base', () => {
  const se = selfEmploymentTax(50000);
  near(se.netEarnings, 46175);
  near(se.total, 46175 * 0.153);
});

test('SE tax: Social Security part caps at 2026 wage base with W-2 wages', () => {
  const se = selfEmploymentTax(100000, 184500);
  near(se.ssPart, 0);
  near(se.medicarePart, 92350 * 0.029);
});

test('estimated tax quarterly split and set-aside rate', () => {
  const est = estimatedTax({ netProfit: 60000, filingStatus: 'single' });
  near(est.quarterly * 4, est.amountDue);
  assert.ok(est.setAsideRate > 0.15 && est.setAsideRate < 0.35);
  assert.equal(est.standardDeduction, 16100);
});

test('mileage 2026 split rates business/medical/charity', () => {
  near(mileageDeduction({ milesH1: 1000, milesH2: 1000 }).deduction, 725 + 760);
  near(mileageDeduction({ milesH1: 1000, milesH2: 1000, purpose: 'charity' }).deduction, 280);
  near(mileageDeduction({ milesH2: 1000, purpose: 'medical' }).deduction, 235);
});

test('gig driver: mileage reduces profit before tax', () => {
  const g = gigDriverTax({ gross: 40000, milesH1: 5000, milesH2: 5000, otherExpenses: 1000 });
  near(g.mileageDeduction, 5000 * 0.725 + 5000 * 0.76);
  near(g.profit, 40000 - g.mileageDeduction - 1000);
});

test('SSS bracket rounding and floor/ceiling', () => {
  assert.equal(sssContribution(5249).msc, 5000);
  assert.equal(sssContribution(5250).msc, 5500);
  assert.equal(sssContribution(20000).employee, 1000);
  assert.equal(sssContribution(20000).total, 3030);
  assert.equal(sssContribution(999999).msc, 35000);
  assert.equal(sssContribution(100).msc, 5000);
  assert.equal(sssTable().length, 61);
});

test('PH holidays 2026 list sanity', () => {
  assert.equal(PH_HOLIDAYS_2026.length, 21);
  assert.ok(PH_HOLIDAYS_2026.every(([d]) => d.startsWith('2026-')));
});
