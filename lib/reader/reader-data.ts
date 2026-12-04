import {get, set} from 'idb-keyval';
import {epubSchema, readingLocationSchema} from './schemas';

async function readCachedEpub(id: string) {
  try {
    const cached = epubSchema.safeParse(await get<unknown>(`book-${id}`));
    return cached.data;
  } catch {
    // Reading still works if IndexedDB is disabled or unavailable.
  }
}

async function cacheEpub(id: string, buffer: ArrayBuffer) {
  try {
    await set(`book-${id}`, buffer);
  } catch {
    // A full or disabled cache must not prevent the book from opening.
  }
}

export async function downloadEpub(id: string, signal: AbortSignal, cache?: RequestCache) {
  const response = await fetch(`/api/readbook/${id}`, {signal, cache});
  if (!response.ok) throw new Error(`Book download failed (${response.status}).`);

  const parsed = epubSchema.safeParse(await response.arrayBuffer());
  if (!parsed.success) throw new Error('The downloaded file is not a valid EPUB.');

  void cacheEpub(id, parsed.data);
  return parsed.data;
}

export async function loadEpub(id: string, signal: AbortSignal) {
  const cached = await readCachedEpub(id);
  signal.throwIfAborted();
  return cached ?? downloadEpub(id, signal);
}

export function getReadingLocation(id: string) {
  if (typeof window === 'undefined') return 0;

  try {
    const location = readingLocationSchema.safeParse(window.localStorage.getItem(`book-${id}-loc`));
    return location.data ?? 0;
  } catch {
    return 0;
  }
}

export function saveReadingLocation(id: string, location: string) {
  const parsed = readingLocationSchema.safeParse(location);
  if (!parsed.success) return;

  try {
    window.localStorage.setItem(`book-${id}-loc`, parsed.data);
  } catch {
    // The reader keeps the current position in memory if storage is unavailable.
  }
}
