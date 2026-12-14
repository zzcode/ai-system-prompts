import test from 'node:test';
import assert from 'node:assert/strict';
import { jambAggregate, postUtmeNeeded, olevelPoints, rescalePoints, nigeriaPaye, payeTaxOnChargeable } from '../src/lib/ng-tools.js';

test('JAMB aggregate spec vectors (50/50)', () => {
  assert.equal(jambAggregate({ utme: 280, post: 68 }).aggregate, 69);
  assert.equal(jambAggregate({ utme: 250, post: 60 }).aggregate, 61.25);
  assert.equal(jambAggregate({ utme: 400, post: 100 }).aggregate, 100);
  assert.equal(jambAggregate({ utme: 0, post: 0 }).aggregate, 0);
  // Post-UTME maximum other than 100 scales proportionally.
  assert.equal(jambAggregate({ utme: 280, post: 136, postMax: 200 }).aggregate, 69);
  const r = jambAggregate({ utme: 280, post: 68 });
  assert.deepEqual([r.utmePart, r.postPart], [35, 34]);
});

test('JAMB aggregate weighted modes and validation', () => {
  // 50/40/10-style: UTME 280 -> 35, Post 68/100 -> 27.2, O'Level 8.5
  assert.equal(jambAggregate({ utme: 280, post: 68, wPost: 40, olevelPoints: 8.5 }).aggregate, 70.7);
  assert.throws(() => jambAggregate({ utme: 401, post: 50 }));
  assert.throws(() => jambAggregate({ utme: -1, post: 50 }));
  assert.throws(() => jambAggregate({ utme: 280, post: 101 }));
  assert.throws(() => jambAggregate({ utme: 280, post: 50, postMax: 0 }));
});

test('Post-UTME needed reverse vectors', () => {
  const r = postUtmeNeeded({ utme: 280, target: 70 });
  assert.equal(r.needed, 70); assert.equal(r.reachable, true);
  const hard = postUtmeNeeded({ utme: 200, target: 90 });
  assert.equal(hard.needed, 130); assert.equal(hard.reachable, false);
  const done = postUtmeNeeded({ utme: 320, target: 35 });
  assert.equal(done.alreadyReached, true); assert.equal(done.needed, 0);
});

test("O'Level points scales and rescaling", () => {
  assert.equal(olevelPoints(['A1', 'A1', 'A1', 'A1', 'A1'], 'scale20').total, 20);
  assert.equal(olevelPoints(['A1', 'B2', 'B3', 'C4', 'C5'], 'scale20').total, 16);
  assert.equal(olevelPoints(['A1', 'B2', 'B3', 'C4', 'C5'], 'scale40').total, 30);
  assert.equal(rescalePoints(34, 40, 10), 8.5);
  assert.throws(() => olevelPoints(['A1', 'B2'], 'scale20'));
  assert.throws(() => olevelPoints(['A1', 'B2', 'B3', 'C4', 'Z9'], 'scale20'));
});

test('PAYE bands: first 800k tax-free, then 15/18/21/23/25', () => {
  assert.equal(payeTaxOnChargeable(800000).tax, 0);
  assert.equal(payeTaxOnChargeable(3000000).tax, 330000);
  assert.equal(payeTaxOnChargeable(12000000).tax, 1950000);
  assert.equal(payeTaxOnChargeable(25000000).tax, 4680000);
  assert.equal(payeTaxOnChargeable(50000000).tax, 10430000);
  assert.equal(payeTaxOnChargeable(60000000).tax, 12930000);
});

test('PAYE worked example: 500k gross, BHT 400k, rent 2.5m', () => {
  const r = nigeriaPaye({ grossMonthly: 500000, pensionableMonthly: 400000, basicMonthly: 250000, annualRent: 2500000 });
  assert.equal(r.pensionMonthly, 32000);
  assert.equal(r.rentRelief, 500000); // 20% of 2.5m, at the cap
  assert.equal(r.chargeable, 5116000);
  assert.equal(r.annualTax, 710880);
  assert.equal(r.taxMonthly, 59240);
  assert.equal(r.netMonthly, 408760);
});

test('PAYE: minimum wage exempt, NHF toggle, rent relief cap', () => {
  const min = nigeriaPaye({ grossMonthly: 70000, pensionableMonthly: 70000, basicMonthly: 70000 });
  assert.equal(min.exempt, true); assert.equal(min.annualTax, 0);
  const withNhf = nigeriaPaye({ grossMonthly: 500000, pensionableMonthly: 400000, basicMonthly: 250000, annualRent: 2500000, nhf: true });
  assert.equal(withNhf.nhfMonthly, 6250);
  assert.equal(withNhf.annualTax, 697380);
  assert.equal(nigeriaPaye({ grossMonthly: 1000000, annualRent: 10000000 }).rentRelief, 500000);
  assert.throws(() => nigeriaPaye({ grossMonthly: -1 }));
});
