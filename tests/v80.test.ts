// v80: Death Note (hosted by Blot) and Adventure Time (hosted by Wobble), and no more questions about who made a show.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hasDaily } from '../lib/family';
import { getShow, groupOf, SEARCH_WORDS, SHOWS } from '../lib/shows';

const study = getShow('death-note')!;
const kingdom = getShow('adventure-time')!;
const both = [study, kingdom];
const lines = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(lines) : []);

test('each quiz has its own world, host, daily and search words', () => {
  for (const [show, theme, host, group] of [[study, 'study', 'Blot', 'Anime'], [kingdom, 'kingdom', 'Wobble', 'Cartoons']] as const) {
    assert.equal(show.theme, theme);
    assert.equal(show.host.name, host);
    assert.equal(groupOf(show), group);
    assert.ok(SEARCH_WORDS[show.id]);
    assert.ok(show.questions.length >= 240 && hasDaily(show), `${show.name} has a daily`);
  }
  assert.notEqual(study.host.voice, kingdom.host.voice);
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

test('questions are about the story, not the channel, the streaming service or who made it', () => {
  const made = /streaming service|which .*(channel|network) (made|shows?|showed|first showed|was)\b|who (created|directed) (the (show|series|19|20)|")|is the creator of the show|which studio (makes|animated)|in (what|which) year did the (show|anime|manga|series) |^how many (episodes|volumes|chapters)/i;
  for (const q of SHOWS.flatMap((s) => s.questions)) assert.doesNotMatch(q.q, made, q.q);
});
