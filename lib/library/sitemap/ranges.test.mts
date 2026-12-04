import {test} from 'node:test';
import assert from 'node:assert/strict';
import {idsPerSitemap, sitemapIds} from './ranges.ts';

test('static pages survive an empty catalog and book ranges share no boundary', () => {
  assert.deepEqual(sitemapIds(0), [{id: 0}]);
  assert.deepEqual(sitemapIds(idsPerSitemap), [{id: 0}]);
  assert.deepEqual(sitemapIds(idsPerSitemap + 1), [{id: 0}, {id: 1}]);
});
