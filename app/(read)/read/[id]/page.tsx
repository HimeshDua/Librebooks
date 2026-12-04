import BookReader from '@/components/read/reader-block';
import {bookIdSchema} from '@/lib/reader/schemas';
import {notFound} from 'next/navigation';

export default async function ReadPage({params}: {params: Promise<{id: string}>}) {
  const id = bookIdSchema.safeParse((await params).id);
  if (!id.success) notFound();

  return <BookReader key={id.data} id={id.data} />;
}
