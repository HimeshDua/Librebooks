import {createBrowserClient} from '@supabase/ssr';
import {supabaseConfig} from './config';

export function getBrowserClient() {
  const {url, key} = supabaseConfig();
  return createBrowserClient(url, key);
}
