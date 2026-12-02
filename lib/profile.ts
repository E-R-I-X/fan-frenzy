'use client';
// Your player profile: a picture, a colour and a favourite quiz, with your stats and badges.
// It lives on this device. When the site is online it's also saved to Supabase, so other
// players can tap your name on a leaderboard or challenge and see your card.
import { useSyncExternalStore } from 'react';
import { BADGES, dailyStreak, earnedBadges, playerStats } from './badges';
import { getSettings } from './settings';
import { load, save } from './storage';
import { supabase } from './supabase';

import { AVATAR_COLORS, AVATARS } from './avatars';

export { AVATAR_COLORS, AVATARS };

export interface Profile {
  /** Public id, shown with your scores. */
  id: string;
  /** Secret that proves this device owns the profile. Never shown or shared. */
  key: string;
  avatar: string;
  color: number;
  /** Favourite quiz (a show id), or '' to work it out from what you play most. */
  fav: string;
  /** When this profile was made (YYYY-MM-DD). */
  since: string;
}

/** What other players can see. */
export interface PublicProfile {
  id: string;
  name: string;
  avatar: string;
  color: number;
  fav: string | null;
  stats: PublicStats;
  created_at?: string;
}

export interface PublicStats {
  rounds?: number;
  accuracy?: number;
  bestStreak?: number;
  streak?: number;
  badges?: number;
  battles?: number;
  wins?: number;
  quizzes?: number;
}

const KEY = 'ff-profile';

function uuid(): string {
  const c = typeof crypto !== 'undefined' ? crypto : undefined;
  if (c?.randomUUID) return c.randomUUID();
  const b = new Uint8Array(16);
  if (c?.getRandomValues) c.getRandomValues(b);
  else for (let i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

let state: Profile | null = null;
const listeners = new Set<() => void>();

// A copy of this device's id and key in a long-lived cookie, so the same phone keeps the same id
// (and isn't counted as a new player) if its saved data is cleared or the browser blocks storage.
const COOKIE = 'ff-id';

function readCookie(): { id: string; key: string } | null {
  try {
    const m = document.cookie.match(/(?:^|;\s*)ff-id=([^;]+)/);
    if (!m) return null;
    const [id, key] = decodeURIComponent(m[1]).split('.');
    return /^[0-9a-f-]{36}$/i.test(id) && key && key.length >= 16 ? { id, key } : null;
  } catch {
    return null;
  }
}

function writeCookie(id: string, key: string): void {
  try {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE}=${encodeURIComponent(`${id}.${key}`)}; Max-Age=63072000; Path=/; SameSite=Lax${secure}`;
  } catch {
    /* cookies blocked: local storage still works */
  }
}

export function getProfile(): Profile {
  if (state) return state;
  const client = typeof window !== 'undefined';
  const saved = load<Partial<Profile> | null>(KEY, null);
  const backup = client && (!saved?.id || !saved?.key) ? readCookie() : null;
  const fresh = !saved?.id || !saved?.key;
  state = {
    id: saved?.id || backup?.id || uuid(),
    key: saved?.key || backup?.key || `${uuid()}${uuid()}`.replace(/-/g, ''),
    avatar: saved?.avatar && ((AVATARS as readonly string[]).includes(saved.avatar) || BADGES.some((x) => x.icon === saved.avatar)) ? saved.avatar : AVATARS[Math.floor(Math.random() * AVATARS.length)],
    color: typeof saved?.color === 'number' && saved.color >= 0 && saved.color < AVATAR_COLORS.length ? saved.color : Math.floor(Math.random() * AVATAR_COLORS.length),
    fav: saved?.fav || '',
    since: saved?.since || new Date().toISOString().slice(0, 10),
  };
  if (client) {
    if (fresh) save(KEY, state);
    const c = readCookie();
    if (!c || c.id !== state.id || c.key !== state.key) writeCookie(state.id, state.key);
  }
  return state;
}

// keep every open tab on the same profile
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY || !e.newValue) return;
    state = null;
    getProfile();
    listeners.forEach((fn) => fn());
  });
}

export function updateProfile(patch: Partial<Omit<Profile, 'id' | 'key'>>): void {
  state = { ...getProfile(), ...patch };
  save(KEY, state);
  listeners.forEach((fn) => fn());
  queueSync();
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

const SERVER: Profile = { id: '', key: '', avatar: 'star', color: 1, fav: '', since: '' };

export function useProfile(): Profile {
  return useSyncExternalStore(subscribe, getProfile, () => SERVER);
}

export function avatarColor(i: number): string {
  return AVATAR_COLORS[((i % AVATAR_COLORS.length) + AVATAR_COLORS.length) % AVATAR_COLORS.length];
}

/** Your favourite quiz: the one you picked, or the one you've played most. */
export function favouriteShow(p: Profile = getProfile()): string {
  if (p.fav) return p.fav;
  const per = playerStats().per;
  return Object.entries(per).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '';
}

/** The numbers shown on your card. */
export function publicStats(): PublicStats {
  const s = playerStats();
  const earned = earnedBadges();
  return {
    rounds: s.rounds,
    accuracy: s.answered ? Math.round((s.correct / s.answered) * 100) : 0,
    bestStreak: s.bestStreak,
    streak: dailyStreak(),
    badges: BADGES.filter((b) => earned[b.id]).length,
    battles: s.battles,
    wins: s.wins,
    quizzes: s.shows.length,
  };
}

/** Saves the profile online (only once the player has a name). Fails quietly. */
export async function syncProfile(): Promise<boolean> {
  const sb = supabase();
  const name = getSettings().name.trim();
  if (!sb || !name) return false;
  const p = getProfile();
  try {
    const { data, error } = await sb.rpc('save_profile', {
      p_id: p.id,
      p_key: p.key,
      p_name: name.slice(0, 20),
      p_avatar: p.avatar,
      p_color: p.color,
      p_fav: favouriteShow(p),
      p_stats: publicStats(),
    });
    return !error && data !== false;
  } catch {
    return false;
  }
}

let syncTimer: ReturnType<typeof setTimeout> | undefined;
/** Saves online a moment after the last change (so picking colours doesn't send ten saves). */
export function queueSync(delay = 1200): void {
  if (typeof window === 'undefined') return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => void syncProfile(), delay);
}

const cache = new Map<string, PublicProfile | null>();

/** Profiles for a list of ids (missing ones are left out). */
export async function fetchProfiles(ids: (string | null | undefined)[]): Promise<Record<string, PublicProfile>> {
  const out: Record<string, PublicProfile> = {};
  const want = [...new Set(ids.filter((x): x is string => !!x && /^[0-9a-f-]{36}$/i.test(x)))];
  const missing = want.filter((id) => !cache.has(id));
  const sb = supabase();
  if (sb && missing.length) {
    try {
      const { data } = await sb.from('profiles').select('id, name, avatar, color, fav, stats, created_at').in('id', missing.slice(0, 100));
      for (const id of missing) cache.set(id, null);
      for (const row of (data || []) as PublicProfile[]) cache.set(row.id, row);
    } catch {
      /* show names without pictures */
    }
  }
  for (const id of want) {
    const p = cache.get(id);
    if (p) out[id] = p;
  }
  return out;
}

/** This player's own card, as others would see it. */
export function myPublicProfile(): PublicProfile {
  const p = getProfile();
  return { id: p.id, name: getSettings().name.trim() || 'You', avatar: p.avatar, color: p.color, fav: favouriteShow(p) || null, stats: publicStats() };
}
