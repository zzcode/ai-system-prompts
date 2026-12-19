// Language consistency audit: every built page's <html lang>, menu chrome
// and ad label must match the market language of its path (the switcher
// language). Run after `npm run build`. Fails on mixed-language chrome.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const dist = 'dist';
if (!existsSync(dist)) { console.error('dist/ missing — run npm run build first'); process.exit(1); }
const marketOf = (prefix) => prefix.replaceAll('/', '');
const rules = [
  { prefix: '/th/', lang: 'th', menu: 'ค้นหาเครื่องมือ', ad: 'โฆษณา', forbid: ['Search tools', 'Advertisement', 'Skip to content'] },
  { prefix: '/es/', lang: 'es', menu: 'Buscar herramientas', ad: 'Publicidad', forbid: ['Search tools', 'Advertisement', 'Skip to content'] },
  { prefix: '/ar/', lang: 'ar', menu: 'ابحث عن الأدوات', ad: 'إعلان', forbid: ['Search tools', 'Advertisement', 'Skip to content'] },
  { prefix: '/id/', lang: 'id', menu: 'Cari alat', ad: 'Iklan', forbid: ['Search tools', 'Advertisement', 'Skip to content'] },
  { prefix: '/vi/', lang: 'vi', menu: 'Tìm công cụ', ad: 'Quảng cáo', forbid: ['Search tools', 'Advertisement', 'Skip to content'] },
  { prefix: '/ke/', lang: 'en-KE', menu: 'Search tools', ad: 'Advertisement', forbid: [] },
  { prefix: '/ng/', lang: 'en-NG', menu: 'Search tools', ad: 'Advertisement', forbid: [] },
  { prefix: '/ph/', lang: 'en-PH', menu: 'Search tools', ad: 'Advertisement', forbid: [] },
  { prefix: '/uk/', lang: 'en-GB', menu: 'Search tools', ad: 'Advertisement', forbid: [] },
];
let files = [];
(function walk(d) { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) files.push(p); } })(dist);
let checked = 0; const problems = [];
for (const f of files) {
  const path = '/' + f.slice(dist.length + 1).replace(/index\.html$/, '');
  const rule = rules.find((r) => path.startsWith(r.prefix) || path === r.prefix.slice(0, -1));
  if (!rule) continue;
  const html = readFileSync(f, 'utf8');
  checked++;
  const lang = (html.match(/<html lang="([^"]+)"/) || [])[1];
  if (lang !== rule.lang) problems.push(`${path}: html lang=${lang}, expected ${rule.lang}`);
  if (!html.includes(rule.menu)) problems.push(`${path}: menu chrome missing "${rule.menu}"`);
  // Ad label only rendered when ads enabled in build env; check if present.
  if (html.includes('display-placement-label') && !html.includes(`>${rule.ad}<`)) problems.push(`${path}: ad label not "${rule.ad}"`);
  for (const bad of rule.forbid) if (html.includes(bad)) problems.push(`${path}: mixed-language chrome "${bad}"`);
  // Footer labels (headings included) speak only the page language:
  // no other market's own-language name may leak in. The switcher
  // dropdown is the sole exception and lives outside <footer>.
  const pageFooter = (html.match(/<footer[\s\S]*?<\/footer>/) || [''])[0];
  const footerForeign = {
    th: [/[\u0600-\u06FF]/, 'Español', 'Bahasa Indonesia', 'Tiếng Việt'],
    es: [/[\u0E00-\u0E7F\u0600-\u06FF]/, 'Bahasa Indonesia', 'Tiếng Việt'],
    ar: [/[\u0E00-\u0E7F]/, 'Español', 'Bahasa Indonesia', 'Tiếng Việt'],
    id: [/[\u0E00-\u0E7F\u0600-\u06FF]/, 'Español', 'Tiếng Việt'],
    vi: [/[\u0E00-\u0E7F\u0600-\u06FF]/, 'Español', 'Bahasa Indonesia'],
  }[rule.lang] || [/[\u0E00-\u0E7F\u0600-\u06FF]/, 'Español', 'Bahasa Indonesia'];
  for (const bad of footerForeign) {
    const hit = bad instanceof RegExp ? bad.test(pageFooter) : pageFooter.includes(bad);
    if (hit) problems.push(`${path}: footer mixes foreign-language label ${bad}`);
  }
  // Three-way consistency: page market = nav market = switcher locale.
  const market = marketOf(rule.prefix);
  const bodyMarket = (html.match(/<body data-market="([^"]+)"/) || [])[1];
  const navMarket = (html.match(/data-nav-market="([^"]+)"/) || [])[1];
  const switcherLocale = (html.match(/data-current-locale="([^"]+)"/) || [])[1];
  if (bodyMarket !== market) problems.push(`${path}: body data-market=${bodyMarket}, expected ${market}`);
  if (navMarket !== market) problems.push(`${path}: nav market=${navMarket}, expected ${market}`);
  if (switcherLocale !== market) problems.push(`${path}: switcher locale=${switcherLocale}, expected ${market}`);
  // Switcher current item is checked; nav hub is the current market, highlighted.
  if (!html.includes(`data-locale-code="${market}" class="current"`)) problems.push(`${path}: switcher current item not checked for ${market}`);
  const nav = (html.match(/<nav class="main-nav"[\s\S]*?<\/nav>/) || [''])[0];
  if (!nav.includes(`data-locale-code="${market}" class="active nav-hub`)) problems.push(`${path}: nav hub highlight missing for ${market}`);
  // Dynamic nav: no other market's hub entry in the primary row.
  for (const other of ['us','ph','th','es','ar','uk','ng','ke','id','vi']) {
    if (other !== market && nav.includes(`data-locale-code="${other}"`)) problems.push(`${path}: foreign market "${other}" in primary nav`);
  }
}
// Market cards speak only the page language, eyebrow/flag label included:
// no own-language market names anywhere on the card. Homepage (English)
// must carry all ten market cards.
const home = readFileSync(join(dist, 'index.html'), 'utf8');
const cards = [...home.matchAll(/<a class="market-card"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => m[1]);
if (cards.length !== 10) problems.push(`/: expected 10 market cards, found ${cards.length}`);
const foreignScript = /[\u0E00-\u0E7F\u0600-\u06FF]/; // Thai / Arabic
const foreignPhrases = ['Facturas, cartas', 'Abrir herramientas', 'gratis y sin registro', 'sin registro', 'Español', 'Bahasa Indonesia', 'Tiếng Việt'];
for (const card of cards) {
  const body = card;
  if (foreignScript.test(body)) problems.push(`/: market card body mixes foreign script: ${body.replace(/<[^>]+>/g, ' ').trim().slice(0, 80)}`);
  for (const p of foreignPhrases) if (body.includes(p)) problems.push(`/: market card body mixes foreign phrase "${p}"`);
}
// Footer headings and link labels follow the page language too.
const footer = (home.match(/<footer[\s\S]*?<\/footer>/) || [''])[0];
if (foreignScript.test(footer)) problems.push('/: footer link labels mix foreign script');
for (const p of ['Número a letra', 'Generador de facturas', 'Kalkulator Gaji Bersih', 'Terbilang Rupiah', 'Español', 'Bahasa Indonesia', 'Tiếng Việt', 'Tính thuế hộ kinh doanh']) if (footer.includes(p)) problems.push(`/: footer link label mixes foreign phrase "${p}"`);
console.log(`audit:lang checked ${checked} market pages + ${cards.length} homepage market cards`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('audit:lang OK — page language matches switcher language on every market page');
