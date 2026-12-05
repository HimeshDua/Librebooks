import {getSitemapIds, sitemapBooks} from '@/lib/library/sitemap/queries';
import {parseShard, sitemapResponse} from '@/lib/library/sitemap/xml';
import {siteUrl} from '@/lib/seo/site';

export const revalidate = 3600;
export const dynamic = 'force-static';

export async function GET(_request: Request, {params}: {params: Promise<{file: string}>}) {
  const shard = parseShard((await params).file);
  if (shard === null || shard >= (await getSitemapIds()).length) {
    return new Response('Unknown sitemap', {status: 404});
  }
  const books = await sitemapBooks(shard);
  const paths = shard === 0 ? ['/', '/library', '/about'] : [];
  for (const book of books) paths.push('/book/' + encodeURIComponent(book.slug));
  return sitemapResponse('pages', paths.map(siteUrl));
}
