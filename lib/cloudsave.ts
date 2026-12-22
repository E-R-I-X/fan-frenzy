// Cloud save: a copy of this device's progress is kept online, so it can come back after the browser is
// cleared or the player changes phones. The player gets a save code (on their profile page) to restore it.
// Needs supabase/v15.sql. Without Supabase the game works as before, just without the online copy.
import { getProfile } from './profile';
import { load, onSave, save } from './storage';
import { onlineReady, supabase } from './supabase';

/** Saved in the browser but never copied online: the admin passphrase, staff flags, live-battle and visit state. */
const SKIP = new Set([
  'ff-admin',
  'ff-staff',
  'ff-staff-set',
  'ff-session',
  'ff-battle',
  'ff-installable',
  'ff-install-tip-until',
  'ff-save',
  'ff-linked',
  'ff-moved',
  'ff-remind-old',
]);

/** Daily results older than this many are left out, so the copy stays small. */
const MAX_DAILIES = 500;

const STATE_KEY = 'ff-save';

export interface SaveState {
  /** The save code, like K7QM3XRP9TDA (shown as K7QM-3XRP-9TDA). */
  code: string;
  /** When the last copy went online (ms). */
  at: number;
}

export function isProgressKey(k: string): boolean {
  return k.startsWith('ff-') && !SKIP.has(k);
}

/**
 * The progress to copy online, from the browser's saved values (key → JSON text).
 * Keeps only progress keys, drops anything that isn't valid JSON, and keeps the newest dailies.
 */
export function pickProgress(raw: Record<string, string>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const dailies: string[] = [];
  for (const [k, v] of Object.entries(raw)) {
    if (!isProgressKey(k)) continue;
    let val: unknown;
    try {
      val = JSON.parse(v);
    } catch {
      continue;
    }
    out[k] = val;
    if (k.startsWith('ff-daily-')) dailies.push(k);
  }
  if (dailies.length > MAX_DAILIES) {
    // ff-daily-<show>-<YYYY-MM-DD>: newest days first
    dailies.sort((a, b) => b.slice(-10).localeCompare(a.slice(-10)));
    for (const k of dailies.slice(MAX_DAILIES)) delete out[k];
  }
  return out;
}

/** True once there's something worth keeping: a finished round or a daily. */
export function hasProgress(data: Record<string, unknown>): boolean {
  const stats = data['ff-stats'] as { rounds?: number } | undefined;
  return Boolean(stats && typeof stats.rounds === 'number' && stats.rounds > 0) || Object.keys(data).some((k) => k.startsWith('ff-daily-'));
}

/** A restored copy must be an object of progress keys, with a profile that has an id and a key. */
export function validRestore(data: unknown): data is Record<string, unknown> {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  const d = data as Record<string, unknown>;
  const p = d['ff-profile'] as { id?: unknown; key?: unknown } | undefined;
  if (!p || typeof p.id !== 'string' || typeof p.key !== 'string' || p.key.length < 16) return false;
  return Object.keys(d).every(isProgressKey);
}

/** K7QM3XRP9TDA → K7QM-3XRP-9TDA */
export function formatCode(code: string): string {
  const c = cleanCode(code);
  return c.match(/.{1,4}/g)?.join('-') ?? c;
}

/** What the player typed, as the plain 12 letters: spaces, dashes and lower case are fine. */
export function cleanCode(input: string): string {
  return input.replace(/[^a-z0-9]/gi, '').toUpperCase();
}

export function looksLikeCode(input: string): boolean {
  return /^[A-HJ-NP-Z2-9]{12}$/.test(cleanCode(input));
}

// ---------- in the browser ----------

const listeners = new Set<() => void>();

export function getSaveState(): SaveState | null {
  const s = load<SaveState | null>(STATE_KEY, null);
  return s && typeof s.code === 'string' && s.code ? s : null;
}

export function onSaveState(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function readBrowser(): Record<string, string> {
  const raw: Record<string, string> = {};
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (!k) continue;
      const v = window.localStorage.getItem(k);
      if (v != null) raw[k] = v;
    }
  } catch {
    /* storage blocked: nothing to copy */
  }
  return raw;
}

let busy = false;
let again = false;

/** Copies this device's progress online now. Returns the save code, or null if it couldn't. */
export async function backupNow(): Promise<string | null> {
  const sb = supabase();
  if (!sb || typeof window === 'undefined') return null;
  if (busy) {
    again = true;
    return getSaveState()?.code ?? null;
  }
  const data = pickProgress(readBrowser());
  if (!hasProgress(data)) return null;
  const p = getProfile();
  data['ff-profile'] = load('ff-profile', p); // make sure the id and key are in the copy
  busy = true;
  try {
    const { data: code, error } = await sb.rpc('save_progress', { p_key: p.key, p_id: p.id, p_data: data });
    if (error || typeof code !== 'string' || !code) return null;
    save(STATE_KEY, { code, at: Date.now() } satisfies SaveState);
    listeners.forEach((fn) => fn());
    return code;
  } catch {
    return null;
  } finally {
    busy = false;
    if (again) {
      again = false;
      queueBackup();
    }
  }
}

let timer: ReturnType<typeof setTimeout> | undefined;
let pending = false;

/** Copies online a few seconds after the last change (a round saves several things at once). */
export function queueBackup(delay = 4000): void {
  if (typeof window === 'undefined' || !onlineReady) return;
  pending = true;
  clearTimeout(timer);
  timer = setTimeout(() => {
    pending = false;
    void backupNow();
  }, delay);
}

let started = false;

/** Starts watching for progress to copy online. Called once per visit (components/CloudSave.tsx). */
export function startCloudSave(): void {
  if (started || typeof window === 'undefined' || !onlineReady) return;
  started = true;
  onSave((key) => {
    if (isProgressKey(key)) queueBackup();
  });
  // leaving the page: send what's waiting instead of losing it
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && pending) {
      clearTimeout(timer);
      pending = false;
      void backupNow();
    }
  });
  // players who already had progress before cloud saves (or haven't been copied for a day) get copied now
  const s = getSaveState();
  if (!s || Date.now() - s.at > 86400000) queueBackup(2500);
}

export type RestoreResult = 'ok' | 'not-found' | 'offline' | 'error';

/** Looks up a save code. Returns the progress, without changing anything on this device yet. */
export async function fetchSave(input: string): Promise<{ result: RestoreResult; data?: Record<string, unknown> }> {
  const sb = supabase();
  if (!sb) return { result: 'offline' };
  if (!looksLikeCode(input)) return { result: 'not-found' };
  try {
    const { data, error } = await sb.rpc('load_progress', { p_code: cleanCode(input) });
    if (error) return { result: 'error' };
    if (!validRestore(data)) return { result: 'not-found' };
    return { result: 'ok', data };
  } catch {
    return { result: 'error' };
  }
}

/** Replaces this device's progress with a restored copy, then reloads so every screen picks it up. */
export function applyRestore(data: Record<string, unknown>, code: string): void {
  try {
    const old: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && isProgressKey(k)) old.push(k);
    }
    for (const k of old) window.localStorage.removeItem(k);
    for (const [k, v] of Object.entries(data)) window.localStorage.setItem(k, JSON.stringify(v));
    window.localStorage.setItem(STATE_KEY, JSON.stringify({ code: cleanCode(code), at: Date.now() } satisfies SaveState));
  } catch {
    /* storage blocked: nothing we can do */
  }
  window.location.reload();
}
