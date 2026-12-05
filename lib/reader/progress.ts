import {bookIdSchema, readingLocationSchema} from './schemas.ts';

const lastBookKey = 'readhanded:last-book';
const locationKey = (id: string) => `book-${id}-loc`;

export function getReadingLocation(id: string) {
  try {
    return readingLocationSchema.safeParse(window.localStorage.getItem(locationKey(id))).data ?? 0;
  } catch {
    return 0;
  }
}

export function getLastBook(): string | null {
  try {
    const id = bookIdSchema.safeParse(window.localStorage.getItem(lastBookKey)).data;
    return id && getReadingLocation(id) ? id : null;
  } catch {
    return null;
  }
}

export function saveReadingLocation(id: string, location: string) {
  if (!bookIdSchema.safeParse(id).success || !readingLocationSchema.safeParse(location).success) return;
  try {
    window.localStorage.setItem(locationKey(id), location);
    window.localStorage.setItem(lastBookKey, id);
  } catch {
    // Reading still works when the browser blocks storage.
  }
}

export function subscribeToProgress(refresh: () => void) {
  window.addEventListener('storage', refresh);
  window.addEventListener('pageshow', refresh);
  return () => {
    window.removeEventListener('storage', refresh);
    window.removeEventListener('pageshow', refresh);
  };
}
