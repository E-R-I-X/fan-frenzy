// v19: multiple choice only, plain round lengths, and the About section lives on the home page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BADGES } from '../lib/badges';
import { getSettings } from '../lib/settings';

const ROOT = join(__dirname, '..');
const src = (p: string) => readFileSync(join(ROOT, p), 'utf8');

test('the app only plays multiple choice', () => {
  assert.equal(getSettings().mode, 'mcq');
  for (const f of ['components/ShowMenu.tsx', 'components/MixApp.tsx', 'components/Results.tsx', 'components/Leaderboard.tsx']) {
    const s = src(f);
    assert.ok(!/Straight answer|How you answer|Try straight answers|\['mcq', 'type'\]/.test(s), `${f} still offers straight answers`);
  }
});

test('round lengths are plain numbers: no Quick round, no More lengths', () => {
  const s = src('components/ShowMenu.tsx');
  assert.ok(!/Quick round|More lengths|MORE_LENGTHS/.test(s));
  assert.ok(s.includes('ROUND_LENGTHS.filter((n) => n <= cap)'));
});

test('badges: still 39, none need straight answers, and earned ids are kept', () => {
  assert.equal(BADGES.length, 39);
  for (const b of BADGES) assert.ok(!/straight|typed|hint/i.test(b.how), `${b.id}: ${b.how}`);
  for (const id of ['brainbox', 'nohelp', 'wordsmith']) assert.ok(BADGES.some((b) => b.id === id), id);
});

test('quiz pages have no About block; the FAQ is in the home page About section', () => {
  assert.ok(!existsSync(join(ROOT, 'components/QuizAbout.tsx')));
  assert.ok(!src('components/ShowMenu.tsx').includes('QuizAbout'));
  const home = src('app/page.tsx');
  assert.ok(home.includes('id="about"') && home.includes('About Fan Frenzy') && home.includes('Questions people ask'));
  assert.ok(src('components/ShowMenu.tsx').includes('href="/#about"'));
  // a way to reach us
  assert.ok(home.includes('<EmailLink user={CONTACT_EMAIL') && src('lib/homefaq.ts').includes("'fanfrenzytrivia@gmail.com'"));
});
