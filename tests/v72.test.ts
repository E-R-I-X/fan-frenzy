// v72: WWE (hosted by Dinger), KPop Demon Hunters (hosted by Beam), and a daily for The Body.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hasDaily } from '../lib/family';
import { quizDescription } from '../lib/seo';
import { getShow, groupOf, SEARCH_WORDS } from '../lib/shows';

const arena = getShow('wwe')!;
const concert = getShow('kpop-demon-hunters')!;
const body = getShow('the-body')!;
const both = [arena, concert];
const lines = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(lines) : []);

test('each quiz has its own world, host, daily and search words', () => {
  for (const [show, theme, host, group] of [[arena, 'arena', 'Dinger', 'TV'], [concert, 'concert', 'Beam', 'Movies']] as const) {
    assert.equal(show.theme, theme);
    assert.equal(show.host.name, host);
    assert.equal(groupOf(show), group);
    assert.ok(SEARCH_WORDS[show.id]);
  }
  assert.notEqual(arena.host.voice, concert.host.voice);
});

test('WWE and The Body have their own daily; one film is too short for one, and its page does not promise it', () => {
  assert.ok(hasDaily(arena) && arena.questions.length >= 240);
  assert.ok(hasDaily(body) && body.questions.length >= 240);
  assert.ok(!hasDaily(concert));
  assert.doesNotMatch(quizDescription(concert), /daily/i);
  assert.match(quizDescription(concert), /from the film|from Huntrix/);
});

test('no question gives its own answer away', () => {
  const esc = (t: string) => t.replace(/[^a-z0-9 ]/g, '.');
  for (const q of [...both, body].flatMap((s) => s.questions)) {
    const word = q.a.toLowerCase().replace(/^(a|an|the|his|her|in|on|at|by|as|to) /, '').replace(/^(a|an|the) /, '');
    assert.doesNotMatch(q.q.toLowerCase(), new RegExp(`(^|[^a-zà-ÿ])${esc(word)}($|[^a-zà-ÿ])`), `${q.q} → ${q.a}`);
  }
});

test('the quizzes keep to the clean side of every story', () => {
  for (const q of [...both, body].flatMap((s) => s.questions)) {
    const t = [q.q, q.a, ...q.w].join(' ');
    assert.doesNotMatch(t, /\b(sex\w*|naked|nude|panties|drunk|drugs?|suicide|gore|guts|torture\w*|bloody|murder\w*|slaves?|bitch|damn)\b/i, t);
  }
});

test('both hosts keep lines kind, and short enough to read aloud', () => {
  for (const t of both.flatMap((s) => lines(s.host))) {
    assert.doesNotMatch(t, /\b(kill\w*|dead|die|dies|stupid|idiot|dumb|hate|blood)\b/i, t);
    assert.ok(t.length <= 90, `${t.length}: ${t}`);
  }
});
