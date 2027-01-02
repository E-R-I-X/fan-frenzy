// v74: the DC section: ten quizzes in one folder with a shared daily, hosted by Ledge.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { familyInfo } from '../lib/families';
import { dailyHome, familyPool } from '../lib/family';
import { foldFamilies, type QuizCard } from '../lib/hublist';
import { familyOf, getShow, groupOf, SEARCH_WORDS, SHOWS } from '../lib/shows';
import { quizDescription } from '../lib/seo';
import { SPRITES } from '../lib/sprites';

const dc = familyOf('dc');
const info = familyInfo('dc')!;
const lines = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(lines) : []);

test('each DC quiz has 40+ questions, 12+ at each level, names its title and shares the DC daily', () => {
  assert.equal(dc.length, 10);
  for (const s of dc) {
    assert.ok(s.questions.length >= 40, `${s.name}: ${s.questions.length}`);
    for (const d of [1, 2, 3]) assert.ok(s.questions.filter((q) => q.d === d).length >= 12, `${s.name} level ${d}`);
    for (const q of s.questions) assert.ok(q.q.startsWith(`In ${s.name}, `), q.q);
    assert.equal(dailyHome(s), 'dc');
    assert.equal(s.theme, 'metro');
    assert.equal(s.host.name, 'Ledge');
    assert.match(s.kind, /^DC (movie|series|cartoon) · \d{4}$/);
    assert.ok(SEARCH_WORDS[s.id].includes('dc'));
    assert.ok(!existsSync(join(__dirname, '..', 'app', s.id)), s.id);
    assert.match(quizDescription(s), /DC daily/);
  }
  assert.ok(familyPool('dc', dc).length >= 180, 'the daily lasts for weeks without a repeat');
});

test('films, series and cartoons sit in their own categories, always behind the one DC ticket', () => {
  assert.equal(groupOf(getShow('aquaman')!), 'Movies');
  assert.equal(groupOf(getShow('the-flash')!), 'TV');
  assert.equal(groupOf(getShow('teen-titans')!), 'Cartoons');
  const cards: QuizCard[] = SHOWS.map((s) => ({ id: s.id, name: s.name, kind: s.kind, theme: s.theme, group: groupOf(s), words: '', family: s.family?.id }));
  for (const g of ['Movies', 'TV', 'Cartoons'] as const) {
    const ids = foldFamilies(cards.filter((c) => c.group === g), false, true).map((c) => c.id);
    assert.equal(ids.filter((i) => i === 'dc').length, 1, g);
    assert.ok(!ids.some((i) => dc.some((s) => s.id === i)), g);
  }
});

test('every quiz on the DC page is in one group, with a picture; Teen Titans Go! visits and keeps its own daily', () => {
  const ids = info.sections!.flatMap((x) => x.ids);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), [...dc.map((s) => s.id), ...info.guests!].sort());
  for (const id of ids) assert.ok(SPRITES[info.cards![id].icon], id);
  assert.equal(dailyHome(getShow('teen-titans-go')!), 'teen-titans-go');
  assert.ok(!dc.some((s) => s.id === 'teen-titans-go'));
});

test('no DC question gives its own answer away, and all keep to the clean side', () => {
  const esc = (t: string) => t.replace(/[^a-z0-9 ]/g, '.');
  for (const s of dc) for (const q of s.questions) {
    const ask = q.q.slice(`In ${s.name}, `.length).toLowerCase();
    const word = q.a.toLowerCase().replace(/^(a|an|the|his|her|in|on|at|by|as|to) /, '').replace(/^(a|an|the) /, '');
    assert.doesNotMatch(ask, new RegExp(`(^|[^a-zà-ÿ])${esc(word)}($|[^a-zà-ÿ])`), `${q.q} → ${q.a}`);
    assert.ok(q.q.length <= 130, q.q);
    assert.doesNotMatch([ask, q.a, ...q.w].join(' '), /\b(sex\w*|naked|nude|drunk|drugs?|suicide|gore|guts|torture\w*|bloody|murder\w*|slaves?|bitch|damn)\b/i, q.q);
  }
});

test('Ledge keeps his lines kind, and short enough to read aloud', () => {
  for (const t of lines(dc[0].host)) {
    assert.doesNotMatch(t, /\b(kill\w*|dead|die|dies|stupid|idiot|dumb|hate|blood)\b/i, t);
    assert.ok(t.length <= 90, `${t.length}: ${t}`);
  }
});
