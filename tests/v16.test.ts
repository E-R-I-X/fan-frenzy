// v16: the calmer home page and the Football section.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { foldFamilies, isFolder, type QuizCard } from '../lib/hublist';
import { dailyQuizzes } from '../lib/dailylist';
import { dailyStatuses } from '../lib/streaks';
import { groupOf, SEARCH_WORDS, SHOWS } from '../lib/shows';

const ROOT = resolve(__dirname, '..');
const cards: QuizCard[] = SHOWS.map((s) => ({ id: s.id, name: s.name, kind: s.kind, theme: s.theme, group: groupOf(s), words: SEARCH_WORDS[s.id] ?? '', family: s.family?.id }));

test('the full list shows one Football ticket, at the end, instead of ten', () => {
  const list = foldFamilies(cards, false, false);
  const football = cards.filter((c) => c.kind.startsWith('Football'));
  assert.equal(football.length, 10);
  assert.equal(list[list.length - 1].id, 'football');
  assert.ok(isFolder(list[list.length - 1].id));
  assert.ok(!list.some((c) => c.kind.startsWith('Football · ')));
});

test('searching shows each football quiz on its own, and so does the Football category', () => {
  assert.deepEqual(foldFamilies(cards, true, false), cards);
  const footballOnly = cards.filter((c) => c.group === 'Football');
  assert.deepEqual(foldFamilies(footballOnly, false, true), footballOnly);
  const onlyShows = cards.filter((c) => !c.family);
  assert.deepEqual(foldFamilies(onlyShows, false, false), onlyShows, 'no folder tickets when no family matches');
});

test('the dailies list works from the short list the server sends', () => {
  const list = dailyQuizzes();
  const st = dailyStatuses(list, '2026-12-13');
  assert.equal(st.length, list.length);
  for (const s of st) assert.equal(s.streak, 0);
});

// The home page used to download every quiz's questions (v15). Its browser code must not reach lib/shows.
function importsOf(file: string): string[] {
  const src = readFileSync(file, 'utf8');
  const out: string[] = [];
  for (const m of src.matchAll(/^import\s+(type\s+)?[^'"]*from\s+['"]([^'"]+)['"]/gm)) {
    if (m[1]) continue; // type-only imports vanish when built
    const spec = m[2];
    let base: string | null = null;
    if (spec.startsWith('@/')) base = join(ROOT, spec.slice(2));
    else if (spec.startsWith('.')) base = resolve(dirname(file), spec);
    if (!base) continue;
    for (const ext of ['.ts', '.tsx', '/index.ts', '/index.tsx']) if (existsSync(base + ext)) out.push(base + ext);
  }
  return out;
}
function reaches(start: string, target: string): string[] | null {
  const seen = new Set<string>();
  const walk = (f: string, path: string[]): string[] | null => {
    if (f === target) return path;
    if (seen.has(f)) return null;
    seen.add(f);
    for (const n of importsOf(f)) {
      const r = walk(n, [...path, n.replace(ROOT + '/', '')]);
      if (r) return r;
    }
    return null;
  };
  return walk(start, []);
}

test("the home page's browser code doesn't download the questions", () => {
  const target = join(ROOT, 'lib/shows/index.ts');
  for (const c of ['HubDailies', 'HubQuizzes', 'JumpBack', 'HotRow', 'PlayNow', 'InstallApp', 'VotePanel', 'FamilyDaily']) {
    const path = reaches(join(ROOT, `components/${c}.tsx`), target);
    assert.equal(path, null, `${c} pulls in the question banks via ${path?.join(' → ')}`);
  }
});

test("a quiz page's browser code only gets its own quiz", () => {
  const target = join(ROOT, 'lib/shows/index.ts');
  for (const c of ['ShowApp', 'Battle', 'Results', 'Leaderboard', 'Challenge', 'ProfileCard', 'ShowMenu', 'Game', 'ChallengeFallback', 'ProfileApp']) {
    const path = reaches(join(ROOT, `components/${c}.tsx`), target);
    assert.equal(path, null, `${c} pulls in every quiz via ${path?.join(' → ')}`);
  }
});
