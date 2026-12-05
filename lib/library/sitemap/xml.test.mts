import assert from 'node:assert/strict';
import {test} from 'node:test';
import {parseShard, sitemapResponse} from './xml.ts';

test('each shard has exactly one valid filename', () => {
  assert.equal(parseShard('0.xml'), 0);
  assert.equal(parseShard('10.xml'), 10);
  for (const file of ['01.xml', '-1.xml', '0', '1.html', '9007199254740993.xml']) {
    assert.equal(parseShard(file), null);
  }
});

test('index and page documents use distinct XML elements and escape locations', async () => {
  const index = sitemapResponse('index', ['https://example.org/sitemap/0.xml']);
  assert.match(index.headers.get('content-type') ?? '', /application\/xml/);
  assert.match(await index.text(), /<sitemapindex [\s\S]*<sitemap><loc>https:\/\/example.org\/sitemap\/0.xml<\/loc><\/sitemap>/);
  const pages = sitemapResponse('pages', ["https://example.org/book/A&B's"]);
  assert.match(await pages.text(), /<urlset [\s\S]*<url><loc>https:\/\/example.org\/book\/A&amp;B&apos;s<\/loc><\/url>/);
});
