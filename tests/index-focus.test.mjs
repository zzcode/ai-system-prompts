import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { noindexPages } from '../src/data/index-focus.js';

test('index recovery: core pages stay indexable, cut pages stay out of sitemap', () => {
  for (const core of ['/finance/loan-calculator','/construction/concrete-calculator','/health/bmi-calculator','/finance/tip-calculator','/finance/compound-interest-calculator','/vi','/vi/tinh-luong-gross-net','/tools/claude-5-6-request-checker','/uk/stamp-duty-calculator','/finance/unemployment-benefits/california'])
    assert.ok(!noindexPages.has(core), `core must stay indexable: ${core}`);
  assert.ok(noindexPages.size >= 100, 'contraction must be material');
  const sitemap = fs.readFileSync('src/data/sitemap-pages.js', 'utf8');
  assert.ok(sitemap.includes('noindexPages'), 'sitemap filters noindex pages');
});
