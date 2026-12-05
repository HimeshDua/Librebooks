import {getSitemapIds} from '@/lib/library/sitemap/queries';
import {sitemapResponse} from '@/lib/library/sitemap/xml';
import {siteUrl} from '@/lib/seo/site';

export const revalidate = 3600;
export const dynamic = 'force-static';

export async function GET() {
  const shards = await getSitemapIds();
  return sitemapResponse('index', shards.map(({id}) => siteUrl(`/sitemap/${id}.xml`)));
}
