import {createClient} from '@supabase/supabase-js';
import {supabaseConfig} from './config';

const {url, key} = supabaseConfig();
export const publicSupabase = createClient(url, key, {
  auth: {persistSession: false, autoRefreshToken: false, detectSessionInUrl: false},
});
