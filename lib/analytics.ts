'use client';
// A private log of how the site is used, for the admin dashboard (see supabase/v12.sql).
// Each event carries this device's random id and what happened: no names, emails or addresses.
import { getProfile } from './profile';
import { getSettings } from './settings';
import { supabase } from './supabase';

export type EventName =
  | 'session'
  | 'round_start'
  | 'round_end'
  | 'round_quit'
  | 'battle_host'
  | 'battle_join'
  | 'battle_start'
  | 'battle_end'
  | 'challenge_make'
  | 'challenge_open'
  | 'challenge_play'
  | 'share'
  | 'install'
  | 'report'
  | 'vote'
  | 'profile';

export interface EventProps {
  show?: string;
  kind?: string;
  mode?: string;
  n?: number;
  score?: number;
  correct?: number;
  secs?: number;
  won?: boolean;
  info?: Record<string, string | number | boolean | null>;
}

/** Sends one event. Never throws and never holds anything up. */
export function logEvent(event: EventName, p: EventProps = {}): void {
  const sb = supabase();
  if (!sb || typeof window === 'undefined') return;
  try {
    void sb
      .rpc('log_event', {
        p_device: getProfile().id,
        p_event: event,
        p_show: p.show ?? null,
        p_kind: p.kind ?? null,
        p_mode: p.mode ?? null,
        p_n: p.n == null ? null : Math.round(p.n),
        p_score: p.score == null ? null : Math.round(p.score),
        p_correct: p.correct == null ? null : Math.round(p.correct),
        p_secs: p.secs == null || !Number.isFinite(p.secs) ? null : Math.round(p.secs * 10) / 10,
        p_won: p.won ?? null,
        p_info: p.info ?? {},
      })
      .then(
        () => undefined,
        () => undefined,
      );
  } catch {
    /* analytics must never break the game */
  }
}

/** Once per visit: which page people land on, where they came from, and how they play. */
export function logSession(): void {
  if (typeof window === 'undefined') return;
  try {
    if (sessionStorage.getItem('ff-session')) return;
    sessionStorage.setItem('ff-session', '1');
  } catch {
    return;
  }
  let ref = '';
  try {
    const r = document.referrer ? new URL(document.referrer) : null;
    if (r && r.host !== location.host) ref = r.hostname.replace(/^www\./, '').slice(0, 60);
  } catch {
    /* no referrer */
  }
  const s = getSettings();
  const page = location.pathname.replace(/\/+$/, '') || '/';
  logEvent('session', {
    info: {
      page: page.slice(0, 40),
      ref,
      app: window.matchMedia?.('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true,
      mobile: window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth < 700,
      read: s.read,
      hands: s.handsFree,
      voice: s.voice,
      challenge: new URLSearchParams(location.search).has('challenge'),
      battle: new URLSearchParams(location.search).has('battle'),
    },
  });
}
