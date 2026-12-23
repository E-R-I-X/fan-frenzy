// Supabase powers the online features: leaderboards, Ask the crowd, votes, cloud saves and live battles.
// Without the two environment variables the game still works, with those features switched off.
// Every page uses this small client (reading, writing and calling functions). Battles and Google sign-in need the whole
// kit, five times the size, so it's apart in lib/supabase-full.ts and only loads with them.
import { PostgrestClient } from '@supabase/postgrest-js';

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const onlineReady = Boolean(SUPABASE_URL && SUPABASE_KEY);

/** Sign in with Google (lib/account.ts): on once it's set up in Google Cloud and Supabase and NEXT_PUBLIC_GOOGLE_SIGNIN=1. */
export const googleSignIn = onlineReady && process.env.NEXT_PUBLIC_GOOGLE_SIGNIN === '1';

let client: PostgrestClient | null = null;

export function supabase(): PostgrestClient | null {
  if (!onlineReady) return null;
  client ??= new PostgrestClient(`${(SUPABASE_URL as string).replace(/\/+$/, '')}/rest/v1`, {
    headers: { apikey: SUPABASE_KEY as string, Authorization: `Bearer ${SUPABASE_KEY}` },
  });
  return client;
}
