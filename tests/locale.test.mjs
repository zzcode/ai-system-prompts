import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectLocale, suggestedMarket, LOCALE_HUBS } from '../src/lib/locale.js';

test('browser language maps to its market', () => {
  assert.equal(detectLocale(['th-TH']), 'th');
  assert.equal(detectLocale(['es-MX']), 'es');
  assert.equal(detectLocale(['ar-SA']), 'ar');
  assert.equal(detectLocale(['tl-PH']), 'ph');
  assert.equal(detectLocale(['fil']), 'ph');
  assert.equal(detectLocale(['en-PH']), 'ph');
  assert.equal(detectLocale(['en-GB']), 'uk');
  assert.equal(detectLocale(['en-NG']), 'ng');
  assert.equal(detectLocale(['en-US']), 'us');
  assert.equal(detectLocale(['fr-FR']), 'us');
  assert.equal(detectLocale([]), 'us');
});

test('detection respects the browser priority order', () => {
  assert.equal(detectLocale(['fr-FR', 'es-ES']), 'es');
  assert.equal(detectLocale(['en-US', 'th-TH']), 'us');
  assert.equal(detectLocale(['th-TH', 'en-US']), 'th');
});

test('the home suggestion respects an explicit choice and ignores invalid preferences', () => {
  assert.equal(suggestedMarket(['en-GB']), 'uk');
  assert.equal(suggestedMarket(['th-TH'], 'us'), null);
  assert.equal(suggestedMarket(['es-MX'], 'ph'), 'ph');
  assert.equal(suggestedMarket(['en-KE'], 'constructor'), 'ke');
  assert.equal(suggestedMarket(['en-US']), null);
});

test('every locale has a hub', () => {
  assert.deepEqual(Object.keys(LOCALE_HUBS).sort(), ['ar', 'es', 'id', 'ke', 'ng', 'ph', 'th', 'uk', 'us', 'vi']);
});
