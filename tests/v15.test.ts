// v15: dailies up top, streaks, sharing links and search basics.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { challengeLink, cleanCode } from '../lib/challenge';
import { quizDescription, quizTitle, HOME_DESCRIPTION, HOME_TITLE } from '../lib/seo';
import { dailyLabel, dayBefore, quizStreak, shortName } from '../lib/streaks';
import { dailyQuizzes } from '../lib/dailylist';
import { SHOWS } from '../lib/shows';
import { hasDaily, dailyHome } from '../lib/family';
import { sampleQuestions } from '../components/QuizAbout';
import { dailySet } from '../lib/deck';

test('every daily on the site appears once, football once for all ten competitions', () => {
  const list = dailyQuizzes();
  const homes = list.map((d) => d.home);
  assert.equal(new Set(homes).size, homes.length);
  assert.equal(homes.filter((h) => h === 'football').length, 1);
  const expected = new Set(SHOWS.filter(hasDaily).map(dailyHome));
  assert.deepEqual(new Set(homes), expected);
  assert.equal(list[0].home, 'spongebob', 'most played first');
  for (const d of list) assert.ok(SHOWS.some((s) => s.id === d.id), `${d.id} is a real page`);
});

test('a streak counts days in a row, stays alive until the day ends, and breaks on a missed day', () => {
  const played = new Set(['2026-12-11', '2026-12-10', '2026-12-09', '2026-12-07']);
  const has = (_: string, d: string) => played.has(d);
  assert.equal(quizStreak('x', '2026-12-11', has), 3, 'today counts');
  assert.equal(quizStreak('x', '2026-12-12', has), 3, 'not played yet today: still alive');
  assert.equal(quizStreak('x', '2026-12-13', has), 0, 'missed a day');
  assert.equal(quizStreak('x', '2026-12-08', has), 1);
  assert.equal(dayBefore('2026-03-01'), '2026-02-28');
  assert.equal(dayBefore('2027-01-01'), '2026-12-31');
});

test('names in sentences', () => {
  assert.equal(shortName('Avatar: The Last Airbender'), 'Avatar');
  assert.equal(shortName('SpongeBob SquarePants'), 'SpongeBob');
  assert.equal(dailyLabel('The Vampire Diaries'), 'Vampire Diaries');
  assert.equal(dailyLabel('football'), 'football');
});

test('challenge links go to /c/CODE with a source tag', () => {
  assert.equal(challengeLink('K7Q2MX'), '/c/K7Q2MX?src=challenge');
  assert.equal(challengeLink('K7Q2MX', 'share'), '/c/K7Q2MX?src=share');
  assert.equal(cleanCode('k7q2mx'), 'K7Q2MX');
});

test('titles and descriptions for search', () => {
  assert.match(HOME_TITLE, /\| Fan Frenzy$/);
  assert.ok(HOME_DESCRIPTION.length >= 140 && HOME_DESCRIPTION.length <= 160);
  for (const s of SHOWS) {
    const d = quizDescription(s);
    assert.ok(d.length >= 140 && d.length <= 160, `${s.id}: ${d.length} characters`);
    assert.match(d, /daily/, `${s.id} mentions the daily`);
    assert.equal(quizTitle(s), `${s.name} Quiz: Free Trivia Questions`);
  }
  const all = SHOWS.map(quizDescription);
  assert.equal(new Set(all).size, all.length, 'every description is different');
});

test('sample questions are easy, never from the daily, and the same every time', () => {
  for (const s of SHOWS) {
    const a = sampleQuestions(s);
    assert.equal(a.length, 3, s.id);
    assert.deepEqual(a, sampleQuestions(s));
    const daily = dailySet(s.questions);
    for (const q of a) {
      assert.equal(q.d, 1);
      assert.ok(!daily.has(s.questions.indexOf(q)));
    }
  }
});
