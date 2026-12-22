// v44: more time per question, and small fixes for keyboards and screen readers.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { bonusLeft, points, questionTime, TIME_CHOICES } from '../lib/scoring';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('time per question: 15 unless a real choice was made', () => {
  assert.deepEqual([...TIME_CHOICES], [15, 30, 0]);
  for (const bad of [undefined, null, '30', 7, -1, NaN]) assert.equal(questionTime(bad), 15);
  assert.equal(questionTime(30), 30);
  assert.equal(questionTime(0), 0);
});

test("more time never means more points: everyone's speed bonus runs out at 15 seconds", () => {
  const score = (taken: number) => points('mcq', 1, bonusLeft(taken, 15), 15, 1, false);
  assert.equal(score(0), 200);
  assert.ok(score(5) > score(10));
  assert.equal(score(15), 100);
  assert.equal(score(29), 100);
  assert.equal(score(600), 100);
});

test('only solo rounds can have more time', () => {
  assert.match(read('components/Game.tsx'), /kind === 'solo' && mode === 'mcq' \? settings\.time \|\| Infinity : T/);
  assert.doesNotMatch(read('components/Battle.tsx'), /settings\.time/);
});

test('each question, the results and the leaderboard take the focus', () => {
  assert.match(read('components/Game.tsx'), /questionRef\.current\?\.focus/);
  for (const f of ['Results', 'Leaderboard']) assert.match(read(`components/${f}.tsx`), /topRef\.current\?\.focus/);
});
