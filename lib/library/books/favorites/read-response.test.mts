import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFavoritesResponse} from './read-response.ts';

const userId = '11111111-1111-4111-8111-111111111111';
const otherUserId = '22222222-2222-4222-8222-222222222222';

function request(view: string, expectedUserId: string, signal?: AbortSignal) {
  return new Request(`https://librebooks.example/api/favorites?view=${view}`, {
    headers: {'X-Expected-User-Id': expectedUserId},
    signal,
  });
}

test('invalid favorite requests do not open a session', async () => {
  for (const input of [request('ids', 'invalid'), request('full', userId)]) {
    const response = await readFavoritesResponse(input, async () => {
      assert.fail('Invalid requests must not authenticate or read favorites');
    });

    assert.equal(response.status, 400);
    assert.equal(response.headers.get('cache-control'), 'private, no-store');
  }
});

test('signed-out and switched sessions cannot read favorites', async () => {
  const input = request('books', userId);
  const signedOut = await readFavoritesResponse(input, async () => null);
  const switched = await readFavoritesResponse(input, async () => ({
    userId: otherUserId,
    read: async () => assert.fail('A request for another user must not read favorites'),
  }));

  assert.equal(signedOut.status, 401);
  assert.equal(switched.status, 409);
  for (const response of [signedOut, switched]) {
    assert.equal(response.headers.get('cache-control'), 'private, no-store');
  }
});

test('an authorized favorites read is private and forwards its abort signal', async () => {
  const input = request('ids', userId);
  const response = await readFavoritesResponse(input, async () => ({
    userId,
    read: async (view, signal) => {
      assert.equal(view, 'ids');
      assert.equal(signal, input.signal);
      return [42];
    },
  }));

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
  assert.deepEqual(await response.json(), {data: [42]});
});

test('canceling a favorites read returns a private timeout response', async () => {
  const controller = new AbortController();
  const input = request('books', userId, controller.signal);
  const response = await readFavoritesResponse(input, async () => ({
    userId,
    read: async (view, signal) => {
      assert.equal(view, 'books');
      controller.abort();
      signal.throwIfAborted();
      return [];
    },
  }));

  assert.equal(response.status, 408);
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
});
