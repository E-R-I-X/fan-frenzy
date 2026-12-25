// v50: The Body asks about the story only; mixed rounds fetch just the quizzes they need; the installed app opens at once.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';
import { mixRound } from '../lib/deck';
import { MIX_MAX, mixSample } from '../lib/mixload';
import { getShow, SHOWS } from '../lib/shows';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('The Body asks about the story, not about who made it, acts in it or streams it', () => {
  for (const q of getShow('the-body')!.questions)
    for (const t of [q.q, q.a, ...q.w]) assert.doesNotMatch(t, /\b(netflix|disney|streaming|actor|actress|plays (Grace|Anya|Elise|Lisbeth|Maddie|Leo|Steven)|created|creator|directed|season 1|surname|come out|episode)\b/i, t);
});

test('a mixed round takes at most a dozen quizzes, keeps their order and still fills the longest round', () => {
  const all = SHOWS.map((s) => s.id);
  assert.deepEqual(mixSample(['a', 'b']), ['a', 'b']);
  for (let i = 0; i < 20; i++) {
    const ids = mixSample(all);
    assert.equal(ids.length, MIX_MAX);
    assert.deepEqual(ids, all.filter((id) => ids.includes(id)));
    const banks = ids.map((id) => getShow(id)!);
    assert.equal(new Set(mixRound(banks, 'mcq', 30, Math.random, () => false)).size, 30);
  }
});

test('the mixed round page never brings every question with it', () => {
  assert.doesNotMatch(read('components/MixApp.tsx'), /from '@\/lib\/shows'/);
  assert.match(read('components/Later.tsx'), /import\('\.\/MixBattle'\)/);
});

test('a quiz survives the trip as a file', () => {
  const whole = (v: unknown): boolean => v === null || ['string', 'number', 'boolean'].includes(typeof v) || (typeof v === 'object' && Object.values(v!).every((x) => x === undefined || whole(x)));
  for (const s of SHOWS) assert.ok(whole(s), s.id);
  assert.match(read('app/quizzes/[file]/route.ts'), /force-static/);
});

// ---------- the offline helper ----------
const SITE = 'https://ff.test';
const HTML = (v: number) => `<script src="/_next/static/chunks/a${v}.js"></script><script src="/_next/static/chunks/old.js" noModule=""></script>home ${v}`;

/** public/sw.js with pretend caches and a pretend network. Waits are a tenth of the real ones. */
function phone() {
  const stores = new Map<string, Map<string, Response>>();
  const url = (r: string | { url: string }) => new URL(typeof r === 'string' ? r : r.url, SITE).href;
  const open = async (name: string) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const m = stores.get(name)!;
    return {
      match: async (r: string | { url: string }) => m.get(url(r))?.clone(),
      matchAll: async (r: string | { url: string }) => [...m].filter(([k]) => k.split('?')[0] === url(r).split('?')[0]).map(([, v]) => v.clone()),
      put: async (r: string | { url: string }, v: Response) => void (m.delete(url(r)), m.set(url(r), v)),
      add: async (r: string | { url: string }) => void m.set(url(r), await net(r)),
      keys: async () => [...m.keys()],
      delete: async (k: string) => m.delete(k),
    };
  };
  const state = { delay: 0, version: 1, date: new Date().toUTCString(), fetched: [] as string[], parts: true };
  const net = async (r: string | { url: string }): Promise<Response> => {
    const path = new URL(url(r)).pathname;
    state.fetched.push(path);
    if (state.delay === Infinity) return new Promise(() => {});
    await new Promise((ok) => setTimeout(ok, state.delay));
    if (path.startsWith('/_next/') && !state.parts) return new Response('', { status: 404 });
    return new Response(path === '/' ? HTML(state.version) : path, { headers: { date: state.date } });
  };
  const on: Record<string, (e: unknown) => void> = {};
  vm.runInNewContext(read('public/sw.js'), {
    self: { addEventListener: (k: string, f: (e: unknown) => void) => (on[k] = f), skipWaiting() {}, location: { origin: SITE }, clients: { claim() {} } },
    caches: { open, keys: async () => [...stores.keys()], match: async (r: string) => { for (const n of stores.keys()) { const hit = await (await open(n)).match(r); if (hit) return hit; } } },
    fetch: net,
    Response,
    Request: class { url: string; constructor(u: string) { this.url = url(u); } },
    URL, Promise, Date, Error, Set, clearTimeout,
    setTimeout: (f: () => void, ms: number) => setTimeout(f, ms / 10),
  });
  const fire = async (kind: string, extra: object = {}) => {
    const later: Promise<unknown>[] = [];
    let answer: Promise<Response> | undefined;
    on[kind]({ waitUntil: (p: Promise<unknown>) => later.push(p), respondWith: (p: Promise<Response>) => (answer = p), ...extra });
    const at = Date.now();
    const text = answer ? await (await answer).text() : '';
    const took = Date.now() - at;
    // work the page started may start more work
    for (let i = 0; i < later.length; i++) await later[i];
    return { text, took };
  };
  return { state, install: () => fire('install'), open: (path = '/') => fire('fetch', { request: { method: 'GET', url: SITE + path, mode: 'navigate', headers: new Headers() } }) };
}

test('on a slow network the app opens from its saved copy, and the new version is there next time', async () => {
  const p = phone();
  await p.install();
  assert.ok(!p.state.fetched.includes('/_next/static/chunks/old.js'), 'never downloads the script for very old browsers');
  p.state.version = 2;
  p.state.delay = 300; // three seconds
  const first = await p.open('/?src=app');
  assert.match(first.text, /home 1$/);
  assert.ok(first.took < 200, `took ${first.took}`);
  const next = await p.open('/?src=app');
  assert.match(next.text, /home 2$/, 'the newest version was fetched behind it');
});

test('on a good network the newest version always shows straight away', async () => {
  const p = phone();
  await p.install();
  p.state.version = 2;
  assert.match((await p.open()).text, /home 2$/);
});

test('an old or incomplete copy is only a last resort', async () => {
  for (const spoil of [(p: ReturnType<typeof phone>) => (p.state.date = new Date(Date.now() - 5 * 86400000).toUTCString()), (p: ReturnType<typeof phone>) => (p.state.parts = false)]) {
    const p = phone();
    spoil(p);
    await p.install();
    p.state.version = 2;
    p.state.delay = 200; // two seconds: worth the wait
    assert.match((await p.open()).text, /home 2$/);
    p.state.delay = Infinity;
    assert.match((await p.open()).text, /home 2$/);
  }
});

test('the contact address is put together in the browser', () => {
  assert.doesNotMatch(read('app/page.tsx'), /mailto:/);
  assert.match(read('components/EmailLink.tsx'), /mailto:\$\{address\}/);
});
