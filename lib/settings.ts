'use client';
// Player settings shared by every screen, kept on the device.
import { useSyncExternalStore } from 'react';
import { load, save } from './storage';

export interface Settings {
  muted: boolean;
  read: boolean;
  voice: boolean;
  handsFree: boolean;
  name: string;
}

const DEFAULTS: Settings = { muted: false, read: false, voice: false, handsFree: false, name: '' };
const KEY = 'ff-settings';

let state: Settings | null = null;
const listeners = new Set<() => void>();

export function getSettings(): Settings {
  if (!state) state = { ...DEFAULTS, ...load<Partial<Settings>>(KEY, {}) };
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
