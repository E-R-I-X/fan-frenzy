'use client';
// Player settings shared by every screen, kept on the device.
import { useSyncExternalStore } from 'react';
import { questionTime, roundLength } from './scoring';
import type { Mode } from './types';
import { load, save } from './storage';

export interface Settings {
  muted: boolean;
  read: boolean;
  voice: boolean;
  handsFree: boolean;
  name: string;
  /** Questions per solo round or battle (the daily challenge is always 10). */
  length: number;
  /** Seconds per question in solo rounds: 15, 30 or 0 for no limit. */
  time: number;
  /**
   * How questions are asked. Always multiple choice for now: straight (typed) answers were taken out of
   * the app in v19, but the code for them is kept (Game.tsx, deck.ts) so they can come back as a hard mode.
   */
  mode: Mode;
  /** Scores go on the leaderboards by themselves (turn off on the profile page). */
  board: boolean;
  /** The name was made up for the player (see lib/nickname.ts) rather than typed by them. */
  autoName: boolean;
}

const DEFAULTS: Settings = { muted: false, read: false, voice: false, handsFree: false, name: '', length: 10, time: 15, mode: 'mcq', board: true, autoName: false };
const KEY = 'ff-settings';

let state: Settings | null = null;
const listeners = new Set<() => void>();

export function getSettings(): Settings {
  if (!state) {
    const saved = { ...DEFAULTS, ...load<Partial<Settings>>(KEY, {}) };
    state = { ...saved, length: roundLength(saved.length), time: questionTime(saved.time), mode: 'mcq', board: saved.board !== false, autoName: saved.autoName === true };
  }
  return state;
}

export function updateSettings(patch: Partial<Settings>): void {
  state = { ...getSettings(), ...patch };
  save(KEY, state);
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useSettings(): Settings {
  return useSyncExternalStore(subscribe, getSettings, () => DEFAULTS);
}
