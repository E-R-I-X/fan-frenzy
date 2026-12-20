// Supabase powers the online features: live battles, Ask the crowd and leaderboards.
// Without the two environment variables the game still works, with those features switched off.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const onlineReady = Boolean(url && key);

/** Sign in with Google (lib/account.ts): on once it's set up in Google Cloud and Supabase and NEXT_PUBLIC_GOOGLE_SIGNIN=1. */
export const googleSignIn = onlineReady && process.env.NEXT_PUBLIC_GOOGLE_SIGNIN === '1';

let client: SupabaseClient | null = null;

export function supabase(): SupabaseClient | null {
  if (!onlineReady) return null;
  if (!client) {
    client = createClient(url as string, key as string, {
      // without Google sign-in, nobody signs in, so nothing is kept; with it, the sign-in is kept on this device
      auth: googleSignIn
        ? { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' }
        : { persistSession: false, autoRefreshToken: false },
      realtime: { params: { eventsPerSecond: 20 } },
    });
  }
  return client;
}
