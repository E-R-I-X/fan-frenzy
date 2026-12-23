// Sign in with Google: links the player's cloud save (lib/cloudsave.ts) to their Google account, so
// signing in on any phone brings their progress back with no save code. Needs supabase/v16.sql, Google
// turned on in Supabase, and NEXT_PUBLIC_GOOGLE_SIGNIN=1 on Vercel. Until then none of this shows.
import { backupNow, getSaveState, hasProgress, onSaveState, validRestore } from './cloudsave';
import { playerStats } from './badges';
import { getProfile } from './profile';
import { load, save } from './storage';
import { googleSignIn } from './supabase';

export { googleSignIn };

/** Signing in needs the whole Supabase kit, loaded the first time it's used. Null while Google sign-in is off. */
async function fullClient() {
  if (!googleSignIn) return null;
  try {
    return (await import('./supabase-full')).battleClient();
  } catch {
    return null;
  }
}

export interface Account {
  email: string;
}

/** The signed-in Google account on this device, or null. */
export async function getAccount(): Promise<Account | null> {
  const sb = await fullClient();
  if (!sb || !googleSignIn) return null;
  try {
    const { data } = await sb.auth.getSession();
    const email = data.session?.user?.email;
    return data.session ? { email: email ?? 'your Google account' } : null;
  } catch {
    return null;
  }
}

/** Sends the player to Google; they come back to their profile page, where linkAfterSignIn runs. */
export async function signInWithGoogle(): Promise<boolean> {
  const sb = await fullClient();
  if (!sb || !googleSignIn) return false;
  try {
    const { error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/me?signedin=1` },
    });
    return !error;
  } catch {
    return false;
  }
}

export async function signOut(): Promise<void> {
  const sb = await fullClient();
  if (!sb) return;
  try {
    await sb.auth.signOut({ scope: 'local' });
  } catch {
    /* already signed out */
  }
}

export type LinkResult =
  /** This device's save is linked (or there's nothing to link yet and nothing saved on the account). */
  | { kind: 'linked' }
  /** The account already has a different save: the player picks which to keep. */
  | { kind: 'choose'; saved: Record<string, unknown>; code: string; savedRounds: number; hereRounds: number }
  | { kind: 'error' };

function roundsIn(data: Record<string, unknown>): number {
  const s = data['ff-stats'] as { rounds?: number } | undefined;
  return typeof s?.rounds === 'number' ? s.rounds : 0;
}

/**
 * After signing in: if the Google account already has a save that isn't this device's, ask which to
 * keep; otherwise link this device's save (copying it online first if needed).
 */
export async function linkAfterSignIn(): Promise<LinkResult> {
  const sb = await fullClient();
  if (!sb) return { kind: 'error' };
  try {
    const here = playerStats().rounds;
    const { data: mine, error } = await sb.rpc('my_save');
    if (error) return { kind: 'error' };
    const local = getSaveState()?.code;
    const saved = mine as { code?: string; data?: unknown } | null;
    if (saved?.code && saved.code !== local && validRestore(saved.data)) {
      // a fresh device with nothing on it just takes the saved progress; otherwise the player chooses
      return { kind: 'choose', saved: saved.data, code: saved.code, savedRounds: roundsIn(saved.data), hereRounds: here };
    }
    return (await linkHere(false)) ? { kind: 'linked' } : { kind: 'error' };
  } catch {
    return { kind: 'error' };
  }
}

/** Links this device's save to the signed-in account (force: move the link from another save). */
export async function linkHere(force: boolean): Promise<boolean> {
  const sb = await fullClient();
  if (!sb) return false;
  // nothing played yet: nothing to link; backupNow links it later, once there's a first round
  if (!getSaveState()) {
    const code = await backupNow();
    if (!code) return !hasLocalProgress();
  }
  try {
    const { data, error } = await sb.rpc('link_save', { p_key: getProfile().key, p_force: force });
    if (error) return false;
    if (data === 'TAKEN') return false;
    save(LINKED_KEY, true);
    return true;
  } catch {
    return false;
  }
}

function hasLocalProgress(): boolean {
  return hasProgress({ 'ff-stats': load('ff-stats', null) });
}

/** Set once this device's save is linked, so the results screen stops asking. */
const LINKED_KEY = 'ff-linked';

export function isLinkedHere(): boolean {
  return load<boolean>(LINKED_KEY, false);
}

// ---------- the results-screen prompt ----------

/** After "Not now", ask again only once this many more rounds are played. */
const SNOOZE_ROUNDS = 5;
const NEXT_KEY = 'ff-signin-next';

/** Whether the results screen should ask the player to sign in (after their first finished round). */
export function shouldAskSignIn(): boolean {
  if (!googleSignIn || isLinkedHere()) return false;
  const rounds = playerStats().rounds;
  return rounds >= 1 && rounds >= load<number>(NEXT_KEY, 0);
}

export function snoozeSignIn(): void {
  save(NEXT_KEY, playerStats().rounds + SNOOZE_ROUNDS);
}

let started = false;

/**
 * Once per visit: if the player is signed in but their save isn't linked yet (they signed in before
 * playing, so there was nothing to link), link it as soon as their first round is copied online.
 */
export function startAccount(): void {
  if (started || typeof window === 'undefined' || !googleSignIn) return;
  started = true;
  onSaveState(() => {
    if (isLinkedHere()) return;
    void getAccount().then((a) => {
      if (a) void linkHere(false);
    });
  });
}
