import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';

const origin = 'https://readhanded.test';
const offlineUrl = origin + '/offline';
const workerSource = readFileSync(new URL('../../public/sw.js', import.meta.url), 'utf8');

type RequestDetails = Pick<Request, 'url' | 'method' | 'mode' | 'destination' | 'signal'>;
type WorkerEvent = {waitUntil: (task: Promise<void>) => void} | {
  request: RequestDetails;
  respondWith: (response: Promise<Response>) => void;
};

function createWorker() {
  const offlinePage = new Response('You’re offline', {
    headers: {'Content-Type': 'text/html', 'X-Readhanded-Offline': '1'},
  });
  const cache = new Map<string, Response>();
  const listeners = new Map<string, (event: WorkerEvent) => void>();
  let network: (request: RequestDetails) => Promise<Response> = async () => offlinePage;

  runInNewContext(workerSource, {
    URL,
    fetch: (request: RequestDetails) => network(request),
    caches: {
      open: async () => ({put: async (key: string, response: Response) => { cache.set(key, response); }}),
      match: async (key: string) => cache.get(key),
    },
    self: {
      location: {origin},
      skipWaiting: async () => {},
      addEventListener: listeners.set.bind(listeners),
    },
  });

  return {
    cache,
    offlinePage,
    start() {
      let ready: Promise<void> | undefined;
      listeners.get('install')?.({waitUntil: task => { ready = task; }});
      assert.ok(ready);
      return ready;
    },
    setNetwork(response: Response | Error) {
      network = async () => {
        if (response instanceof Error) throw response;
        return response;
      };
    },
    request(overrides: Partial<RequestDetails> = {}) {
      let handled: Promise<Response> | undefined;
      listeners.get('fetch')?.({
        request: {
          url: origin + '/book/favorites',
          method: 'GET',
          mode: 'navigate',
          destination: 'document',
          signal: new AbortController().signal,
          ...overrides,
        },
        respondWith: response => { handled = response; },
      });
      return handled;
    },
  };
}

test('serves the standalone page only when navigation fails at the network', async () => {
  const worker = createWorker();
  await worker.start();

  for (const status of [401, 404, 500]) {
    const response = new Response('Server response', {status});
    worker.setNetwork(response);
    assert.equal(await worker.request(), response);
  }

  worker.setNetwork(new TypeError('Network failed'));
  assert.equal(await worker.request(), worker.offlinePage);
});

test('leaves API requests alone and never writes private navigation to the cache', async () => {
  const worker = createWorker();
  await worker.start();

  const privatePage = new Response('Private favorites');
  worker.setNetwork(privatePage);
  assert.equal(await worker.request(), privatePage);
  assert.equal(worker.request({url: origin + '/api/favorites', mode: 'cors', destination: ''}), undefined);
  assert.equal(worker.request({method: 'POST'}), undefined);
  assert.deepEqual([...worker.cache.keys()], [offlineUrl]);
});
