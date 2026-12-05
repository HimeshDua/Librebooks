/* global caches, self */

const OFFLINE_CACHE_PREFIX = 'readhanded-offline-';
// Bump the version when the standalone offline document changes.
const OFFLINE_CACHE = `${OFFLINE_CACHE_PREFIX}v1`;
const OFFLINE_URL = new URL('/offline', self.location.origin).href;

self.addEventListener('install', event => {
  event.waitUntil(prepareOfflinePage());
});

async function prepareOfflinePage() {
  const response = await fetch(OFFLINE_URL, {
    credentials: 'omit',
    cache: 'reload',
    redirect: 'error',
  });

  if (
    !response.ok ||
    response.headers.get('X-Readhanded-Offline') !== '1' ||
    !response.headers.get('Content-Type')?.startsWith('text/html')
  ) {
    throw new Error('The standalone offline page is unavailable.');
  }

  const cache = await caches.open(OFFLINE_CACHE);
  await cache.put(OFFLINE_URL, response);
  await self.skipWaiting();
}

self.addEventListener('activate', event => {
  event.waitUntil(activateOfflinePage());
});

async function activateOfflinePage() {
  const names = await caches.keys();
  const oldOfflineCaches = names.filter(name =>
    name.startsWith(OFFLINE_CACHE_PREFIX) && name !== OFFLINE_CACHE
  );
  await Promise.all(oldOfflineCaches.map(name => caches.delete(name)));
  await self.clients.claim();
}

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || request.mode !== 'navigate' || request.destination !== 'document') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(navigate(request));
});

async function navigate(request) {
  try {
    return await fetch(request);
  } catch (error) {
    if (request.signal.aborted) throw error;

    const fallback = await caches.match(OFFLINE_URL, {cacheName: OFFLINE_CACHE});
    if (!fallback) throw error;

    return fallback;
  }
}
