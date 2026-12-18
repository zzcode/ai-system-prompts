import test from 'node:test';
import assert from 'node:assert/strict';
import { yearEndTaxAdjustment } from '../src/lib/ph-payroll.js';
import { hitungThr, masaKerjaBulanPenuh, HARI_RAYA_THR } from '../src/lib/id-tools.js';

// PH year-end annualization. Worked example cross-checked against the
// TRAIN table: PHP 50,000/mo all year, contributions PHP 3,200/mo
// (SSS 1,750 + PhilHealth 1,250 + Pag-IBIG 200), 13th month PHP 50,000
// fully inside the PHP 90,000 exemption.
test('PH annualization: 50k salary, tax due 54,820', () => {
  const r = yearEndTaxAdjustment({ monthlySalary: 50000, taxWithheldJanNov: 60820 });
  assert.equal(r.contributionsMonthly, 3200);
  assert.equal(r.taxable, 561600);
  assert.equal(r.taxDue, 54820);
  assert.equal(r.refund, 6000);
  assert.equal(r.decemberWithholding, 0);
});
test('PH annualization: shortfall withheld in December', () => {
  const r = yearEndTaxAdjustment({ monthlySalary: 50000, taxWithheldJanNov: 40000 });
  assert.equal(r.decemberWithholding, 14820);
  assert.equal(r.refund, 0);
});
test('PH annualization: bonus above 90k cap is taxable', () => {
  const r = yearEndTaxAdjustment({ monthlySalary: 100000, thirteenthAndBonuses: 150000, taxWithheldJanNov: 0 });
  assert.equal(r.bonusTaxable, 60000);
  assert.ok(r.taxDue > 0);
});
test('PH annualization: low salary owes no tax, withheld comes back', () => {
  const r = yearEndTaxAdjustment({ monthlySalary: 15000, taxWithheldJanNov: 1200 });
  assert.equal(r.taxDue, 0);
  assert.equal(r.refund, 1200);
});
test('PH annualization: default withheld is an estimate over months-1', () => {
  const r = yearEndTaxAdjustment({ monthlySalary: 50000 });
  assert.equal(r.withheldEstimated, true);
  assert.ok(r.withheldJanNov > 0);
  // Full-year steady salary: December withholding is about one month.
  assert.ok(r.decemberWithholding > 4000 && r.decemberWithholding < 5000);
});

// ID THR (Permenaker 6/2016).
test('THR: 12+ months = one month wage, H-7 deadline', () => {
  const r = hitungThr({ gajiPokok: 6000000, masaKerjaBulan: 24, tanggalHariRaya: '2027-03-10' });
  assert.equal(r.thr, 6000000);
  assert.equal(r.batasBayar, '2027-03-03');
});
test('THR: pro-rated under 12 months, fixed allowance counts', () => {
  const r = hitungThr({ gajiPokok: 7000000, tunjanganTetap: 1000000, masaKerjaBulan: 6, tanggalHariRaya: '2027-03-10' });
  assert.equal(r.upahSebulan, 8000000);
  assert.equal(r.thr, 4000000);
  // TER A: 8jt -> 1.5% (120k), 12jt -> 4% (480k), extra tax 360k.
  assert.equal(r.tambahanPajak, 360000);
  assert.equal(r.thrBersih, 3640000);
});
test('THR: under one month not yet entitled', () => {
  const r = hitungThr({ gajiPokok: 6000000, masaKerjaBulan: 0 });
  assert.equal(r.berhak, false);
  assert.equal(r.thr, 0);
});
test('THR: full months of service to the holiday', () => {
  assert.equal(masaKerjaBulanPenuh('2026-09-10', '2027-03-10'), 6);
  assert.equal(masaKerjaBulanPenuh('2026-09-10', '2027-03-09'), 5);
  assert.equal(masaKerjaBulanPenuh('2027-03-01', '2027-03-10'), 0);
});
test('THR: holiday list has Natal 2026 and Idulfitri 2027', () => {
  assert.ok(HARI_RAYA_THR.some((h) => h.tanggal === '2026-12-25'));
  assert.ok(HARI_RAYA_THR.some((h) => h.tanggal === '2027-03-10'));
});
