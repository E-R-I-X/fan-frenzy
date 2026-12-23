// The whole Supabase kit, for live battles (realtime) and Google sign-in. Load it only from code that is itself loaded
// when needed (components/Battle.tsx), or with import() (lib/account.ts): never from something every page uses.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { googleSignIn, onlineReady, SUPABASE_KEY, SUPABASE_URL } from './supabase';

let client: SupabaseClient | null = null;

export function battleClient(): SupabaseClient | null {
  if (!onlineReady) return null;
  client ??= createClient(SUPABASE_URL as string, SUPABASE_KEY as string, {
    // without Google sign-in, nobody signs in, so nothing is kept; with it, the sign-in is kept on this device
    auth: googleSignIn
      ? { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' }
      : { persistSession: false, autoRefreshToken: false },
    realtime: { params: { eventsPerSecond: 20 } },
  });
  return client;
}
