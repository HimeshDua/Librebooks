import {generateMetadataComponent} from '@/components/book/metadata';
import {getBookBySlug} from '@/lib/library/books/get-book-by-slug';
import {notFound} from 'next/navigation';
import {getCurrentUser} from '@/lib/auth/current-user';
import SuggestedBookSection from '@/components/book/suggested/suggested-books';
import DetailedBookSection from '@/components/book/detailed-book';
export const generateMetadata = generateMetadataComponent;

type Props = {
  params: Promise<{slug: string}>;
};

export default async function BookPage({params}: Props) {
  const {slug} = await params;
  if (!slug) return notFound();
  const [book, user] = await Promise.all([getBookBySlug(slug), getCurrentUser()]);
  if (!book) return notFound();
  const userId = user?.id ?? null;

  return (
    <div className="max-w-6xl min-h-[85vh] flex flex-col w-full gap-y-8 px-4 pb-12 md:pb-20 mx-auto">
      <DetailedBookSection book={book} userId={userId} />
      <SuggestedBookSection currentBookId={book.id} languages={book.languages} userId={userId} />
    </div>
  );
}
