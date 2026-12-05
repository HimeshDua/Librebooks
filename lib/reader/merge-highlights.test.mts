import assert from 'node:assert/strict';
import {test} from 'node:test';
import {beforeSelectionEdit, mergeHighlights} from './merge-highlights.ts';

type Span = {start: number; end: number};
const span = (start: number, end: number) => ({start, end});
const merge = (selection: Span, saved: Span[]) =>
  mergeHighlights(selection, saved, item => item, (a, b) => a - b);

test('duplicates and selections inside an existing highlight keep its boundaries', () => {
  const saved = span(3, 12);
  for (const selection of [saved, span(5, 8)]) {
    assert.deepEqual(merge(selection, [saved]), {...saved, replaced: new Set([saved])});
  }
});

test('extends either edge and handles a selection enclosing the old highlight', () => {
  const saved = span(5, 10);
  for (const [selection, expected] of [
    [span(2, 7), span(2, 10)],
    [span(7, 13), span(5, 13)],
    [span(2, 13), span(2, 13)],
  ]) {
    assert.deepEqual(merge(selection, [saved]), {...expected, replaced: new Set([saved])});
  }
});

test('a bridge merges all intersections regardless of creation order', () => {
  const left = span(1, 5), middle = span(6, 8), right = span(10, 15);
  assert.deepEqual(merge(span(4, 11), [right, span(20, 30), left, middle]), {
    start: 1, end: 15, replaced: new Set([left, middle, right]),
  });
});

test('adjacent and unrelated highlights stay separate', () => {
  const selection = span(5, 9);
  assert.deepEqual(merge(selection, [span(0, 5), span(9, 12), span(20, 25)]), {
    ...selection, replaced: new Set(),
  });
});

test('resizing restores covered passages and preserves independent edits from another tab', () => {
  const passage = (cfiRange: string) => ({cfiRange, text: cfiRange, sectionIndex: 0, offset: 0});
  const original = passage('original');
  const draft = passage('draft');
  const other = passage('other');
  const edit = {highlight: draft, replaced: new Set([original])};
  assert.deepEqual(beforeSelectionEdit([draft, other], edit), [other, original]);
  assert.deepEqual(beforeSelectionEdit([other], edit), [other]);
  assert.deepEqual(beforeSelectionEdit([], edit), []);
});
