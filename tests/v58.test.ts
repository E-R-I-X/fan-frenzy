// v58: Emily in Paris (hosted by Colette) and From (hosted by Wick).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { categoryOf } from '../lib/intro';
import { hasDaily } from '../lib/family';
import { getShow, groupOf, SEARCH_WORDS } from '../lib/shows';

const emily = getShow('emily-in-paris')!;
const from = getShow('from')!;
const lines = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(lines) : []);

test('both quizzes have their own world, host, search words and a daily', () => {
  for (const [show, theme, host] of [[emily, 'bistro', 'Colette'], [from, 'lantern', 'Wick']] as const) {
    assert.equal(show.theme, theme);
    assert.equal(show.host.name, host);
    assert.equal(groupOf(show), 'TV');
    assert.ok(SEARCH_WORDS[show.id]);
    assert.ok(show.questions.length >= 240, `${show.name}: ${show.questions.length}`);
    assert.ok(hasDaily(show));
  }
});

test('From is a horror show for older viewers, so Play now never picks it for anyone', () => {
  assert.equal(categoryOf('emily-in-paris'), 'tv');
  assert.equal(categoryOf('from'), null);
});

test('no question gives its own answer away', () => {
  const esc = (t: string) => t.replace(/[^a-z0-9 ]/g, '.');
  for (const q of [...emily.questions, ...from.questions]) {
    const word = q.a.toLowerCase().replace(/^(a|an|the|his|her|in|on|at) /, '').replace(/^(a|an|the) /, '');
    assert.doesNotMatch(q.q.toLowerCase(), new RegExp(`\\b${esc(word)}\\b`), `${q.q} → ${q.a}`);
  }
});

test('the quizzes keep to the clean side of both shows, and to the story', () => {
  for (const q of [...emily.questions, ...from.questions]) {
    const t = [q.q, q.a, ...q.w].join(' ');
    assert.doesNotMatch(t, /\b(sex\w*|naked|nude|lingerie ad|drunk|drugs?|cocaine|suicide|hang(ed|ing) himself|rape\w*|gore|guts|throat|torture\w*|bloody|bitch|shit|fuck\w*)\b/i, t);
    assert.doesNotMatch(q.q, /\b(actor|actress who plays|played by|Netflix|MGM|showrunner|directed)\b/i, q.q);
  }
});

test('both hosts keep lines kind, and short enough to read aloud', () => {
  for (const t of [...lines(emily.host), ...lines(from.host)]) {
    assert.doesNotMatch(t, /\b(kill\w*|dead|die|dies|stupid|idiot|dumb|hate|blood)\b/i, t);
    assert.ok(t.length <= 90, `${t.length}: ${t}`);
  }
});
