import {BOOK_COVER_FALLBACK, getBookCoverSrc} from '@/lib/library/books/cover';
import {getBookBySlug} from '@/lib/library/books/get-book-by-slug';
import {bookDescriptionMetaData} from '@/lib/library/books/utils';
import {socialImage} from '@/lib/seo/metadata';
import {JsonLd} from '@/lib/seo/json-ld';
import {siteName, siteUrl} from '@/lib/seo/site';
import type {Book} from '@/types/book';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';

function describeBook(book: Book) {
  const author = book.author.trim();
  const authorName = author && !/^unknown( author)?$/i.test(author) ? author : undefined;
  const title = authorName ? `${book.title} by ${authorName}` : book.title;
  const readerUrl =
    book.epub_url && book.gutenberg_id != null ? siteUrl(`/read/${book.gutenberg_id}`) : undefined;
  const summary = book.summaries.find(value => value.trim())?.trim();
  const description =
    summary ||
    (readerUrl
      ? `Read ${title} online for free on ${siteName}.`
      : `Find ${title} in the ${siteName} library.`);
  const cover = getBookCoverSrc(book.cover_url);

  return {
    authorName,
    title,
    description,
    readerUrl,
    url: siteUrl(`/book/${encodeURIComponent(book.slug)}`),
    // Open Library can return a missing-cover response that social crawlers cannot recover from.
    image: cover === BOOK_COVER_FALLBACK || cover.startsWith('https://covers.openlibrary.org/')
      ? undefined
      : {url: siteUrl(cover), alt: `Cover of ${book.title}`},
  };
}

export function StructuredData({book}: {book: Book}) {
  const {authorName, description, readerUrl, url, image} = describeBook(book);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Book',
        '@id': `${url}#book`,
        url,
        name: book.title,
        author: authorName ? {'@type': 'Person', name: authorName} : undefined,
        description,
        bookFormat: book.epub_url ? 'https://schema.org/EBook' : undefined,
        inLanguage: book.languages.length ? book.languages : undefined,
        isAccessibleForFree: book.epub_url ? true : undefined,
        image: image?.url,
        sameAs:
          book.gutenberg_id == null ? undefined : `https://www.gutenberg.org/ebooks/${book.gutenberg_id}`,
        potentialAction: readerUrl ? {'@type': 'ReadAction', target: readerUrl} : undefined,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: siteUrl('/')},
          {'@type': 'ListItem', position: 2, name: 'Library', item: siteUrl('/library')},
          {'@type': 'ListItem', position: 3, name: book.title, item: url},
        ],
      },
    ],
  };

  return <JsonLd data={data} />;
}

export async function generateMetadataComponent({
  params,
}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params;
  const book = await getBookBySlug(slug);
  if (!book) notFound();

  const {authorName, title, description, url, image} = describeBook(book);
  const socialTitle = `${title} | ${siteName}`;
  const metaDescription = bookDescriptionMetaData(description);

  return {
    title,
    description: metaDescription,
    authors: authorName ? [{name: authorName}] : null,
    alternates: {canonical: url},
    openGraph: {
      type: 'book',
      url,
      title: socialTitle,
      description: metaDescription,
      siteName,
      images: [image ?? socialImage],
    },
    twitter: {
      card: image ? 'summary' : 'summary_large_image',
      title: socialTitle,
      description: metaDescription,
      images: [image ?? socialImage],
    },
  };
}
