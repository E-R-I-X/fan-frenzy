// v46: when a page can't be loaded, players are told why, instead of getting an old home page whose taps do nothing.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

type Net = 'ok' | 'hang' | 'dead';
const SITE = 'https://ff.test';

/** Runs public/sw.js with pretend caches and a pretend network. Waits are sped up a hundredfold. */
function helper() {
  const stores = new Map<string, Map<string, Response>>();
  const urlOf = (r: string | { url: string }) => new URL(typeof r === 'string' ? r : r.url, SITE).href;
  const plain = (u: string) => u.split('?')[0];
  const open = async (name: string) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const m = stores.get(name)!;
    const find = (r: string | { url: string }, o?: { ignoreSearch?: boolean }) =>
      [...m].filter(([k]) => (o?.ignoreSearch ? plain(k) === plain(urlOf(r)) : k === urlOf(r))).map(([, v]) => v.clone());
    return {
      match: async (r: string | { url: string }) => find(r)[0],
      matchAll: async (r: string | { url: string }, o?: { ignoreSearch?: boolean }) => find(r, o),
      put: async (r: string | { url: string }, v: Response) => void (m.delete(urlOf(r)), m.set(urlOf(r), v)),
      add: async (r: string | { url: string }) => void m.set(urlOf(r), await fetchIt(r)),
      keys: async () => [...m.keys()],
      delete: async (k: string) => m.delete(k),
    };
  };
  const state = { net: 'ok' as Net };
  const fetchIt = async (r: string | { url: string }): Promise<Response> => {
    if (state.net === 'dead') throw new TypeError('Failed to fetch');
    if (state.net === 'hang') return new Promise(() => {});
    return new Response(`live ${new URL(urlOf(r)).pathname}`);
  };
  const on: Record<string, (e: unknown) => void> = {};
  const waits: number[] = [];
  const self = { addEventListener: (k: string, f: (e: unknown) => void) => (on[k] = f), skipWaiting() {}, location: { origin: SITE }, clients: { claim() {} } };
  vm.runInNewContext(read('public/sw.js'), {
    self,
    caches: { open, keys: async () => [...stores.keys()], match: async (r: string) => { for (const n of stores.keys()) { const hit = await (await open(n)).match(r); if (hit) return hit; } } },
    fetch: fetchIt,
    Response,
    Request: class { url: string; constructor(u: string) { this.url = urlOf(u); } },
    URL, Promise, Date, Error,
    clearTimeout,
    setTimeout: (f: () => void, ms: number) => (waits.push(ms), setTimeout(f, ms / 100)),
  });
  const fire = async (kind: string, extra: object = {}) => {
    const later: Promise<unknown>[] = [];
    let answer: Promise<Response> | undefined;
    on[kind]({ waitUntil: (p: Promise<unknown>) => later.push(p), respondWith: (p: Promise<Response>) => (answer = p), ...extra });
    const res = await answer;
    await Promise.all(later);
    return res;
  };
  const go = async (path: string, rsc = false) => {
    const res = await fire('fetch', { request: { method: 'GET', url: SITE + path, mode: rsc ? 'cors' : 'navigate', headers: new Headers(rsc ? { RSC: '1' } : {}) } });
    return res!.type === 'error' ? 'error' : res!.text();
  };
  return { state, waits, install: () => fire('install'), go };
}

test('a page that is not saved shows "can\'t reach", never the old home page', async () => {
  for (const net of ['hang', 'dead'] as const) {
    const h = helper();
    await h.install();
    h.state.net = net;
    assert.equal(await h.go('/avatar?daily=1'), 'live /cant-reach.html', net);
    assert.equal(await h.go('/'), 'live /', `${net}: the saved home page still opens`);
    h.state.net = 'ok';
    assert.equal(await h.go('/avatar?daily=1'), 'live /avatar', `${net}: trying again works`);
  }
});

test('a quiz opened before still opens, however it is linked', async () => {
  const h = helper();
  await h.install();
  await h.go('/spongebob');
  h.state.net = 'hang';
  assert.equal(await h.go('/spongebob?play=10'), 'live /spongebob');
});

test('nothing waits longer than 8 seconds, and a tap that already failed is not made to wait twice', async () => {
  const h = helper();
  await h.install();
  h.state.net = 'hang';
  assert.equal(await h.go('/avatar', true), 'error');
  assert.equal(await h.go('/avatar'), 'live /cant-reach.html');
  assert.deepEqual(h.waits, [8000, 3000]);
});

test('the screen carries everything it needs, in plain words', () => {
  const s = read('public/cant-reach.html');
  assert.doesNotMatch(s, /(src|href)="|url\((?!data:)/);
  for (const w of ['Your network can’t reach Fan Frenzy', 'You’re offline', 'Try again', 'Your scores and badges are safe on this phone.']) assert.ok(s.includes(w), w);
  assert.match(s, /name="robots" content="noindex"/);
  assert.ok(s.length < 20000);
});
