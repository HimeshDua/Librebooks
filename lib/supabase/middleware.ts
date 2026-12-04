import {createServerClient} from '@supabase/ssr';
import {NextResponse, type NextRequest} from 'next/server';
import {hasSupabaseConfig, supabaseConfig} from './config';

export async function updateSession(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (!hasSupabaseConfig || pathname.startsWith('/api/') || pathname.startsWith('/auth/')) {
    return NextResponse.next();
  }

  if (!request.cookies.getAll().some(cookie => cookie.name.startsWith('sb-'))) {
    return NextResponse.next();
  }

  let response = NextResponse.next({request});
  const {url, key} = supabaseConfig();
  const client = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(updates) {
        for (const {name, value} of updates) request.cookies.set(name, value);
        response = NextResponse.next({request});
        response.headers.set('Cache-Control', 'private, no-store');
        for (const {name, value, options} of updates) response.cookies.set(name, value, options);
      },
    },
  });
  await client.auth.getClaims();
  return response;
}
