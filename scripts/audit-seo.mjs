import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
function walk(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);}
const decode=s=>s.replace(/&amp;/g,'&').replace(/&#38;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/<[^>]+>/g,'');
const rows=[]; const titles=new Set(),descriptions=new Set();
for(const file of walk('dist').filter(p=>p.endsWith('.html'))){
 const html=fs.readFileSync(file,'utf8');const route='/'+path.relative('dist',file).replace(/(?:^|\/)index.html$/,'').replace(/\.html$/,'');
 const title=decode(html.match(/<title>(.*?)<\/title>/s)?.[1]||'');
 const description=decode(html.match(/name="description" content="([^"]*)"/)?.[1]||'');
 const h1s=[...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)].map(m=>decode(m[1]));
 const canonical=html.match(/rel="canonical" href="([^"]*)"/)?.[1];
 const schema=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
 assert.ok(title&&description,`Missing metadata: ${route}`);assert.equal(h1s.length,1,`H1 count: ${route}`);
 assert.equal(canonical,'https://www.kodatools.com'+(route==='/404'?'/404.html':route),`Canonical: ${route}`);
 assert.ok(!titles.has(title),`Duplicate title: ${route}`);titles.add(title);
 assert.ok(!descriptions.has(description),`Duplicate description: ${route}`);descriptions.add(description);
 // /convert/* numeric pages: GSC showed zero impressions (2026-12-14), noindexed but kept live.
 if(route!=='/404'&&route!=='/search'&&!route.startsWith('/convert/'))assert.ok(!html.includes('noindex, follow'),`Unexpected noindex: ${route}`); // /search: utility page, noindex by design (phase 5)
 if(route.startsWith('/convert/'))assert.ok(html.includes('noindex, follow'),`Conversion page must be noindex: ${route}`);
 // Google SEO starter guide rules (2026-12-18 audit): concise unique titles/
 // descriptions, descriptive anchor text, no meta keywords stuffing.
 assert.ok(!/name="keywords"/.test(html),`Meta keywords must not be used: ${route}`);
 if(route!=='/404'&&!route.startsWith('/convert/')){
  assert.ok(title.length<=95,`Title too long (${title.length}): ${route}`);
  assert.ok(description.length>=50&&description.length<=215,`Description length ${description.length}: ${route}`);
 }
 for(const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)){
  if(!/href="[^"]+"/.test(m[1]))continue; // JS-filled banner link gets href+text together
  const anchor=decode(m[2]).trim();
  assert.ok(anchor||/aria-label="[^"]+"/.test(m[1]),`Empty anchor text: ${route} ${m[1].slice(0,80)}`);
  assert.ok(!/^(click here|here|read more|more|learn more|this|link|klik di sini|di sini|คลิกที่นี่|haz clic aquí|aquí|اضغط هنا|هنا)$/i.test(anchor),`Generic anchor text "${anchor}": ${route}`);
 }
 rows.push({route,primaryTopic:h1s[0],title,description,structuredData:schema.map(s=>s['@type']),technicalSEO:'pass'});
}
const tools=JSON.parse(fs.readFileSync('src/data/tools.json','utf8'));
const home=fs.readFileSync('dist/index.html','utf8');
const newTools=['/finance/escrow-analysis-checker','/finance/unemployment-benefits-by-state'];
// December seasonal featured (2026-12-16): Amazon card yields to 13th month/aguinaldo until January restore.
const promoted=new Set([...newTools, '/construction/material-planner',
 // v4 footer market columns intentionally expose flagship tools per market
 '/finance/quarterly-estimated-tax-calculator', '/ph/invoice-generator', '/ph/payslip-generator',
 '/ph/sss-contribution-table', '/ph/holidays-2026', '/th/promptpay-qr', '/th/vat-withholding-calculator', '/th/buddhist-year-converter', '/th/land-unit-converter']);
for(const href of ['/finance','/health','/math','/date-time','/converters','/everyday','/construction']) {
 assert.ok(home.includes(`href="${href}"`),`Missing topic on homepage: ${href}`);
}
const hasLink=(html,href)=>html.includes(`href="${href}"`);
for(const t of tools){
 const category=t.categoryHref || '/'+t.href.split('/')[1];const html=fs.readFileSync(`dist${category}/index.html`,'utf8');
 assert.ok(hasLink(html,t.href),`Missing category entry: ${t.href}`);
 assert.equal(hasLink(home,t.href),promoted.has(t.href),`Incorrect home exposure: ${t.href}`);
}
for(const route of promoted) assert.ok(hasLink(home,route),`Missing homepage link: ${route}`);
for(const route of ['/ph/13th-month-pay-calculator','/es/calculadora-aguinaldo']) assert.ok(hasLink(home,route),`Missing seasonal homepage link: ${route}`);
for(const name of ['sitemap.xml','sitemap-core.xml']) {
 const xml=fs.readFileSync(`dist/${name}`,'utf8');
 for(const route of newTools) assert.ok(xml.includes(`<loc>https://www.kodatools.com${route}</loc>`),`Missing URL in ${name}: ${route}`);
}
for(const route of newTools) {
 const html=fs.readFileSync(`dist${route}/index.html`,'utf8');
 assert.ok(html.includes('<html lang="en-US"'),`Missing U.S. locale: ${route}`);
}
// Sitemap must list exactly the indexable pages, each with a truthful lastmod
// (src/data/search-focus.js reviewedPages; update it on material changes).
{
 const xml=fs.readFileSync('dist/sitemap.xml','utf8');
 const entries=[...xml.matchAll(/<url>\s*<loc>https:\/\/www\.kodatools\.com([^<]*)<\/loc>([\s\S]*?)<\/url>/g)];
 const inSitemap=new Set(entries.map(m=>m[1]||'/'));
 for(const m of entries)assert.ok(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(m[2]),`Sitemap lastmod missing: ${m[1]||'/'}`);
 for(const r of rows){
  const indexable=r.route!=='/404'&&r.route!=='/search'&&!r.route.startsWith('/convert/');
  assert.equal(inSitemap.has(r.route),indexable,`Sitemap/indexable mismatch: ${r.route}`);
 }
}
// Policy/money pages must link the official source they cite (starter guide:
// link relevant resources that substantiate the content). Extend this list
// whenever a new tax/benefit/fee page ships.
for(const route of ['/ar/hasibat-al-zakat','/finance/gig-driver-tax-calculator','/finance/gig-tax-set-aside-calculator','/guides/how-much-unemployment-will-i-get','/guides/why-did-my-escrow-payment-go-up','/id/kalkulator-thr','/ng/paye-salary-calculator','/ph/holiday-pay-calculator','/ph/holidays-2026','/ph/tax-refund-calculator','/ph/salary-calculator','/ke/net-pay-calculator','/th/vat-withholding-calculator']){
 const html=fs.readFileSync(`dist${route}/index.html`,'utf8');
 assert.ok(/href="https:\/\/(?!www\.kodatools\.com)[^"]+"/.test(html),`Policy page lacks official-source link: ${route}`);
}
if(!process.argv.includes('--check-only')) {
 fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/seo-pages.json',JSON.stringify(rows,null,2)+'\n');
 fs.writeFileSync('reports/seo-keywords.md','# 页面关键词与搜索意图清单\n\n以页面实际功能和 H1 为主主题；这是内容映射，不是搜索量、排名或竞争度研究。未添加 meta keywords 或堆砌关键词。\n\n| URL | 主主题 | 页面标题 |\n|---|---|---|\n'+rows.filter(r=>r.route!=='/404').map(r=>`| ${r.route} | ${r.primaryTopic} | ${r.title.replaceAll('|','—')} |`).join('\n')+'\n');
}
console.log(`SEO checks passed for ${rows.length} pages; ${tools.length} tool links retained in categories; focused homepage and both sitemaps verified.`);
