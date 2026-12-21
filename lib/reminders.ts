// Daily reminders: one notification a day at the time the player picked, only on days they haven't
// played a daily yet (the rules live in supabase/v18.sql, the sending in supabase/functions/send-reminders).
// Kept on this device: whether reminders are on and when.
import { getProfile } from './profile';
import { load, save } from './storage';
import { supabase } from './supabase';


export type Slot = 'morning' | 'afternoon' | 'evening';
export const SLOTS: { id: Slot; label: string; hour: number; time: string }[] = [
  { id: 'morning', label: 'Morning', hour: 8, time: '8am' },
  { id: 'afternoon', label: 'Afternoon', hour: 13, time: '1pm' },
  { id: 'evening', label: 'Evening', hour: 18, time: '6pm' },
];

const KEY = 'ff-remind';
/** The quiz and streak the last reminder was set up with, so the time can be changed from the profile page. */
const INFO_KEY = 'ff-remind-info';

export interface ReminderInfo {
  /** The quiz page the reminder opens (a family's daily opens from one of its films). */
  quiz: string;
  /** How the reminder names it: "SpongeBob", "Marvel". */
  name: string;
  streak: number;
  /** Today's daily day key (UTC), already played. */
  day: string;
}

/** Whether this browser can get reminders: yes, only once added to the Home Screen (iPhone), or not at all. */
export function reminderSupport(): 'yes' | 'ios-install' | 'no' {
  if (typeof window === 'undefined') return 'no';
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const installed = window.matchMedia?.('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
  const can = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  if (ios && !installed) return 'ios-install';
  if (!can) return 'no';
  if (Notification.permission === 'denied') return 'no';
  return 'yes';
}

export function reminderSlot(): Slot | null {
  const v = load<string>(KEY, '');
  return SLOTS.some((s) => s.id === v) ? (v as Slot) : null;
}

/** The UTC hour for a local time today (reminders follow the player's own clock). */
export function utcHour(localHour: number, offsetMinutes = new Date().getTimezoneOffset()): number {
  return (((localHour * 60 + offsetMinutes) / 60) % 24 + 24) % 24 | 0;
}

function keyBytes(b64: string): Uint8Array {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

async function subscription(create: boolean): Promise<PushSubscription | null> {
  const reg = await navigator.serviceWorker.ready;
  const had = await reg.pushManager.getSubscription();
  if (had || !create) return had;
  // the sender's public key (its private half stays in Supabase Vault)
  const { data: key } = (await supabase()?.rpc('push_public_key')) ?? {};
  if (typeof key !== 'string' || !key) return null;
  return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(key) as BufferSource });
}

/** Turns reminders on (asking the phone's permission the first time) or changes their time. */
export async function setReminder(slot: Slot, info: ReminderInfo): Promise<'on' | 'denied' | 'failed'> {
  const sb = supabase();
  if (!sb || reminderSupport() !== 'yes') return 'failed';
  try {
    if (Notification.permission !== 'granted' && (await Notification.requestPermission()) !== 'granted') return 'denied';
    const sub = await subscription(true);
    if (!sub) return 'failed';
    const hour = SLOTS.find((s) => s.id === slot)!.hour;
    const { data, error } = await sb.rpc('push_set', {
      p_device: getProfile().id,
      p_sub: sub.toJSON(),
      p_hour: utcHour(hour),
      p_quiz: info.quiz,
      p_name: info.name,
      p_streak: info.streak,
      p_day: info.day,
    });
    if (error || data !== true) return 'failed';
    save(KEY, slot);
    save(INFO_KEY, info);
    return 'on';
  } catch {
    return 'failed';
  }
}

export async function stopReminders(): Promise<void> {
  save(KEY, '');
  window.dispatchEvent(new Event('ff-remind'));
  try {
    await supabase()?.rpc('push_off', { p_device: getProfile().id });
    await (await subscription(false))?.unsubscribe();
  } catch {
    /* already off */
  }
}

/** After a daily: tomorrow's reminder names this quiz and streak (and reminders start again after a quiet week). */
export function reminderPlayed(info: ReminderInfo): void {
  if (!reminderSlot()) return;
  save(INFO_KEY, info);
  void supabase()
    ?.rpc('push_played', { p_device: getProfile().id, p_quiz: info.quiz, p_name: info.name, p_streak: info.streak, p_day: info.day })
    .then(
      () => undefined,
      () => undefined,
    );
}

/** What the last reminder was set up with (the profile page changes the time with it). */
export function reminderInfo(): ReminderInfo | null {
  const v = load<ReminderInfo | null>(INFO_KEY, null);
  return v && typeof v.quiz === 'string' && typeof v.day === 'string' ? v : null;
}

/**
 * Reminders turned off from the notification's own button: the browser has dropped the subscription, so this
 * device forgets its reminder time too (and the database row goes). Returns whether reminders are still on.
 */
export async function checkReminder(): Promise<boolean> {
  if (!reminderSlot()) return false;
  if (reminderSupport() !== 'yes') return true;
  try {
    if (await subscription(false)) return true;
  } catch {
    return true;
  }
  await stopReminders();
  return false;
}
