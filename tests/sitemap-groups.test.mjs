import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { indexablePages, sitemapGroups, groupedPages, sitemapGroupOf } from '../src/data/sitemap-pages.js';
import { noindexPages } from '../src/data/index-focus.js';

// Per-market sitemaps (2026-12-25) partition the main sitemap exactly:
// union = main set, no duplicates, no noindex page in any group.
test('grouped sitemaps partition the main sitemap', () => {
  const main = indexablePages.map((p) => p.url);
  assert.equal(new Set(main).size, main.length, 'main sitemap has duplicate URLs');
  const seen = [];
  for (const group of sitemapGroups) {
    const pages = groupedPages(group);
    assert.ok(pages.length > 0, `empty sitemap group: ${group}`);
    for (const p of pages) {
      assert.equal(sitemapGroupOf(p.url), group, `${p.url} in wrong group ${group}`);
      assert.ok(!noindexPages.has(p.url), `noindex page in sitemap-${group}: ${p.url}`);
      seen.push(p.url);
    }
  }
  assert.equal(seen.length, main.length, 'group counts must sum to the main sitemap');
  assert.deepEqual(new Set(seen), new Set(main), 'group union must equal the main sitemap');
  // Core seed pages land in their market groups.
  assert.equal(sitemapGroupOf('/ph/13th-month-pay-calculator'), 'ph');
  assert.equal(sitemapGroupOf('/id/kalkulator-thr'), 'id');
  assert.equal(sitemapGroupOf('/finance/escrow-analysis-checker'), 'us');
  assert.equal(sitemapGroupOf('/tools/claude-5-6-request-checker'), 'us');
  assert.equal(sitemapGroupOf('/'), 'us');
  const robots = fs.readFileSync('public/robots.txt', 'utf8');
  assert.ok(robots.includes('Sitemap: https://www.kodatools.com/sitemap.xml'), 'robots keeps main sitemap');
  for (const group of sitemapGroups)
    assert.ok(robots.includes(`Sitemap: https://www.kodatools.com/sitemap-${group}.xml`), `robots missing sitemap-${group}.xml`);
});
