// Builds the ten football quizzes (lib/shows/<quiz>/questions.ts) from the hand-written lists in
// scripts/football/comps (questions kept from earlier versions) and scripts/football/new (newer ones).
//   npx tsx scripts/football/build.ts
// Every question is checked: three different wrong choices, none of them accepted by the game's answer
// checker, every other accepted answer really accepted, a known picture, and no question asked twice
// anywhere in football.
import { writeFileSync } from 'node:fs';
import { checkAnswer } from '../../lib/answer';
import { SPRITES } from '../../lib/sprites';
import type { Question } from '../../lib/types';
import { BUNDESLIGA } from './comps/bundesliga';
import { CHAMPIONS_LEAGUE } from './comps/champions-league';
import { EUROPA_LEAGUE } from './comps/europa-league';
import { EUROS } from './comps/euros';
import { LA_LIGA } from './comps/la-liga';
import { LIGUE_1 } from './comps/ligue-1';
import { PREMIER_LEAGUE } from './comps/premier-league';
import { SERIE_A } from './comps/serie-a';
import { WORLD_CUP } from './comps/world-cup';
import { ALIAS, personAlts } from './names';
import { NEW_BUNDESLIGA } from './new/bundesliga';
import { NEW_CHAMPIONS_LEAGUE } from './new/champions-league';
import { NEW_EUROPA_LEAGUE } from './new/europa-league';
import { NEW_EUROS } from './new/euros';
import { NEW_LA_LIGA } from './new/la-liga';
import { NEW_LIGUE_1 } from './new/ligue-1';
import { NEW_NPFL } from './new/npfl';
import { NEW_PREMIER_LEAGUE } from './new/premier-league';
import { NEW_SERIE_A } from './new/serie-a';
import { NEW_WORLD_CUP } from './new/world-cup';
import { P, type Hand } from './types';

/** Each quiz: its folder in lib/shows, the name of its question list, and where its questions come from. */
const QUIZZES: { id: string; dir: string; name: string; lists: Hand[][] }[] = [
  { id: 'premier-league', dir: 'premierleague', name: 'PREMIER_LEAGUE', lists: [PREMIER_LEAGUE, NEW_PREMIER_LEAGUE] },
  { id: 'la-liga', dir: 'laliga', name: 'LA_LIGA', lists: [LA_LIGA, NEW_LA_LIGA] },
  { id: 'serie-a', dir: 'seriea', name: 'SERIE_A', lists: [SERIE_A, NEW_SERIE_A] },
  { id: 'bundesliga', dir: 'bundesliga', name: 'BUNDESLIGA', lists: [BUNDESLIGA, NEW_BUNDESLIGA] },
  { id: 'ligue-1', dir: 'ligue1', name: 'LIGUE_1', lists: [LIGUE_1, NEW_LIGUE_1] },
  { id: 'npfl', dir: 'npfl', name: 'NPFL', lists: [NEW_NPFL] },
  { id: 'champions-league', dir: 'championsleague', name: 'CHAMPIONS_LEAGUE', lists: [CHAMPIONS_LEAGUE, NEW_CHAMPIONS_LEAGUE] },
  { id: 'europa-league', dir: 'europaleague', name: 'EUROPA_LEAGUE', lists: [EUROPA_LEAGUE, NEW_EUROPA_LEAGUE] },
  { id: 'euros', dir: 'euros', name: 'EUROS', lists: [EUROS, NEW_EUROS] },
  { id: 'world-cup', dir: 'worldcup', name: 'WORLD_CUP', lists: [WORLD_CUP, NEW_WORLD_CUP] },
];

const seen = new Map<string, string>();
const errors: string[] = [];
const key = (q: string) => q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function check(id: string, list: Hand[]): Question[] {
  const out: Question[] = [];
  for (const [d, q, a, w, p, altIn, t0] of list) {
    const where = `${id}: ${q}`;
    if (![1, 2, 3].includes(d)) errors.push(`bad level — ${where}`);
    if (w.length !== 3) errors.push(`need 3 wrong choices — ${where}`);
    if (new Set(w.map((x) => x.toLowerCase())).size !== 3 || w.some((x) => x.toLowerCase() === a.toLowerCase())) errors.push(`repeated choice — ${where}`);
    if (!SPRITES[p]) errors.push(`unknown picture "${p}" — ${where}`);
    if (seen.has(key(q))) errors.push(`asked twice (also in ${seen.get(key(q))}) — ${where}`);
    seen.set(key(q), id);
    const alt = (altIn === P ? personAlts(a) : altIn ?? ALIAS[a] ?? []).filter((x) => x.toLowerCase() !== a.toLowerCase());
    const item: Question = { d, q, a, w, p };
    if (alt.length) item.alt = alt;
    if (t0) item.t = 0;
    for (const x of w) if (checkAnswer(x, item)) errors.push(`wrong choice "${x}" would be accepted — ${where}`);
    for (const x of alt) if (!checkAnswer(x, item)) errors.push(`other answer "${x}" isn't accepted — ${where}`);
    out.push(item);
  }
  return out;
}

const built = QUIZZES.map((z) => ({ ...z, qs: z.lists.flatMap((l) => check(z.id, l)).sort((a, b) => a.d - b.d) }));
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

// ---------------- how seasons and scores are read aloud ----------------
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const two = (n: number) => (n < 10 ? `oh ${ONES[n]}` : n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${ONES[n % 10]}` : ''}`);
function yearWords(y: number): string {
  if (y === 2000) return 'two thousand';
  if (y > 2000 && y < 2010) return `two thousand and ${ONES[y - 2000]}`;
  return `${y < 2000 ? 'nineteen' : 'twenty'} ${two(y % 100)}`;
}
const num = (n: number) => (n === 0 ? 'nil' : ONES[n]);
const ODDS: Record<number, string> = { 100: 'a hundred', 500: 'five hundred', 1000: 'a thousand', 5000: 'five thousand' };

function spokenMap(qs: Question[]): Record<string, string> {
  const map: Record<string, string> = {};
  const texts = qs.flatMap((q) => [q.q, q.a, ...q.w]);
  for (const t of texts) {
    for (const m of t.matchAll(/\b(\d{4})–(\d{2,4})\b/g)) {
      const y1 = +m[1];
      const y2 = m[2].length === 4 ? +m[2] : Math.floor(y1 / 100) * 100 + +m[2];
      map[m[0]] = `${yearWords(y1)} to ${y2 === 2000 ? 'two thousand' : two(y2 % 100)}`;
    }
    for (const m of t.matchAll(/(?<![\d–])(\d{1,2}|100|500|1000|5000)–(\d{1,2})(?![\d–])/g)) {
      const a = +m[1];
      const b = +m[2];
      if (a > 19 && !ODDS[a]) continue;
      map[m[0]] = a >= 100 ? `${ODDS[a]} to ${ONES[b]}` : `${num(a)} ${num(b)}`;
    }
  }
  return map;
}

// ---------------- write the files ----------------
const lit = (q: Question) =>
  '{' +
  [
    `d:${q.d}`,
    `q:${JSON.stringify(q.q)}`,
    `a:${JSON.stringify(q.a)}`,
    `alt:${JSON.stringify(q.alt ?? [])}`,
    `w:${JSON.stringify(q.w)}`,
    `p:${JSON.stringify(q.p)}`,
    ...(q.f ? [`f:${JSON.stringify(q.f)}`] : []),
    ...(q.t === 0 ? ['t:0'] : []),
  ].join(',') +
  '}';

let total = 0;
for (const z of built) {
  writeFileSync(
    `lib/shows/${z.dir}/questions.ts`,
    `import type { Question } from '../../types';

// Made by scripts/football/build.ts from the hand-written lists in scripts/football.
// Edit those and run npx tsx scripts/football/build.ts rather than editing this file by hand.
export const ${z.name}_QUESTIONS: Question[] = [
` + z.qs.map(lit).join(',\n') + '\n];\n',
  );
  writeFileSync(
    `lib/shows/${z.dir}/spoken.ts`,
    `// How seasons and scores in these questions are read aloud (made by scripts/football/build.ts).\nexport const SPOKEN: Record<string, string> = ${JSON.stringify(spokenMap(z.qs), null, 1)};\n`,
  );
  const by = [1, 2, 3].map((d) => z.qs.filter((q) => q.d === d).length);
  total += z.qs.length;
  console.log(`${z.id.padEnd(17)} ${String(z.qs.length).padStart(4)}  (easy/tricky/expert ${by.join('/')})`);
}
console.log(`football total: ${total}`);
