'use client';
// Where players come from.
// Links you post carry a short tag, like https://fan-frenzy-2.vercel.app/?src=tt for TikTok.
// The first tag a device arrives with is kept on that device and sent with every event,
// so the dashboard can show which channel brings players who actually play. No names or contacts.
const SRC_KEY = 'ff_src';

/** A tag as it's stored: lower-case letters, digits and dashes, at most 24 characters. */
export function cleanSrc(v: string | null | undefined): string | null {
  const s = String(v ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, 24);
  return s || null;
}

/** Keeps the first ?src= tag this device arrives with, and the day it arrived. Later tags don't replace it. */
export function captureSource(): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.localStorage.getItem(SRC_KEY)) return;
    const src = cleanSrc(new URLSearchParams(window.location.search).get('src'));
    if (src) window.localStorage.setItem(SRC_KEY, JSON.stringify({ src, first: new Date().toISOString().slice(0, 10) }));
  } catch {
    /* storage blocked */
  }
}

/** Where this device first came from: its saved tag, or 'direct' if it never came with one. */
export function source(): string {
  if (typeof window === 'undefined') return 'direct';
  try {
    const raw = window.localStorage.getItem(SRC_KEY);
    return (raw && cleanSrc((JSON.parse(raw) as { src?: string }).src)) || 'direct';
  } catch {
    return 'direct';
  }
}

// read the tag as soon as the page loads, before anything tidies the address bar
if (typeof window !== 'undefined') captureSource();
