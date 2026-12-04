import {getAdminAccess} from '@/lib/auth/admin';
import {importRequestSchema} from '@/lib/library/catalog/import-schemas';
import {notFound, redirect} from 'next/navigation';
import ImportBooksForm from './import-books-form';

export default async function ImportBooksPage({
  searchParams,
}: {
  searchParams: Promise<{page?: string | string[]}>;
}) {
  const access = await getAdminAccess();
  if (access.status === 'unauthenticated') redirect('/auth/login');
  if (access.status === 'forbidden') notFound();

  const {page} = await searchParams;
  const requested = importRequestSchema.safeParse({page: typeof page === 'string' ? Number(page) : 1});

  return <ImportBooksForm startPage={requested.data?.page ?? 1} />;
}
