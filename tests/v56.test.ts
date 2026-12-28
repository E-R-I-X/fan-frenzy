// v56: "Battle your friends" on the home page, one WhatsApp button after a round and in the battle room.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { battleHref, onlyFamily } from '../lib/battlepicks';
import { foldFamilies, isFolder } from '../lib/hublist';
import { groupOf, SHOWS } from '../lib/shows';

const tickets = foldFamilies(SHOWS.map((s) => ({ id: s.id, name: s.name, kind: s.kind, theme: s.theme, group: groupOf(s), words: '', family: s.family?.id })), false, false);

test('every choice opens a battle that exists', () => {
  assert.ok(tickets.length >= 10);
  for (const t of tickets) {
    if (isFolder(t.id)) {
      assert.equal(battleHref(t.id, true), `/mix?battle=new&set=${t.id}`);
      assert.ok(SHOWS.filter((s) => s.family?.id === t.id && !s.spoilers).length > 1, t.id);
    } else {
      assert.equal(battleHref(t.id, false), `/${t.id}?battle=new`);
      assert.ok(SHOWS.some((s) => s.id === t.id), t.id);
    }
  }
});

test('a battle from one family is named after it, and other mixes are not', () => {
  const fam = (id: string) => SHOWS.find((s) => s.id === id)?.family?.id;
  assert.equal(onlyFamily(SHOWS.filter((s) => s.family?.id === 'marvel').map((s) => s.id), fam), 'marvel');
  assert.equal(onlyFamily(['iron-man', 'spongebob'], fam), undefined);
  assert.equal(onlyFamily(['spongebob', 'avatar'], fam), undefined);
  assert.equal(onlyFamily([], fam), undefined);
});

test('"new" never becomes a battle code friends could join by accident', () => {
  for (const f of ['components/ShowApp.tsx', 'components/MixApp.tsx']) {
    const src = readFileSync(f, 'utf8');
    assert.ok(src.indexOf("code === 'new'") > 0 && src.indexOf("code === 'new'") < src.indexOf('code.toUpperCase()'), f);
  }
});
