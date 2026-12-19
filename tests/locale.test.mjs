import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectLocale, autoRedirectTarget, LOCALE_HUBS } from '../src/lib/locale.js';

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

test('auto jump only on first homepage visit', () => {
  assert.equal(autoRedirectTarget({ pathname: '/', languageTags: ['th-TH'] }), '/th');
  assert.equal(autoRedirectTarget({ pathname: '/', languageTags: ['en-GB'] }), '/uk');
  assert.equal(autoRedirectTarget({ pathname: '/', languageTags: ['en-US'] }), null);
  // Inner pages never redirect: shared links and SEO stay intact.
  assert.equal(autoRedirectTarget({ pathname: '/ph/invoice-generator', languageTags: ['th-TH'] }), null);
  assert.equal(autoRedirectTarget({ pathname: '/finance', languageTags: ['es-MX'] }), null);
});

test('manual preference outranks browser language, no more auto jumps', () => {
  assert.equal(
    autoRedirectTarget({ pathname: '/', languageTags: ['th-TH'], preference: 'us' }),
    null,
  );
  assert.equal(
    autoRedirectTarget({ pathname: '/', languageTags: ['es-MX'], preference: 'ph' }),
    null,
  );
  // The one automatic match does not repeat (no homepage trap).
  assert.equal(
    autoRedirectTarget({ pathname: '/', languageTags: ['th-TH'], autoDone: true }),
    null,
  );
});

test('every locale has a hub', () => {
  assert.deepEqual(Object.keys(LOCALE_HUBS).sort(), ['ar', 'es', 'id', 'ke', 'ng', 'ph', 'th', 'uk', 'us', 'vi']);
});
