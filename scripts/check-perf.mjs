// Performance budget guardrails (perf4 P2-11). Run after `npm run build`.
// Budgets are deliberately a little above current measurements so the
// check catches regressions, not normal content growth.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';

const gz = (buf) => zlib.gzipSync(buf).length;
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
}
assert.ok(fs.existsSync('dist'), 'dist/ missing — run npm run build first');
const files = walk('dist');

// Shared CSS: one cached file for the whole site.
for (const f of files.filter((f) => f.endsWith('.css'))) {
  const size = gz(fs.readFileSync(f));
  assert.ok(size <= 9 * 1024, `${f} gzip ${size}B exceeds 9KB CSS budget`);
}

// Per-page HTML gzip budget; long data/summary pages are allowlisted
// because their tables are the content (SEO), rendered with
// content-visibility so first paint stays cheap.
const htmlAllow = new Set([
  'dist/finance/unemployment-benefits-by-state/index.html',
  'dist/converters/index.html',
]);
for (const f of files.filter((f) => f.endsWith('.html'))) {
  if (htmlAllow.has(f) || f.includes('/convert/')) continue;
  const size = gz(fs.readFileSync(f));
  assert.ok(size <= 14 * 1024, `${f} gzip ${size}B exceeds 14KB HTML budget`);
}
// Search page specifically: index is external JSON now.
const searchSize = gz(fs.readFileSync('dist/search/index.html'));
assert.ok(searchSize <= 7 * 1024, `search page gzip ${searchSize}B exceeds 7KB budget`);
assert.ok(fs.existsSync('dist/search-index.json'), 'dist/search-index.json missing');

// First-party JS per file (lazy chunks included; entry bundles are small).
for (const f of files.filter((f) => f.endsWith('.js'))) {
  const size = gz(fs.readFileSync(f));
  assert.ok(size <= 30 * 1024, `${f} gzip ${size}B exceeds 30KB JS budget`);
}

// Images must declare dimensions (CLS) — og/apple icons are not in-page.
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    assert.ok(/\bwidth=/.test(m[0]) && /\bheight=/.test(m[0]), `${f}: <img> without width/height: ${m[0]}`);
  }
  assert.ok(html.includes('og:image'), `${f}: missing og:image`);
}
console.log(`check-perf: OK (search HTML gzip ${searchSize}B)`);
