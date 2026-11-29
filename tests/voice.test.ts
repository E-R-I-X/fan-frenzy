import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linesFor } from '../scripts/voice/lines';
import { line } from '../lib/host';
import { SHOWS } from '../lib/shows';
import { keyOf, segment, spokenQuestion, swapNames, tokens } from '../lib/voice-keys';
import { cleanName, SEED_NAMES } from '../scripts/voice/names';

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
    for (const group of show.host.results.ranks) {
      for (const t of group) for (let c = 0; c <= 10; c++) assert.ok(recorded(`${show.ranks[0].title}. ${fill(t, { correct: c, total: 10 })}`), t);
      // other round lengths are read from recorded pieces ("7", "out of", "20", ...)
      for (const t of group) for (const n of [5, 15, 20, 30]) for (const c of [0, 1, Math.floor(n / 2), n - 1, n]) assert.ok(recorded(`${show.ranks[0].title}. ${fill(t, { correct: c, total: n })}`), `${t} (${c}/${n})`);
    }
  });

  test(`${show.name}: whole lines win over pieces, and unknown names are left for the device voice`, () => {
    const q = show.questions[0];
    const parts = segment(q.q, has, max);
    assert.deepEqual(parts, [{ key: keyOf(q.q), pause: true }]);
    const battle = segment(fill(show.host.battle.first[0], { name: 'Zxqv' }), has, max);
    assert.ok(battle.some((p) => 'text' in p && p.text === 'zxqv'));
    assert.ok(battle.some((p) => 'key' in p));
  });

  test(`${show.name}: players' names are recorded, and unknown names become "Player N"`, () => {
    const t = show.host.battle.first[0];
    assert.ok(recorded(fill(t, { name: 'Toyosi' })), 'Toyosi');
    assert.ok(recorded(fill(show.host.battle.win[0], { name: 'Chidinma' })), 'Chidinma');
    const names = ['Toyosi', 'Zxqvbn'];
    const said = swapNames(fill(t, { name: 'Zxqvbn' }), names, has, max);
    assert.ok(said.includes('Player 2'), said);
    assert.ok(recorded(said), said);
    assert.equal(swapNames(fill(t, { name: 'Toyosi' }), names, has, max), fill(t, { name: 'Toyosi' }));
  });
}

test('typed names are tidied, and rude or odd ones are refused', () => {
  assert.equal(cleanName('  Mary   Jane '), 'Mary Jane');
  assert.equal(cleanName("O'Neil"), "O'Neil");
  assert.equal(cleanName('Chloé'), 'Chloé');
  assert.equal(cleanName('Fagbemi'), 'Fagbemi');
  assert.equal(cleanName('Dickson'), 'Dickson');
  assert.equal(cleanName('<b>hi</b>'), '');
  assert.equal(cleanName('ThisNameIsWayTooLongToKeep'), '');
  assert.equal(cleanName('shithead'), '');
  assert.ok(SEED_NAMES.includes('Toyosi'));
  assert.ok(SEED_NAMES.length >= 300, String(SEED_NAMES.length));
});

test('accents are ignored when matching recordings', () => {
  assert.equal(keyOf('Chloé'), keyOf('chloe'));
  assert.equal(keyOf('André'), keyOf('Andre'));
});

test('recording names ignore case and punctuation', () => {
  assert.equal(keyOf('Correct!'), keyOf('correct'));
  assert.equal(keyOf("Sozin's Comet"), keyOf('sozins comet'));
  assert.notEqual(keyOf('Western Air Temple'), keyOf('Eastern Air Temple'));
  assert.deepEqual(tokens('Hi there. Ready?').stops, [false, true, true]);
});
