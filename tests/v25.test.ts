import { test } from 'node:test';
import assert from 'node:assert/strict';
import { INTRO_OPTIONS, INTRO_QUIZZES, introQuizFor, isChoice } from '../lib/intro';
import { QUIZ_LIST } from '../lib/catalog';
import { getShow } from '../lib/shows';

test('every first-visit answer has quizzes, and they all exist', () => {
  const known = new Set(QUIZ_LIST.map((q) => q.id));
  for (const o of INTRO_OPTIONS) {
    assert.ok(INTRO_QUIZZES[o.id].length > 0, o.id);
    for (const id of INTRO_QUIZZES[o.id]) {
      assert.ok(known.has(id), `${id} is not in the catalog`);
      assert.ok(getShow(id), `${id} is not a quiz page`);
    }
  }
});

test('the day decides which quiz an answer starts, and it takes turns', () => {
  const seen = new Set<string>();
  for (let d = 1; d <= 8; d++) seen.add(introQuizFor('marvel', `2026-12-0${d}`));
  assert.equal(seen.size, INTRO_QUIZZES.marvel.length);
  assert.ok(INTRO_QUIZZES.anime.includes(introQuizFor('anime', '2026-12-20')));
});

test('only known answers count as a choice', () => {
  assert.ok(isChoice('marvel'));
  assert.ok(!isChoice('skip'));
  assert.ok(!isChoice('toString'));
  assert.ok(!isChoice(''));
});
