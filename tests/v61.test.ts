// v61: Friends (hosted by Mugsy) and Game of Thrones (hosted by Sir Clank).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { hasDaily } from '../lib/family';
import { getShow, groupOf, SEARCH_WORDS } from '../lib/shows';

const sofa = getShow('friends')!;
const realm = getShow('game-of-thrones')!;
const both = [sofa, realm];
const lines = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(lines) : []);

test('each quiz has its own world, host, daily and search words', () => {
  for (const [show, theme, host] of [[sofa, 'cafe', 'Mugsy'], [realm, 'frost', 'Sir Clank']] as const) {
    assert.equal(show.theme, theme);
    assert.equal(show.host.name, host);
    assert.equal(groupOf(show), 'TV');
    assert.ok(SEARCH_WORDS[show.id]);
    assert.ok(show.questions.length >= 240 && hasDaily(show), `${show.name} has a daily`);
  }
  assert.notEqual(sofa.host.voice, realm.host.voice);
  assert.ok(!realm.spoilers, 'a show that finished years ago needs no spoiler warning');
});

test('no question gives its own answer away', () => {
  const esc = (t: string) => t.replace(/[^a-z0-9 ]/g, '.');
  for (const q of both.flatMap((s) => s.questions)) {
    const word = q.a.toLowerCase().replace(/^(a|an|the|his|her|in|on|at|by|as|to) /, '').replace(/^(a|an|the) /, '');
    assert.doesNotMatch(q.q.toLowerCase(), new RegExp(`(^|[^a-zà-ÿ])${esc(word)}($|[^a-zà-ÿ])`), `${q.q} → ${q.a}`);
  }
});

test('the quizzes keep to the clean side of every story', () => {
  for (const q of both.flatMap((s) => s.questions)) {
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

test('a page that scrolls by itself is not a visitor', () => {
  const src = readFileSync(new URL('../lib/analytics.ts', import.meta.url), 'utf8');
  const kinds = src.match(/const kinds = \[([^\]]+)\]/)?.[1] ?? '';
  for (const k of ['pointerdown', 'keydown', 'touchstart', 'wheel']) assert.ok(kinds.includes(`'${k}'`), k);
  assert.ok(!kinds.includes("'scroll'"), 'bots scroll with code');
});
