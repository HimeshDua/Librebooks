import {siteDescription, siteName, siteUrl} from '@/lib/seo/site';

export const dynamic = 'force-static';

export function GET() {
  const content = `# ${siteName}

> ${siteDescription}

Search the library by title or author. Book pages provide the title, author, available languages, and a summary when the catalog has one. When a page offers Read Online, anyone can open the browser reader. EPUB downloads through the site require signing in.

When citing a book, use its canonical Readhanded book page. The catalog draws from Project Gutenberg via Gutendex.

## Public pages

- [Readhanded](${siteUrl('/')}): Start with featured books and genres.
- [Library](${siteUrl('/library')}): Browse or search the catalog.
- [About](${siteUrl('/about')}): Learn about Readhanded.
- [Sitemap](${siteUrl('/sitemap.xml')}): Find canonical URLs for individual book pages.
`;

  return new Response(content, {
    headers: {'Content-Type': 'text/plain; charset=utf-8'},
  });
}
