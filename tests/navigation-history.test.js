import test from 'node:test';
import assert from 'node:assert/strict';
import { pushPreviousView, popPreviousView } from '../assets/js/data/navigation-history.js';

test('first opened view does not add a null entry to history', () => {
  const history = [];
  pushPreviousView(history, null);
  assert.deepEqual(history, []);
});

test('opening a nested view preserves the current view', () => {
  const history = [];
  const current = { title: 'المجالات' };
  pushPreviousView(history, current);
  assert.deepEqual(history, [current]);
});

test('back from the first view yields no previous view', () => {
  assert.equal(popPreviousView([]), null);
});

test('back from a nested view restores the previous view', () => {
  const previous = { title: 'المجالات' };
  assert.equal(popPreviousView([previous]), previous);
});
