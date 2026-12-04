import {getAdminAccess} from '@/lib/auth/admin';
import {generateSlug} from '@/lib/getSlugfromTitle';
import {CATALOG_CACHE_TAG} from '@/lib/library/catalog/config';
import {
  gutenbergPageSchema,
  importRequestSchema,
  type importResultSchema,
} from '@/lib/library/catalog/import-schemas';
import {revalidateTag} from 'next/cache';
import {NextResponse} from 'next/server';
import {z} from 'zod';

const endPageSchema = z.coerce.number().int().positive().default(2425);
const existingBooksSchema = z.array(z.object({gutenberg_id: z.int().positive()}));

export async function POST(request: Request) {
  const access = await getAdminAccess();
  if (access.status === 'unauthenticated') {
    return NextResponse.json({error: 'Sign in to import books.'}, {status: 401});
  }
  if (access.status === 'forbidden') {
    return NextResponse.json({error: 'Administrator access is required.'}, {status: 403});
  }

  const endPage = endPageSchema.safeParse(process.env.TOTAL_GUTENBERG_PAGE?.trim() || undefined);
  if (!endPage.success) {
    return NextResponse.json({error: 'The import page limit is invalid.'}, {status: 500});
  }

  const contentType = request.headers.get('content-type')?.split(';', 1)[0];
  if (contentType !== 'application/json') {
    return NextResponse.json({error: 'The request must be JSON.'}, {status: 415});
  }

  const input = importRequestSchema.safeParse(await request.json().catch(() => null));
  if (!input.success || input.data.page > endPage.data) {
    return NextResponse.json({error: 'The import page is outside the configured range.'}, {status: 400});
  }

  const {page} = input.data;
  let responsePage: z.infer<typeof gutenbergPageSchema>;

  try {
    const response = await fetch(`https://gutendex.com/books?page=${page}`, {
      cache: 'no-store',
      signal: request.signal,
    });
    if (!response.ok) {
      return NextResponse.json({error: `Gutendex returned HTTP ${response.status}.`}, {status: 502});
    }

    const parsed = gutenbergPageSchema.safeParse(await response.json());
    if (!parsed.success) {
      return NextResponse.json({error: 'Gutendex returned invalid book data.'}, {status: 502});
    }
    responsePage = parsed.data;
  } catch {
    return NextResponse.json({error: 'Could not read the Gutendex response.'}, {status: 502});
  }

  const result: z.infer<typeof importResultSchema> = {
    nextPage: responsePage.next && page < endPage.data ? page + 1 : null,
    importedBooksCount: 0,
    skippedBooksCount: 0,
  };
  if (responsePage.results.length === 0) return NextResponse.json(result);

  const {supabase} = access;
  const {data: existing, error} = await supabase
    .from('book')
    .select('gutenberg_id')
    .in('gutenberg_id', responsePage.results.map(book => book.id))
    .abortSignal(request.signal);

  const existingBooks = existingBooksSchema.safeParse(existing);
  if (error || !existingBooks.success) {
    return NextResponse.json({error: 'Could not check for existing books.'}, {status: 500});
  }

  const existingIds = new Set(existingBooks.data.map(book => book.gutenberg_id));
  const inserts = responsePage.results.flatMap(book => {
    if (existingIds.has(book.id)) return [];

    existingIds.add(book.id);

    const id = String(book.id);
    const titleSlug = generateSlug(book.title, {maxLen: 199 - id.length});
    return [{
      gutenberg_id: book.id,
      slug: titleSlug ? `${titleSlug}-${id}` : id,
      title: book.title,
      author: book.authors.map(author => author.name).join(', ') || 'Unknown',
      cover_url: book.formats['image/jpeg'],
      summaries: book.summaries,
      languages: book.languages,
      epub_url: book.formats['application/epub+zip'],
      pdf_url: book.formats['text/html'],
      source: 'Gutenberg',
      bookshelves: book.bookshelves,
      copyright: book.copyright ?? false,
      download_count: book.download_count,
    }];
  });

  if (inserts.length > 0) {
    if (request.signal.aborted) {
      return NextResponse.json({error: 'The import request was canceled.'}, {status: 408});
    }
    const {error: insertError} = await supabase.from('book').insert(inserts);
    if (insertError) {
      return NextResponse.json({error: 'Could not save the books.'}, {status: 500});
    }
    revalidateTag(CATALOG_CACHE_TAG, 'max');
  }

  return NextResponse.json({
    ...result,
    importedBooksCount: inserts.length,
    skippedBooksCount: responsePage.results.length - inserts.length,
  });
}
