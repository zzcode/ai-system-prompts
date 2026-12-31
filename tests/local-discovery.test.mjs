import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { localDateInput, philippineDate } from '../src/lib/document-dates.js';
import { normaliseSearch, searchEntries } from '../src/lib/tool-search.js';
import { extraSearchEntries } from '../src/data/site-index.js';

test('non-English discovery recognises accents, vowel marks and local spellings', () => {
  assert.equal(normaliseSearch('Lương thực nhận ĐỒNG'), 'luong thuc nhan dong');
  assert.equal(normaliseSearch('حَاسِبَة'), 'حاسبة');
  assert.notEqual(normaliseSearch('ที'), normaliseSearch('ท'));
  for (const [query, expected] of [
    ['numero a letra', '/es/convertir-numero-a-letra'],
    ['sweldo', '/ph/salary-calculator'],
    ['พร้อมเพย์', '/th/promptpay-qr'],
    ['تفقيط', '/ar/tafqit'],
  ]) assert.ok(searchEntries(extraSearchEntries, query).some(item => item.href === expected), query);
});

test('search prioritises exact names, then prefixes, then additional keywords', () => {
  const rows = [{ name: 'Home', desc: 'loan' }, { name: 'Auto loan' }, { name: 'Loan calculator' }, { name: 'Loan' }];
  assert.deepEqual(searchEntries(rows, ' loan '), [...rows].reverse());
  assert.deepEqual(searchEntries(rows, '   '), rows);
  assert.equal(searchEntries(rows, 'unknown').length, 0);
});

test('date defaults use the device calendar, including month and year rollover', () => {
  const midnight = new Date(2026, 11, 31, 0, 5);
  assert.equal(localDateInput(midnight), '2026-12-31');
  assert.equal(localDateInput(midnight, 15), '2027-01-15');
  assert.equal(localDateInput(midnight), '2026-12-31');
  assert.match(philippineDate('2026-12-31'), /Dec 31, 2026/);
  assert.equal(philippineDate(''), '—');
});

test('the shared layout never redirects visitors by language', () => {
  const layout = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
  assert.doesNotMatch(layout, /location\.(replace|assign)\(|location\.href\s*=/);
});
