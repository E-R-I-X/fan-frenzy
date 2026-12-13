// v18: every Barbie movie is its own quiz, folded into a Barbie family like football.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FAMILIES, familyInfo, filmOrShow } from '../lib/families';
import { QUIZ_LIST } from '../lib/catalog';
import { SPRITES } from '../lib/sprites';
import { SHOWS } from '../lib/shows';
import { dailyHome } from '../lib/family';

const films = SHOWS.filter((s) => s.family?.id === 'barbie');

test('34 Barbie films, in release order, no Netflix specials, no Barbie Diaries', () => {
  assert.equal(films.length, 34);
  const years = films.map((s) => Number(s.kind.match(/\d{4}/)![0]));
  assert.deepEqual(years, [...years].sort((a, b) => a - b), 'release order');
  assert.ok(years.every((y) => y >= 2001 && y <= 2017));
  assert.equal(films[0].id, 'barbie-nutcracker');
  assert.equal(films.at(-1)!.id, 'barbie-video-game-hero');
  for (const s of films) {
    assert.ok(!/diaries|dolphin|dreamhouse|epic road trip/i.test(s.name), `${s.name} is out of scope`);
    assert.equal(dailyHome(s), 'barbie', `${s.id} shares the Barbie daily`);
    assert.equal(filmOrShow(s), 'film');
  }
});

test('each Barbie film has 40+ questions, 12+ at each level, and names its film', () => {
  for (const s of films) {
    assert.ok(s.questions.length >= 40, `${s.name}: ${s.questions.length}`);
    for (const d of [1, 2, 3]) assert.ok(s.questions.filter((q) => q.d === d).length >= 12, `${s.name} level ${d}`);
    // the Barbie daily mixes films, so every question says which film it's about
    for (const q of s.questions) assert.ok(q.q.startsWith(`In ${s.name}, `), `${s.name}: "${q.q}"`);
  }
});

test("the Barbie page's sections and cards list every film exactly once", () => {
  const info = familyInfo('barbie')!;
  const ids = films.map((s) => s.id);
  const inSections = info.sections!.flatMap((x) => x.ids);
  assert.deepEqual([...inSections].sort(), [...ids].sort());
  assert.equal(new Set(inSections).size, inSections.length, 'a film is in two sections');
  assert.deepEqual(Object.keys(info.cards!).sort(), [...ids].sort());
  for (const [id, c] of Object.entries(info.cards!)) {
    assert.ok(SPRITES[c.icon], `${id}: no picture "${c.icon}"`);
    assert.ok(films.find((s) => s.id === id)!.kind.includes(c.note), `${id}: year ${c.note}`);
  }
});

test('every family has a page entry and its quizzes carry the family in the light quiz list', () => {
  for (const f of FAMILIES) {
    const members = SHOWS.filter((s) => s.family?.id === f.id);
    assert.ok(members.length > 1, f.id);
    for (const m of members) assert.equal(QUIZ_LIST.find((q) => q.id === m.id)?.family, f.id);
  }
  // the old single Barbie quiz is gone
  assert.ok(!SHOWS.some((s) => s.id === 'barbie'));
});

test('Superfan: one football quiz and one Barbie film cover their families', async () => {
  const { recordRound } = await import('../lib/badges');
  const log = Array.from({ length: 10 }, (_, i) => ({ qi: i, given: '', ok: true, pts: 100, secs: 5, lifeline: false }));
  const qs = Array.from({ length: 10 }, () => ({ d: 1 }));
  const homes = new Map<string, string>();
  for (const s of QUIZ_LIST) if (!homes.has(s.family ?? s.id)) homes.set(s.family ?? s.id, s.id);
  const picks = [...homes.values()];
  let got: string[] = [];
  for (const id of picks) {
    const r = { show: id, mode: 'mcq' as const, kind: 'solo' as const, score: 1000, correct: 10, total: 10, bestStreak: 10, log };
    got = recordRound(r, qs, [id], QUIZ_LIST).map((b) => b.id);
    if (id !== picks.at(-1)) assert.ok(!got.includes('superfan'), `superfan too early, at ${id}`);
  }
  assert.ok(got.includes('superfan'), 'superfan after one of each');
  assert.ok(picks.length < QUIZ_LIST.length - 30, 'families count once');
});

test('every Barbie film card has its own picture', () => {
  const icons = Object.values(familyInfo('barbie')!.cards!).map((c) => c.icon);
  assert.equal(new Set(icons).size, icons.length);
});

test('family ids have names, but only real quizzes open a challenge', async () => {
  const { QUIZ_NAMES } = await import('../lib/catalog');
  assert.equal(QUIZ_NAMES.barbie, 'Barbie Movies');
  assert.equal(QUIZ_NAMES.football, 'Football');
  assert.ok(!QUIZ_LIST.some((q) => q.id === 'barbie' || q.id === 'football'));
});
