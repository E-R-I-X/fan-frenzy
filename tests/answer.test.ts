import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkAnswer, hintOf, isClose, matchSpokenOption } from '../lib/answer';

const q = (a: string, alt: string[] = []) => ({ a, alt });

test('typed answers forgive case, punctuation, filler words and small typos', () => {
  assert.ok(checkAnswer('the krusty crab', q('The Krusty Krab', ['krusty krab', 'krusty crab'])));
  assert.ok(checkAnswer('mrs puff', q('Mrs. Puff', ['puff'])));
  assert.ok(checkAnswer("I'm ready!!", q("I'm ready!", ['im ready'])));
  assert.ok(checkAnswer('hasselhof', q('David Hasselhoff', ['hasselhoff'])));
  assert.ok(checkAnswer('squilliam fancyson', q('Squilliam Fancyson')));
  assert.ok(checkAnswer('gary the snail', q('Gary', ['gary the snail'])));
});

test('short answers must be exact, so near-miss names are wrong', () => {
  assert.ok(!checkAnswer('Larry', q('Gary')));
  assert.ok(!checkAnswer('perl', q('Pearl')));
  assert.ok(!checkAnswer('shelly', q('Snellie', ['snelly'])));
});

test('numbers must match exactly', () => {
  assert.ok(checkAnswer('800', q('800 words', ['800'])));
  assert.ok(!checkAnswer('100 words', q('800 words', ['800'])));
  assert.ok(!checkAnswer('125 conch street', q('124 Conch Street', ['124 conch'])));
  assert.ok(checkAnswer('in 1999', q('1999')));
});

test('close but wrong answers are spotted for the host', () => {
  assert.ok(isClose('squidwerd', q('Squidward')));
  assert.ok(!isClose('patrick', q('Squidward')));
});

test('hints show first letters and blanks', () => {
  assert.equal(hintOf('The Krusty Krab'), '_ _ _ _ _ _   _ _ _ _  (6, 4)');
  assert.equal(hintOf('1999'), '_ _ _ _  (4)');
  assert.equal(hintOf('Spider-Man'), '_ _ _ _ _ _ - _ _ _  (9)');
  assert.ok(!/[a-z0-9]/i.test(hintOf('Reef Blower').replace(/\(.*\)/, '')), 'a hint never shows letters');
});

test('spoken multiple-choice answers: option text, letters and numbers', () => {
  const opts = ['Larry', 'Gary', 'Terry', 'Barry'];
  assert.equal(matchSpokenOption(['gary'], opts), 1);
  assert.equal(matchSpokenOption(['option c'], opts), 2);
  assert.equal(matchSpokenOption(['bee'], opts), 1);
  assert.equal(matchSpokenOption(["it's d"], opts), 3);
  assert.equal(matchSpokenOption(['number one'], opts), 0);
  assert.equal(matchSpokenOption(['banana smoothie'], opts), -1);
  // an option that is itself a number word wins over "option one"
  assert.equal(matchSpokenOption(['one'], ['Two', 'One', 'Three', 'Four']), 1);
  // speech engines mishear: the closest-sounding option still counts
  assert.equal(matchSpokenOption(['the krusty krap'], ['The Chum Bucket', 'The Krusty Krab', 'Goo Lagoon', 'Rock Bottom']), 1);
});

test('a typo never changes the first letter of a word', () => {
  const west = q('The Western Air Temple', ['western air temple']);
  assert.ok(checkAnswer('westren air temple', west));
  assert.ok(!checkAnswer('eastern air temple', west));
  const south = q('The Southern Water Tribe', ['southern water tribe']);
  assert.ok(checkAnswer('southren water tribe', south));
  assert.ok(!checkAnswer('northern water tribe', south));
});
