import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scanRetiredModels, RETIREMENT } from '../src/lib/ai-tools.js';

const NOW = new Date('2026-12-19T00:00:00Z');

test('retirement scan: bases, snapshots, fine-tuned, line numbers', () => {
  const r = scanRetiredModels('model = "gpt-4o"\nfallback = "gpt-4.1-mini-2025-04-14"\nft = "ft:gpt-4o-mini-2024-07-18:acme::x1"', NOW);
  assert.deepEqual(r.hits.map((h) => h.id), ['gpt-4o', 'gpt-4.1-mini-2025-04-14', 'gpt-4o-mini-2024-07-18']);
  assert.deepEqual(r.hits.map((h) => h.line), [1, 2, 3]);
  assert.equal(r.hits[2].fineTuned, true);
  assert.equal(r.daysLeft, 26);
  assert.equal(r.replacement, 'gpt-6-luna');
  assert.equal(RETIREMENT.shutdown, '2027-01-14');
});

test('retirement scan: sibling variants with other dates do not match', () => {
  const r = scanRetiredModels('gpt-4o-mini-tts gpt-4o-audio gpt-4o-realtime gpt-4.1-nano gpt-4o-mini-transcribe my-gpt-4o', NOW);
  assert.deepEqual(r.hits, []);
});

test('retirement scan: clean config and max_tokens flag', () => {
  assert.deepEqual(scanRetiredModels('model = "gpt-6-luna"', NOW).hits, []);
  assert.equal(scanRetiredModels('max_tokens = 500', NOW).usesMaxTokens, true);
  assert.equal(scanRetiredModels('max_completion_tokens = 500', NOW).usesMaxTokens, false);
});
