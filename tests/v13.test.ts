import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BADGES, recordChallengeMade, recordChallengePlayed, recordRound, unlockedPictures, earnedBadges } from '../lib/badges';
import { survivalDeck } from '../lib/deck';
import { AVATARS } from '../lib/avatars';
import { GROUPS, groupOf, SEARCH_WORDS, SHOWS } from '../lib/shows';
import { SPRITES } from '../lib/sprites';
import type { LogEntry, RoundResult } from '../lib/types';

test('every quiz sits in one of the home page categories', () => {
  for (const s of SHOWS) assert.ok(GROUPS.includes(groupOf(s)), s.id);
  const by = Object.fromEntries(SHOWS.map((s) => [s.id, groupOf(s)]));
  assert.equal(by['premier-league'], 'Football');
  assert.equal(by.npfl, 'Football');
  assert.equal(by['attack-on-titan'], 'Anime');
  assert.equal(by['the-vampire-diaries'], 'TV');
  assert.equal(by.spongebob, 'Cartoons');
  assert.equal(by.miraculous, 'Cartoons');
  assert.equal(by['barbie-swan-lake'], 'Movies');
  for (const id of Object.keys(SEARCH_WORDS)) assert.ok(SHOWS.some((s) => s.id === id), `search words for unknown quiz ${id}`);
});

test('badges have their own pictures, which unlock profile pictures', () => {
  assert.ok(BADGES.length >= 30, `only ${BADGES.length} badges`);
  assert.equal(new Set(BADGES.map((b) => b.id)).size, BADGES.length);
  assert.equal(new Set(BADGES.map((b) => b.icon)).size, BADGES.length, 'each badge has its own picture');
  for (const b of BADGES) {
    assert.ok(SPRITES[b.icon], `${b.id} picture ${b.icon}`);
    assert.ok(!(AVATARS as readonly string[]).includes(b.icon), `${b.id}'s picture is already free to pick`);
  }
});

const entry = (qi: number, ok: boolean, secs = 5, lifeline = false): LogEntry => ({ qi, given: '', ok, pts: ok ? 100 : 0, secs, lifeline });
const round = (over: Partial<RoundResult>, log: LogEntry[]): RoundResult => ({
  show: 'spongebob',
  mode: 'mcq',
  kind: 'solo',
  score: 1000,
  correct: log.filter((l) => l.ok).length,
  total: log.length,
  bestStreak: 0,
  log,
  ...over,
});

test('the new round badges are earned for the right things', () => {
  const qs = Array.from({ length: 40 }, () => ({ d: 2 }));
  const ids = (list: { id: string }[]) => list.map((b) => b.id);
  // a round where a lifeline was used doesn't count as "no help needed" (or Brainbox)
  const helped = recordRound(round({}, Array.from({ length: 10 }, (_, i) => entry(i, true, 5, i === 3))), qs, ['spongebob'], SHOWS);
  assert.ok(!ids(helped).includes('nohelp') && !ids(helped).includes('brainbox'));
  assert.ok(ids(helped).includes('perfect'));
  const clean = recordRound(round({}, Array.from({ length: 10 }, (_, i) => entry(i, true))), qs, ['spongebob'], SHOWS);
  assert.ok(ids(clean).includes('nohelp') && ids(clean).includes('brainbox'));
  const quick = recordRound(round({}, Array.from({ length: 5 }, (_, i) => entry(i, true, 2.5))), qs, ['spongebob'], SHOWS);
  assert.ok(ids(quick).includes('quickdraw'));
  const long = recordRound(round({}, Array.from({ length: 30 }, (_, i) => entry(i, true))), qs, ['premier-league'], SHOWS);
  assert.ok(ids(long).includes('flawless') && ids(long).includes('marathon'));
  const surv = recordRound(round({ kind: 'survival', show: 'mix' }, Array.from({ length: 18 }, (_, i) => entry(i, i < 15))), qs, ['spongebob', 'premier-league'], SHOWS, true);
  assert.ok(ids(surv).includes('mixsurvivor') && ids(surv).includes('survivor'));
  assert.ok(!ids(surv).includes('perfect'), 'survival never counts as perfect');
  assert.deepEqual(ids(recordChallengeMade()), ['challenger']);
  assert.deepEqual(ids(recordChallengePlayed(false)), []);
  assert.deepEqual(ids(recordChallengePlayed(true)), ['giantkiller']);
  const pics = unlockedPictures(earnedBadges());
  assert.ok(pics.includes('rock') && pics.includes('key'));
});

test('mixed survival runs through every picked quiz, easy first', () => {
  const picked = SHOWS.filter((s) => ['spongebob', 'premier-league', 'avatar'].includes(s.id));
  const all = picked.flatMap((s) => s.questions);
  const deck = survivalDeck(all);
  assert.equal(new Set(deck).size, deck.length);
  assert.ok(deck.slice(0, 5).every((i) => all[i].d === 1));
  const owner = (i: number) => (i < picked[0].questions.length ? 0 : i < picked[0].questions.length + picked[1].questions.length ? 1 : 2);
  assert.equal(new Set(deck.slice(0, 60).map(owner)).size, 3, 'the first 60 come from all three quizzes');
});
