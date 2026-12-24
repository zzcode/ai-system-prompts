// Phase 5 audit: internal-link depth, orphans, ad coverage and schema
// coverage for every sitemap URL. Run after `npm run build`.
// Rules (traffic + AdSense deepening, 2026-12-14):
//  - every sitemap page reachable from home within 2 clicks, no orphans
//  - every indexable content page carries >=1 compliant ad slot
//    (compliance pages excluded; slots live below tools, never inside)
//  - every sitemap page carries structured data
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
}
const routeOf = (f) => '/' + path.relative('dist', f)
  .replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');

const pages = new Map(walk('dist').filter((f) => f.endsWith('.html'))
  .map((f) => [routeOf(f), fs.readFileSync(f, 'utf8')]));
const sitemap = [...fs.readFileSync('dist/sitemap.xml', 'utf8')
  .matchAll(/<loc>https:\/\/www\.kodatools\.com([^<]*)<\/loc>/g)]
  .map((m) => m[1] || '/');

// Redirect hygiene (GSC "page with redirect" 12 pages, user ordered fix
// 2026-12-24): internal links must go straight to the final URL — never to
// a trailing-slash variant (308), a .html variant, a vercel.json redirect
// source, or the bare domain (308 to www).
const redirectSources = new Set(
  JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects.map((r) => r.source));
const redirectLinks = [];
for (const [route, html] of pages) {
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (href.startsWith('https://kodatools.com') || href.startsWith('http://')) {
      redirectLinks.push(`${route} -> ${href}`);
      continue;
    }
    if (!href.startsWith('/')) continue;
    const target = href.split(/[?#]/)[0];
    if ((target.length > 1 && target.endsWith('/')) || target.endsWith('.html')
        || redirectSources.has(target)) {
      redirectLinks.push(`${route} -> ${href}`);
    }
  }
}
assert.deepEqual(redirectLinks, [],
  `Internal links must not point at redirecting URLs:\n${redirectLinks.join('\n')}`);

const outLinks = new Map();
const inLinks = new Map([...pages.keys()].map((r) => [r, new Set()]));
for (const [route, html] of pages) {
  const links = new Set([...html.matchAll(/href="(\/[^"#?]*)[^"]*"/g)]
    .map((m) => m[1].replace(/\/$/, '') || '/'));
  outLinks.set(route, links);
  for (const link of links) {
    if (inLinks.has(link) && link !== route) inLinks.get(link).add(route);
  }
}
const depth = new Map([['/', 0]]);
let frontier = ['/'];
while (frontier.length) {
  const next = [];
  for (const route of frontier) {
    for (const link of outLinks.get(route) || []) {
      if (pages.has(link) && !depth.has(link)) {
        depth.set(link, depth.get(route) + 1);
        next.push(link);
      }
    }
  }
  frontier = next;
}

const noAdsExpected = new Set(['/about', '/contact', '/privacy-policy', '/terms']);
const problems = [];
for (const route of sitemap) {
  const html = pages.get(route);
  assert.ok(html, `Sitemap URL has no built page: ${route}`);
  if (route !== '/' && (inLinks.get(route)?.size || 0) === 0) {
    problems.push(`orphan (no internal links): ${route}`);
  }
  if ((depth.get(route) ?? 99) > 2) {
    problems.push(`depth ${depth.get(route) ?? 'unreachable'} > 2 clicks: ${route}`);
  }
  if (!noAdsExpected.has(route) && !(html.match(/data-ad-slot/g) || []).length) {
    problems.push(`no ad slot: ${route}`);
  }
  if (!html.includes('application/ld+json')) {
    problems.push(`no structured data: ${route}`);
  }
}
assert.deepEqual(problems, [], `Link/ad/schema audit failed:\n${problems.join('\n')}`);
console.log(`Link audit passed: ${sitemap.length} sitemap URLs, all within 2 clicks, no orphans, ad + schema coverage complete.`);
