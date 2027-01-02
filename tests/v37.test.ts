// v37: the welcome screen's Cartoons are animated only, Movies keeps each film series folded, and the
// admin page can take made shows off the vote.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { foldFamilies, type QuizCard } from '../lib/hublist';
import { categoryOf, INTRO_QUIZZES } from '../lib/intro';
import { groupOf, SEARCH_WORDS, SHOWS } from '../lib/shows';

const cards: QuizCard[] = SHOWS.map((s) => ({ id: s.id, name: s.name, kind: s.kind, theme: s.theme, group: groupOf(s), words: SEARCH_WORDS[s.id] ?? '', family: s.family?.id }));

test('Cartoons on the welcome screen are animated shows; the live-action Nickelodeon shows are TV', () => {
  assert.deepEqual(INTRO_QUIZZES.cartoons, ['spongebob', 'avatar', 'teen-titans-go', 'ben-10', 'miraculous', 'the-amazing-world-of-gumball', 'adventure-time']);
  for (const id of ['the-thundermans', 'henry-danger', 'victorious', 'game-shakers', 'sam-and-cat', 'stranger-things']) assert.equal(categoryOf(id), 'tv', id);
  const known = new Set(SHOWS.map((s) => s.id));
  for (const list of Object.values(INTRO_QUIZZES)) for (const id of list) assert.ok(known.has(id), id);
});

test('the Movies chip shows one ticket per film series, like the full list', () => {
  const movies = cards.filter((c) => c.group === 'Movies');
  const shown = foldFamilies(movies, false, true);
  const ids = shown.map((c) => c.id);
  assert.ok(ids.includes('harry-potter') && ids.includes('marvel') && ids.includes('barbie'), ids.join());
  assert.ok(!shown.some((c) => c.id.startsWith('harry-potter-')), 'no single Harry Potter films');
});

test('the vote manager takes made shows off the public vote', () => {
  const sql = readFileSync('supabase/v19.sql', 'utf8');
  assert.match(sql, /for select using \(made_at is null\)/);
  assert.match(sql, /where id = p_id and made_at is null/);
  for (const fn of ['admin_votes', 'admin_vote_made', 'admin_vote_add', 'admin_suggestion_done']) assert.match(sql, new RegExp(`if not public.admin_ok\\(p_pass\\)[^;]*;[\\s\\S]*`), fn);
  assert.match(readFileSync('components/AdminApp.tsx', 'utf8'), /<VoteManager votes=\{votes\} \/>/);
});
