import test from 'node:test';
import assert from 'node:assert/strict';
import { sdlt } from '../src/lib/uk-tools.js';
import { itpEspana } from '../src/lib/es-tools.js';
import { rettSaudi } from '../src/lib/ar-tools.js';

// UK SDLT, GOV.UK example: £295,000 home mover = £4,750.
test('SDLT home mover bands', () => {
  assert.equal(sdlt({ price: 295000 }).tax, 4750);
  assert.equal(sdlt({ price: 125000 }).tax, 0);
  assert.equal(sdlt({ price: 250000 }).tax, 2500);
  assert.equal(sdlt({ price: 600000 }).tax, 20000);
});
test('SDLT first-time relief and cliff edge', () => {
  assert.equal(sdlt({ price: 295000, buyer: 'first' }).tax, 0);
  assert.equal(sdlt({ price: 450000, buyer: 'first' }).tax, 7500);
  assert.equal(sdlt({ price: 500000, buyer: 'first' }).tax, 10000);
  const cliff = sdlt({ price: 500001, buyer: 'first' });
  assert.equal(cliff.tax, 15000);
  assert.equal(cliff.reliefLost, true);
});
test('SDLT surcharges', () => {
  assert.equal(sdlt({ price: 300000, buyer: 'additional' }).tax, 20000);
  assert.equal(sdlt({ price: 295000, nonResident: true }).tax, 4750 + 5900);
});

// Spain ITP 2026 general rates.
test('ITP flat, scale and whole-value modes', () => {
  assert.equal(itpEspana({ price: 200000, region: 'madrid' }).tax, 12000);
  assert.equal(itpEspana({ price: 200000, region: 'cataluna' }).tax, 20000);
  assert.equal(itpEspana({ price: 700000, region: 'cataluna' }).tax, 71000);
  assert.equal(itpEspana({ price: 400000, region: 'asturias' }).tax, 36000);
  assert.equal(itpEspana({ price: 1200000, region: 'valencia' }).tax, 132000);
});
test('ITP base is max of price and reference value', () => {
  const r = itpEspana({ price: 150000, referenceValue: 180000, region: 'andalucia' });
  assert.equal(r.base, 180000);
  assert.equal(Math.round(r.tax), 12600);
});

// Saudi RETT 5%, state bears first SAR 1m for citizen first home.
test('RETT taxable, first home and exempt', () => {
  assert.equal(rettSaudi({ value: 1000000 }).tax, 50000);
  assert.equal(rettSaudi({ value: 1000000, firstHomeCitizen: true }).tax, 0);
  const r = rettSaudi({ value: 1200000, firstHomeCitizen: true });
  assert.equal(r.tax, 10000);
  assert.equal(r.stateBears, 50000);
  assert.equal(rettSaudi({ value: 2000000, exempt: true }).tax, 0);
});
