// v51: new players see the "Put Fan Frenzy on your home screen" box right under the dailies.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('the install box sits between the dailies and the quizzes for new players, and lower down for everyone else', () => {
  const home = read('app/page.tsx');
  const at = (s: string) => {
    assert.equal(home.split(s).length, 2, s);
    return home.indexOf(s);
  };
  assert.ok(at('<HubDailies ') < at('<InstallApp place="top" />'));
  assert.ok(at('<InstallApp place="top" />') < at('<HubQuizzes '));
  assert.ok(at('<HubQuizzes ') < at('<InstallApp place="bottom" />'));
});

test('only one of the two ever shows, and closing the top one moves it down for good', () => {
  const s = read('components/InstallApp.tsx');
  assert.match(s, /state === 'installed' \|\| state === 'other' \|\| spot !== place\) return null/);
  assert.match(s, /rounds < NEW_ROUNDS && !load<boolean>\(CLOSED_KEY, false\) \? 'top' : 'bottom'/);
  assert.match(s, /save\(CLOSED_KEY, true\)/);
});
