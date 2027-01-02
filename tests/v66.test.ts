// v66: more questions for live quizzes (lib/shows/*/more.ts), shared between the daily and normal play.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkAnswer } from '../lib/answer';
import { keptForDaily } from '../lib/deck';
import { SHOWS } from '../lib/shows';

const grown = SHOWS.filter((s) => s.questions.some((q) => q.since));

test('added questions are fair: four different options, a right answer that counts, and no giveaways', () => {
  assert.ok(grown.length >= 7);
  for (const s of grown) {
    const seen = new Set<string>();
    for (const q of s.questions) {
      const key = q.q.toLowerCase();
      assert.ok(!seen.has(key), `${s.id} asks twice: ${q.q}`);
      seen.add(key);
      if (!q.since) continue;
      assert.match(q.since, /^\d{4}-\d{2}-\d{2}$/);
      assert.equal(new Set([q.a, ...q.w].map((x) => x.toLowerCase())).size, 4, q.q);
      if (q.t !== 0) assert.ok(checkAnswer(q.a, q), q.q);
      for (const w of q.w) assert.ok(!checkAnswer(w, q), `${q.q}: ${w}`);
      assert.equal(q.q.split('?').length, 2, `one question at a time: ${q.q}`);
      assert.doesNotMatch([q.q, q.a, ...q.w].join(' '), /\b(sex\w*|naked|nude|panties|drunk|drugs?|suicide|gore|guts|torture\w*|bloody|murder\w*|slaves?|bitch|damn|crap)\b/i);
    }
  }
});

test('half of the added questions go to the daily', () => {
  for (const s of grown.filter((x) => !x.family)) {
    const kept = keptForDaily(s.questions);
    const fresh = s.questions.map((q, i) => ({ q, i })).filter((x) => x.q.since);
    const daily = fresh.filter((x) => kept.has(x.i)).length;
    assert.ok(Math.abs(daily - fresh.length / 2) <= 3, `${s.id}: ${daily} of ${fresh.length}`);
  }
});
