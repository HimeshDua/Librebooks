import type {MetadataRoute} from 'next';
import {getSitemapIds, sitemapBooks, siteOrigin} from '@/lib/library/sitemap/queries';

export const revalidate = 3600;

export async function generateSitemaps() {
  return getSitemapIds();
}

export default async function sitemap({id}: {id: Promise<string>}): Promise<MetadataRoute.Sitemap> {
  const shard = Number(await id);
  const books = await sitemapBooks(shard);
  const routes: MetadataRoute.Sitemap = shard === 0
    ? ['', '/library', '/about'].map(path => ({url: siteOrigin + path}))
    : [];
  return [...routes, ...books.map(book => ({
    url: `${siteOrigin}/book/${encodeURIComponent(book.slug)}`,
    lastModified: book.created_at,
  }))];
}
