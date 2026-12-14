import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('perf4: ad slot stays auto-format with reserved space (no RPM cap)', () => {
  const ad = read('src/components/AdSlot.astro');
  assert.match(ad, /data-ad-format="auto"/);
  assert.match(ad, /data-full-width-responsive="true"/);
  const css = read('src/styles/global.css');
  assert.match(css, /\.display-placement \{\n  min-height: calc\(250px/);
  assert.match(css, /color-scheme: light dark/);
  assert.match(css, /input, select, textarea \{ font-size: max\(16px, 1em\); \}/);
  assert.match(css, /@page \{ margin: 14mm; \}/);
  assert.match(css, /body \{ background: #fff !important; color: #17211c !important; \}/);
});

test('perf4: og image, deferred GA, external search index', () => {
  const layout = read('src/layouts/BaseLayout.astro');
  assert.match(layout, /og:image/);
  assert.match(layout, /summary_large_image/);
  assert.match(layout, /requestIdleCallback\(load/);
  assert.ok(fs.existsSync(new URL('../src/pages/og.png.ts', import.meta.url)));
  assert.ok(fs.existsSync(new URL('../src/pages/apple-touch-icon.png.ts', import.meta.url)));
  const search = read('src/pages/search.astro');
  assert.match(search, /fetch\('\/search-index\.json'\)/);
  assert.doesNotMatch(search, /data-search=/);
  assert.match(read('src/pages/search-index.json.ts'), /extraSearchEntries/);
});

test('content4: hub FAQs present with FAQPage schema', () => {
  for (const [file, marker] of [
    ['src/pages/ph/index.astro', 'Are these invoices and receipts BIR-registered?'],
    ['src/pages/th/index.astro', 'ไม่ได้จด VAT'],
    ['src/pages/es/index.astro', 'no me pagaron el aguinaldo'],
    ['src/pages/ar/index.astro', 'لماذا يُخصم من راتبي'],
    ['src/pages/uk/index.astro', 'Which tax year do these tools use?'],
    ['src/pages/finance/escrow-analysis-checker.astro', 'paying extra principal fix an escrow shortage'],
    ['src/pages/finance/unemployment-benefits-by-state.astro', 'Which state do I file unemployment in?'],
  ]) {
    const s = read(file);
    assert.ok(s.includes(marker), `${file} missing ${marker}`);
    assert.ok(s.includes('FAQPage'), `${file} missing FAQPage schema`);
  }
});

test('content4: flagship problem-solving FAQs appended', () => {
  assert.match(read('src/pages/ph/13th-month-pay-calculator.astro'), /Christmas bonus/);
  assert.match(read('src/pages/ph/salary-calculator.astro'), /kaltas/);
  assert.match(read('src/pages/es/calculadora-aguinaldo.astro'), /Cuánto tiempo tengo para reclamar/);
  assert.match(read('src/pages/es/calculadora-finiquito.astro'), /Debo firmar el finiquito/);
  assert.match(read('src/pages/ar/gosi-salary-calculator.astro'), /بدل النقل/);
  assert.match(read('src/pages/ar/hasibat-al-zakat.astro'), /أخصم ديوني/);
  assert.match(read('src/pages/th/vat-withholding-calculator.astro'), /gross-up/);
});
