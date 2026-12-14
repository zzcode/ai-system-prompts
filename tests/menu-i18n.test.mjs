import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MENU_I18N, menuI18nForMarket } from '../src/lib/menu-i18n.js';

test('menu follows page language: th/es/ar native, english markets english', () => {
  assert.equal(menuI18nForMarket('th').topics.finance, 'การเงิน');
  assert.equal(menuI18nForMarket('es').topics.finance, 'Finanzas');
  assert.equal(menuI18nForMarket('ar').topics.finance, 'المالية');
  for (const m of ['us', 'ph', 'uk', 'ng']) assert.equal(menuI18nForMarket(m).topics.finance, 'Finance');
});

test('every language has complete chrome strings', () => {
  const en = MENU_I18N.en;
  for (const [lang, dict] of Object.entries(MENU_I18N)) {
    for (const key of Object.keys(en)) assert.ok(dict[key], `${lang}.${key} missing`);
    for (const code of ['us', 'ph', 'th', 'es', 'ar', 'uk', 'ng']) assert.ok(dict.markets[code], `${lang}.markets.${code}`);
    for (const key of Object.keys(en.topics)) assert.ok(dict.topics[key], `${lang}.topics.${key}`);
    for (const key of Object.keys(en.company)) assert.ok(dict.company[key], `${lang}.company.${key}`);
    for (const key of Object.keys(en.footerHeadings)) assert.ok(dict.footerHeadings[key], `${lang}.footerHeadings.${key}`);
  }
});

test('non-english market names stay recognisable in english chrome', () => {
  assert.equal(MENU_I18N.en.markets.th, 'ภาษาไทย');
  assert.equal(MENU_I18N.en.markets.es, 'Español');
  assert.equal(MENU_I18N.en.markets.ar, 'العربية');
});
