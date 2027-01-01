// v47: Avengers: Doomsday, kept away from anyone who hasn't asked for it while it's still in cinemas.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { familyDailyShow } from '../lib/family';
import { INTRO_QUIZZES } from '../lib/intro';
import { PLAY_NOW } from '../lib/playnow';
import { SHOWS } from '../lib/shows';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const fresh = SHOWS.filter((s) => s.spoilers);

test('a film still in cinemas is only played by people who choose it', () => {
  const marvel = SHOWS.filter((s) => s.family?.id === 'marvel');
  for (const s of fresh) {
    if (s.family) {
      const daily = familyDailyShow(s, marvel).questions;
      assert.ok(daily.length > 100);
      assert.ok(!daily.some((q) => s.questions.includes(q)), `${s.name} is in the daily`);
    }
    assert.ok(!PLAY_NOW.some((q) => q.id === s.id), `${s.name} is offered by Play now`);
    assert.ok(!Object.values(INTRO_QUIZZES).some((ids) => ids.includes(s.id)), `${s.name} is offered on the welcome screen`);
  }
  assert.match(read('components/MixApp.tsx'), /everything = useMemo\(\(\) => quizzes\.filter\(\(s\) => !s\.spoilers\)/);
});

test('its page says so before Play, and nothing on the page gives the ending away', () => {
  const menu = read('components/ShowMenu.tsx');
  assert.ok(menu.indexOf('show.spoilers ?') > 0 && menu.indexOf('show.spoilers ?') < menu.indexOf('playmain'));
  for (const s of fresh) assert.doesNotMatch(s.place, /dies|death|stark|battleworld|james/i);
});
