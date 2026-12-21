import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SLOTS, utcHour } from '../lib/reminders';

test('reminder times follow the player\'s own clock', () => {
  // getTimezoneOffset is minutes behind UTC: Lagos (UTC+1) is -60, New York (UTC-5) is +300
  assert.equal(utcHour(18, -60), 17);
  assert.equal(utcHour(8, -60), 7);
  assert.equal(utcHour(18, 300), 23);
  assert.equal(utcHour(8, -540), 23); // Tokyo 8am is 11pm UTC the day before
  assert.equal(utcHour(13, -330), 7); // India, half-hour zone: rounds down
  assert.deepEqual(SLOTS.map((s) => s.hour), [8, 13, 18]);
});

test('no sending keys are kept in the code', () => {
  for (const f of ['supabase/v18.sql', 'supabase/functions/send-reminders/index.ts', 'lib/reminders.ts', 'public/sw.js'])
    assert.ok(!/['"][A-Za-z0-9_-]{43}['"]|['"]B[A-Za-z0-9_-]{86}['"]/.test(readFileSync(f, 'utf8')), f);
  assert.match(readFileSync('lib/reminders.ts', 'utf8'), /push_public_key/);
});

test('the service worker shows reminders and opens the daily when tapped', () => {
  const sw = readFileSync('public/sw.js', 'utf8');
  assert.match(sw, /addEventListener\('push'/);
  assert.match(sw, /addEventListener\('notificationclick'/);
  const fn = readFileSync('supabase/functions/send-reminders/index.ts', 'utf8');
  assert.match(fn, /daily=1&src=reminder/);
  assert.match(fn, /x-cron-secret/);
});
