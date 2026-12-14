import test from 'node:test';
import assert from 'node:assert/strict';
import {
  kenyaNetPay, kenyaGrossFromNet, employerCost,
  kuccpsCluster, kcsePoints, kcseMeanGrade, nssfLimitsFor,
} from '../src/lib/ke-tools.js';

// Spec vectors: resident employee, no advanced options, Feb 2026+ NSSF limits.
test('Kenya net pay spec vectors (four deductions, in order)', () => {
  const cases = [
    // gross, nssf, shif, ahl, taxable, paye, net
    [10000, 600, 300, 150, 8950, 0, 8950],
    [20000, 1200, 550, 300, 17950, 0, 17950],
    [30000, 1800, 825, 450, 26925, 731.25, 26193.75],
    [50000, 3000, 1375, 750, 44875, 5845.85, 39029.15],
    [100000, 6000, 2750, 1500, 89750, 19308.35, 70441.65],
    [150000, 6480, 4125, 2250, 137145, 33526.85, 103618.15],
  ];
  for (const [gross, nssf, shif, ahl, taxable, paye, net] of cases) {
    const r = kenyaNetPay({ gross });
    assert.deepEqual([r.nssf, r.shif, r.ahl, r.taxable, r.paye, r.net],
      [nssf, shif, ahl, taxable, paye, net], `gross ${gross}`);
  }
});

test('SHIF minimum, NSSF cap and PAYE zero zone boundaries', () => {
  const low = kenyaNetPay({ gross: 10000 });
  assert.equal(low.shif, 300); // 2.75% would be 275
  assert.equal(low.shifMinimumApplied, true);
  assert.equal(low.paye, 0); // personal relief wipes out the tax
  const high = kenyaNetPay({ gross: 150000 });
  assert.equal(high.nssf, 6480); // 6% of the 108,000 upper limit
  assert.equal(high.nssfCapped, true);
  assert.equal(kenyaNetPay({ gross: 0 }).net, 0);
  assert.throws(() => kenyaNetPay({ gross: -1 }));
});

test('Payroll month switches NSSF limits (Jan 2026 vs Feb 2026)', () => {
  assert.equal(nssfLimitsFor('2026-01').uel, 72000);
  assert.equal(nssfLimitsFor('2026-02').uel, 108000);
  const jan = kenyaNetPay({ gross: 150000, payrollMonth: '2026-01' });
  assert.equal(jan.nssf, 4320); // old cap
  assert.equal(kenyaNetPay({ gross: 150000, payrollMonth: '2026-02' }).nssf, 6480);
  assert.ok(jan.net !== kenyaNetPay({ gross: 150000 }).net);
  assert.throws(() => kenyaNetPay({ gross: 50000, payrollMonth: 'Feb 2026' }));
});

test('Advanced options respect their caps and do not double-count SHIF', () => {
  // Extra pension: combined cap is min(30% of gross, 30,000) incl. NSSF.
  const pension = kenyaNetPay({ gross: 100000, extraPension: 50000 });
  assert.equal(pension.pensionDeductible, 24000); // 30,000 cap - 6,000 NSSF
  // Mortgage interest capped at 30,000; medical fund at 15,000.
  assert.equal(kenyaNetPay({ gross: 100000, mortgageInterest: 40000 }).mortgageDeductible, 30000);
  assert.equal(kenyaNetPay({ gross: 100000, postRetirementMedical: 20000 }).medicalDeductible, 15000);
  // Insurance relief: 15% of premium, capped at 5,000 off the tax.
  const insured = kenyaNetPay({ gross: 100000, insurancePremium: 100000 });
  assert.equal(insured.insuranceRelief, 5000);
  assert.equal(insured.paye, 14308.35);
  // Other deductions (HELB etc.) reduce net but not taxable pay.
  const helb = kenyaNetPay({ gross: 50000, otherDeductions: 2000 });
  assert.equal(helb.taxable, 44875);
  assert.equal(helb.net, 39029.15 - 2000);
});

test('Gross-from-net reverse solves and round-trips', () => {
  const r = kenyaGrossFromNet({ targetNet: 70441.65 });
  assert.ok(Math.abs(r.approxGross - 100000) < 1, `approx gross ${r.approxGross}`);
  assert.ok(Math.abs(r.netAtApproxGross - 70441.65) < 0.05);
  const offer = kenyaGrossFromNet({ targetNet: 50000 });
  assert.ok(Math.abs(kenyaNetPay({ gross: offer.approxGross }).net - 50000) < 0.05);
  assert.throws(() => kenyaGrossFromNet({ targetNet: -5 }));
});

test('Employer cost = gross + matching NSSF + employer housing levy', () => {
  const r = employerCost({ gross: 100000 });
  assert.equal(r.employerNssf, 6000);
  assert.equal(r.employerAhl, 1500);
  assert.equal(r.totalCost, 107500);
  assert.equal(r.annualCostPerEmployee, 1290000);
  assert.equal(r.employee.net, 70441.65);
  // SHIF/PAYE are remitted, not extra cost: remittance covers both sides.
  assert.equal(r.totalRemittance, 19308.35 + 2750 + 6000 + 6000 + 1500 + 1500);
  const capped = employerCost({ gross: 150000, headcount: 10 });
  assert.equal(capped.employerNssf, 6480);
  assert.equal(capped.monthlyCostAllStaff, capped.totalCost * 10);
  assert.throws(() => employerCost({ gross: 100000, headcount: 0 }));
});

test('KUCCPS weighted cluster points spec vectors', () => {
  assert.equal(kuccpsCluster({ r: 42, t: 66 }).clusterPoints, 39.799);
  assert.equal(kuccpsCluster({ r: 40, t: 67 }).clusterPoints, 39.133);
  assert.equal(kuccpsCluster({ r: 36, t: 58 }).clusterPoints, 34.542);
  assert.equal(kuccpsCluster({ r: 48, t: 84 }).clusterPoints, 48);
  // Same result from grades: A, A-, B+, B = 12+11+10+9 = 42.
  assert.equal(kuccpsCluster({ clusterGrades: ['A', 'A-', 'B+', 'B'], aggregate: 66 }).clusterPoints, 39.799);
  assert.throws(() => kuccpsCluster({ r: 49, t: 66 }));
  assert.throws(() => kuccpsCluster({ clusterGrades: ['A', 'B'], t: 66 }));
});

test('KCSE 7-subject aggregate: maths + best language + best five others', () => {
  const r = kcsePoints({
    mathematics: 'A', english: 'B+', kiswahili: 'A-',
    otherGrades: ['A', 'A-', 'B+', 'B', 'B-', 'C+'],
  });
  // 12 (maths) + 11 (Kiswahili beats English) + 12+11+10+9+8 = 73
  assert.equal(r.aggregate, 73);
  assert.equal(r.meanGrade, 'B+');
  assert.equal(r.languageCounted, 'Kiswahili');
  assert.equal(r.dropped.length, 1); // the C+ falls away
  const perfect = kcsePoints({
    mathematics: 'A', english: 'A', kiswahili: 'A',
    otherGrades: ['A', 'A', 'A', 'A', 'A'],
  });
  assert.equal(perfect.aggregate, 84);
  assert.equal(perfect.meanGrade, 'A');
  assert.throws(() => kcsePoints({ mathematics: 'A', english: 'B', otherGrades: ['A', 'B'] }));
  assert.throws(() => kcsePoints({ mathematics: 'Z', english: 'B', otherGrades: ['A', 'A', 'A', 'A', 'A'] }));
});

test('KCSE aggregate to mean grade ranges', () => {
  const cases = [[84, 'A'], [81, 'A'], [80, 'A-'], [74, 'A-'], [73, 'B+'], [67, 'B+'],
    [66, 'B'], [60, 'B'], [59, 'B-'], [53, 'B-'], [52, 'C+'], [46, 'C+'], [45, 'C'],
    [39, 'C'], [38, 'C-'], [32, 'C-'], [31, 'D+'], [25, 'D+'], [24, 'D'], [18, 'D'],
    [17, 'D-'], [11, 'D-'], [10, 'E'], [7, 'E']];
  for (const [aggregate, grade] of cases) assert.equal(kcseMeanGrade(aggregate), grade, `${aggregate}`);
});
