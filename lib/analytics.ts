'use client';
// A private log of how the site is used, for the admin dashboard (see supabase/v12.sql).
// Each event carries this device's random id and what happened: no names, emails or addresses.
import { getProfile } from './profile';
import { captureSource, source } from './source';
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
  | 'profile'
  | 'streak_banner_shown'
  | 'streak_banner_clicked'
  | 'install_prompt_shown'
  | 'engaged'
  | 'intro';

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

const STAFF_KEY = 'ff-staff';

/** A device that has opened the admin dashboard. Its visits and games are left out of the numbers. */
export function isStaffDevice(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(STAFF_KEY) === '1';
  } catch {
    return false;
  }
}

export function setStaffDevice(on: boolean): void {
  try {
    if (on) window.localStorage.setItem(STAFF_KEY, '1');
    else window.localStorage.removeItem(STAFF_KEY);
  } catch {
    /* storage blocked */
  }
}

/**
 * Crawlers and link previews that run the page's code (Google, Facebook, uptime checks...). They're
 * never recorded. In-app browsers (WhatsApp, Instagram, TikTok) are real players, so their names aren't here. Ones that hide it are caught by never touching anything (see logEngaged).
 */
export function looksLikeBot(ua: string, webdriver = false): boolean {
  return webdriver || /bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|vercel|pingdom|uptime|monitor|curl|wget|python|node-fetch|axios/i.test(ua);
}

function notCounted(): boolean {
  if (typeof window === 'undefined') return true;
  if (looksLikeBot(navigator.userAgent, navigator.webdriver === true)) return true;
  const page = window.location.pathname.replace(/\/+$/, '');
  return page === '/admin' || page.startsWith('/admin/') || isStaffDevice();
}

/** Sends one event. Never throws and never holds anything up. */
export function logEvent(event: EventName, p: EventProps = {}): void {
  const sb = supabase();
  if (!sb || notCounted()) return;
  try {
    captureSource();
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
        p_info: { ...(p.info ?? {}), src: source() },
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
  if (notCounted()) return;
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

/**
 * Once per visit, the first time someone touches, clicks, turns the wheel or presses a key. Only real people do. A bare
 * 'scroll' doesn't count: some bots scroll the page with code the moment it loads, and were counted as people. So the
 * admin dashboard counts a visitor once they've done this (or played), and leaves the rest out as bots.
 */
export function logEngaged(): void {
  if (notCounted()) return;
  try {
    if (sessionStorage.getItem('ff-engaged')) return;
  } catch {
    return;
  }
  const kinds = ['pointerdown', 'keydown', 'touchstart', 'wheel'] as const;
  const once = () => {
    kinds.forEach((k) => window.removeEventListener(k, once, true));
    try {
      if (sessionStorage.getItem('ff-engaged')) return;
      sessionStorage.setItem('ff-engaged', '1');
    } catch {
      return;
    }
    logEvent('engaged', { info: { page: (location.pathname.replace(/\/+$/, '') || '/').slice(0, 40) } });
  };
  kinds.forEach((k) => window.addEventListener(k, once, { capture: true, passive: true }));
}
