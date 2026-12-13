import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BADGES, dailyStreak, earnedBadges, recordBattleWin, recordRound } from '../lib/badges';
import { eligible, mixRound, qid, survivalDeck } from '../lib/deck';
import { grid, shareText } from '../lib/share';
import { SHOWS } from '../lib/shows';
import { SPRITES } from '../lib/sprites';
import { ROUND_LENGTHS, perRound } from '../lib/scoring';
import type { LogEntry, RoundResult } from '../lib/types';

const log = (oks: boolean[]): LogEntry[] => oks.map((ok, qi) => ({ qi, given: '', ok, pts: ok ? 100 : 0, secs: 3, lifeline: false }));

test('football is ten quizzes in one family, with new-style questions at every level', () => {
  const football = SHOWS.filter((s) => s.family?.id === 'football');
  assert.deepEqual(
    football.map((s) => s.id).sort(),
    ['bundesliga', 'champions-league', 'europa-league', 'euros', 'la-liga', 'ligue-1', 'npfl', 'premier-league', 'serie-a', 'world-cup'],
  );
  for (const s of football) {
    assert.equal(s.family?.id, 'football', `${s.id} shares the football daily`);
    assert.ok(s.questions.length >= 90, `${s.id} has only ${s.questions.length} questions`);
    // warm-up questions are a minority: these quizzes are meant for fans
    assert.ok(s.questions.filter((q) => q.d === 1).length <= s.questions.length * 0.4, `${s.id} has too many easy questions`);
  }
});

test('show ids are unique and safe in a web address', () => {
  const ids = SHOWS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
  assert.ok(!ids.includes('mix'), '/mix is the mixed round page');
});

test('survival deals every multiple-choice question once, getting harder', () => {
  for (const show of SHOWS) {
    const deck = survivalDeck(show.questions);
    const all = [1, 2, 3].flatMap((d) => eligible(show.questions, 'mcq', d as 1 | 2 | 3));
    assert.equal(deck.length, all.length, show.id);
    assert.equal(new Set(deck).size, deck.length, `${show.id} repeats`);
    const firstTen = deck.slice(0, 10).map((i) => show.questions[i].d);
    assert.ok(firstTen.slice(0, 5).every((d) => d === 1), `${show.id} starts easy`);
    // a small quiz (one Barbie film) runs out of hard questions early and ends on its spare easy ones
    const spareEasy = Math.max(0, eligible(show.questions, 'mcq', 1).length - 5);
    const middle = deck.slice(13, Math.min(43, deck.length - spareEasy)).map((i) => show.questions[i].d);
    assert.ok(middle.filter((d) => d === 3).length >= middle.length / 2, `${show.id} gets harder`);
  }
});

test('mixed rounds take questions from every quiz picked, easy first', () => {
  const picked = SHOWS.filter((s) => ['spongebob', 'premier-league', 'victorious'].includes(s.id));
  const all = picked.flatMap((s) => s.questions);
  for (const n of ROUND_LENGTHS) {
    for (const mode of ['mcq', 'type'] as const) {
      const ids = mixRound(picked, mode, n);
      assert.equal(ids.length, n, `length ${n}`);
      assert.equal(new Set(ids).size, n, 'no repeats');
      const ds = ids.map((i) => all[i].d);
      assert.deepEqual(ds, [...ds].sort(), 'easy, tricky, expert');
      const need = perRound(n);
      assert.deepEqual([1, 2, 3].map((d) => ds.filter((x) => x === d).length), need);
      if (mode === 'type') assert.ok(ids.every((i) => all[i].t !== 0));
    }
  }
  // a 15-question round touches all three quizzes
  const ids = mixRound(picked, 'mcq', 15);
  const owners = new Set(ids.map((i) => (i < picked[0].questions.length ? 0 : i < picked[0].questions.length + picked[1].questions.length ? 1 : 2)));
  assert.equal(owners.size, 3);
});

test('badges are earned once, and every badge has a picture', () => {
  for (const b of BADGES) assert.ok(SPRITES[b.icon], `${b.id} icon ${b.icon}`);
  const show = SHOWS[0];
  const r: RoundResult = { show: show.id, mode: 'mcq', kind: 'solo', score: 2000, correct: 10, total: 10, bestStreak: 10, log: log(Array(10).fill(true)) };
  const first = recordRound(r, show.questions, [show.id], SHOWS).map((b) => b.id);
  assert.ok(first.includes('first') && first.includes('perfect') && first.includes('onfire'));
  const again = recordRound(r, show.questions, [show.id], SHOWS).map((b) => b.id);
  assert.ok(!again.includes('first') && !again.includes('perfect'));
  const surv: RoundResult = { ...r, kind: 'survival', correct: 16, total: 19, log: log([...Array(16).fill(true), false, false, false]) };
  assert.ok(recordRound(surv, show.questions, [show.id], SHOWS).some((b) => b.id === 'survivor'));
  assert.deepEqual(recordBattleWin().map((b) => b.id), ['champion']);
  assert.deepEqual(recordBattleWin(), []);
  assert.ok(earnedBadges().champion);
});

test('daily streaks count days in a row', () => {
  assert.equal(dailyStreak(['2026-11-27', '2026-11-28', '2026-11-29'], '2026-11-29'), 3);
  assert.equal(dailyStreak(['2026-11-27', '2026-11-28'], '2026-11-29'), 2, "today isn't played yet");
  assert.equal(dailyStreak(['2026-11-26', '2026-11-28', '2026-11-29'], '2026-11-29'), 2);
  assert.equal(dailyStreak(['2026-11-20'], '2026-11-29'), 0);
  assert.equal(dailyStreak(['2026-02-28', '2026-03-01'], '2026-03-01'), 2, 'across months');
});

test('share text shows the score and a row of squares, no answers', () => {
  const l = log([true, false, true, true, false]);
  assert.equal(grid(l), '🟩🟥🟩🟩🟥');
  const t = shareText({ title: 'SpongeBob', score: 1234, correct: 3, total: 5, log: l });
  assert.match(t, /SpongeBob/);
  assert.match(t, /3\/5 correct · 1,234 points/);
  assert.equal(grid(log(Array(25).fill(true))).split('\n').length, 3);
  const show = SHOWS[0];
  for (const q of show.questions.slice(0, 20)) assert.ok(!t.includes(q.a) || q.a.length < 3);
  assert.ok(qid(show.questions[0]));
});
