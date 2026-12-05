import assert from 'node:assert/strict';
import {test} from 'node:test';
import {getLastBook, getReadingLocation, saveReadingLocation, subscribeToProgress} from './progress.ts';

const page = 'epubcfi(/6/2[chapter]!/4/2/1:0)';

test('resume follows the last valid book and preserves each saved position', t => {
  const data = new Map<string, string>([['book-47-loc', page]]);
  const browser = Object.assign(new EventTarget(), {
    localStorage: {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => data.set(key, value),
    },
  });
  Object.defineProperty(globalThis, 'window', {value: browser, configurable: true});
  t.after(() => { Reflect.deleteProperty(globalThis, 'window'); });

  assert.equal(getLastBook(), null);
  assert.equal(getReadingLocation('47'), page);
  saveReadingLocation('47', page);
  saveReadingLocation('84', page);
  assert.equal(getLastBook(), '84');
  saveReadingLocation('47', page);
  saveReadingLocation('invalid', page);
  saveReadingLocation('84', 'broken');
  assert.equal(getLastBook(), '47');
  assert.equal(getReadingLocation('84'), page);

  data.delete('book-47-loc');
  assert.equal(getLastBook(), null);
  data.set('readhanded:last-book', '../auth/login');
  assert.equal(getLastBook(), null);

  let updates = 0;
  const unsubscribe = subscribeToProgress(() => updates++);
  browser.dispatchEvent(new Event('storage'));
  browser.dispatchEvent(new Event('pageshow'));
  unsubscribe();
  browser.dispatchEvent(new Event('storage'));
  assert.equal(updates, 2);

  Object.defineProperty(browser, 'localStorage', {get() { throw new Error('Storage blocked'); }});
  assert.doesNotThrow(() => saveReadingLocation('47', page));
  assert.equal(getLastBook(), null);
  assert.equal(getReadingLocation('47'), 0);
});
