import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { looksLikeBot } from '../lib/analytics';

const ANDROID = 'Mozilla/5.0 (Linux; Android 14; SM-A156E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';

test('crawlers and link previews are never recorded', () => {
  for (const ua of [
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0)',
    'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) Chrome-Lighthouse',
    'vercel-screenshot/1.0',
  ])
    assert.ok(looksLikeBot(ua), ua);
  assert.ok(looksLikeBot(ANDROID, true), 'an automated browser says so');
});

test('real phones, including in-app browsers, are counted', () => {
  for (const ua of [
    ANDROID,
    IPHONE,
    IPHONE + ' Instagram 358.0.0.24.98',
    ANDROID + ' [FB_IAB/FB4A;FBAV/490.0.0.39.108;]',
    ANDROID.replace('Mobile Safari', 'Mobile Safari trill_370104') /* TikTok */,
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  ])
    assert.equal(looksLikeBot(ua), false, ua);
});

test('the dashboard counts a visitor only once they do more than load a page', () => {
  const sql = readFileSync('supabase/v17.sql', 'utf8');
  assert.match(sql, /'engaged', 'intro'\)/, 'the two new events are accepted');
  assert.match(sql, /h\.event <> 'session'/, 'admin_counted needs a non-session event');
  assert.match(sql, /'claude-check'/, 'test visits are left out');
  assert.match(sql, /admin_a_quality\(t0\) \|\| public\.admin_a_welcome\(t0\)/);
});

test('the welcome screen records what was picked', () => {
  const src = readFileSync('components/Welcome.tsx', 'utf8');
  for (const choice of ["choice: id", "choice: 'skip'", "choice: 'restore'"]) assert.ok(src.includes(choice), choice);
  assert.ok(readFileSync('components/RegisterSW.tsx', 'utf8').includes('logEngaged()'));
});
