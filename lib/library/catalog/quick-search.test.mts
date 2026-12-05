import assert from 'node:assert/strict';
import {test} from 'node:test';
import {normalizeQuickSearch, quickSearchRows, QUICK_SEARCH_LIMIT} from './quick-search-schema.ts';

test('quick search uses a normalized literal query and rejects invalid input', () => {
  assert.equal(normalizeQuickSearch('  Alice in Wonderland  '), 'alice in wonderland');
  assert.equal(normalizeQuickSearch('a,b.*'), 'a,b.*');
  assert.equal(normalizeQuickSearch('a'.repeat(201)), '');
  assert.equal(normalizeQuickSearch('book\nquery'), '');
});

test('quick results provide safe defaults and enforce the response limit', () => {
  const row = {slug: 'alice', title: 'Alice'};
  assert.deepEqual(quickSearchRows.parse([row]), [{...row, author: 'Unknown', cover_url: null}]);
  assert.equal(quickSearchRows.safeParse([{...row, slug: ''}]).success, false);
  assert.equal(quickSearchRows.safeParse(Array.from({length: QUICK_SEARCH_LIMIT + 1}, () => row)).success, false);
});
