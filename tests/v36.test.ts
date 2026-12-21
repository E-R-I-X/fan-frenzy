import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SLOTS, utcHour, VAPID_PUBLIC_KEY } from '../lib/reminders';

test('reminder times follow the player\'s own clock', () => {
  // getTimezoneOffset is minutes behind UTC: Lagos (UTC+1) is -60, New York (UTC-5) is +300
  assert.equal(utcHour(18, -60), 17);
  assert.equal(utcHour(8, -60), 7);
  assert.equal(utcHour(18, 300), 23);
  assert.equal(utcHour(8, -540), 23); // Tokyo 8am is 11pm UTC the day before
  assert.equal(utcHour(13, -330), 7); // India, half-hour zone: rounds down
  assert.deepEqual(SLOTS.map((s) => s.hour), [8, 13, 18]);
});

test('the public key is a P-256 point and the private key is nowhere in the code', () => {
  const raw = Buffer.from(VAPID_PUBLIC_KEY.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
  assert.equal(raw.length, 65);
  assert.equal(raw[0], 4);
  for (const f of ['supabase/v18.sql', 'supabase/functions/send-reminders/index.ts', 'lib/reminders.ts'])
    assert.ok(!/ff_vapid_private'\s*,\s*'[A-Za-z0-9_-]{20,}/.test(readFileSync(f, 'utf8')), f);
});

test('the service worker shows reminders and opens the daily when tapped', () => {
  const sw = readFileSync('public/sw.js', 'utf8');
  assert.match(sw, /addEventListener\('push'/);
  assert.match(sw, /addEventListener\('notificationclick'/);
  const fn = readFileSync('supabase/functions/send-reminders/index.ts', 'utf8');
  assert.match(fn, /daily=1&src=reminder/);
  assert.match(fn, /x-cron-secret/);
});
