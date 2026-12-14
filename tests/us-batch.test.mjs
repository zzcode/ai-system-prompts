import test from 'node:test';
import assert from 'node:assert/strict';
import { unemploymentStatePages } from '../src/data/unemployment-state-pages.js';
import { postHoleEstimate, paintEstimate, concreteBagCount } from '../src/lib/materials.js';

test('US unemployment detailed pages cover all fifty states plus D.C.', () => {
  assert.equal(unemploymentStatePages.length, 51);
  assert.equal(new Set(unemploymentStatePages.map(s => s.slug)).size, 51);
  const bySlug = Object.fromEntries(unemploymentStatePages.map(s => [s.slug, s]));
  assert.equal(bySlug.texas.max, 619);
  assert.equal(bySlug.new_york, undefined);
  assert.equal(bySlug['new-york'].max, 869);
  assert.equal(bySlug.florida.weeksTitle, '12 Weeks');
  assert.equal(bySlug.ohio.max, 624);
  assert.match(bySlug.ohio.maxLabel, /842/);
  assert.doesNotMatch(bySlug.ohio.maxLabel, /757/);
  assert.equal(bySlug.michigan.max, 530);
  assert.match(bySlug.michigan.dependents, /19\.33/);
  for (const s of unemploymentStatePages) {
    assert.match(s.apply, /^https:\/\//);
    assert.ok(s.formula.length > 40, s.slug);
    assert.ok(s.example.length > 20, s.slug);
  }
});

test('fence post guide example matches material functions', () => {
  const r = postHoleEstimate(10, 24, 3.5, 1, 10, 0);
  assert.ok(Math.abs(r.perHole - 0.92) < 0.01);
  assert.ok(Math.abs(r.cubicFeet - 1.01) < 0.01);
  assert.equal(concreteBagCount(r.cubicFeet, 0.60), 2);
  const ten = postHoleEstimate(10, 24, 3.5, 10, 10, 0);
  assert.equal(concreteBagCount(ten.cubicFeet, 0.60), 17);
});

test('12x12 paint guide example matches material functions', () => {
  const walls = paintEstimate(12, 12, 8, 2, 1, 2, 20, 15, 350, 0);
  assert.equal(walls.net, 334);
  assert.ok(Math.abs(walls.gallons - 1.91) < 0.01);
  assert.equal(walls.purchase, 2);
  const ceiling = paintEstimate(12, 12, 8, 2, 1, 2, 20, 15, 350, 1);
  assert.ok(Math.abs(ceiling.gallons - 2.73) < 0.01);
  assert.equal(ceiling.purchase, 3);
});
