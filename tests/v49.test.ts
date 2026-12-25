// v49: The Body, hosted by Sister Bea. The show is for adults, so the quiz keeps to its clean side.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { categoryOf, INTRO_QUIZZES } from '../lib/intro';
import { PLAY_NOW } from '../lib/playnow';
import { getShow, SEARCH_WORDS } from '../lib/shows';

const show = getShow('the-body')!;
const lines = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(lines) : []);

test('The Body has its own look, host and search words', () => {
  assert.equal(show.theme, 'candle');
  assert.equal(show.host.name, 'Sister Bea');
  assert.ok(SEARCH_WORDS['the-body'].includes('netflix'));
  assert.equal(new Set(show.questions.map((q) => q.q)).size, show.questions.length);
});

test('it is only played by people who choose it', () => {
  assert.ok(!PLAY_NOW.some((q) => q.id === show.id), 'Play now offers it');
  assert.ok(!Object.values(INTRO_QUIZZES).some((ids) => ids.includes(show.id)), 'the welcome screen offers it');
  assert.equal(categoryOf(show.id), null);
});

test('nothing in it is unsuitable for younger players', () => {
  const all = [...show.questions.flatMap((q) => [q.q, q.a, ...(q.alt ?? []), ...q.w]), ...lines(show.host), ...show.ranks.flatMap((r) => [r.title, r.line]), show.place];
  for (const t of all) assert.doesNotMatch(t, /\b(drugs?|ecstasy|pills?|sex\w*|nude|naked|kiss\w*|virgin|satan\w*|bleach|strip|slut\w*|seizures?|overdose|abortion)\b/i, t);
});

test('the host never jokes about faith', () => {
  for (const t of lines(show.host)) assert.doesNotMatch(t, /\b(god|jesus|christ|lord|holy|bless\w*|amen|pray\w*|sin|sins|hell|heaven|angel|bible|gospel|confess\w*)\b/i, t);
});
