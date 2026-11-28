import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linesFor } from '../scripts/voice/lines';
import { line } from '../lib/host';
import { SHOWS } from '../lib/shows';
import { keyOf, segment, spokenQuestion, tokens } from '../lib/voice-keys';

const fill = (t: string, vars: Record<string, string | number>) => line([t], vars);

for (const show of SHOWS) {
  const lines = linesFor(show);
  const keys = new Set(lines.map((l) => l.key));
  const max = Math.max(...lines.map((l) => l.words));
  const has = (k: string) => keys.has(k);
  const recorded = (text: string) => segment(text, has, max).every((p) => 'key' in p);

  test(`${show.name}: every question can be read entirely from recordings`, () => {
    for (const q of show.questions) {
      assert.ok(recorded(spokenQuestion(q, [q.w[2], q.a, q.w[0], q.w[1]], 'mcq')), q.q);
      assert.ok(recorded(`${line(show.host.lead.expert)} ${q.q}`), q.q);
    }
  });

  test(`${show.name}: host reactions with answers and numbers are fully recorded`, () => {
    for (const q of show.questions.slice(0, 60)) {
      for (const t of [...show.host.correct.normal, ...show.host.wrong.normal, ...show.host.wrong.streakBroken])
        assert.ok(recorded(fill(t, { answer: q.a, streak: 6 })), t);
    }
    for (const group of show.host.results.ranks)
      for (const t of group) for (let c = 0; c <= 10; c++) assert.ok(recorded(`${show.ranks[0].title}. ${fill(t, { correct: c, total: 10 })}`), t);
  });

  test(`${show.name}: whole lines win over pieces, and unknown names are left for the device voice`, () => {
    const q = show.questions[0];
    const parts = segment(q.q, has, max);
    assert.deepEqual(parts, [{ key: keyOf(q.q), pause: true }]);
    const battle = segment(fill(show.host.battle.first[0], { name: 'Zxqv' }), has, max);
    assert.ok(battle.some((p) => 'text' in p && p.text === 'zxqv'));
    assert.ok(battle.some((p) => 'key' in p));
  });
}

test('recording names ignore case and punctuation', () => {
  assert.equal(keyOf('Correct!'), keyOf('correct'));
  assert.equal(keyOf("Sozin's Comet"), keyOf('sozins comet'));
  assert.notEqual(keyOf('Western Air Temple'), keyOf('Eastern Air Temple'));
  assert.deepEqual(tokens('Hi there. Ready?').stops, [false, true, true]);
});
