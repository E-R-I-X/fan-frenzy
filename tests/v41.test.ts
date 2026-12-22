// v41: private keys on everything a player saves, security headers, and what search engines read.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { FAMILIES } from '../lib/families';
import { securityHeaders } from '../lib/headers';
import { HOME_FAQ } from '../lib/homefaq';
import { familyData, homeData, quizData, toJsonLd } from '../lib/jsonld';
import { points } from '../lib/scoring';
import { HOME_DESCRIPTION, quizDescription } from '../lib/seo';
import { familyOf, SHOWS } from '../lib/shows';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('reminders, scores and votes send the private key, and nothing writes to the scores table directly', () => {
  const rem = read('lib/reminders.ts');
  for (const f of ['push_set', 'push_played', 'push_off']) assert.match(rem, new RegExp(`'${f}', \\{[^}]*p_key: getProfile\\(\\)\\.key`, 's'), f);
  const online = read('lib/online.ts');
  assert.match(online, /rpc\('post_score', \{[^}]*p_key: me\.key/s);
  assert.match(online, /'vote_show', \{[^}]*p_key: getProfile\(\)\.key/);
  assert.doesNotMatch(online, /from\('scores'\)\.insert/);
});

test('the database accepts every quiz name in a reminder', () => {
  const sql = read('supabase/v21.sql');
  assert.ok(sql.includes("'^[[:alnum:] &''’:.,!()*-]{1,60}$'"));
  for (const x of [...SHOWS, ...FAMILIES]) {
    assert.match(x.name, /^[\p{L}\p{N} &'’:.,!()*-]{1,60}$/u, x.name);
    assert.match(x.id, /^[a-z0-9-]{1,40}$/);
  }
});

test('the highest score the database takes covers a perfect round', () => {
  // the same sum as max_points() in supabase/v21.sql
  const max = (n: number, type: boolean) => Array.from({ length: n }, (_, i) => 300 * (i + 1 >= 5 ? 2 : i + 1 >= 3 ? 1.5 : 1)).reduce((a, b) => a + b, 0) * (type ? 1.5 : 1);
  for (const mode of ['mcq', 'type'] as const)
    for (const n of [1, 3, 5, 10, 30]) {
      const best = Array.from({ length: n }, (_, i) => points(mode, 3, 25, 25, i + 1, false)).reduce((a, b) => a + b, 0);
      assert.ok(best <= max(n, mode === 'type'), `${mode} ${n}: ${best}`);
    }
});

test('a notification only opens this site', () => {
  assert.match(read('public/sw.js'), /to\.origin === self\.location\.origin/);
});

test('security headers allow the database, sockets and voices, and nothing else', () => {
  const h = Object.fromEntries(securityHeaders({ supabaseUrl: 'https://abc.supabase.co', voiceBase: '/voice' }).map((x) => [x.key, x.value]));
  const csp = h['Content-Security-Policy'];
  assert.match(csp, /connect-src 'self' https:\/\/abc\.supabase\.co wss:\/\/abc\.supabase\.co;/);
  assert.match(csp, /media-src 'self' data: blob:;/);
  assert.match(csp, /frame-ancestors 'self'/);
  assert.doesNotMatch(csp, /unsafe-eval|\*/);
  assert.match(h['Permissions-Policy'], /microphone=\(self\)/);
  assert.equal(h['X-Content-Type-Options'], 'nosniff');
});

test('Harry Potter pages say Harry Potter', () => {
  for (const s of familyOf('harry-potter')) {
    assert.match(quizDescription(s), /Harry Potter daily/);
    assert.doesNotMatch(quizDescription(s), /Barbie/);
  }
  assert.match(HOME_DESCRIPTION, /Harry Potter/);
  read('app/harry-potter/opengraph-image.tsx');
});

test('search data: valid, safe in a script, and every quiz has its place on the site', () => {
  const home = homeData()['@graph'] as { '@type': string; mainEntity?: unknown[] }[];
  assert.equal(home.find((x) => x['@type'] === 'FAQPage')?.mainEntity?.length, HOME_FAQ.length);
  for (const s of SHOWS) {
    const [quiz, trail] = quizData(s)['@graph'] as [{ url: string }, { itemListElement: { item: string }[] }];
    assert.ok(quiz.url.endsWith(`/${s.id}`));
    assert.equal(trail.itemListElement.length, s.family ? 3 : 2);
  }
  for (const f of FAMILIES) assert.ok(JSON.stringify(familyData(f, familyOf(f.id))).includes(f.seoTitle));
  assert.doesNotMatch(toJsonLd({ x: '</script><script>' }), /</);
  assert.doesNotMatch(read('app/sitemap.ts'), /lastModified/);
});
