import 'server-only';

import {createClient} from '@/lib/supabase/server';

export async function getAdminAccess() {
  const supabase = await createClient();
  const {data: {user}, error} = await supabase.auth.getUser();

  if (error || !user) return {status: 'unauthenticated'} as const;

  const adminIds = process.env.LIBREBOOKS_ADMIN_USER_IDS?.split(',').map(id => id.trim());
  if (!adminIds?.includes(user.id)) return {status: 'forbidden'} as const;

  return {status: 'authorized', supabase} as const;
}
