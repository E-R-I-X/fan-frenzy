// v21: a quiz for every Marvel film, in one Marvel folder with a shared Marvel daily.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { familyInfo } from '../lib/families';
import { SHOWS } from '../lib/shows';
import { dailyHome } from '../lib/family';
import { SPRITES } from '../lib/sprites';
import { shortName } from '../lib/streaks';

const films = SHOWS.filter((s) => s.family?.id === 'marvel');
const info = familyInfo('marvel')!;

test('each Marvel film has 40+ questions, 12+ at each level, names its film and shares the Marvel daily', () => {
  assert.ok(films.length >= 4);
  for (const s of films) {
    assert.ok(s.questions.length >= 40, `${s.name}: ${s.questions.length}`);
    for (const d of [1, 2, 3]) assert.ok(s.questions.filter((q) => q.d === d).length >= 12, `${s.name} level ${d}`);
    for (const q of s.questions) assert.ok(q.q.startsWith(`In ${s.name}, `), `${s.name}: "${q.q}"`);
    assert.equal(dailyHome(s), 'marvel');
    assert.equal(s.theme, 'cosmic');
    assert.ok(/^Marvel movie · \d{4}$/.test(s.kind), s.kind);
    // the line under the title says what this film is about, not just a year
    assert.ok(!/^the \d{4} film$/.test(s.place), s.place);
  }
});

test('the /marvel list: every planned film once, with a picture, a year, and a section', () => {
  const cards = Object.entries(info.cards!);
  assert.equal(cards.length, 64);
  const inSections = info.sections!.flatMap((x) => x.ids);
  assert.equal(new Set(inSections).size, inSections.length, 'a film is in two sections');
  assert.deepEqual([...inSections].sort(), cards.map(([id]) => id).sort());
  for (const [id, c] of cards) {
    assert.ok(SPRITES[c.icon], `${id}: no picture "${c.icon}"`);
    assert.match(c.note, /^(19|20)\d\d$/);
  }
  // every film that has a quiz is on the list, with the same year
  for (const s of films) {
    assert.ok(info.cards![s.id], `${s.id} is missing from /marvel`);
    assert.ok(s.kind.endsWith(info.cards![s.id].note), `${s.id} year`);
  }
});

test("film pages don't clash with the site's own pages, and film names stay whole", () => {
  for (const s of films) assert.ok(!existsSync(join(__dirname, '..', 'app', s.id)), `${s.id} clashes with app/${s.id}`);
  assert.equal(shortName('Avengers: Infinity War'), 'Avengers: Infinity War');
});
