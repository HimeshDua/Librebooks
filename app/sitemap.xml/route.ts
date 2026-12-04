import {getSitemapIds, siteOrigin} from '@/lib/library/sitemap/queries';

export const revalidate = 3600;
export const dynamic = 'force-static';

export async function GET() {
  const shards = await getSitemapIds();
  const entries = shards.map(({id}) => `<sitemap><loc>${siteOrigin}/sitemap/${id}.xml</loc></sitemap>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</sitemapindex>`, {
    headers: {'Content-Type': 'application/xml'},
  });
}
