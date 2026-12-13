import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyRound } from '../lib/daily';
import { dailySet, eligible, qid } from '../lib/deck';
import { DAILY_MIN, dailyHome, familyDailyShow, familyPool, hasDaily } from '../lib/family';
import { PER_ROUND } from '../lib/scoring';
import { familyOf, getShow, SHOWS } from '../lib/shows';

test('the football quizzes share one daily challenge built from their daily-only questions', () => {
  const members = familyOf('football');
  assert.equal(members.length, 10);
  const pool = familyPool('football', members);
  const expected = members.reduce((n, m) => n + dailySet(m.questions).size, 0);
  assert.equal(pool.length, expected);
  // nothing in the shared daily can turn up in a member's normal play
  const daily = new Set(pool.map(qid));
  for (const m of members) {
    for (const d of [1, 2, 3] as const) for (const i of eligible(m.questions, 'mcq', d)) assert.ok(!daily.has(qid(m.questions[i])), `${m.id} plays a daily question`);
  }
  // the same ten questions whichever football quiz you open it from
  const day = '2026-12-02';
  const a = familyDailyShow(getShow('npfl')!, members);
  const b = familyDailyShow(getShow('premier-league')!, members);
  assert.equal(a.id, 'football');
  const ra = dailyRound(a.id, a.questions, day, 'all');
  const rb = dailyRound(b.id, b.questions, day, 'all');
  assert.deepEqual(ra.ids.map((i) => a.questions[i].q), rb.ids.map((i) => b.questions[i].q));
  assert.equal(new Set(ra.ids).size, 10);
  // it lasts: each level's daily questions cover close to a month or more before they come round again
  for (const [i, d] of ([1, 2, 3] as const).entries()) {
    const days = Math.floor(eligible(a.questions, 'mcq', d, 'all').length / PER_ROUND[i]);
    assert.ok(days >= 25, `level ${d} lasts only ${days} days`);
  }
});

test('quizzes without a family need enough questions for a daily challenge', () => {
  for (const s of SHOWS) {
    if (s.family) assert.ok(hasDaily(s) && dailyHome(s) === s.family.id, s.id);
    else assert.equal(hasDaily(s), s.questions.length >= DAILY_MIN, s.id);
  }
  // every quiz that had a daily before still has one
  for (const id of ['spongebob', 'avatar', 'attack-on-titan', 'barbie-rapunzel', 'the-vampire-diaries', 'game-shakers', 'the-thundermans', 'victorious', 'henry-danger', 'miraculous'])
    assert.ok(hasDaily(getShow(id)!), id);
  const tiny = { id: 'one-film', questions: Array.from({ length: 100 }, () => ({ d: 1 as const, q: 'x', a: 'y', w: ['a', 'b', 'c'], p: 'star' })) };
  assert.equal(hasDaily(tiny), false);
  assert.equal(dailyHome(tiny), 'one-film');
});
