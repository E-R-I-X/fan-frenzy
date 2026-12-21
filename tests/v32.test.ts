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
