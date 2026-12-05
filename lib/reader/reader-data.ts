import {get, set} from 'idb-keyval';
import {epubSchema} from './schemas';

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
