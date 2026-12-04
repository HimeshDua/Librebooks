import {bookIdSchema, epubSchema} from '@/lib/reader/schemas';
import {NextResponse} from 'next/server';

export async function GET(request: Request, {params}: {params: Promise<{id: string}>}) {
  const id = bookIdSchema.safeParse((await params).id);
  if (!id.success) return NextResponse.json({error: 'Invalid book ID'}, {status: 400});

  const epubUrl = `https://www.gutenberg.org/ebooks/${id.data}.epub.images`;

  try {
    const response = await fetch(epubUrl, {cache: 'no-store', signal: request.signal});
    if (!response.ok) {
      const status = response.status === 404 ? 404 : 502;
      return NextResponse.json({error: 'Gutenberg could not provide this EPUB.'}, {status});
    }

    const epub = epubSchema.safeParse(await response.arrayBuffer());
    if (!epub.success) {
      return NextResponse.json({error: 'Gutenberg returned an invalid EPUB.'}, {status: 502});
    }

    return new NextResponse(epub.data, {
      headers: {
        'Content-Type': 'application/epub+zip',
        'Cache-Control': 'public, max-age=604800, s-maxage=2592000, immutable',
      },
    });
  } catch {
    return NextResponse.json({error: 'Could not download this EPUB from Gutenberg.'}, {status: 502});
  }
}
