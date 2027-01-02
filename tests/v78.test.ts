// v78: a short home page, every quiz on /quizzes, and a bar at the bottom on phones.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { ADDED, FRESH_DAYS, freshOn } from '../lib/fresh';
import { hotNow } from '../lib/hot';
import { byName, isFolder } from '../lib/hublist';
import { BACK_MAX, backTo, BIG_MAX, bigNow } from '../lib/picks';
import { LIST_DESCRIPTION, LIST_TITLE } from '../lib/seo';
import { getShow, SHOWS } from '../lib/shows';

const read = (p: string) => readFileSync(join(__dirname, '..', p), 'utf8');

test('what is new: real quizzes, newest first, and the label comes off by itself', () => {
  for (const a of ADDED) assert.ok(getShow(a.id) || isFolder(a.id), a.id);
  assert.equal(new Set(ADDED.map((a) => a.id)).size, ADDED.length);
  assert.deepEqual([...ADDED].sort((a, b) => b.day.localeCompare(a.day)).map((a) => a.day), ADDED.map((a) => a.day));
  assert.ok(freshOn('2027-01-02').includes('pokemon'));
  assert.ok(freshOn('2027-01-11').includes('pokemon'));
  assert.ok(!freshOn('2027-01-12').includes('pokemon'));
  assert.equal(FRESH_DAYS, 10);
});

test('Big right now mixes what is new and what people talk about, and is never empty this winter', () => {
  const day = '2027-01-03';
  const list = bigNow(day);
  assert.ok(list.length <= BIG_MAX && new Set(list).size === list.length);
  assert.equal(list[0], ADDED[0].id);
  for (const h of hotNow(day)) assert.ok(list.includes(h.href.slice(1)), h.href);
  for (const d of ['2027-01-20', '2027-02-10']) assert.ok(bigNow(d).length >= 2, d);
  for (const id of list) assert.ok(getShow(id) || isFolder(id), id);
});

test('Jump back in: last played first, then the most played, and nothing for someone new', () => {
  const known = (id: string) => !!getShow(id);
  assert.deepEqual(backTo([], {}, known), []);
  assert.deepEqual(backTo(['naruto'], { friends: 9, naruto: 1, gone: 50 }, known), ['naruto', 'friends']);
  assert.equal(backTo([], Object.fromEntries(SHOWS.slice(0, 20).map((s, i) => [s.id, i])), known).length, BACK_MAX);
  assert.match(read('lib/badges.ts'), /if \(!mix\) s\.recent/);
});

test('the list is A to Z without counting The', () => {
  const names = ['The Body', 'Avatar', 'Ben 10', 'The Amazing World of Gumball', '2 Broke Girls'].map((name) => ({ name }));
  assert.deepEqual(names.sort(byName).map((n) => n.name), ['2 Broke Girls', 'The Amazing World of Gumball', 'Avatar', 'Ben 10', 'The Body']);
});

test('the home page sends people to /quizzes, and the words say quizzes, not a number', () => {
  const home = read('app/page.tsx');
  assert.match(home, /href="\/quizzes"/);
  assert.doesNotMatch(home, /HubQuizzes/);
  for (const f of ['app/page.tsx', 'app/quizzes/page.tsx', 'components/HubQuizzes.tsx', 'components/SiteHeader.tsx']) assert.doesNotMatch(read(f), /SHOWS\.length\}|\d+ quizzes|quizzes\.length\}/, f);
  assert.match(read('components/HubQuizzes.tsx'), /placeholder="Search quizzes"/);
  assert.match(read('app/sitemap.ts'), /\/quizzes`/);
  assert.ok(LIST_DESCRIPTION.length >= 140 && LIST_DESCRIPTION.length <= 160, String(LIST_DESCRIPTION.length));
  assert.ok(LIST_TITLE.length <= 80);
});

test('the bar is on the pages you choose from, never in a game', () => {
  for (const f of ['app/page.tsx', 'app/quizzes/page.tsx', 'components/FamilyPage.tsx', 'components/ProfileApp.tsx']) assert.match(read(f), /<BottomNav/, f);
  assert.match(read('components/ShowApp.tsx'), /screen\.name === 'menu' \? <BottomNav \/> : null/);
  assert.match(read('components/MixApp.tsx'), /screen\.name === 'pick' \? <BottomNav \/> : null/);
  for (const f of ['components/FamilyPage.tsx', 'components/MixApp.tsx']) assert.match(read(f), /className="pill back" href="\/quizzes"/, f);
});
