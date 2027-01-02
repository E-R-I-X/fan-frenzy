import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyRound } from '../lib/daily';
import { DAILY_MIN, DAILY_SHARE, DAILY_TURNS, dailySet, drawRound, eligible, keptForDaily, mixRound, survivalDeck } from '../lib/deck';
import { ROUND_LENGTHS } from '../lib/scoring';
import { SHOWS } from '../lib/shows';


test('a quiz in a family keeps a third of every difficulty for the shared daily', () => {
  for (const show of SHOWS) {
    const set = dailySet(show.questions);
    for (const d of [1, 2, 3] as const) {
      const level = show.questions.filter((q) => q.d === d).length;
      const kept = [...set].filter((i) => show.questions[i].d === d).length;
      assert.ok(Math.abs(kept - level * DAILY_SHARE) <= 2, `${show.id} level ${d}`); // each batch of questions is rounded on its own
      assert.ok(kept >= 4, `${show.id} level ${d} needs enough daily questions`);
    }
  }
});

test('daily questions never turn up in solo, survival, mixed rounds or battles', () => {
  for (const show of SHOWS) {
    const set = keptForDaily(show.questions);
    for (const n of ROUND_LENGTHS)
      for (const mode of ['mcq', 'type'] as const)
        for (let r = 0; r < 4; r++) for (const i of drawRound(`t9-${show.id}`, show.questions, mode, Math.random, n)) assert.ok(!set.has(i), `${show.id} solo`);
    for (const i of survivalDeck(show.questions)) assert.ok(!set.has(i), `${show.id} survival`);
    for (const d of [1, 2, 3] as const) for (const i of eligible(show.questions, 'mcq', d)) assert.ok(!set.has(i), `${show.id} battle pool`);
  }
  const banks = SHOWS.slice(0, 4);
  const offsets = banks.map((_, k) => banks.slice(0, k).reduce((n, b) => n + b.questions.length, 0));
  for (let r = 0; r < 20; r++)
    for (const g of mixRound(banks, 'mcq', 30)) {
      const b = offsets.findLastIndex((o) => g >= o);
      assert.ok(!keptForDaily(banks[b].questions).has(g - offsets[b]), 'mixed');
    }
});

const dayOf = (n: number) => new Date(n * 86400000).toISOString().slice(0, 10);

const own = SHOWS.filter((s) => s.questions.length >= DAILY_MIN);

test('a daily only uses its own half, and a question comes back when every other one has had a turn', () => {
  for (const show of own) {
    const kept = keptForDaily(show.questions);
    const last = new Map<number, number>();
    for (let n = DAILY_TURNS; n < DAILY_TURNS + 100; n++) {
      const { ids, opts } = dailyRound(show.id, show.questions, dayOf(n));
      assert.equal(new Set(ids).size, 10);
      assert.deepEqual(ids.map((i) => show.questions[i].d), [1, 1, 1, 2, 2, 2, 2, 3, 3, 3]);
      ids.forEach((i, j) => {
        assert.ok(kept.has(i), `${show.id} daily uses a normal-play question`);
        assert.ok(opts[j].includes(show.questions[i].a));
        const d = show.questions[i].d;
        const level = [...kept].filter((x) => show.questions[x].d === d).length;
        const gap = Math.floor(level / (d === 2 ? 4 : 3));
        assert.ok(gap >= 7, `${show.id} level ${d} only lasts ${gap} days`);
        if (last.has(i)) assert.ok(n - last.get(i)! >= gap, `${show.id}: back after ${n - last.get(i)!} days`);
        last.set(i, n);
      });
    }
  }
});

test('the days before the change keep the old daily, and normal play leaves those questions out too', () => {
  for (const show of own) for (const i of dailyRound(show.id, show.questions, dayOf(DAILY_TURNS - 1)).ids) assert.ok(keptForDaily(show.questions).has(i));
});

test('questions added later go first, and move nothing old', () => {
  const show = SHOWS[0];
  const day = DAILY_TURNS + 30;
  const more = [...show.questions, ...Array.from({ length: 24 }, (_, k) => ({ d: 1 as const, q: `New question ${k}?`, a: 'a', w: ['b', 'c', 'd'], p: 'star', since: dayOf(day) }))];
  const old = keptForDaily(show.questions);
  const now = keptForDaily(more);
  show.questions.forEach((_, i) => assert.equal(now.has(i), old.has(i)));
  assert.equal([...now].filter((i) => i >= show.questions.length).length, 12, 'half of the new ones are for the daily');
  const before = new Set<number>();
  for (let n = day - 10; n < day; n++) {
    const ids = dailyRound(show.id, more, dayOf(n)).ids;
    assert.deepEqual(ids, dailyRound(show.id, show.questions, dayOf(n)).ids, 'days before the new questions stay the same');
    ids.forEach((i) => before.add(i));
  }
  for (let n = day; n < day + 4; n++) assert.ok(dailyRound(show.id, more, dayOf(n)).ids.slice(0, 3).every((i) => i >= show.questions.length));
  for (let n = day; n < day + 4; n++) for (const i of dailyRound(show.id, more, dayOf(n)).ids) assert.ok(!before.has(i));
});
