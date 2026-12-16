import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimateTokens, tokenCost, parseLinkLines, buildLlmsTxt, validateLlmsTxt } from '../src/lib/ai-tools.js';

test('token estimate: empty and latin range', () => {
  assert.equal(estimateTokens('').mid, 0);
  const r = estimateTokens('Hello world, this is a test of token counting.');
  assert.ok(r.low > 0 && r.low <= r.mid && r.mid <= r.high);
  assert.equal(r.words, 9);
});

test('token estimate: thai costs more per char than latin', () => {
  const th = estimateTokens('สวัสดีชาวโลกนี่คือการทดสอบ');
  const en = estimateTokens('x'.repeat(th.chars));
  assert.ok(th.mid > en.mid);
  assert.ok(th.scripts.thai > 0);
});

test('token cost math', () => {
  const c = tokenCost(100_000, 2, 10);
  assert.equal(c.perRequest, 0.2);
  assert.equal(c.perDay, 2);
  assert.equal(c.perMonth, 60);
});

test('llms.txt build + validate roundtrip', () => {
  const links = parseLinkLines('Guía | /guia | Cómo empezar\nhttps://example.com/precios', 'https://example.com');
  assert.equal(links[0].url, 'https://example.com/guia');
  assert.equal(links[1].title, 'precios');
  const txt = buildLlmsTxt({ name: 'Ejemplo', summary: 'Resumen corto.', sectionTitle: 'Páginas', links });
  assert.ok(txt.startsWith('# Ejemplo'));
  assert.deepEqual(validateLlmsTxt(txt), []);
});

test('llms.txt validator catches problems', () => {
  assert.ok(validateLlmsTxt('').includes('empty'));
  const bad = validateLlmsTxt('sin titulo\n- [A](/relativa)\n- [B](/relativa)');
  assert.ok(bad.includes('missing-h1'));
  assert.ok(bad.includes('missing-summary'));
  assert.ok(bad.includes('missing-section'));
  assert.ok(bad.includes('relative-url'));
  assert.ok(bad.includes('duplicate-url'));
});
