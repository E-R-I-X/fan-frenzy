// v17: the light list of quiz names matches the real quizzes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_LIST } from '../lib/catalog';
import { SHOWS } from '../lib/shows';

test('lib/catalog.ts lists every quiz, in order, with its name', () => {
  assert.deepEqual(
    QUIZ_LIST,
    SHOWS.map((s) => (s.family ? { id: s.id, name: s.name, family: s.family.id } : { id: s.id, name: s.name })),
    'lib/catalog.ts is out of date: add or rename the quiz there too',
  );
});
