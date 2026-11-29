'use client';
// Player settings shared by every screen, kept on the device.
import { useSyncExternalStore } from 'react';
import { roundLength } from './scoring';
import { load, save } from './storage';

export interface Settings {
  muted: boolean;
  read: boolean;
  voice: boolean;
  handsFree: boolean;
  name: string;
  /** Questions per solo round or battle (the daily challenge is always 10). */
  length: number;
}

const DEFAULTS: Settings = { muted: false, read: false, voice: false, handsFree: false, name: '', length: 10 };
const KEY = 'ff-settings';

let state: Settings | null = null;
const listeners = new Set<() => void>();

export function getSettings(): Settings {
  if (!state) {
    const saved = { ...DEFAULTS, ...load<Partial<Settings>>(KEY, {}) };
    state = { ...saved, length: roundLength(saved.length) };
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
