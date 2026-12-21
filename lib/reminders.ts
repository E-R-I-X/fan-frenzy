// Daily reminders: one notification a day at the time the player picked, only on days they haven't
// played a daily yet (the rules live in supabase/v18.sql, the sending in supabase/functions/send-reminders).
// Kept on this device: whether reminders are on and when.
import { getProfile } from './profile';
import { load, save } from './storage';
import { supabase } from './supabase';

/** The sender's public key (public by design; its private half is in Supabase Vault). */
export const VAPID_PUBLIC_KEY = 'BFQDLVIMw24AqPEX5LNTGq8DiNB1aW7vJA-vhkmlQ3cr3QTptZfDTDY969T_Q6l5yJBnSVAfOE4yQOnb_esjikk';

export type Slot = 'morning' | 'afternoon' | 'evening';
export const SLOTS: { id: Slot; label: string; hour: number; time: string }[] = [
  { id: 'morning', label: 'Morning', hour: 8, time: '8am' },
  { id: 'afternoon', label: 'Afternoon', hour: 13, time: '1pm' },
  { id: 'evening', label: 'Evening', hour: 18, time: '6pm' },
];

const KEY = 'ff-remind';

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
  return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(VAPID_PUBLIC_KEY) as BufferSource });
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
    return 'on';
  } catch {
    return 'failed';
  }
}

export async function stopReminders(): Promise<void> {
  save(KEY, '');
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
  void supabase()
    ?.rpc('push_played', { p_device: getProfile().id, p_quiz: info.quiz, p_name: info.name, p_streak: info.streak, p_day: info.day })
    .then(
      () => undefined,
      () => undefined,
    );
}
