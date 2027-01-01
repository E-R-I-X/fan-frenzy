// v60: Naruto (hosted by Mochi), iCarly (hosted by Blip) and the NBA (hosted by Stretch).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hasDaily } from '../lib/family';
import { categoryOf } from '../lib/intro';
import { quizDescription } from '../lib/seo';
import { GROUPS, getShow, groupOf, SEARCH_WORDS, SHOWS } from '../lib/shows';

const ninja = getShow('naruto')!;
const web = getShow('icarly')!;
const nba = getShow('nba')!;
const three = [ninja, web, nba];
const lines = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(lines) : []);


test('each quiz has its own world, host, daily and search words', () => {
  for (const [show, theme, host, group] of [[ninja, 'bamboo', 'Mochi', 'Anime'], [web, 'webcam', 'Blip', 'TV'], [nba, 'court', 'Stretch', 'Basketball']] as const) {
    assert.equal(show.theme, theme);
    assert.equal(show.host.name, host);
    assert.equal(groupOf(show), group);
    assert.ok(SEARCH_WORDS[show.id]);
    assert.ok(show.questions.length >= 240 && hasDaily(show), `${show.name} has a daily`);
  }
  assert.equal(new Set(three.map((s) => s.host.voice)).size, 3);
  assert.equal(categoryOf('naruto'), 'anime');
  assert.equal(categoryOf('icarly'), 'tv');
});

test('basketball has its own category, and football stays a category of one family', () => {
  assert.deepEqual(SHOWS.filter((s) => groupOf(s) === 'Basketball').map((s) => s.id), ['nba']);
  assert.ok(SHOWS.filter((s) => groupOf(s) === 'Football').every((s) => s.family?.id === 'football'));
  for (const g of GROUPS) assert.ok(SHOWS.some((s) => groupOf(s) === g), g);
});

test('a quiz only promises a daily challenge if it has one', () => {
  for (const s of SHOWS) assert.equal(/daily/.test(quizDescription(s)), hasDaily(s), s.name);
});

test('no question gives its own answer away', () => {
  const esc = (t: string) => t.replace(/[^a-z0-9 ]/g, '.');
  for (const q of three.flatMap((s) => s.questions)) {
    const word = q.a.toLowerCase().replace(/^(a|an|the|his|her|in|on|at|by|as|to) /, '').replace(/^(a|an|the) /, '');
    assert.doesNotMatch(q.q.toLowerCase(), new RegExp(`(^|[^a-zà-ÿ])${esc(word)}($|[^a-zà-ÿ])`), `${q.q} → ${q.a}`);
  }
});

test('the quizzes keep to the clean side of every story', () => {
  for (const q of three.flatMap((s) => s.questions)) {
    const t = [q.q, q.a, ...q.w].join(' ');
    assert.doesNotMatch(t, /\b(sex\w*|naked|nude|panties|drunk|drugs?|suicide|gore|guts|torture\w*|bloody|murder\w*|slaves?|bitch|damn)\b/i, t);
  }
});

test('all three hosts keep lines kind, and short enough to read aloud', () => {
  for (const t of three.flatMap((s) => lines(s.host))) {
    assert.doesNotMatch(t, /\b(kill\w*|dead|die|dies|stupid|idiot|dumb|hate|blood)\b/i, t);
    assert.ok(t.length <= 90, `${t.length}: ${t}`);
  }
});
