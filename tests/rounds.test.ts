import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyRound, dayKey, untilTomorrow } from '../lib/daily';
import { drawRound, markSeen, playedCount, qid, resetSeen } from '../lib/deck';
import { leadLine, reactLine, resultLine } from '../lib/host';
import { battlePoints, points, rankIndex } from '../lib/scoring';
import { spongebob } from '../lib/shows/spongebob';

const Q = spongebob.questions;

test('rounds go easy, tricky, expert', () => {
  const ids = drawRound('test-order', Q, 'mcq');
  assert.equal(ids.length, 10);
  assert.deepEqual(ids.map((i) => Q[i].d), [1, 1, 1, 1, 2, 2, 2, 3, 3, 3]);
});

test('no question repeats until a level has been fully played', () => {
  resetSeen('test-repeat');
  const easy = Q.filter((q) => q.d === 1).length;
  const roundsBeforeRepeat = Math.floor(easy / 4);
  const seen = new Set<string>();
  for (let r = 0; r < roundsBeforeRepeat; r++) {
    for (const i of drawRound('test-repeat', Q, 'mcq')) {
      const id = qid(Q[i]);
      assert.ok(!seen.has(id), `repeat in round ${r + 1}`);
      seen.add(id);
      markSeen('test-repeat', Q[i]);
    }
  }
  assert.ok(playedCount('test-repeat', Q) >= roundsBeforeRepeat * 4);
});

test('straight-answer rounds skip multiple-choice-only questions', () => {
  for (let r = 0; r < 20; r++) for (const i of drawRound('test-typed', Q, 'type')) assert.notEqual(Q[i].t, 0);
});

test('the daily challenge is the same for everyone on a day, and changes daily', () => {
  const a = dailyRound('spongebob', Q, '2026-11-27');
  const b = dailyRound('spongebob', Q, '2026-11-27');
  const c = dailyRound('spongebob', Q, '2026-11-28');
  assert.deepEqual(a, b);
  assert.notDeepEqual(a.ids, c.ids);
  assert.equal(a.ids.length, 10);
  a.opts.forEach((o, k) => assert.ok(o.includes(Q[a.ids[k]].a)));
  assert.match(dayKey(new Date('2026-11-27T23:30:00Z')), /^2026-11-27$/);
  assert.match(untilTomorrow(new Date('2026-11-27T22:00:00Z')), /^2h 0m$/);
});

test('scoring rewards speed, difficulty and streaks', () => {
  assert.ok(points('mcq', 1, 15, 15, 1, false) > points('mcq', 1, 1, 15, 1, false));
  assert.ok(points('mcq', 3, 5, 15, 1, false) > points('mcq', 1, 5, 15, 1, false));
  assert.ok(Math.abs(points('mcq', 1, 5, 15, 5, false) - 2 * points('mcq', 1, 5, 15, 1, false)) <= 5, 'five in a row doubles points');
  assert.ok(points('type', 1, 5, 25, 1, true) < points('type', 1, 5, 25, 1, false));
  assert.equal(rankIndex(10, 10), 0);
  assert.equal(rankIndex(0, 10), 3);
  assert.equal(battlePoints(0, 15000, true), 250);
  assert.equal(battlePoints(15000, 15000, false), 100);
});

test('the host has a line for every moment', () => {
  const h = spongebob.host;
  for (const d of [1, 2, 3] as const) assert.ok(leadLine(h, d, 1, 10).length > 0);
  const base = { ok: true, timeout: false, skipped: false, close: false, streak: 1, prevStreak: 0, wrongRun: 0, secsTaken: 6, total: 15, lifeline: false, answer: 'Gary' };
  assert.ok(reactLine(h, base).length > 0);
  assert.ok(reactLine(h, { ...base, ok: false, streak: 0, prevStreak: 4 }).includes('Gary'));
  assert.ok(reactLine(h, { ...base, ok: false, timeout: true, streak: 0 }).includes('Gary'));
  assert.ok(resultLine(h, 0, 10, 10).length > 0);
  assert.ok(!/\{\w+\}/.test(reactLine(h, { ...base, streak: 7 })), 'placeholders are filled in');
});
