import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FIRST_PAINT_SCRIPT } from '../lib/firstpaint';
import { INTRO_OPTIONS } from '../lib/intro';

/** Runs the before-paint script in a pretend browser and says what it set. */
function run(url: string, opts: { store?: Record<string, string>; referrer?: string; ua?: string; webdriver?: boolean } = {}) {
  const attrs = new Set<string>();
  const store = new Map(Object.entries(opts.store ?? {}));
  const u = new URL(url, 'https://fan-frenzy-2.vercel.app');
  const document = {
    documentElement: { setAttribute: (k: string) => attrs.add(k), removeAttribute: (k: string) => attrs.delete(k) },
    referrer: opts.referrer ?? '',
  };
  const window = { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) } };
  const navigator = { userAgent: opts.ua ?? 'Mozilla/5.0 (Linux; Android 14) Chrome/131 Mobile Safari/537.36', webdriver: opts.webdriver ?? false };
  const location = { pathname: u.pathname, search: u.search };
  new Function('document', 'window', 'navigator', 'location', 'setTimeout', 'URL', 'URLSearchParams', FIRST_PAINT_SCRIPT)(
    document, window, navigator, location, () => 0, URL, URLSearchParams,
  );
  return { welcome: attrs.has('data-welcome'), starting: attrs.has('data-starting'), intro: store.get('ff-intro') };
}

test('a first visit to the home page shows the welcome screen', () => {
  assert.ok(run('/').welcome);
  assert.ok(run('/?src=tt').welcome, 'from a social link too');
});

test('no welcome screen for crawlers, search visitors, players or anyone already asked', () => {
  assert.ok(!run('/', { ua: 'Mozilla/5.0 (compatible; Googlebot/2.1)' }).welcome);
  assert.ok(!run('/', { webdriver: true }).welcome);
  assert.ok(!run('/', { referrer: 'https://www.google.com/' }).welcome);
  assert.ok(!run('/', { referrer: 'https://www.bing.com/search?q=x' }).welcome);
  assert.ok(!run('/', { store: { 'ff-stats': '{"rounds":3}' } }).welcome);
  assert.ok(!run('/', { store: { 'ff-intro': '"skip"' } }).welcome);
  assert.ok(!run('/', { store: { 'ff-intro': '"marvel"' } }).welcome);
  assert.ok(run('/', { store: { 'ff-intro': '""' } }).welcome, 'an emptied answer asks again');
  assert.ok(run('/', { referrer: 'https://www.tiktok.com/' }).welcome, 'social apps are not search');
});

test('only the home page shows it', () => {
  assert.ok(!run('/spongebob').welcome);
  assert.ok(!run('/me').welcome);
});

test('links that start something show "Get ready" first', () => {
  for (const q of ['?play=10', '?daily=1', '?battle=ABCD', '?challenge=K7Q2MX']) assert.ok(run(`/spongebob${q}`).starting, q);
  assert.ok(!run('/spongebob').starting);
  assert.ok(!run('/spongebob?src=tt').starting);
});

test('a welcome choice is saved even if tapped before the page finished loading', () => {
  assert.equal(run('/iron-man?play=10&fan=marvel').intro, '"marvel"');
  assert.equal(run('/iron-man?play=10&fan=<script>').intro, undefined);
  assert.equal(run('/iron-man?play=10&fan=toString').intro, undefined);
});

test('every welcome choice is one the script accepts', () => {
  for (const o of INTRO_OPTIONS) assert.equal(run(`/x?fan=${o.id}`).intro, JSON.stringify(o.id));
});
