import test from 'node:test';
import assert from 'node:assert/strict';
import { pesoWords, numberToWords, formatPeso } from '../src/lib/amount-words.js';

test('peso words for whole amounts', () => {
  assert.equal(pesoWords(0), 'Zero pesos only');
  assert.equal(pesoWords(1), 'One peso only');
  assert.equal(pesoWords(1500), 'One thousand five hundred pesos only');
  assert.equal(pesoWords(1234567), 'One million two hundred thirty-four thousand five hundred sixty-seven pesos only');
});
test('peso words with centavos', () => {
  assert.equal(pesoWords(250.75), 'Two hundred fifty pesos and seventy-five centavos only');
  assert.equal(pesoWords(99.01), 'Ninety-nine pesos and one centavo only');
});
test('number words and formatting', () => {
  assert.equal(numberToWords(21), 'twenty-one');
  assert.equal(formatPeso(1234.5), '₱1,234.50');
});
