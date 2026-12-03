import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTextStats, calculatePercent, calculateBudget } from '../assets/js/data/tool-utils.js';

test('text stats count Arabic words, characters, and lines', () => {
  const input = 'مرحبا بعَون\nمنصة عراقية';
  const result = calculateTextStats(input);
  assert.equal(result.words, 4);
  assert.equal(result.characters, input.length);
  assert.equal(result.lines, 2);
});

test('empty text returns zero stats', () => {
  assert.deepEqual(calculateTextStats('   '), { words: 0, characters: 3, lines: 1 });
});

test('percentage returns a numeric ratio and rejects a zero denominator', () => {
  assert.equal(calculatePercent(25, 200), 12.5);
  assert.equal(calculatePercent(25, 0), null);
});

test('budget returns remaining amount and summary', () => {
  assert.deepEqual(calculateBudget(1000, 250, 100, 150), {
    income: 1000, fixed: 250, variable: 100, savings: 150, remaining: 500
  });
});

test('budget rejects negative or non-finite values', () => {
  assert.equal(calculateBudget(1000, -1, 100, 100), null);
  assert.equal(calculateBudget('not a number', 0, 0, 0), null);
});
