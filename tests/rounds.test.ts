import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyRound, dayKey, untilTomorrow } from '../lib/daily';
import { drawRound, eligible, fillLevels, fitLength, markSeen, playedCount, qid, resetSeen } from '../lib/deck';
import { fitting, leadLine, reactLine, resultLine } from '../lib/host';
import { battlePoints, bestKey, perRound, points, rankIndex, ROUND_LENGTHS } from '../lib/scoring';
import { SHOWS } from '../lib/shows';
import { spongebob } from '../lib/shows/spongebob';

const Q = spongebob.questions;

test('rounds go easy, tricky, expert', () => {
  const ids = drawRound('test-order', Q, 'mcq');
  assert.equal(ids.length, 10);
  assert.deepEqual(ids.map((i) => Q[i].d), [1, 1, 1, 1, 2, 2, 2, 3, 3, 3]);
});

test('no question repeats until a level has been fully played', () => {
  resetSeen('test-repeat');
  // daily-only questions are never dealt here, so count the questions normal play can use
  const roundsBeforeRepeat = Math.min(...([1, 2, 3] as const).map((d, k) => Math.floor(eligible(Q, 'mcq', d).length / perRound(10)[k])));
  const seen = new Set<string>();
  for (let r = 0; r < roundsBeforeRepeat; r++) {
    for (const i of drawRound('test-repeat', Q, 'mcq')) {
      const id = qid(Q[i]);
      assert.ok(!seen.has(id), `repeat in round ${r + 1}`);
      seen.add(id);
      markSeen('test-repeat', Q[i]);
    }
  }
  assert.ok(playedCount('test-repeat', Q) >= roundsBeforeRepeat * 10);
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

test('every round length splits into easy, tricky and expert', () => {
  assert.deepEqual(perRound(10), [4, 3, 3]);
  for (const n of ROUND_LENGTHS) {
    const [e, t, x] = perRound(n);
    assert.equal(e + t + x, n);
    assert.ok(e >= t && t >= x && x >= 1, `${n}: ${e}/${t}/${x}`);
  }
  assert.equal(bestKey('spongebob', 'mcq', 10), 'spongebob-mcq');
  assert.equal(bestKey('spongebob', 'mcq', 20), 'spongebob-mcq-20');
});

test('every show can deal every round length in both modes, easy to expert', () => {
  for (const show of SHOWS) {
    for (const mode of ['mcq', 'type'] as const) {
      for (const n of ROUND_LENGTHS) {
        resetSeen('test-len');
        // only a single film (Barbie, Marvel) is small enough to play a shorter round than the one picked
        const len = fitLength(show.questions, mode, n);
        if (!/\bmovie\b/.test(show.kind)) assert.equal(len, n, `${show.name} ${mode} ${n} is cut short`);
        assert.ok(len >= Math.min(n, 15), `${show.name} ${mode} ${n} only fits ${len}`);
        const ids = drawRound('test-len', show.questions, mode, Math.random, n);
        assert.equal(ids.length, len, `${show.name} ${mode} ${n}`);
        assert.equal(new Set(ids).size, len, `${show.name} ${mode} ${n} has a repeat`);
        const ds = ids.map((i) => show.questions[i].d);
        assert.deepEqual(ds, [...ds].sort(), `${show.name} ${mode} ${n} order`);
      }
    }
  }
});

test('lines about "ten questions" are only used in 10-question rounds', () => {
  for (const show of SHOWS) {
    const h = show.host;
    const pools = [h.start.solo, h.start.battle, h.lead.easy, h.lead.tricky, h.lead.expert, h.lead.halfway, h.lead.last, h.results.perfect, h.results.zero, ...h.results.ranks, ...Object.values(h.greet)];
    for (const pool of pools) {
      for (const n of ROUND_LENGTHS) {
        const ok = fitting(pool, n);
        assert.ok(ok.length > 0, `${show.name}: nothing left for ${n}`);
        if (n !== 10) for (const t of ok) assert.ok(!/\bten\b|five down|five to go/i.test(t), `${show.name}: "${t}" in a ${n}-question round`);
      }
    }
    for (const n of ROUND_LENGTHS) {
      assert.ok(!/\bten\b/i.test(resultLine(h, 0, n, n)) || n === 10, `${show.name} perfect ${n}`);
      assert.ok(leadLine(h, 2, Math.floor(n / 2), n).length > 0);
    }
  }
});

test('a small quiz tops up a short level from the others, still easy first', () => {
  // 3 easy, 3 tricky, 12 expert: a 10-question round wants 4/3/3, so expert makes up the missing easy one
  const pools = [[0, 1, 2], [3, 4, 5], [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]];
  assert.deepEqual(fillLevels(pools, 10), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  // big pools: exactly the usual share
  const big = [[0, 1, 2, 3, 4, 5], [10, 11, 12, 13], [20, 21, 22, 23]];
  assert.deepEqual(fillLevels(big, 10), [0, 1, 2, 3, 10, 11, 12, 20, 21, 22]);
});
