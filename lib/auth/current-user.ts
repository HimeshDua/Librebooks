import 'server-only';
import {cache} from 'react';
import {createClient} from '@/lib/supabase/server';

export type CurrentUser = {id: string; email?: string; emailVerified: boolean};

// Share the verified identity within one server render. Only menu fields cross into the browser.
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const supabase = await createClient();
  const {data: {user}} = await supabase.auth.getUser();
  return user ? {id: user.id, email: user.email, emailVerified: !!user.email_confirmed_at} : null;
});
