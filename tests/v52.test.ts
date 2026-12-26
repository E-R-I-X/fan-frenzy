// v52: a privacy page, "Big right now" under the dailies, and names typed in battles are no longer saved.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { HOT, hotNow } from '../lib/hot';
import { getShow } from '../lib/shows';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('every "Big right now" quiz opens a real page and drops off after its last day', () => {
  for (const h of HOT) {
    assert.match(h.until, /^\d{4}-\d\d-\d\d$/);
    assert.ok(getShow(h.href.slice(1)) || existsSync(new URL(`../app${h.href}/page.tsx`, import.meta.url)), h.href);
    assert.ok(hotNow(h.until).includes(h));
  }
  assert.equal(hotNow('2999-01-01').length, 0);
  const pl = HOT.find((h) => h.href === '/premier-league')!;
  assert.equal(pl.why, `${getShow('premier-league')!.questions.length} questions`);
});

test('the privacy page is linked from the home page and every quiz page', () => {
  assert.match(read('app/page.tsx'), /href="\/privacy"/);
  assert.match(read('components/ShowMenu.tsx'), /href="\/privacy"/);
});

test('names typed in battles are not saved to a list, and visitors cannot read the old one', () => {
  for (const dir of ['lib', 'components']) for (const f of readdirSync(new URL(`../${dir}`, import.meta.url)).filter((x) => /\.tsx?$/.test(x))) assert.doesNotMatch(read(`${dir}/${f}`), /remember_name|rememberName/, f);
  for (const f of ['supabase/schema.sql', 'supabase/names.sql', 'supabase/v23.sql']) {
    assert.doesNotMatch(read(f), /grant select on public\.player_names/);
    assert.match(read(f), /revoke all on public\.player_names from anon, authenticated/);
  }
});
