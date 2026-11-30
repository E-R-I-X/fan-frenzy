// v12: challenge links replay the exact same round, and the profile stats add up.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { playerStats, recordBattleEnd, recordRound } from '../lib/badges';
import { cleanCode, compare, marksOf, newCode, resolveChallenge, seededOpts } from '../lib/challenge';
import { qid } from '../lib/deck';
import { SHOWS } from '../lib/shows';
import type { RoundResult } from '../lib/types';

const show = SHOWS[0];
const Q = show.questions;

test('seeded options are the same for everyone, and hold the answer and all wrong options', () => {
  for (const q of Q.slice(0, 200)) {
    const a = seededOpts(q, 12345);
    const b = seededOpts(q, 12345);
    assert.deepEqual(a, b);
    assert.deepEqual([...a].sort(), [q.a, ...q.w].sort());
  }
  // a different seed usually changes the order somewhere
  const differs = Q.slice(0, 50).some((q) => seededOpts(q, 1).join('|') !== seededOpts(q, 2).join('|'));
  assert.ok(differs);
});

test('a challenge resolves to the same questions and options it was made with', () => {
  const ids = [3, 40, 7, 99, 150, 12];
  const seed = 987654;
  const c = { qids: ids.map((i) => qid(Q[i])), seed };
  const r = resolveChallenge(Q, c);
  assert.deepEqual(r.ids, ids);
  assert.deepEqual(r.positions, [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(
    r.opts,
    ids.map((i) => seededOpts(Q[i], seed)),
  );
});

test('questions removed since the challenge was made are skipped, keeping their positions', () => {
  const c = { qids: [qid(Q[1]), 'gone-question', qid(Q[2]), qid(Q[3]), 'also-gone', qid(Q[4]), qid(Q[5])], seed: 5 };
  const r = resolveChallenge(Q, c);
  assert.deepEqual(r.ids, [1, 2, 3, 4, 5]);
  assert.deepEqual(r.positions, [0, 2, 3, 5, 6]);
});

test('codes, marks and who wins', () => {
  for (let i = 0; i < 200; i++) assert.match(newCode(), /^[A-HJ-NP-Z2-9]{6}$/);
  assert.equal(cleanCode(' k7q-2mx '), 'K7Q2MX');
  assert.equal(cleanCode('abc'), null);
  assert.equal(marksOf([{ ok: true }, { ok: false }, { ok: true }] as RoundResult['log']), '101');
  assert.equal(compare({ score: 900, correct: 5 }, { score: 800, correct: 9 }), 1);
  assert.equal(compare({ score: 800, correct: 9 }, { score: 800, correct: 7 }), 1);
  assert.equal(compare({ score: 800, correct: 7 }, { score: 800, correct: 7 }), 0);
  assert.equal(compare({ score: 10, correct: 1 }, { score: 20, correct: 0 }), -1);
});

test('profile numbers: rounds, answers, best streak, quizzes and battles', () => {
  const before = playerStats();
  const log = Array.from({ length: 10 }, (_, i) => ({ qi: i, given: '', ok: i < 7, pts: 100, secs: 5, lifeline: false }));
  const r: RoundResult = { show: show.id, mode: 'mcq', kind: 'solo', score: 700, correct: 7, total: 10, bestStreak: 7, log };
  recordRound(r, Q, [show.id], SHOWS);
  recordRound({ ...r, kind: 'challenge', bestStreak: 3 }, Q, [show.id], SHOWS);
  recordBattleEnd(false);
  recordBattleEnd(true);
  const s = playerStats();
  assert.equal(s.rounds, before.rounds + 2);
  assert.equal(s.answered, before.answered + 20);
  assert.equal(s.correct, before.correct + 14);
  assert.equal(s.bestStreak, Math.max(before.bestStreak, 7));
  assert.equal(s.per[show.id], (before.per[show.id] || 0) + 2);
  assert.equal(s.battles, before.battles + 2);
  assert.equal(s.wins, before.wins + 1);
  assert.ok(s.earned.champion);
});
