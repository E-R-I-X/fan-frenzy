import { test } from 'node:test';
import assert from 'node:assert/strict';
import { familyInfo } from '../lib/families';
import { familyPool, hasDaily, dailyHome } from '../lib/family';
import { QUIZ_LIST } from '../lib/catalog';
import { SPRITES } from '../lib/sprites';
import { familyOf, getShow, SEARCH_WORDS } from '../lib/shows';

test('every Harry Potter film has its own quiz in one family', () => {
  const films = familyOf('harry-potter');
  assert.equal(films.length, 8);
  for (const f of films) {
    assert.equal(f.questions.length, 40, f.id);
    assert.equal(f.theme, 'castle');
    assert.equal(f.host.name, 'Quill');
    assert.ok(hasDaily(f) && dailyHome(f) === 'harry-potter', f.id);
    // the shared daily mixes films, so every question says which film it's about
    for (const q of f.questions) assert.match(q.q, /^In [A-Z]/, q.q);
    assert.ok(QUIZ_LIST.some((c) => c.id === f.id && c.family === 'harry-potter'), `${f.id} missing from the catalog`);
    assert.ok(SEARCH_WORDS[f.id]?.includes('hogwarts'), f.id);
  }
  assert.ok(familyPool('harry-potter', films).length >= 100);
});

test('the Harry Potter page has a card and picture for every film', () => {
  const info = familyInfo('harry-potter')!;
  assert.equal(info.theme, 'castle');
  for (const f of familyOf('harry-potter')) {
    const c = info.cards?.[f.id];
    assert.ok(c, `${f.id} has no card`);
    assert.ok(SPRITES[c.icon], `${f.id} picture ${c.icon}`);
  }
  assert.ok(getShow('harry-potter-deathly-hallows-part-2'));
});

test('Stranger Things has enough questions for its own daily, across all five seasons', async () => {
  const { DAILY_MIN } = await import('../lib/family');
  const { categoryOf } = await import('../lib/intro');
  const st = getShow('stranger-things')!;
  assert.ok(st.questions.length >= DAILY_MIN, `only ${st.questions.length}`);
  assert.equal(st.theme, 'upside');
  assert.equal(st.host.name, 'Static');
  assert.ok(hasDaily(st));
  for (const n of [1, 2, 3, 4, 5]) assert.ok(st.questions.filter((q) => q.q.startsWith(`In Season ${n},`)).length >= 25, `season ${n} is thin`);
  assert.equal(categoryOf('stranger-things'), 'tv');
});

test('Sam & Cat has every episode and enough questions at each level', async () => {
  const { categoryOf } = await import('../lib/intro');
  const sc = getShow('sam-and-cat')!;
  assert.equal(sc.theme, 'sitter');
  assert.equal(sc.host.name, 'Sprinkles');
  for (const d of [1, 2, 3]) assert.ok(sc.questions.filter((q) => q.d === d).length >= 40, `level ${d}`);
  // too few for its own daily yet (that needs 240), which the home page handles by not listing one
  assert.equal(hasDaily(sc), sc.questions.length >= 240);
  assert.equal(categoryOf('sam-and-cat'), 'cartoons');
});
