// v48: a big family page shows one group and six films at a time, and still links to every quiz.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { FAMILIES } from '../lib/families';
import { fold } from '../lib/fold';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('every group has its own short button', () => {
  for (const f of FAMILIES.filter((x) => x.sections)) {
    const chips = f.sections!.map((s) => s.chip ?? s.title);
    assert.equal(new Set(chips).size, chips.length, f.id);
    for (const c of chips) assert.ok(c.length <= 16, `${c} is too long for a button`);
  }
});

test('tickets that are not showing are hidden, not left out, so each quiz keeps its link', () => {
  const src = read('components/FamilyBrowse.tsx');
  assert.match(src, /hidden=\{!i\.on\}/);
  assert.doesNotMatch(src, /slice\(0, FIRST\)/);
  assert.match(read('app/globals.css'), /\.fam-browse \.cell\[hidden\] \{ display: none; \}/);
});

test('search ignores capitals, accents and punctuation', () => {
  assert.equal(fold('Spider-Man: No Way Home'), 'spider man no way home');
  assert.equal(fold('Pokémon'), 'pokemon');
});
