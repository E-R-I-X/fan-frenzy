// Lists every line a host can say, so each one is recorded once (by speak.py) and played back in the app.
// Run from the project folder:
//   npx tsx scripts/voice/lines.ts plan <jobs.json>   writes the lines that still need recording, prints count=N
//   npx tsx scripts/voice/lines.ts manifest           writes public/voice/<voice>/index.json and deletes unused recordings
//   npx tsx scripts/voice/lines.ts stats              how many lines each voice has
// The GitHub Action in .github/workflows/voice.yml runs all of this for you whenever questions or host lines change.
import { existsSync, mkdirSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { MIX_RANKS } from '../../lib/mix';
import { familyPool } from '../../lib/family';
import { familyOf, SHOWS } from '../../lib/shows';
import type { ShowConfig } from '../../lib/types';
import { hashWords, tokens, wordPattern } from '../../lib/voice-keys';
import { allNames } from './names';

const OUT = join('public', 'voice');
/** Speaking speed for every recording. 1 is the voice's natural pace. */
const SPEED = 1.1;
/** Fixed bits the app puts around questions (see spokenQuestion in components/Game.tsx). */
const GLUE = ['Is it', 'or'];
/** Number placeholders and every value they can take, so these lines are recorded whole. */
const NUMBERS: Record<string, number[]> = {
  total: [10],
  correct: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  streak: [3, 4, 5, 6, 7, 8, 9, 10],
};
const NOT_LINES = new Set(['name', 'avatar', 'voice']);

export interface Line {
  voice: string;
  key: string;
  say: string;
  words: number;
}

function respell(text: string, map: Record<string, string> = {}): string {
  let out = text;
  for (const from of Object.keys(map).sort((a, b) => b.length - a.length)) out = out.replace(wordPattern(from, 'g'), map[from]);
  return out;
}

function walk(value: unknown, path: string[], visit: (s: string) => void) {
  if (typeof value === 'string') {
    if (!NOT_LINES.has(path[0])) visit(value);
  } else if (Array.isArray(value)) value.forEach((v) => walk(v, path, visit));
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) walk(v, path.length ? path : [k], visit);
}

export function linesFor(show: ShowConfig): Line[] {
  const voice = show.host.voice;
  // a family's shared daily challenge is read by whichever member's host you open it from,
  // so each member's host also records the whole family's daily questions
  const members = show.family ? familyOf(show.family.id) : [];
  const daily = show.family ? familyPool(show.family.id, members) : [];
  const pronounce = show.family ? Object.assign({}, ...members.map((m) => m.pronounce ?? {})) : show.pronounce;
  const lines = new Map<string, Line>();
  const add = (text: string) => {
    const t = text.replace(/^[\s.,!?;:]+/, '').trim();
    const words = tokens(t).words;
    if (!words.length) return;
    const key = hashWords(words.join(' '));
    if (!lines.has(key)) lines.set(key, { voice, key, say: respell(t, pronounce), words: words.length });
  };
  const template = (t: string) => {
    const slots = [...t.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
    if (!slots.length) return add(t);
    // lines with only numbers in them are recorded whole, once for each value
    if (slots.every((s) => NUMBERS[s])) {
      let variants = [t];
      for (const s of new Set(slots))
        variants = variants.flatMap((v) => NUMBERS[s].map((n) => v.split(`{${s}}`).join(String(n))));
      variants.forEach(add);
    }
    // otherwise (answers, player names) the parts around each gap are recorded separately
    t.split(/\{\w+\}/).forEach(add);
  };

  walk(show.host, [], template);
  for (const q of [...show.questions, ...daily]) {
    add(q.q);
    add(q.a);
    q.w.forEach(add);
  }
  GLUE.forEach(add);
  for (let n = 0; n <= 30; n++) add(String(n));
  show.ranks.forEach((r) => add(r.title));
  // any host can end a mixed round
  MIX_RANKS.forEach((r) => add(r.title));
  add(`Hi, I'm ${show.host.name}. I'll read every question for you.`);
  // players' names for battles (see names.ts)
  allNames().forEach(add);
  return [...lines.values()];
}

function byVoice(): Map<string, Map<string, Line>> {
  const all = new Map<string, Map<string, Line>>();
  for (const show of SHOWS) {
    const m = all.get(show.host.voice) ?? new Map<string, Line>();
    for (const l of linesFor(show)) if (!m.has(l.key)) m.set(l.key, l);
    all.set(show.host.voice, m);
  }
  return all;
}

function plan(file: string) {
  const jobs: (Line & { speed: number; file: string })[] = [];
  for (const [voice, lines] of byVoice()) {
    mkdirSync(join(OUT, voice), { recursive: true });
    for (const l of lines.values()) {
      const f = join(OUT, voice, `${l.key}.mp3`);
      if (!existsSync(f)) jobs.push({ ...l, speed: SPEED, file: f });
    }
  }
  writeFileSync(file, JSON.stringify(jobs));
  console.error(`${jobs.length} lines to record`);
  console.log(`count=${jobs.length}`);
}

function manifest() {
  for (const [voice, lines] of byVoice()) {
    const dir = join(OUT, voice);
    if (!existsSync(dir)) continue;
    const present = new Set(
      readdirSync(dir)
        .filter((f) => f.endsWith('.mp3'))
        .map((f) => f.slice(0, -4)),
    );
    let removed = 0;
    for (const k of present)
      if (!lines.has(k)) {
        unlinkSync(join(dir, `${k}.mp3`));
        removed++;
      }
    const keys = [...lines.keys()].filter((k) => present.has(k)).sort();
    const max = keys.reduce((m, k) => Math.max(m, lines.get(k)!.words), 1);
    writeFileSync(join(dir, 'index.json'), JSON.stringify({ v: 1, voice, max, keys }));
    console.log(`${voice}: ${keys.length} of ${lines.size} lines recorded, ${removed} unused removed`);
  }
}

function stats() {
  for (const [voice, lines] of byVoice()) {
    const chars = [...lines.values()].reduce((n, l) => n + l.say.length, 0);
    console.log(`${voice}: ${lines.size} lines, ${chars} characters`);
  }
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === 'plan') plan(arg || 'voice-jobs.json');
else if (cmd === 'manifest') manifest();
else if (cmd === 'stats') stats();
else if (cmd) {
  console.error('Usage: lines.ts plan <jobs.json> | manifest | stats');
  process.exit(1);
}
