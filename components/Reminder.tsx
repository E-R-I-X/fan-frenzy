'use client';
// "Remind me tomorrow" in the box after a daily (see lib/reminders.ts). Once on: pick morning, afternoon or
// evening, or turn reminders off. iPhones only allow notifications once the site is on the Home Screen.
import { useEffect, useState } from 'react';
import { checkReminder, reminderInfo, reminderPlayed, reminderSlot, reminderSupport, setReminder, SLOTS, stopReminders, type ReminderInfo, type Slot } from '@/lib/reminders';
import { onlineReady } from '@/lib/supabase';

/** After a daily: the opt-in button, or the reminder's time. */
export default function Reminder({ info }: { info: ReminderInfo }) {
  return <ReminderControls info={info} />;
}

/** On the profile page: turn reminders on, change their time, or turn them off. */
export function ReminderSettings({ fallback }: { fallback: () => ReminderInfo | null }) {
  return <ReminderControls fallback={fallback} />;
}

function ReminderControls({ info, fallback }: { info?: ReminderInfo; fallback?: () => ReminderInfo | null }) {
  const profile = !info;
  const [support, setSupport] = useState<'yes' | 'ios-install' | 'no' | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    setSupport(onlineReady ? reminderSupport() : 'no');
    setSlot(reminderSlot());
    if (info) reminderPlayed(info);
    void checkReminder().then((on) => !on && setSlot(null));
    const off = () => setSlot(reminderSlot());
    window.addEventListener('ff-remind', off);
    return () => window.removeEventListener('ff-remind', off);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (profile) {
    if (!support) return null;
    if (!slot && support !== 'yes')
      return (
        <p className="note rm-note">
          {support === 'no' ? "Off. This browser can't show reminders." : 'Off. Add Fan Frenzy to your Home Screen to get reminders.'}
        </p>
      );
  }
  if (!support || support === 'no') return null;
  if (support === 'ios-install')
    return (
      <div className="rm-row">
        <small>Add Fan Frenzy to your Home Screen to get a reminder when tomorrow&apos;s daily is ready.</small>
      </div>
    );

  async function choose(next: Slot) {
    if (busy) return;
    setBusy(true);
    setNote('');
    const use = info ?? reminderInfo() ?? fallback?.() ?? null;
    if (!use) return setNote("Couldn't turn reminders on here. Play any daily and turn them on there.");
    const r = await setReminder(next, use);
    setBusy(false);
    if (r === 'on') setSlot(next);
    else if (r === 'denied') {
      setNote('Notifications are blocked for this site. You can allow them in your browser settings.');
      setSupport(reminderSupport());
    } else setNote("Couldn't turn reminders on just now. Try again in a moment.");
  }

  if (!slot && profile)
    return (
      <div className="rm-row rm-plain">
        <button type="button" className="rm-btn" disabled={busy} onClick={() => choose('evening')}>
          <Bell /> {busy ? 'Turning on…' : 'Turn on reminders'}
        </button>
        <small>{note || "One notification a day when your daily's ready, in the evening. You can change the time after."}</small>
      </div>
    );

  if (!slot)
    return (
      <div className="rm-row">
        <button type="button" className="rm-btn" disabled={busy} onClick={() => choose('evening')}>
          <Bell /> {busy ? 'Turning on…' : 'Remind me tomorrow'}
        </button>
        <small>{note || 'One notification a day. Turn it off any time.'}</small>
      </div>
    );

  const label = SLOTS.find((s) => s.id === slot)!.label.toLowerCase();
  return (
    <div className={`rm-row${profile ? ' rm-plain' : ''}`}>
      <b className="rm-on">
        <Bell /> {profile ? 'On' : 'Reminder on'}, every {label}
      </b>
      <div className="rm-times" role="radiogroup" aria-label="Remind me in the">
        {SLOTS.map((s) => (
          <button key={s.id} type="button" role="radio" aria-checked={slot === s.id} disabled={busy} onClick={() => slot !== s.id && choose(s.id)}>
            {s.label} <small>{s.time}</small>
          </button>
        ))}
      </div>
      {note ? <small>{note}</small> : null}
      <button
        type="button"
        className="rm-off"
        onClick={async () => {
          setSlot(null);
          await stopReminders();
        }}
      >
        Turn off reminders
      </button>
    </div>
  );
}

function Bell() {
  return (
    <svg className="rm-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z" fill="#ffd23f" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </svg>
  );
}
