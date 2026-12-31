// Manual external-link health check (not part of check:release; needs network).
// Usage: npm run build && npm run audit:external-links
// Reports links whose first response is 404/410 (broken) or 3xx (redirect),
// with the pages linking to them. 403/429/timeouts are listed as unverified:
// many government sites block bots while serving real visitors fine.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
if (!fs.existsSync(dist)) { console.error('dist/ missing — run npm run build first'); process.exit(2); }

function walk(d) {
  const out = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const links = new Map(); // url -> Set of pages
for (const f of walk(dist)) {
  const html = fs.readFileSync(f, 'utf8');
  const page = '/' + path.relative(dist, f).replace(/index\.html$/, '').replace(/\.html$/, '');
  for (const m of html.matchAll(/<a\s[^>]*href="([^"]+)"/gi)) {
    const href = m[1].replace(/&amp;/g, '&');
    if (!/^https?:\/\//i.test(href)) continue;
    let u; try { u = new URL(href); } catch { continue; }
    if (u.hostname === 'kodatools.com' || u.hostname === 'www.kodatools.com') continue;
    if (!links.has(href)) links.set(href, new Set());
    links.get(href).add(page);
  }
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
async function check(url) {
  try {
    const r = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(25000), headers: { 'user-agent': UA, range: 'bytes=0-2047' } });
    await r.body?.cancel().catch(() => {});
    return { status: r.status, location: r.headers.get('location') || '' };
  } catch { return { status: 0, location: '' }; }
}

const urls = [...links.keys()];
const results = new Array(urls.length);
let next = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (next < urls.length) { const i = next++; results[i] = await check(urls[i]); }
}));

const broken = [], redirects = [], unverified = [];
results.forEach((r, i) => {
  const entry = { url: urls[i], pages: [...links.get(urls[i])], ...r };
  if (r.status === 404 || r.status === 410) broken.push(entry);
  else if (r.status >= 300 && r.status < 400) redirects.push(entry);
  else if (r.status === 0 || r.status === 403 || r.status === 429) unverified.push(entry);
});
console.log(`external links: ${urls.length} unique`);
for (const b of broken) console.log(`BROKEN ${b.status} ${b.url} <- ${b.pages.join(', ')}`);
for (const r of redirects) console.log(`REDIRECT ${r.status} ${r.url} -> ${r.location} <- ${r.pages.join(', ')}`);
console.log(`unverified (403/429/timeout, likely bot-blocked): ${unverified.length}`);
process.exit(broken.length ? 1 : 0);
