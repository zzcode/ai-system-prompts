import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { noTaxOnOvertime, overtimePremiumEstimate } from '../src/lib/us-tax.js';
import { indexablePages } from '../src/data/sitemap-pages.js';
import { reviewedPages } from '../src/data/search-focus.js';

// 2027-01-02: US no tax on overtime calculator 2026. Rules locked to IRS
// FS-2026-13 (Aug 2026) and final 2026 Schedule 1-A Part III lines 16-27:
// cap $12,500 / $25,000 MFJ (line 21), MAGI phase-out $100 per full $1,000
// over $150,000 / $300,000 (lines 24-26, excess/1000 rounded down).
const read = (p) => fs.readFileSync(p, 'utf8');
const page = read('src/pages/finance/no-tax-on-overtime-calculator.astro');

test('locked worked examples match Schedule 1-A arithmetic', () => {
  // Code TT $30,000 single MAGI $100,000 -> capped at $12,500.
  let r = noTaxOnOvertime({ qualifiedOvertime: 30000, filing: 'single', magi: 100000 });
  assert.equal(r.capped, 12500); assert.equal(r.phaseOut, 0); assert.equal(r.deduction, 12500);
  // MFJ total $30,000 MAGI $320,000 -> line 21 $25,000, excess $20,000 -> -$2,000 -> $23,000.
  r = noTaxOnOvertime({ qualifiedOvertime: 30000, filing: 'joint', magi: 320000 });
  assert.equal(r.capped, 25000); assert.equal(r.excess, 20000);
  assert.equal(r.phaseOutSteps, 20); assert.equal(r.phaseOut, 2000); assert.equal(r.deduction, 23000);
  // Single MAGI $150,900: excess $900 -> line 25 = 0, no reduction.
  r = noTaxOnOvertime({ qualifiedOvertime: 8000, filing: 'single', magi: 150900 });
  assert.equal(r.phaseOutSteps, 0); assert.equal(r.phaseOut, 0); assert.equal(r.deduction, 8000);
  // Single MAGI $275,000 -> reduction $12,500 wipes the deduction out.
  r = noTaxOnOvertime({ qualifiedOvertime: 30000, filing: 'single', magi: 275000 });
  assert.equal(r.phaseOut, 12500); assert.equal(r.deduction, 0);
});

test('boundaries: under cap, at threshold, tax saved, junk input', () => {
  assert.equal(noTaxOnOvertime({ qualifiedOvertime: 6400, magi: 85000, marginalRate: 0.22 }).deduction, 6400);
  assert.equal(noTaxOnOvertime({ qualifiedOvertime: 6400, magi: 85000, marginalRate: 0.22 }).taxSaved, 1408);
  assert.equal(noTaxOnOvertime({ qualifiedOvertime: 5000, magi: 150000 }).phaseOut, 0);
  assert.equal(noTaxOnOvertime({ qualifiedOvertime: 5000, filing: 'joint', magi: 300999 }).phaseOut, 0);
  assert.equal(noTaxOnOvertime({ qualifiedOvertime: -100, magi: NaN }).deduction, 0);
  // Hours estimate: $30 x 200 overtime hours x 0.5 = $3,000 premium.
  assert.equal(overtimePremiumEstimate({ hourlyRate: 30, overtimeHours: 200 }), 3000);
  assert.equal(overtimePremiumEstimate({ hourlyRate: -30, overtimeHours: 200 }), 0);
});

test('page carries official sources, checked date and eligibility limits', () => {
  for (const s of ['https://www.irs.gov/pub/taxpros/fs-2026-13.pdf',
    'https://www.irs.gov/pub/irs-pdf/f1040s1a.pdf',
    'checked January 2, 2027', 'code TT', 'box 12', '1099-MISC box 14', '1099-NEC box 1d',
    'line 13a', 'Step 4(b)', 'Form W-2c', 'must file jointly',
    'Social Security number', '2025 through 2028',
    'Fair Labor Standards Act', 'state daily-overtime law'])
    assert.ok(page.includes(s), `page missing ${s}`);
  // FAQ schema and visible FAQ share one array, so they cannot drift.
  assert.ok(page.includes('faq.map(([q, a])'));
  assert.equal((page.match(/details class="faq-item"/g) || []).length, 1);
});

test('registration: sitemap, reviewed date, index, nav, policy list, cluster links', () => {
  assert.ok(indexablePages.some((p) => p.url === '/finance/no-tax-on-overtime-calculator'));
  assert.equal(reviewedPages['/finance/no-tax-on-overtime-calculator'], '2027-01-02');
  assert.ok(read('src/data/site-index.js').includes("href: '/finance/no-tax-on-overtime-calculator'"));
  assert.ok(read('src/lib/market-nav.js').includes("href: '/finance/no-tax-on-overtime-calculator'"));
  assert.ok(read('scripts/audit-seo.mjs').includes("'/finance/no-tax-on-overtime-calculator'"));
  assert.ok(read('src/pages/finance/index.astro').includes("'no-tax-on-overtime-calculator'"));
  // Inbound from the US tax cluster, outbound back to it.
  for (const p of ['src/pages/finance/quarterly-estimated-tax-calculator.astro',
    'src/pages/finance/gig-driver-tax-calculator.astro',
    'src/pages/finance/unemployment-benefits-by-state.astro'])
    assert.ok(read(p).includes('/finance/no-tax-on-overtime-calculator'), `${p} lacks inbound link`);
  for (const href of ['/finance/quarterly-estimated-tax-calculator',
    '/finance/gig-driver-tax-calculator', '/finance/unemployment-benefits-by-state'])
    assert.ok(page.includes(`href="${href}"`), `page lacks outbound ${href}`);
});
