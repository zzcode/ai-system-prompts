// Release self-check gate (上线自查门禁). Run after `npm run build`.
// Samples the homepage, all ten market hubs and one representative tool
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
  ['/ke/', 'ke', 'en-KE'], ['/id/', 'id', 'id'], ['/vi/', 'vi', 'vi'],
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
  ['/vi/tinh-thue-ho-kinh-doanh/', 'vi', 'vi'],
];
const adLabels = { us: 'Advertisement', ph: 'Advertisement', uk: 'Advertisement', ng: 'Advertisement', ke: 'Advertisement', th: 'โฆษณา', es: 'Publicidad', ar: 'إعلان', id: 'Iklan', vi: 'Quảng cáo' };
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
// Astro inlines small component styles in the generated document.
const homeStyles = [...readFileSync(fileFor('/'), 'utf8').matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)]
  .map(m => m[1]).join('\n');
if (!/\.header-search input\{[^}]*min-width:\s*176px/.test(css)) problems.push('CSS: search input min-width:176px guard missing (placeholder truncation risk)');
for (const bp of ['1180px', '1080px', '860px']) {
  if (!css.includes(`@media (width<=${bp})`)) problems.push(`CSS: nav collapse breakpoint ${bp} missing (nav overflow risk)`);
}

// 8. Check the actual brand palette, including the finder background.
// Read both modes from CSS, so a palette change cannot silently leave
// this test checking hard-coded colours from an older design.
const srcCss = readFileSync('src/styles/global.css', 'utf8');
const lum = (hex) => {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
};
const contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const markets = ['us', 'ph', 'th', 'es', 'ar', 'uk', 'ng', 'ke', 'id', 'vi'];
const paletteBlocks = [...srcCss.matchAll(/:root\s*\{([^{}]+)\}/g)].filter(m => m[1].includes('--primary-soft:'));
if (paletteBlocks.length !== 2) problems.push('CSS: expected light and dark palettes');
const contrastRows = [];
const tokens = block => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[a-f0-9]{6})\s*;/gi)].map(m => [m[1],m[2]]));
const base = tokens(paletteBlocks[0]?.[1] || '');
for (const [index, block] of paletteBlocks.entries()) {
  const mode = index ? 'dark' : 'light';
  const palette = tokens(block[1]);
  const scope = srcCss.slice(block.index, paletteBlocks[index + 1]?.index);
  for (const market of markets) {
    const section = scope.split('body[data-market="' + market + '"] {')[1]?.split('}')[0];
    const local = tokens(section || '');
    const pairs = [
      ['market/bg', local.market, palette.bg],
      ['text/market-soft', palette.text, local['market-soft']],
      ['title/finder', palette.text, palette['primary-soft']],
      ['intro/finder', palette['text-secondary'], palette['primary-soft']],
      ['links/finder', palette.primary, palette['primary-soft']],
      ['label/button', palette['on-primary'], palette.primary],
      ['white/action', '#ffffff', base.action],
      ['muted/bg', palette['text-muted'], palette.bg],
      ['muted/surface', palette['text-muted'], palette.surface],
      ['results', palette['primary-dark'], palette['primary-soft']],
    ];
    const ratios = pairs.map(([name, fg, bg]) => {
      if (!fg || !bg) { problems.push(`CSS: missing ${mode}/${market} token for ${name}`); return 0; }
      const ratio = contrast(fg, bg);
      if (ratio < 4.5) problems.push(`contrast ${mode}/${market} ${name} ${ratio.toFixed(2)}:1 < 4.5:1`);
      return ratio;
    });
    contrastRows.push(`| ${market} | ${mode} | ${Math.min(...ratios).toFixed(2)}:1 |`);
  }
}
if (!/\.finder[^{}]*\{[^}]*background:var\(--primary-soft\)/.test(css + homeStyles)) problems.push('CSS: missing finder background');
// No undefined CSS variables anywhere in src (undefined var = invalid
// declaration silently dropped, the same failure class as the hero bug).
const definedVars = new Set([...srcCss.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
for (const file of walk('src')) {
  if (!/\.(astro|css|js|ts)$/.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/var\((--[\w-]+)(?=[,)])/g)) {
    if (!definedVars.has(m[1])) problems.push(`${file}: var(${m[1]}) is never defined in global.css`);
  }
}
// 9. Global: no duplicate element ids on any built page; hreflang
// alternates must be reciprocal (2026-12-16 Ahrefs: 27 URLs missing
// return-tag — ke/id hubs lacked the full alternate set and tool pages
// pointed x-default at their market hub, which cannot link back).
let builtPages = 0;
const alternatesByCanonical = new Map();
for (const file of walk(dist).filter((f) => f.endsWith('index.html'))) {
  builtPages++;
  const html = readFileSync(file, 'utf8');
  const seen = new Set();
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
    if (seen.has(m[1])) problems.push(`${file}: duplicate id "${m[1]}"`);
    seen.add(m[1]);
  }
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (canonical) {
    const norm = (u) => u.replace(/\/+$/, '') || 'https://www.kodatools.com';
    alternatesByCanonical.set(norm(canonical),
      [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
        .map((m) => [m[1], norm(m[2])]));
  }
}
for (const [url, alternates] of alternatesByCanonical) {
  for (const [hreflang, href] of alternates) {
    const back = alternatesByCanonical.get(href);
    if (!back) problems.push(`hreflang: ${url} -> ${hreflang} ${href} target not in build`);
    else if (!back.some(([, h]) => h === url)) problems.push(`hreflang: ${url} -> ${hreflang} ${href} has no return-tag`);
  }
}

console.log('| 市场 | 模式 | 最低文字对比度 |');
console.log('|---|---|---|');
console.log(contrastRows.join('\n'));
console.log('| 抽查页 | 市场 | 结果 |\n|---|---|---|');
console.log(rows.join('\n'));
if (problems.length) { console.error('\naudit:release FAILED\n' + problems.join('\n')); process.exit(1); }
console.log(`\naudit:release OK — ${samples.length} sampled pages + contrast/token checks (10 markets x light/dark) + duplicate-id scan (${builtPages} built pages) pass the release gate`);
