// v45: a game starts with as little code as possible, and Fan Frenzy's other pages are linked.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { homeData } from '../lib/jsonld';
import { DISCORD, SOCIALS } from '../lib/socials';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('the whole Supabase kit only loads with battles and Google sign-in', () => {
  const files = ['components', 'lib'].flatMap((d) => readdirSync(new URL(`../${d}`, import.meta.url)).filter((f) => /\.tsx?$/.test(f)).map((f) => `${d}/${f}`));
  const whole = files.filter((f) => /^import (?!type).*supabase-(full|js)'/m.test(read(f))).sort();
  assert.deepEqual(whole, ['components/Battle.tsx', 'lib/supabase-full.ts']);
  assert.match(read('lib/account.ts'), /await import\('\.\/supabase-full'\)/);
});

test('battles, leaderboards and challenge pages load when opened; results are always there', () => {
  const files = readdirSync(new URL('../components', import.meta.url)).filter((f) => f.endsWith('.tsx') && !['Later.tsx', 'MixBattle.tsx'].includes(f)); // MixBattle is itself loaded when opened
  for (const f of files) assert.doesNotMatch(read(`components/${f}`), /^import (?!type)[^;]*from '\.\/(Battle|Leaderboard)';/m, f);
  assert.match(read('components/ShowApp.tsx'), /import Results from '\.\/Results'/);
});

test('the home page only fetches ahead what is being pressed', () => {
  for (const f of ['HubDailies', 'HubQuizzes', 'JumpBack', 'Ticket']) {
    const s = read(`components/${f}.tsx`);
    assert.equal((s.match(/<Link/g) ?? []).length, (s.match(/prefetch=\{false\}/g) ?? []).length, f);
  }
  assert.match(read('components/BackNav.tsx'), /'pointerdown', onPress/);
});

test('social links: the right pages, named for screen readers, and known to search engines', () => {
  assert.match(DISCORD, /^https:\/\/discord\.gg\/\w+$/);
  for (const s of SOCIALS) assert.match(s.url, /^https:\/\/(www\.)?(tiktok|instagram|youtube|x)\.com\/@?fanfrenzytrivia\/?$/);
  assert.match(read('components/Socials.tsx'), /aria-label=\{`Fan Frenzy on/);
  assert.ok(!read('components/Socials.tsx').includes("'use client'"));
  assert.ok(JSON.stringify(homeData()).includes(SOCIALS[0].url));
});
