export const BOOK_COVER_FALLBACK = '/covers/fallback.webp';

const OPEN_LIBRARY_COVER_HOST = 'covers.openlibrary.org';

export const BOOK_COVER_REMOTE_PATTERNS = ['www.gutenberg.org', OPEN_LIBRARY_COVER_HOST].map(
  hostname => ({protocol: 'https' as const, hostname, port: ''})
);

export function getBookCoverSrc(source: string | null | undefined): string {
  const src = source?.trim();
  if (!src) return BOOK_COVER_FALLBACK;
  if (/^\/covers\/[\w-]+\.(?:avif|jpe?g|png|webp)$/.test(src)) return src;

  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return BOOK_COVER_FALLBACK;
  }

  const isAllowed = BOOK_COVER_REMOTE_PATTERNS.some(pattern =>
    url.protocol === `${pattern.protocol}:` && url.hostname === pattern.hostname && url.port === pattern.port
  );
  if (!isAllowed || url.username || url.password) return BOOK_COVER_FALLBACK;

  // Open Library returns a blank image for missing covers unless we request a 404.
  if (url.hostname === OPEN_LIBRARY_COVER_HOST) url.searchParams.set('default', 'false');
  url.hash = '';
  return url.href;
}
