// v17: fun names for the leaderboard, and each player once on a board.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { funNickname } from '../lib/nickname';
import { bestPerPlayer, type ScoreRow } from '../lib/boards';

test('fun nicknames are short, tidy and the same for the same device', () => {
  const names = new Set<string>();
  for (let i = 0; i < 500; i++) {
    const n = funNickname(`device-${i}`);
    assert.ok(n.length <= 20, n);
    assert.match(n, /^[A-Z][a-z]+ [A-Z][a-z]+ \d{2}$/);
    names.add(n);
  }
  assert.equal(funNickname('abc'), funNickname('abc'));
  assert.ok(names.size > 450, 'names rarely repeat');
});

test('a board shows each player once, with their best score', () => {
  const row = (name: string, score: number, profile_id: string | null): ScoreRow => ({ name, score, correct: 5, created_at: '2026-12-13', profile_id });
  const rows = [row('Ada', 900, 'a'), row('Tolu', 850, 't'), row('Ada', 800, 'a'), row('Old', 700, null), row('Old', 600, null), row('Tolu', 500, 't')];
  assert.deepEqual(
    bestPerPlayer(rows).map((r) => `${r.name} ${r.score}`),
    ['Ada 900', 'Tolu 850', 'Old 700', 'Old 600'],
  );
});
