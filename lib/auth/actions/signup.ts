'use server';

import {createClient} from '@/lib/supabase/server';
import {readCredentials} from '../schema';
import {redirect} from 'next/navigation';

type SignupState = {
  error?: string;
};

export async function signup(_prevState: SignupState, formData: FormData): Promise<SignupState> {
  const result = readCredentials(formData);
  if (!result.success) return {error: 'Enter a valid email and password.'};
  const {email, password} = result.data;

  const supabase = await createClient();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://librebooks.vercel.app';

  const {error} = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${siteUrl}/api/auth/callback`,
    },
  });

  if (error) {
    return {error: error.message};
  }

  redirect('/library');
}
