'use server';

import {createClient} from '@/lib/supabase/server';

export const logout = async () => {
  const supabase = await createClient();
  const {error} = await supabase.auth.signOut();
  if (error) {
    console.error(error);
    return {error: 'Could not log out. Please try again.'};
  }
  return {error: null};
};
