import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bookDetailSchema} from './detail-schema.ts';

const book = {
  id: 1, gutenberg_id: 22, slug: 'example-22', title: 'Example', author: null,
  languages: null, summaries: null, bookshelves: [], cover_url: null, source: 'Gutenberg',
  copyright: false, download_count: 45,
};

test('missing optional book data leaves details usable', () => {
  const result = bookDetailSchema.parse({...book, epub_url: 'invalid'});
  assert.deepEqual(result.summaries, []);
  assert.equal(result.author, 'Unknown');
  assert.equal(result.epub_url, undefined);
  assert.equal(result.cover_url, undefined);
});

test('bad identifiers cannot reach links or favorite mutations', () => {
  assert.equal(bookDetailSchema.safeParse({...book, id: 0}).success, false);
});

test('legacy books retain unknown metadata without inventing a Gutenberg ID', () => {
  const result = bookDetailSchema.parse({
    ...book, gutenberg_id: null, download_count: null, copyright: null, source: null,
  });
  assert.equal(result.gutenberg_id, null);
  assert.equal(result.copyright, null);
});
