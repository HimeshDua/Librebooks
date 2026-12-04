import {createClient} from '@/lib/supabase/server';
import {redirectPath} from '@/lib/auth/redirect-path';
import {redirect} from 'next/navigation';
import {type NextRequest} from 'next/server';
import {z} from 'zod';

const confirmation = z.object({
  token_hash: z.string().min(1),
  type: z.enum(['signup', 'invite', 'magiclink', 'recovery', 'email_change', 'email']),
});

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const input = confirmation.safeParse(Object.fromEntries(params));
  if (!input.success) redirect('/auth/error?error=Invalid%20confirmation%20link');
  const supabase = await createClient();
  const {error} = await supabase.auth.verifyOtp(input.data);
  if (error) redirect(`/auth/error?${new URLSearchParams({error: error.message})}`);
  redirect(redirectPath(params.get('next')));
}
