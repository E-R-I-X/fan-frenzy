// v59: One Piece (hosted by Pinch) and Children of Blood and Bone (hosted by Ayo).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filmOrShow } from '../lib/families';
import { hasDaily } from '../lib/family';
import { HOT, hotNow } from '../lib/hot';
import { categoryOf } from '../lib/intro';
import { getShow, groupOf, SEARCH_WORDS } from '../lib/shows';

const sea = getShow('one-piece')!;
const book = getShow('children-of-blood-and-bone')!;
const lines = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(lines) : []);

test('both quizzes have their own world, host and search words', () => {
  for (const [show, theme, host, group] of [[sea, 'voyage', 'Pinch', 'Anime'], [book, 'lagoon', 'Ayo', 'Movies']] as const) {
    assert.equal(show.theme, theme);
    assert.equal(show.host.name, host);
    assert.equal(groupOf(show), group);
    assert.ok(SEARCH_WORDS[show.id]);
  }
  assert.ok(sea.questions.length >= 240 && hasDaily(sea), 'One Piece has a daily');
  assert.ok(book.questions.length >= 150);
  assert.equal(categoryOf('one-piece'), 'anime');
});

test('the book quiz says it is from the book, and warns that it gives away the ending', () => {
  assert.equal(filmOrShow(book), 'book');
  assert.equal(filmOrShow(sea), 'show');
  assert.ok(book.spoilers);
});

test('Big right now shows four at most, and One Piece waits for February', () => {
  for (const day of ['2027-01-01', '2027-01-20', '2027-01-31', '2027-02-04', '2027-02-20']) assert.ok(hotNow(day).length <= 4, day);
  assert.ok(!hotNow('2027-01-20').some((h) => h.href === '/one-piece'));
  assert.ok(hotNow('2027-02-04').some((h) => h.href === '/one-piece'));
  assert.ok(HOT.every((h) => !h.from || h.from <= h.until));
});

test('no question gives its own answer away', () => {
  const esc = (t: string) => t.replace(/[^a-z0-9 ]/g, '.');
  for (const q of [...sea.questions, ...book.questions]) {
    const word = q.a.toLowerCase().replace(/^(a|an|the|his|her|in|on|at|by|as|to) /, '').replace(/^(a|an|the) /, '');
    assert.doesNotMatch(q.q.toLowerCase(), new RegExp(`(^|[^a-zà-ÿ])${esc(word)}($|[^a-zà-ÿ])`), `${q.q} → ${q.a}`);
  }
});

test('the quizzes keep to the clean side of both stories', () => {
  for (const q of [...sea.questions, ...book.questions]) {
    const t = [q.q, q.a, ...q.w].join(' ');
    assert.doesNotMatch(t, /\b(sex\w*|naked|nude|panties|drunk|drugs?|suicide|gore|guts|torture\w*|bloody|murder\w*|slaves?|bitch|damn)\b/i, t);
  }
});

test('both hosts keep lines kind, and short enough to read aloud', () => {
  for (const t of [...lines(sea.host), ...lines(book.host)]) {
    assert.doesNotMatch(t, /\b(kill\w*|dead|die|dies|stupid|idiot|dumb|hate|blood)\b/i, t);
    assert.ok(t.length <= 90, `${t.length}: ${t}`);
  }
});
