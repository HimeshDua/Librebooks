import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readCredentials} from './schema.ts';
import {redirectPath} from './redirect-path.ts';

test('credential forms trim email and preserve password characters', () => {
  const form = new FormData();
  assert.equal(readCredentials(form).success, false);
  form.set('email', ' reader@example.org ');
  form.set('password', ' secret ');
  assert.deepEqual(readCredentials(form).data, {email: 'reader@example.org', password: ' secret '});
});

test('callback destinations remain local after URL normalization', () => {
  assert.equal(redirectPath('/book/abc?page=2#reader'), '/book/abc?page=2#reader');
  for (const value of [null, 'https://example.org', '//example.org', '/\\example.org', '/x/..//example.org']) {
    assert.equal(redirectPath(value), '/');
  }
});
