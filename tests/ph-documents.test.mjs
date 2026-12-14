import test from 'node:test';
import assert from 'node:assert/strict';
import { computeTotals, computePayslip, VAT_RATE } from '../src/lib/ph-documents.js';

const close = (a, b) => assert.ok(Math.abs(a - b) < 0.005, `${a} != ${b}`);

test('VAT exclusive adds 12% after discount', () => {
  const t = computeTotals([{ desc: 'Service', qty: 2, price: 5000 }], { discount: 1000, vatMode: 'exclusive' });
  close(t.subtotal, 10000); close(t.net, 9000); close(t.vat, 1080); close(t.total, 10080);
});
test('VAT inclusive backs out 12/112 portion', () => {
  const t = computeTotals([{ desc: 'Goods', qty: 1, price: 11200 }], { vatMode: 'inclusive' });
  close(t.vat, 1200); close(t.net, 10000); close(t.total, 11200);
});
test('no VAT and empty items are safe', () => {
  const t = computeTotals([], { vatMode: 'none' });
  close(t.total, 0); assert.equal(t.rows.length, 0);
  const t2 = computeTotals([{ desc: '', qty: 0, price: 0 }], {});
  assert.equal(t2.rows.length, 0);
});
test('negative and oversized inputs are clamped', () => {
  const t = computeTotals([{ desc: 'X', qty: -3, price: -100 }], { discount: 99999, vatMode: 'exclusive' });
  close(t.subtotal, 0); close(t.discount, 0); close(t.total, 0);
  const big = computeTotals([{ desc: 'Y', qty: 1000000, price: 1000000 }], { vatMode: 'exclusive' });
  assert.ok(Number.isFinite(big.total));
});
test('discount cannot exceed subtotal', () => {
  const t = computeTotals([{ desc: 'A', qty: 1, price: 500 }], { discount: 800, vatMode: 'exclusive' });
  close(t.discount, 500); close(t.total, 0);
});
test('payslip sums earnings and deductions', () => {
  const p = computePayslip(
    [['Basic', 30000], ['Allowance', 2000], ['OT', 1500]],
    [['SSS', 1350], ['PhilHealth', 750], ['Pag-IBIG', 200], ['Tax', 1200]]);
  close(p.gross, 33500); close(p.totalDeduct, 3500); close(p.net, 30000);
});
test('payslip clamps negatives, net can go negative only via real deductions', () => {
  const p = computePayslip([['Basic', -100]], [['SSS', 500]]);
  close(p.gross, 0); close(p.net, -500);
});
test('VAT rate is the Philippine standard 12%', () => assert.equal(VAT_RATE, 0.12));
