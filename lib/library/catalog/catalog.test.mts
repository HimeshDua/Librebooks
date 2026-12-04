import assert from 'node:assert/strict';
import {test} from 'node:test';
import {serializeSearchFilter, serializeShelfFilter} from './filters.ts';
import {libraryHref, parseLibraryParams} from './params.ts';

test('a library URL preserves both filters and normalizes the shelf prefix', () => {
  const params = parseLibraryParams({
    page: '2',
    q: '  Wilde, Oscar  ',
    category: 'Category: Children’s Myths, Fairy Tales, etc.',
  });

  assert.deepEqual(params, {
    page: 2,
    q: 'Wilde, Oscar',
    category: 'Children’s Myths, Fairy Tales, etc.',
  });

  const href = new URL(libraryHref(params), 'https://example.test');
  assert.equal(href.pathname, '/library');
  assert.deepEqual(parseLibraryParams(Object.fromEntries(href.searchParams)), params);
});

test('invalid page values fall back to page one', () => {
  for (const page of ['0', '-1', '2.5', '1e3', 'Infinity', '99999999999', ['1', '2']]) {
    assert.equal(parseLibraryParams({page}).page, 1);
  }
});

test('malformed filters fall back independently', () => {
  assert.deepEqual(parseLibraryParams({page: '3', q: ['one', 'two'], category: ['Fiction', 'Poetry']}), {
    page: 3,
    q: '',
    category: 'All',
  });
  assert.equal(parseLibraryParams({q: 'a'.repeat(201), category: 'Poetry'}).category, 'Poetry');
  assert.equal(parseLibraryParams({q: 'a'.repeat(201)}).q, '');
  assert.equal(parseLibraryParams({q: 'a\0b'}).q, '');
});

test('search sends the same literal phrase to title and author', () => {
  assert.equal(
    serializeSearchFilter(String.raw`D'Arc, ("edition") .*%_\ path`),
    String.raw`title.imatch."***=D'Arc, (\"edition\") .*%_\\ path",author.imatch."***=D'Arc, (\"edition\") .*%_\\ path"`
  );
});

test('the shelf filter keeps legacy and prefixed names as two exact values', () => {
  assert.equal(
    serializeShelfFilter(String.raw`Fiction, "Early" \ Modern`),
    String.raw`{"Fiction, \"Early\" \\ Modern","Category: Fiction, \"Early\" \\ Modern"}`
  );
});
