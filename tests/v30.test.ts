import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_LIST } from '../lib/catalog';
import { SETTLE_ROUNDS, categoryOf, playNowChoice } from '../lib/intro';

const FAM: Record<string, string | undefined> = Object.fromEntries(QUIZ_LIST.map((q) => [q.id, q.family]));

test('every quiz belongs to a welcome category', () => {
  // the Harry Potter films and DC have no welcome tile yet, so playing them doesn't steer Play now;
  // The Body, From, Squid Game and Bridgerton are shows for adults, so they don't either;
  // the NBA, WWE and single films have no welcome tile either, and Play now never picks Game of Thrones for you;
  // Children of Blood and Bone gives away its ending, so people choose it themselves
  const noTile = new Set(['harry-potter', 'dc']);
  for (const q of QUIZ_LIST) if (!noTile.has(q.family ?? '') && !['the-body', 'from', 'squid-game', 'bridgerton', 'children-of-blood-and-bone', 'nba', 'wwe', 'kpop-demon-hunters', 'game-of-thrones', 'prison-break', 'money-heist'].includes(q.id)) assert.ok(categoryOf(q.id, q.family), `${q.id} has no category`);
  assert.equal(categoryOf('harry-potter-goblet-of-fire', 'harry-potter'), null);
  assert.equal(categoryOf('iron-man-2', 'marvel'), 'marvel');
  assert.equal(categoryOf('henry-danger'), 'tv');
  assert.equal(categoryOf('attack-on-titan'), 'anime');
});

test('the welcome answer steers Play now for the first few rounds', () => {
  assert.equal(SETTLE_ROUNDS, 5);
  assert.equal(playNowChoice('barbie', {}, 0, FAM), 'barbie');
  assert.equal(playNowChoice('barbie', { 'premier-league': 4 }, 4, FAM), 'barbie', 'still the answer at 4 rounds');
});

test('then it follows what the player actually plays most', () => {
  assert.equal(playNowChoice('barbie', { 'premier-league': 4, 'barbie-swan-lake': 1 }, 5, FAM), 'football');
  // a family's quizzes add up together
  assert.equal(playNowChoice('', { 'iron-man': 2, 'thor': 2, spongebob: 3 }, 7, FAM), 'marvel');
  // a tie goes to the welcome answer
  assert.equal(playNowChoice('anime', { spongebob: 3, 'attack-on-titan': 3 }, 6, FAM), 'anime');
});

test('skippers get the usual rotation until they have a favourite', () => {
  assert.equal(playNowChoice('skip', {}, 0, FAM), null);
  assert.equal(playNowChoice('', {}, 0, FAM), null);
  assert.equal(playNowChoice('skip', { avatar: 5 }, 5, FAM), 'cartoons');
});
