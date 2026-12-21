import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { shareFor } from '../components/ShareSite';

test('the header share button shares the page you are on, tagged as a share', () => {
  const home = shareFor('/');
  assert.equal(home.path, '/?src=share');
  assert.match(home.text, /Harry Potter/);
  const quiz = shareFor('/stranger-things');
  assert.equal(quiz.path, '/stranger-things?src=share');
  assert.match(quiz.text, /Try the Stranger Things quiz/);
  const fam = shareFor('/marvel/');
  assert.equal(fam.path, '/marvel?src=share');
  assert.match(fam.text, /Marvel Movies quizzes/);
  // pages that aren't quizzes share the site
  assert.equal(shareFor('/me').what, 'site');
});

test('battles show the question count to everyone and ask before a rematch', () => {
  const src = readFileSync('components/Battle.tsx', 'utf8');
  assert.match(src, /How many questions\?/);
  assert.match(src, /the host picks/);
  assert.match(src, /'rematch-invite'/);
  assert.match(src, /'rematch-answer'/);
  // the old instant rematch is gone: Rematch sends an invite instead of starting
  assert.ok(!/function rematch\(\) \{\s*clearTimeout\(H\.timer\);\s*hostStart\(\);/.test(src));
});
