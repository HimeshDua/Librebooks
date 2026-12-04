import {getAdminAccess} from '@/lib/auth/admin';
import {notFound, redirect} from 'next/navigation';
import {RebuildCategories} from './rebuild-form';

export default async function CategoryPage() {
  const access = await getAdminAccess();
  if (access.status === 'unauthenticated') redirect('/auth/login');
  if (access.status !== 'authorized') notFound();

  return (
    <div className="min-h-[69vh] flex flex-col gap-4 text-center justify-center">
      <h1 className="text-xl font-semibold">Fetch Bookshelves</h1>
      <RebuildCategories />
    </div>
  );
}
