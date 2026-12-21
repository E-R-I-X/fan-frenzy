'use client';
// "Remind me tomorrow" in the box after a daily (see lib/reminders.ts). Once on: pick morning, afternoon or
// evening, or turn reminders off. iPhones only allow notifications once the site is on the Home Screen.
import { useEffect, useState } from 'react';
import { reminderPlayed, reminderSlot, reminderSupport, setReminder, SLOTS, stopReminders, type ReminderInfo, type Slot } from '@/lib/reminders';
import { onlineReady } from '@/lib/supabase';

export default function Reminder({ info }: { info: ReminderInfo }) {
  const [support, setSupport] = useState<'yes' | 'ios-install' | 'no' | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    setSupport(onlineReady ? reminderSupport() : 'no');
    setSlot(reminderSlot());
    reminderPlayed(info);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    const r = await setReminder(next, info);
    setBusy(false);
    if (r === 'on') setSlot(next);
    else if (r === 'denied') {
      setNote('Notifications are blocked for this site. You can allow them in your browser settings.');
      setSupport(reminderSupport());
    } else setNote("Couldn't turn reminders on just now. Try again in a moment.");
  }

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
    <div className="rm-row">
      <b className="rm-on">
        <Bell /> Reminder on, every {label}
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
