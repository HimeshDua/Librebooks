import {z} from 'zod';

const settings = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  key: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

const config = z.object({url: z.httpUrl(), key: z.string().min(1)}).safeParse(settings);
export const hasSupabaseConfig = config.success;

export function supabaseConfig() {
  if (!config.success) throw new Error('Configure the Supabase URL and public key.');
  return config.data;
}
