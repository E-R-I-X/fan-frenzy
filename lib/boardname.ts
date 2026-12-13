// The name a player's scores go up under on the leaderboards.
import { funNickname } from './nickname';
import { getProfile } from './profile';
import { getSettings, updateSettings } from './settings';

/** The name scores go up under: the player's own, or a fun one saved for them (they can change it). */
export function boardName(): string {
  const s = getSettings();
  if (s.name.trim()) return s.name.trim();
  const n = funNickname(getProfile().id);
  updateSettings({ name: n, autoName: true });
  return n;
}
