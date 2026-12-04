import {redirectPath} from '@/lib/auth/redirect-path';
import {createClient} from '@/lib/supabase/server';
import {NextResponse} from 'next/server';

export async function GET(request: Request) {
  const {searchParams, origin} = new URL(request.url);
  const base = process.env.NEXT_PUBLIC_SITE_URL || origin;
  const code = searchParams.get('code');
  if (code) {
    const supabase = await createClient();
    const {error} = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(redirectPath(searchParams.get('next')), base));
  }
  return NextResponse.redirect(new URL('/auth/error', base));
}
