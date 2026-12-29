import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// 2026-12-29 stock strengthening: January 2027 new-claim maximums and
// Form 1099-G tax section on the unemployment guide + by-state page.
// Figures locked to official releases: NJ DOL 2026-12-21 ($905->$937),
// Michigan LEO 2026-12-09 ($530->$614, dependent $19.33->$26),
// Alaska DOL 2026-11-30 ($370->$470 from Jan 3, dependent $24->$72).
// Hawaii $905 was only secondary-sourced (official page 404) and must
// not be published as confirmed.
const read = (p) => fs.readFileSync(p, 'utf8');
const guide = read('src/pages/guides/how-much-unemployment-will-i-get.astro');
const byState = read('src/pages/finance/unemployment-benefits-by-state.astro');

test('january 2027 maximums match official releases on both pages', () => {
  for (const s of ['$905', '$937', '$530', '$614', '$370', '$470', 'January 3, 2027'])
    assert.ok(guide.includes(s) && byState.includes(s), `missing ${s}`);
  for (const s of ['$19.33', '$26 per dependent', '$24 to $72', '$319', '$16,000',
    'https://www.nj.gov/labor/lwdhome/press/2026/20261221_benefit_rates.shtml',
    'https://www.michigan.gov/leo/news/2026/12/09/maximum-weekly-unemployment-benefit-rate-increases-to-$614-on-jan-1-2027',
    'October–December 2025 through July–September 2026'])
    assert.ok(guide.includes(s), `guide missing ${s}`);
  assert.ok(!guide.includes('$905 a week in Hawaii') && !guide.includes('Hawaii:'),
    'unconfirmed Hawaii figure must not be published');
});

test('1099-G section: boxes, due date, withholding, worked example arithmetic', () => {
  for (const s of ['Form 1099-G', 'Schedule 1 (Form 1040), line 7', 'Form 1040, line 25b',
    'February 1, 2027', 'January 31 is a Sunday', 'Form W-4V', 'January 15, 2027'])
    assert.ok(guide.includes(s), `guide missing ${s}`);
  // $400 x 20 weeks = $8,000 Box 1; 10% withheld = $800; 12% tax = $960; gap $160.
  assert.equal(400 * 20, 8000);
  assert.equal(8000 * 0.10, 800);
  assert.equal(8000 * 0.12 - 800, 160);
  for (const s of ['$8,000 in Box 1', 'Box 4 shows $800', '$960', '$160'])
    assert.ok(guide.includes(s), `guide missing ${s}`);
});

test('FAQ schema questions match visible details', () => {
  for (const q of ['Do unemployment maximums change in January 2027?',
    'How is Form 1099-G reported for unemployment?']) {
    assert.equal(guide.split(q).length - 1, 2, `${q} must appear in schema and visible FAQ`);
  }
  assert.ok(guide.includes('Checked December 29, 2026'));
  assert.ok(byState.includes('/guides/how-much-unemployment-will-i-get'));
});
