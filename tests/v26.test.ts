import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanCode, formatCode, hasProgress, isProgressKey, looksLikeCode, pickProgress, validRestore } from '../lib/cloudsave';

test('the admin passphrase and visit state are never copied online', () => {
  for (const k of ['ff-admin', 'ff-staff', 'ff-staff-set', 'ff-session', 'ff-battle', 'ff-save']) assert.ok(!isProgressKey(k), k);
  for (const k of ['ff-stats', 'ff-best', 'ff-seen', 'ff-profile', 'ff-settings', 'ff-daily-spongebob-2026-12-20']) assert.ok(isProgressKey(k), k);
  assert.ok(!isProgressKey('other-site-key'));
});

test('progress is picked from saved values, skipping bad JSON and secrets', () => {
  const out = pickProgress({
    'ff-stats': '{"rounds":2}',
    'ff-admin': '"secret pass"',
    'ff-best': 'not json',
    'theme': '"dark"',
  });
  assert.deepEqual(out, { 'ff-stats': { rounds: 2 } });
});

test('only the newest 500 dailies are kept', () => {
  const raw: Record<string, string> = {};
  const day0 = Date.UTC(2025, 0, 1);
  for (let i = 0; i < 520; i++) raw[`ff-daily-spongebob-${new Date(day0 + i * 86400000).toISOString().slice(0, 10)}`] = '{"score":1}';
  const out = pickProgress(raw);
  const keys = Object.keys(out);
  assert.equal(keys.length, 500);
  assert.ok(!('ff-daily-spongebob-2025-01-01' in out), 'oldest dropped');
  assert.ok(`ff-daily-spongebob-${new Date(day0 + 519 * 86400000).toISOString().slice(0, 10)}` in out, 'newest kept');
});

test('nothing is copied until there is progress', () => {
  assert.ok(!hasProgress({}));
  assert.ok(!hasProgress({ 'ff-stats': { rounds: 0 }, 'ff-settings': {} }));
  assert.ok(hasProgress({ 'ff-stats': { rounds: 1 } }));
  assert.ok(hasProgress({ 'ff-daily-avatar-2026-12-20': {} }));
});

test('save codes can be typed any way and are shown in groups of four', () => {
  assert.equal(cleanCode(' k7qm-3xrp 9tda '), 'K7QM3XRP9TDA');
  assert.equal(formatCode('K7QM3XRP9TDA'), 'K7QM-3XRP-9TDA');
  assert.ok(looksLikeCode('k7qm-3xrp-9tda'));
  assert.ok(!looksLikeCode('K7QM-3XRP-9TD'), 'too short');
  assert.ok(!looksLikeCode('O7QM-3XRP-9TDA'), 'no O');
  assert.ok(!looksLikeCode('17QM-3XRP-9TDA'), 'no 1');
});

test('a restored copy must hold a profile and only progress keys', () => {
  const profile = { id: '11111111-1111-4111-8111-111111111111', key: 'k'.repeat(32) };
  assert.ok(validRestore({ 'ff-profile': profile, 'ff-stats': { rounds: 3 } }));
  assert.ok(!validRestore(null));
  assert.ok(!validRestore([]));
  assert.ok(!validRestore({ 'ff-stats': { rounds: 3 } }), 'no profile');
  assert.ok(!validRestore({ 'ff-profile': { id: profile.id, key: 'short' } }), 'bad key');
  assert.ok(!validRestore({ 'ff-profile': profile, 'ff-admin': 'x' }), 'secret key in the copy');
});
