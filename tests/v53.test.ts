// v53: the result picture ("Show your score"), in place of the coloured squares.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { firstFont, lighter, picCaption, picWords, twoLines } from '../lib/scorepic';
import { SHOWS } from '../lib/shows';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const pic = { title: 'SpongeBob', correct: 8, total: 10, points: 1858, marks: Array(10).fill(true), rank: 'Deep-sea detective' };

test('the picture says the score, the rank and a dare that makes sense', () => {
  assert.deepEqual([picWords(pic).big, picWords(pic).small, picWords(pic).ask], ['8', '/10', 'Can you beat me?']);
  assert.equal(picWords(pic).rank, 'My rank: Deep-sea detective');
  assert.equal(picWords({ ...pic, name: ' Eri ' }).rank, 'Eri’s rank: Deep-sea detective');
  assert.equal(picWords({ ...pic, correct: 10 }).ask, 'Can you match me?', "nobody can beat ten out of ten");
  assert.equal(picWords({ ...pic, survival: true, correct: 17, total: 20 }).small, ' right');
});

test('long rounds show their points instead of a crowd of circles', () => {
  assert.equal(picWords({ ...pic, marks: Array(20).fill(true) }).dots.length, 20);
  const long = picWords({ ...pic, marks: Array(30).fill(true) });
  assert.equal(long.dots.length, 0);
  assert.equal(long.points, '1,858 points');
});

test('the message gives away no answers and only promises the same questions when they are', () => {
  assert.match(picCaption({ title: 'SpongeBob', correct: 8, total: 10, same: 'challenge' }), /8\/10 on SpongeBob.*Same 10 questions/);
  assert.match(picCaption({ title: 'football', correct: 6, total: 10, same: 'daily' }), /Same questions for everyone today/);
  assert.doesNotMatch(picCaption({ title: 'SpongeBob', correct: 8, total: 12, survival: true, same: null }), /Same|\/12/);
});

test('every quiz has the drawings and words a picture needs', () => {
  for (const s of SHOWS) assert.ok(s.ranks.length === 4 && s.theme && s.host.avatar, s.id);
  // the art goes on a canvas on its own, away from the page's styles, so it can't lean on them
  for (const f of ['Scenes', 'SeaScene', 'ScrollScene', 'Hosts', 'Lumi', 'Ember']) assert.doesNotMatch(read(`components/${f}.tsx`), /var\(--/, f);
});

test('the lighter rays', () => {
  assert.equal(lighter('#000000', 0.5), '#808080');
  assert.equal(lighter('red'), 'red');
});

test('long film names split near the middle', () => {
  assert.deepEqual(twoLines("Harry Potter and the Philosopher's Stone"), ['Harry Potter and the', "Philosopher's Stone"]);
  assert.deepEqual(twoLines('Miraculous'), ['Miraculous', '']);
});

test('the picture only waits for the site\'s own fonts, not the backup from the device', () => {
  assert.equal(firstFont("'Lilita One', 'Lilita One Fallback'"), "'Lilita One'");
  assert.equal(firstFont('Nunito'), 'Nunito');
  // most Android phones have no Arial, and loading a missing backup font is an error
  assert.doesNotMatch(read('lib/scorepic.ts'), /fonts\.load\(`[^`]*\$\{(display|text)\}/);
});
