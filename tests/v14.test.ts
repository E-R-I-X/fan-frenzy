// v14: the Play now button, round lengths, and ?src= tags.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PLAY_NOW, playNowFor } from '../lib/playnow';
import { getShow } from '../lib/shows';
import { cleanSrc, captureSource, source } from '../lib/source';
import { roundLength } from '../lib/scoring';

test('Play now takes turns between four popular quizzes, one a day', () => {
  const seen = ['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14'].map((d) => playNowFor(d).id);
  assert.equal(new Set(seen).size, 4);
  assert.equal(playNowFor('2026-12-15').id, seen[0]);
  for (const q of PLAY_NOW) assert.ok(getShow(q.id), `${q.id} is a real quiz`);
});

test('round lengths: 5 and 10 are allowed, odd values fall back to 10', () => {
  assert.equal(roundLength(5), 5);
  assert.equal(roundLength(10), 10);
  assert.equal(roundLength(30), 30);
  assert.equal(roundLength(7), 10);
  assert.equal(roundLength(NaN), 10);
});

test('source tags are cleaned', () => {
  assert.equal(cleanSrc('TT'), 'tt');
  assert.equal(cleanSrc('wa-test'), 'wa-test');
  assert.equal(cleanSrc(' <x>! '), 'x');
  assert.equal(cleanSrc(''), null);
  assert.equal(cleanSrc(null), null);
  assert.equal(cleanSrc('a'.repeat(40))?.length, 24);
});

test('the first tag a device arrives with is kept, later ones are not', () => {
  const store = new Map<string, string>();
  const g = globalThis as unknown as { window?: unknown };
  const w = {
    location: { search: '' },
    localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) },
  };
  g.window = w;
  try {
    captureSource();
    assert.equal(source(), 'direct', 'no tag yet');
    w.location.search = '?src=TT';
    captureSource();
    assert.equal(source(), 'tt');
    w.location.search = '?src=x';
    captureSource();
    assert.equal(source(), 'tt', 'first tag wins');
    assert.match(JSON.parse(store.get('ff_src')!).first, /^\d{4}-\d{2}-\d{2}$/);
  } finally {
    delete g.window;
  }
});
