// Release self-check gate (上线自查门禁). Run after `npm run build`.
// Samples the homepage, all nine market hubs and one representative tool
// page per market, and fails the release on the exact classes of bug that
// previously reached users: mixed-language chrome/cards, nav overflow
// truncation, missing responsive guards, unlabelled/misplaced ads,
// broken internal links, bad schema/hreflang/canonical.
// Full-site coverage lives in audit:lang / audit:links / audit:seo /
// check:perf; `npm run check:release` runs the whole gate.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
if (!existsSync(dist)) { console.error('dist/ missing — run npm run build first'); process.exit(1); }

// path -> expected market / html lang
const samples = [
  ['/', 'us', 'en'],
  ['/ph/', 'ph', 'en-PH'], ['/th/', 'th', 'th'], ['/es/', 'es', 'es'],
  ['/ar/', 'ar', 'ar'], ['/uk/', 'uk', 'en-GB'], ['/ng/', 'ng', 'en-NG'],
  ['/ke/', 'ke', 'en-KE'], ['/id/', 'id', 'id'],
  // representative tool page per market
  ['/finance/escrow-analysis-checker/', 'us', 'en-US'],
  ['/ph/invoice-generator/', 'ph', 'en-PH'],
  ['/th/promptpay-qr/', 'th', 'th'],
  ['/es/convertir-numero-a-letra/', 'es', 'es'],
  ['/ar/tafqit/', 'ar', 'ar'],
  ['/uk/take-home-pay-calculator/', 'uk', 'en-GB'],
  ['/ng/paye-salary-calculator/', 'ng', 'en-NG'],
  ['/ke/net-pay-calculator/', 'ke', 'en-KE'],
  ['/id/kalkulator-gaji-bersih/', 'id', 'id'],
];
const adLabels = { us: 'Advertisement', ph: 'Advertisement', uk: 'Advertisement', ng: 'Advertisement', ke: 'Advertisement', th: 'โฆษณา', es: 'Publicidad', ar: 'إعلان', id: 'Iklan' };
const problems = [];
const rows = [];

const fileFor = (p) => join(dist, p, 'index.html');
const existsRoute = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean.startsWith('/') || clean.startsWith('//')) return true;
  if (/\.[a-z0-9]+$/i.test(clean)) return existsSync(join(dist, clean));
  return existsSync(join(dist, clean, 'index.html')) || existsSync(join(dist, clean + '.html'));
};

for (const [path, market, lang] of samples) {
  const f = fileFor(path);
  if (!existsSync(f)) { problems.push(`${path}: sample page missing from build`); continue; }
  const html = readFileSync(f, 'utf8');
  const before = problems.length;
  const check = (ok, msg) => { if (!ok) problems.push(`${path}: ${msg}`); };

  // 1. Language three-way consistency: html lang = nav market = switcher.
  check((html.match(/<html lang="([^"]+)"/) || [])[1] === lang, `html lang != ${lang}`);
  check((html.match(/data-nav-market="([^"]+)"/) || [])[1] === market, `nav market != ${market}`);
  check((html.match(/data-current-locale="([^"]+)"/) || [])[1] === market, `switcher locale != ${market}`);
  if (market === 'ar') check(/<html[^>]+dir="rtl"/.test(html), 'Arabic page missing dir=rtl');

  // 2. SEO basics: single H1, title, self canonical, hreflang present.
  check((html.match(/<h1[\s>]/g) || []).length === 1, 'H1 count != 1');
  check(/<title>[^<]{10,}<\/title>/.test(html), 'title missing/short');
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  check(canonical === 'https://www.kodatools.com' + (path === '/' ? '/' : path.slice(0, -1)), `canonical ${canonical} not self-referencing`);
  check((html.match(/hreflang=/g) || []).length >= 2, 'hreflang alternates missing');

  // 3. Schema: every JSON-LD block parses.
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { problems.push(`${path}: invalid JSON-LD`); }
  }
  check(html.includes('application/ld+json'), 'no JSON-LD schema');

  // 4. Responsive guards: viewport meta; no fixed pixel width > 480 inline.
  check(/name="viewport" content="width=device-width/.test(html), 'viewport meta missing');
  for (const m of html.matchAll(/style="[^"]*width:\s*(\d{3,})px/g)) {
    if (+m[1] > 480) problems.push(`${path}: inline fixed width ${m[1]}px risks mobile overflow`);
  }

  // 5. Ads: labelled in page language when present; never inside <form>.
  if (html.includes('adsbygoogle')) {
    check(html.includes(`>${adLabels[market]}<`), `ad label not "${adLabels[market]}"`);
    for (const form of html.matchAll(/<form[\s\S]*?<\/form>/g)) {
      check(!form[0].includes('adsbygoogle'), 'ad inside tool form');
    }
  }

  // 6. Internal links on the sample page all resolve.
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    if (!existsRoute(m[1])) problems.push(`${path}: broken internal link ${m[1]}`);
  }

  rows.push(`| ${path} | ${market} | ${problems.length === before ? '✅' : '❌'} |`);
}

// 7. Nav overflow guards must exist in the shipped CSS: search box keeps a
// minimum width, nav items collapse at breakpoints instead of truncating.
const cssFiles = readdirSync(join(dist, '_astro')).filter((n) => n.endsWith('.css'));
const css = cssFiles.map((n) => readFileSync(join(dist, '_astro', n), 'utf8')).join('\n');
if (!/\.header-search input\{[^}]*min-width:\s*176px/.test(css)) problems.push('CSS: search input min-width:176px guard missing (placeholder truncation risk)');
for (const bp of ['1180px', '1080px', '860px']) {
  if (!css.includes(`@media (width<=${bp})`)) problems.push(`CSS: nav collapse breakpoint ${bp} missing (nav overflow risk)`);
}

console.log('| 抽查页 | 市场 | 结果 |\n|---|---|---|');
console.log(rows.join('\n'));
if (problems.length) { console.error('\naudit:release FAILED\n' + problems.join('\n')); process.exit(1); }
console.log(`\naudit:release OK — ${samples.length} sampled pages (home + 9 hubs + 9 tools) pass the release gate`);
