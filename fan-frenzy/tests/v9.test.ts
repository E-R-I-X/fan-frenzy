import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyRound } from '../lib/daily';
import { DAILY_SHARE, dailySet, drawRound, eligible, mixRound, survivalDeck } from '../lib/deck';
import { ROUND_LENGTHS } from '../lib/scoring';
import { SHOWS } from '../lib/shows';


test('a third of every difficulty is kept for the daily challenge', () => {
  for (const show of SHOWS) {
    const set = dailySet(show.questions);
    for (const d of [1, 2, 3] as const) {
      const level = show.questions.filter((q) => q.d === d).length;
      const kept = [...set].filter((i) => show.questions[i].d === d).length;
      assert.equal(kept, Math.round(level * DAILY_SHARE), `${show.id} level ${d}`);
      assert.ok(kept >= 4, `${show.id} level ${d} needs enough daily questions`);
    }
  }
});

test('daily questions never turn up in solo, survival, mixed rounds or battles', () => {
  for (const show of SHOWS) {
    const set = dailySet(show.questions);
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
      assert.ok(!dailySet(banks[b].questions).has(g - offsets[b]), 'mixed');
    }
});

test('the daily challenge only uses its own set, and goes a full pass before repeating', () => {
  const dayOf = (n: number) => new Date(n * 86400000).toISOString().slice(0, 10);
  for (const show of SHOWS) {
    const set = dailySet(show.questions);
    ([1, 2, 3] as const).forEach((d, k) => {
      const need = [4, 3, 3][k];
      const from = [0, 4, 7][k];
      const days = Math.floor(eligible(show.questions, 'mcq', d, 'daily').length / need);
      assert.ok(days >= 1, show.id);
      const first = days * 2950; // a day when a fresh pass starts (late 2020s)
      const seen = new Set<number>();
      for (let n = first; n < first + days; n++) {
        const { ids, opts } = dailyRound(show.id, show.questions, dayOf(n));
        assert.equal(ids.length, 10);
        assert.equal(new Set(ids).size, 10);
        ids.forEach((i, j) => {
          assert.ok(set.has(i), `${show.id} daily uses a normal-play question`);
          assert.ok(opts[j].includes(show.questions[i].a));
        });
        for (const i of ids.slice(from, from + need)) {
          assert.equal(show.questions[i].d, d);
          assert.ok(!seen.has(i), `${show.id} level ${d} repeated within ${days} days`);
          seen.add(i);
        }
      }
    });
  }
});
