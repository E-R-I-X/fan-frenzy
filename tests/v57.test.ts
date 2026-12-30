// v57: Teen Titans Go!, hosted by Pep.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { categoryOf } from '../lib/intro';
import { hasDaily } from '../lib/family';
import { getShow, groupOf, SEARCH_WORDS } from '../lib/shows';

const show = getShow('teen-titans-go')!;
const lines = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(lines) : []);

test('Teen Titans Go! has its own world, host and search words', () => {
  assert.equal(show.theme, 'pizza');
  assert.equal(show.host.name, 'Pep');
  assert.equal(groupOf(show), 'Cartoons');
  assert.equal(categoryOf(show.id), 'cartoons');
  assert.ok(SEARCH_WORDS[show.id].includes('ttg'));
  assert.ok(show.questions.length >= 240);
  assert.ok(hasDaily(show));
});

test('no question gives its own answer away', () => {
  const esc = (t: string) => t.replace(/[^a-z0-9 ]/g, '.');
  for (const q of show.questions) {
    if (q.a.length === 1) continue; // the letter T
    const word = q.a.toLowerCase().replace(/^(a|an|the|his|her) /, '');
    assert.doesNotMatch(q.q.toLowerCase(), new RegExp(`\\b${esc(word)}\\b`), `${q.q} → ${q.a}`);
  }
});

test('Pep never sounds scary or rude, and keeps lines short enough to read aloud', () => {
  for (const t of lines(show.host)) {
    assert.doesNotMatch(t, /\b(kill\w*|dead|die|dies|stupid|idiot|dumb|hate)\b/i, t);
    assert.ok(t.length <= 90, `${t.length}: ${t}`);
  }
});
