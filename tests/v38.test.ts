// v38: Best dailies and Classic leaderboards, reminders on the profile page and in the notification, and
// how battle points work.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { battlePoints } from '../lib/scoring';

const read = (f: string) => readFileSync(f, 'utf8');

test('the leaderboard tabs are Today\'s daily, Best dailies, Survival and Classic', () => {
  const lb = read('components/Leaderboard.tsx');
  for (const label of ["Today's daily", 'Best dailies', 'Survival', 'Classic']) assert.ok(lb.includes(label), label);
  assert.ok(!lb.includes("'All-time'"));
  // Classic keeps the old tab id, so the results screen and old links still open it
  assert.match(lb, /id: 'mcq', label: 'Classic'/);
  assert.match(read('lib/online.ts'), /rpc\('classic_scores'/);
});

test('normal rounds of 5 to 30 questions can be posted, with their length', () => {
  const r = read('components/Results.tsx');
  assert.match(r, /result\.total >= 5 && result\.total <= 30/);
  assert.match(r, /total: result\.total/);
  const sql = read('supabase/v20.sql');
  assert.match(sql, /coalesce\(total, 10\) between 5 and 30/);
  assert.match(sql, /score::numeric \/ coalesce\(s\.total, 10\) desc/);
});

test('reminders can be turned off from the profile page and from the notification', () => {
  assert.match(read("components/ProfileApp.tsx"), /<ReminderSettings\b/);
  const sw = read('public/sw.js');
  assert.match(sw, /action: 'off'/);
  assert.match(sw, /event\.action === 'off'/);
  assert.match(read('lib/reminders.ts'), /export async function checkReminder/);
});

test('the battle points card matches the scoring', () => {
  assert.equal(battlePoints(15000, 15000, false), 100); // right, at the last moment
  assert.equal(battlePoints(0, 15000, false), 200); // right, instantly: up to +100 for speed
  assert.equal(battlePoints(0, 15000, true) - battlePoints(0, 15000, false), 50); // first right answer
  const b = read('components/Battle.tsx');
  for (const t of ['Right answer', '<em>100</em>', 'up to +100', 'First to get it right', '+50']) assert.ok(b.includes(t), t);
});

test('a sign-up made with an older sender key is renewed', () => {
  const r = read('lib/reminders.ts');
  assert.match(r, /b64url\(had\.options\?\.applicationServerKey\) === key/);
  assert.match(r, /await had\.unsubscribe\(\)/);
});

test('reminders can be turned on from the profile page too', () => {
  const r = read('components/Reminder.tsx');
  assert.match(r, /Turn on reminders/);
  assert.match(r, /fallback\?\.\(\)/);
  assert.match(read('components/ProfileApp.tsx'), /function reminderFor\(/);
  assert.match(read('app/me/page.tsx'), /dailyQuizzes\(\)/);
});
