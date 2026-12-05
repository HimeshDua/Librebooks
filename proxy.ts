import {updateSession} from '@/lib/supabase/middleware';
import {NextResponse, type NextRequest} from 'next/server';

const sessionFreePaths = new Set([
  '/offline',
  '/sw.js',
  '/robots.txt',
  '/llms.txt',
  '/manifest.webmanifest',
  '/sitemap.xml',
]);

export async function proxy(request: NextRequest) {
  const {pathname} = request.nextUrl;
  if (sessionFreePaths.has(pathname) || pathname.startsWith('/sitemap/')) return NextResponse.next();

  return await updateSession(request);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
