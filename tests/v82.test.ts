// v82: quizzes in rows that slide, joining any battle from its code, and a picture of a battle's result.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import type { SupabaseClient } from '@supabase/supabase-js';
import { findBattle, openDoor } from '../lib/battlefind';
import { battleCaption, battleWords, LIST_MAX, type BattleFace } from '../lib/battlepic';
import { cleanBattleCode, joinHref } from '../lib/battlepicks';
import { freshOn } from '../lib/fresh';
import { findQuizzes, isFolder, quizRows, ROW_MIN, searchIndex, type QuizCard } from '../lib/hublist';
import { GROUPS, groupOf, SEARCH_WORDS, SHOWS } from '../lib/shows';

const read = (p: string) => readFileSync(join(__dirname, '..', p), 'utf8');
const cards: QuizCard[] = SHOWS.map((s) => ({ id: s.id, name: s.name, kind: s.kind, theme: s.theme, group: groupOf(s), words: SEARCH_WORDS[s.id] ?? '', family: s.family?.id }));
const fresh = freshOn('2027-01-03');

test('every quiz can be reached from the rows, and no row is lonely', () => {
  const rows = quizRows(cards, GROUPS, fresh);
  assert.equal(rows[0].title, 'New');
  const ids = new Set(rows.flatMap((r) => r.list.map((q) => q.id)));
  for (const q of cards) assert.ok(ids.has(q.id) || ids.has(q.family ?? ''), q.id);
  for (const r of rows.slice(1)) {
    assert.ok(r.list.length >= ROW_MIN, r.title);
    assert.equal(new Set(r.list.map((q) => q.id)).size, r.list.length, r.title);
  }
  assert.equal(new Set(rows.map((r) => r.title)).size, rows.length);
});

test('football starts with all of it at once, and basketball sits at the end of its row', () => {
  const row = quizRows(cards, GROUPS, fresh).find((r) => r.title.startsWith('Football'))!;
  assert.equal(row.title, 'Football and basketball');
  assert.equal(row.chip, null, 'this row shows everything already');
  assert.equal(row.list[0].id, 'football');
  assert.equal(row.list.at(-1)!.group, 'Basketball');
});

test('with nothing new, there is no New row', () => {
  assert.ok(!quizRows(cards, GROUPS, []).some((r) => r.title === 'New'));
});

test('the search finds by other names, and folds families only when browsing', () => {
  const index = searchIndex(cards);
  assert.deepEqual(findQuizzes(index, 'aot', 'All', fresh).map((q) => q.id), ['attack-on-titan']);
  assert.ok(findQuizzes(index, 'marvel', 'All', fresh).length > 5);
  assert.ok(findQuizzes(index, '', 'Movies', fresh).some((q) => isFolder(q.id)));
  assert.equal(findQuizzes(index, 'zzzz', 'All', fresh).length, 0);
});

test('battle codes as people type them', () => {
  assert.equal(cleanBattleCode(' ab-cd '), 'ABCD');
  assert.equal(cleanBattleCode('abcdef'), 'ABCD');
  assert.equal(joinHref('naruto', 'ABCD'), '/naruto?battle=ABCD&join=1');
});

/** Enough of Supabase Realtime for two people on one channel. */
function fakeRealtime(status = 'SUBSCRIBED') {
  const subs = new Map<string, Set<(e: string, p: unknown) => void>>();
  const open: unknown[] = [];
  const sb = {
    channel(topic: string) {
      const on: Record<string, (m: { payload: unknown }) => void> = {};
      const hear = (e: string, p: unknown) => on[e]?.({ payload: p });
      const ch = {
        topic,
        hear,
        on: (_: string, f: { event: string }, cb: (m: { payload: unknown }) => void) => ((on[f.event] = cb), ch),
        subscribe: (cb: (s: string) => void) => {
          if (status === 'SUBSCRIBED') subs.set(topic, (subs.get(topic) ?? new Set()).add(hear));
          setTimeout(() => cb(status), 1);
          return ch;
        },
        send: async ({ event, payload }: { event: string; payload: unknown }) => {
          for (const h of subs.get(topic) ?? []) if (h !== hear) h(event, payload);
        },
      };
      open.push(ch);
      return ch;
    },
    removeChannel: async (ch: { topic: string; hear: () => void }) => {
      subs.get(ch.topic)?.delete(ch.hear);
      open.splice(open.indexOf(ch), 1);
    },
  };
  return { sb: sb as unknown as SupabaseClient, open };
}

test('a code alone finds which quiz the battle is on', async () => {
  const { sb, open } = fakeRealtime();
  openDoor(sb, 'ABCD', 'naruto');
  assert.deepEqual(await findBattle(sb, 'ABCD', 200), { room: 'naruto' });
  assert.equal(await findBattle(sb, 'WXYZ', 30), 'none');
  assert.equal(open.length, 1, 'whoever asked has hung up');
});

test('an answer can only lead to a quiz page here, and no signal is not "no battle"', async () => {
  for (const bad of ['//evil.example', '../admin?x', 'https://x.y', '', 'a/b']) {
    const { sb } = fakeRealtime();
    openDoor(sb, 'ABCD', bad);
    assert.equal(await findBattle(sb, 'ABCD', 30), 'none', bad);
  }
  assert.equal(await findBattle(fakeRealtime('CHANNEL_ERROR').sb, 'ABCD', 200), 'offline');
});

test('the host opens the door with the room and shuts it on leaving', () => {
  const b = read('components/Battle.tsx');
  assert.match(b, /doorRef\.current \?\?= openDoor\(sb, code, room\)/);
  assert.match(b, /removeChannel\(doorRef\.current\)/);
  for (const s of SHOWS) assert.match(s.id, /^[a-z0-9][a-z0-9-]{1,40}$/);
});

const f = (name: string, score: number): BattleFace => ({ name, score, color: '#4aa8ff' });

test('the result picture says who won, and by how much', () => {
  const two = battleWords({ title: 'Naruto', faces: [f('Eri', 1740), f('Ola', 1610)] });
  assert.deepEqual([two.title, two.headline, two.duel, two.note], ['Naruto battle', 'Eri wins!', true, 'So close! Only 130 points in it.']);
  assert.equal(battleWords({ title: 'Naruto', faces: [f('Eri', 1740), f('Ola', 400)] }).note, '1,340 points ahead.');
  assert.equal(battleWords({ title: 'Naruto', faces: [f('Eri', 900), f('Ola', 899)] }).note, 'So close! Only 1 point in it.');
  const tie = battleWords({ title: 'Naruto', faces: [f('Eri', 0), f('Ola', 0)] });
  assert.deepEqual([tie.headline, tie.note], ['It’s a draw!', 'Not one point in it.']);
});

test('a big group shows the top players and how many more', () => {
  const many = Array.from({ length: 8 }, (_, i) => f(`P${i}`, 1000 - i));
  const w = battleWords({ title: 'Marvel', faces: many });
  assert.equal(w.rows.length, LIST_MAX - 1);
  assert.equal(w.rows.length + w.more, 8);
  assert.equal(battleWords({ title: 'Marvel', faces: many.slice(0, 5) }).rows.length, 5);
});

test('the message reads well for every kind of battle', () => {
  assert.equal(battleCaption({ title: 'Naruto', faces: [f('Eri', 1740), f('Ola', 1610)] }), 'Eri beat Ola 1,740 to 1,610 in a Naruto battle on Fan Frenzy! Who’s next?');
  assert.match(battleCaption({ title: 'Attack on Titan', faces: [f('Eri', 5), f('Ola', 5)] }), /^Eri and Ola drew on 5 points in an Attack on Titan battle/);
  assert.match(battleCaption({ title: 'Mixed', faces: [f('A', 9), f('B', 8), f('C', 7)] }), /^A won a mixed battle on Fan Frenzy with 9 points/);
});
