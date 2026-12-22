// v42: bringing players' progress to a new address (lib/carry.ts).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';
import { carryPage, carryScript, moved, sendOnScript } from '../lib/carry';
import { isProgressKey } from '../lib/cloudsave';

const OLD = 'https://old.example';
const NEW = 'https://new.example';

type Store = Record<string, string>;
function storage(data: Store) {
  return {
    get length() {
      return Object.keys(data).length;
    },
    key: (i: number) => Object.keys(data)[i] ?? null,
    getItem: (k: string) => (k in data ? data[k] : null),
    setItem: (k: string, v: string) => void (data[k] = String(v)),
    removeItem: (k: string) => void delete data[k],
  };
}

/** Runs a page's script at an address; returns where it sends the browser. */
function visit(script: string, href: string, local: Store, session: Store = {}): string {
  const u = new URL(href);
  let next = '';
  const location = { origin: u.origin, pathname: u.pathname, search: u.search, hash: u.hash, replace: (x: string) => void (next = new URL(x, href).href) };
  const window: Record<string, unknown> = {};
  window.top = window;
  vm.runInNewContext(script, { location, window, localStorage: storage(local), sessionStorage: storage(session), URL, URLSearchParams, crypto, btoa, atob, escape, unescape });
  return next;
}

/** Follows the whole trip from an address on the old site. */
function trip(from: string, oldStore: Store, newStore: Store): { end: string; hops: number } {
  const session: Store = {};
  let at = visit(sendOnScript(OLD, NEW), from, oldStore);
  let hops = 1;
  while (new URL(at).pathname === '/carry' && hops++ < 9) at = visit(carryScript(OLD, NEW), at, at.startsWith(OLD) ? oldStore : newStore, session);
  return { end: at, hops };
}

const player = (id: string, rounds: number, extra: Record<string, unknown> = {}): Store =>
  Object.fromEntries(
    Object.entries({ 'ff-profile': { id: `${id.repeat(8)}-1111-4111-8111-111111111111`, key: id.repeat(64), avatar: 'star' }, 'ff-stats': { rounds }, 'ff-settings': { name: 'Tọ́bi 🔥' }, ...extra }).map(([k, v]) => [k, JSON.stringify(v)]),
  );

test('progress arrives whole, on the page the player asked for', () => {
  const old = player('a', 12, { 'ff-daily-spongebob-2026-12-22': { score: 3000 }, 'ff-remind': 'evening', 'ff-admin': 'secret', 'ff-session': 'x' });
  const now: Store = {};
  const { end } = trip(`${OLD}/spongebob?daily=1&src=reminder`, old, now);
  assert.equal(end, `${NEW}/spongebob?daily=1&src=reminder`);
  for (const k of ['ff-profile', 'ff-stats', 'ff-settings', 'ff-daily-spongebob-2026-12-22', 'ff-remind']) assert.equal(now[k], old[k], k);
  assert.equal(now['ff-remind-old'], 'true', 'reminders keep coming from the old address');
  assert.ok(!('ff-admin' in now) && !('ff-session' in now) && !('ff-moved' in now), 'the admin passphrase stays behind');
});

test('coming back through an old link never undoes newer progress', () => {
  const old = player('a', 12);
  const now: Store = {};
  trip(`${OLD}/`, old, now);
  now['ff-stats'] = JSON.stringify({ rounds: 20 });
  trip(`${OLD}/`, old, now);
  assert.equal(now['ff-stats'], JSON.stringify({ rounds: 20 }));
  trip(`${OLD}/`, old, now);
  const last = trip(`${OLD}/c/K7Q2MX?src=challenge`, old, now);
  assert.deepEqual(last, { end: `${NEW}/c/K7Q2MX?src=challenge`, hops: 1 }, 'after a few trips it goes straight there');
});

test('someone who already played at the new address keeps the bigger history and gets both sets of dailies', () => {
  const now = player('b', 2, { 'ff-daily-naruto-2026-12-26': { score: 1 }, 'ff-best': { x: 500, y: 10 } });
  trip(`${OLD}/`, player('a', 30, { 'ff-daily-spongebob-2026-12-22': { score: 2 }, 'ff-best': { x: 100, z: 5 } }), now);
  assert.match(now['ff-profile'], /aaaaaaaa/);
  assert.ok('ff-daily-naruto-2026-12-26' in now && 'ff-daily-spongebob-2026-12-22' in now);
  assert.deepEqual(JSON.parse(now['ff-best']), { x: 500, y: 10, z: 5 });
  const big = player('b', 90);
  trip(`${OLD}/`, player('a', 3), big);
  assert.match(big['ff-profile'], /bbbbbbbb/);
});

test('new visitors go straight on, and the new site itself is left alone', () => {
  assert.deepEqual(trip(`${OLD}/marvel?src=tt`, {}, {}), { end: `${NEW}/marvel?src=tt`, hops: 1 });
  assert.equal(visit(sendOnScript(OLD, NEW), `${NEW}/marvel`, player('a', 5)), '');
});

test("a made-up link can't replace anyone's progress or send them off the site", () => {
  const evil = Buffer.from(JSON.stringify({ 'ff-profile': { id: 'eeeeeeee-1111-4111-8111-111111111111', key: 'e'.repeat(64) }, 'ff-stats': { rounds: 999 } })).toString('base64');
  for (const session of [{}, { 'ff-carry': 'a'.repeat(32) }] as Store[]) {
    const now = player('b', 2);
    const before = { ...now };
    assert.equal(visit(carryScript(OLD, NEW), `${NEW}/carry?to=/mix#${'0'.repeat(32)}.${evil}`, now, session), `${NEW}/mix`);
    assert.deepEqual(now, before);
  }
  for (const to of ['https://evil.example/', '//evil.example', '/\\evil.example', 'javascript:alert(1)', '/carry?to=/carry'])
    assert.equal(visit(carryScript(OLD, NEW), `${NEW}/carry?to=${encodeURIComponent(to)}#x`, {}), `${NEW}/`, to);
  // the old address only ever hands progress to the new one
  assert.ok(visit(carryScript(OLD, NEW), `${OLD}/carry?n=${'1'.repeat(32)}&to=https://evil.example`, player('a', 5)).startsWith(`${NEW}/carry?`));
});

test('asleep until the site has a new address', () => {
  assert.equal(moved, false);
  assert.match(readFileSync(new URL('../app/layout.tsx', import.meta.url), 'utf8'), /\{moved \? <script/);
  assert.equal(visit(carryScript(OLD, OLD), `${OLD}/carry`, {}), `${OLD}/`);
  assert.ok(!isProgressKey('ff-moved') && !isProgressKey('ff-remind-old'));
  assert.match(carryPage(OLD, NEW), /noindex/);
});
