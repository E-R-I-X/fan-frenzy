import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkAnswer } from '../lib/answer';
import { qid } from '../lib/deck';
import { SPRITES } from '../lib/sprites';
import { SHOWS } from '../lib/shows';

for (const show of SHOWS) {
  test(`${show.name}: every question is well formed`, () => {
    const texts = new Set<string>();
    const ids = new Set<string>();
    for (const q of show.questions) {
      assert.ok([1, 2, 3].includes(q.d), `bad difficulty: ${q.q}`);
      assert.equal(new Set([q.a, ...q.w]).size, 4, `needs 4 different options: ${q.q}`);
      assert.ok(SPRITES[q.p], `unknown picture "${q.p}": ${q.q}`);
      assert.ok(!texts.has(q.q), `duplicate question: ${q.q}`);
      texts.add(q.q);
      ids.add(qid(q));
    }
    assert.equal(ids.size, show.questions.length, 'question ids must be unique');
  });

  test(`${show.name}: answers and alternatives are accepted, wrong choices are not`, () => {
    for (const q of show.questions) {
      assert.ok(checkAnswer(q.a, q), `answer rejected: ${q.a}`);
      for (const alt of q.alt || []) assert.ok(checkAnswer(alt, q), `alternative rejected: ${alt} for ${q.a}`);
      for (const w of q.w) assert.ok(!checkAnswer(w, q), `wrong choice accepted: ${w} for ${q.a}`);
    }
  });

  test(`${show.name}: enough questions at each level for many rounds`, () => {
    // a film (Barbie, Marvel) is one movie, so its quiz is smaller; rounds still fill (4 easy, 3 tricky, 3 expert)
    // and a series with only one season out has less to ask about
    const min = /\bmovie\b/.test(show.kind) ? 12 : show.id === 'the-body' ? 24 : 30;
    for (const d of [1, 2, 3]) assert.ok(show.questions.filter((q) => q.d === d).length >= min, `level ${d} is thin`);
  });
}
