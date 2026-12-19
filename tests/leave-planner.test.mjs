import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HOLIDAYS_2027, findBridges, planWithinBudget } from '../src/lib/leave-planner.js';

test('holiday presets are valid 2027 dates, sorted, unique', () => {
  for (const [market, list] of Object.entries(HOLIDAYS_2027)) {
    const isos = list.map((h) => h[0]);
    assert.deepEqual(isos, [...isos].sort(), market);
    assert.equal(new Set(isos).size, isos.length, market);
    for (const iso of isos) assert.match(iso, /^2027-\d{2}-\d{2}$/);
  }
});

test('fixed statutory dates land on the right weekdays', () => {
  const dow = (iso) => new Date(iso + 'T00:00:00Z').getUTCDay();
  assert.equal(dow('2027-01-01'), 5); // Friday
  assert.equal(dow('2027-03-26'), 5); // Good Friday
  assert.equal(dow('2027-08-30'), 1); // PH National Heroes / UK summer bank holiday, Monday
  assert.equal(dow('2027-12-25'), 6); // Christmas Day, Saturday
});

test('PH: 9 leave days can buy 28 days off in 2027', () => {
  const bridges = findBridges(HOLIDAYS_2027.ph.map((h) => h[0]));
  const plan = planWithinBudget(bridges, 9);
  assert.equal(plan.leaveUsed, 9);
  assert.equal(plan.totalDaysOff, 28);
});

test('UK: Christmas substitute days give a free 4-day break', () => {
  const bridges = findBridges(HOLIDAYS_2027.uk.map((h) => h[0]));
  const xmas = bridges.find((b) => b.start === '2027-12-25' && b.leaveDays === 0);
  assert.ok(xmas);
  assert.equal(xmas.end, '2027-12-28');
  assert.equal(xmas.totalDays, 4);
});

test('ES: one leave day bridges Constitución to Inmaculada', () => {
  const bridges = findBridges(HOLIDAYS_2027.es.map((h) => h[0]));
  const puente = bridges.find((b) => b.start === '2027-12-04' && b.end === '2027-12-08');
  assert.ok(puente);
  assert.deepEqual(puente.leaveDates, ['2027-12-07']);
});

test('no bridge asks for leave outside 2027', () => {
  for (const list of Object.values(HOLIDAYS_2027)) {
    for (const b of findBridges(list.map((h) => h[0]))) {
      for (const d of b.leaveDates) assert.ok(d.startsWith('2027-'), d);
    }
  }
});

test('toggling a holiday off removes its bridges', () => {
  const without = HOLIDAYS_2027.uk.map((h) => h[0]).filter((d) => d !== '2027-08-30');
  const bridges = findBridges(without);
  assert.ok(!bridges.some((b) => b.holidays.includes('2027-08-30')));
});
