import assert from 'node:assert/strict';
import {test} from 'node:test';
import {sortHighlights} from './highlight-store.ts';

test('highlights follow the EPUB spine and the actual text offset', () => {
  const emphasized = {text: 'first', cfiRange: 'epubcfi(/6/4!/4/2/2,/1:0,/1:5)', sectionIndex: 1, offset: 2};
  const plain = {text: 'second', cfiRange: 'epubcfi(/6/4!/4/2,/1:0,/1:6)', sectionIndex: 1, offset: 7};
  const nextChapter = {text: 'third', cfiRange: 'epubcfi(/6/6!/4/2,/1:0,/1:6)', sectionIndex: 2, offset: 0};

  assert.deepEqual(sortHighlights([plain, nextChapter, emphasized]), [emphasized, plain, nextChapter]);
});
