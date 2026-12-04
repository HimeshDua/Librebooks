// Bound each XML document independently of PostgREST's per-request row limit.
export const idsPerSitemap = 10_000;

export function sitemapIds(lastBookId: number) {
  const length = Math.max(1, Math.ceil(lastBookId / idsPerSitemap));
  return Array.from({length}, (_, id) => ({id}));
}
