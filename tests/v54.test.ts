// v54: the dashboard in four tabs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { biggestDrop, partsOfDay } from '../lib/dashboard';

test('hours are sorted into mornings, afternoons, evenings and nights', () => {
  const { grid, top, best } = partsOfDay([[1, 8, 1], [1, 11, 6], [4, 12, 1], [5, 19, 1], [5, 23, 1]]);
  assert.deepEqual(grid[0], [7, 0, 0, 0]);
  assert.deepEqual(grid[3], [0, 1, 0, 0]);
  assert.deepEqual(grid[4], [0, 0, 1, 1]);
  assert.equal(top, 7);
  assert.equal(best, 'Monday mornings');
  // 2 in the morning on Saturday is still Friday night, and Monday's belongs to Sunday
  assert.equal(partsOfDay([[6, 2, 1]]).grid[4][3], 1);
  assert.equal(partsOfDay([[1, 0, 1]]).grid[6][3], 1);
  assert.deepEqual([partsOfDay([]).top, partsOfDay([]).best], [0, '']);
  for (let h = 0; h < 24; h++) assert.equal(partsOfDay([[3, h, 1]]).grid.flat().reduce((a, b) => a + b, 0), 1, `${h}:00`);
});

test('the note under the steps names the biggest drop, and stays quiet with too few people', () => {
  assert.match(biggestDrop({ visitors: 22, started: 10, finished: 7 })!, /^12 of the 22 left without starting/);
  assert.match(biggestDrop({ visitors: 20, started: 18, finished: 6 })!, /^12 of the 18 who started/);
  assert.equal(biggestDrop({ visitors: 3, started: 0, finished: 0 }), null);
  assert.equal(biggestDrop({ visitors: 9, started: 9, finished: 9 }), null);
});

test('the dashboard keeps the passphrase out of the page address and the saved progress', () => {
  const src = readFileSync('components/AdminApp.tsx', 'utf8');
  assert.match(src, /sessionStorage\.setItem\(PASS_KEY/);
  assert.doesNotMatch(src, /localStorage\.setItem\(PASS_KEY/);
});
