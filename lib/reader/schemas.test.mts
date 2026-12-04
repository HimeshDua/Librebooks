import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bookIdSchema, epubSchema, readingLocationSchema} from './schemas.ts';

test('reader IDs are positive, canonical and safe integers', () => {
  assert.equal(bookIdSchema.safeParse('123').success, true);
  for (const id of ['0', '-2', '1.3', '02', '9007199254740993']) {
    assert.equal(bookIdSchema.safeParse(id).success, false);
  }
});

test('reader rejects HTML downloads and accepts an EPUB ZIP header', () => {
  assert.equal(epubSchema.safeParse(new TextEncoder().encode('<html>Unavailable</html>').buffer).success, false);
  const bytes = new Uint8Array(40);
  bytes.set([0x50, 0x4b, 0x03, 0x04]);
  assert.equal(epubSchema.safeParse(bytes.buffer).success, true);
});

test('restores EPUB positions and ignores corrupted values', () => {
  assert.equal(readingLocationSchema.safeParse('epubcfi(/6/2[chapter]!/4/2/1:0)').success, true);
  assert.equal(readingLocationSchema.safeParse('some other value').success, false);
});
