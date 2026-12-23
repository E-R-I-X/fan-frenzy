// The battle this device was last in, so it can be rejoined. Apart from components/Battle.tsx so a quiz page can offer
// "Rejoin" without loading the battle itself.
import type { Saved } from '@/components/Battle';
import { load, save } from './storage';

export const SESSION_KEY = 'ff-battle';
/** A saved battle can be rejoined for this long after the last activity. */
const SESSION_LIFE = 3 * 3600000;

/** The battle this device was last in for a quiz (or 'mix'), if it can still be rejoined. */
export function savedBattle(room: string): Saved | null {
  const saved = load<Saved | null>(SESSION_KEY, null);
  if (!saved || saved.room !== room || Date.now() - saved.savedAt > SESSION_LIFE) return null;
  return saved;
}

export function forgetBattle() {
  save(SESSION_KEY, null);
}
