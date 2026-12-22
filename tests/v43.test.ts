// v43: the phone's back button (lib/nav.ts, components/BackNav.tsx).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { stepBehind } from '../lib/nav';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const step = (index: number, path: string) => ({ key: `k${index}`, index, url: `https://x.example${path}` });

test('Home goes back to the nearest home page behind, never a later one', () => {
  const steps = [step(0, '/'), step(1, '/marvel'), step(2, '/'), step(3, '/iron-man?play=10'), step(4, '/iron-man'), step(5, '/')];
  assert.equal(stepBehind(steps, 4, '/')?.index, 2);
  assert.equal(stepBehind(steps, 4, '/marvel')?.index, 1);
  assert.equal(stepBehind(steps, 4, '/barbie'), null);
  assert.equal(stepBehind([step(0, '/naruto')], 0, '/'), null);
});

test('every screen inside a quiz or a mix answers to the back button', () => {
  assert.match(read('components/ShowApp.tsx'), /useInnerScreens\(screen\.name !== 'menu', `\/\$\{show\.id\}`/);
  assert.match(read('components/MixApp.tsx'), /useInnerScreens\(screen\.name !== 'pick', '\/mix'/);
  assert.match(read('components/Game.tsx'), /useBackGuard\(/);
  assert.match(read('app/layout.tsx'), /<BackNav \/>/);
});

test("nothing wipes a step's own marks when it changes the address", () => {
  for (const f of ['ShowApp', 'MixApp']) assert.doesNotMatch(read(`components/${f}.tsx`), /history\.replaceState\(null/);
});

test('a home page is only slipped in when there is nothing to go back to', () => {
  // people arriving from Google or another site must go straight back to it
  assert.match(read('lib/nav.ts'), /if \(window\.history\.length > 1 \|\|/);
});
