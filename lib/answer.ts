// Answer checking for typed and spoken answers.
// Ignores case, punctuation and filler words ("the", "a", "Mr"), and forgives small typos.

const STOP = new Set(['the', 'a', 'an', 'his', 'her', 'mr', 'mrs', 'ms', 'miss']);

export interface Answerable {
  a: string;
  alt?: string[];
}

export function norm(s: string): string {
  return String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP.has(w))
    .join(' ');
}

/** Levenshtein edit distance. */
export function lev(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

const digits = (v: string) => (v.match(/\d+/g) || []).join(',');

// A typo never changes the first letter of a word, so "eastern" is not "western" and "lee" is not "zee".
function sameStarts(a: string, b: string): boolean {
  const wa = a.split(' ');
  const wb = b.split(' ');
  if (wa.length !== wb.length) return a[0] === b[0];
  return wa.every((w, i) => w[0] === wb[i][0]);
}

export function checkAnswer(input: string, q: Answerable): boolean {
  const n = norm(input);
  if (!n) return false;
  const nk = n.replace(/ /g, '');
  return [q.a, ...(q.alt || [])].some((x) => {
    const c = norm(x);
    const ck = c.replace(/ /g, '');
    if (!ck) return false;
    if (nk === ck) return true;
    // numbers must match exactly: "125 conch street" is not "124 conch street"
    if (digits(ck) && digits(nk) !== digits(ck)) return false;
    const numeric = /^\d+$/.test(ck);
    const tol = numeric || ck.length <= 6 ? 0 : ck.length <= 9 ? 1 : 2;
    if (tol && sameStarts(n, c) && lev(nk, ck) <= tol) return true;
    // the accepted answer appears as whole words inside what was typed
    return (ck.length >= 4 || numeric) && (' ' + n + ' ').includes(' ' + c + ' ');
  });
}

/** A wrong answer that was nearly right, so the host can say "so close". */
export function isClose(input: string, q: Answerable): boolean {
  const nk = norm(input).replace(/ /g, '');
  if (!nk) return false;
  return [q.a, ...(q.alt || [])].some((x) => {
    const ck = norm(x).replace(/ /g, '');
    return ck.length >= 4 && lev(nk, ck) <= Math.max(2, Math.round(ck.length * 0.3));
  });
}

/** The shape of the answer: a blank for every letter and the word lengths, e.g. "_ _ _ _   _ _ _ _ _ _  (4, 6)". */
export function hintOf(answer: string): string {
  const words = answer
    .replace(/^the /i, '')
    .split(/\s+/)
    .map((w) => w.replace(/[^\p{L}\p{N}'-]/gu, ''))
    .filter((w) => /[\p{L}\p{N}]/u.test(w));
  const blanks = words.map((w) => [...w].map((c) => (/[\p{L}\p{N}]/u.test(c) ? '_' : c)).join(' ')).join('   ');
  const sizes = words.map((w) => [...w].filter((c) => /[\p{L}\p{N}]/u.test(c)).length).join(', ');
  return `${blanks}  (${sizes})`;
}

function similarity(a: string, b: string): number {
  const ka = a.replace(/ /g, '');
  const kb = b.replace(/ /g, '');
  if (!ka || !kb) return 0;
  return 1 - lev(ka, kb) / Math.max(ka.length, kb.length);
}

const LETTER_WORDS: Record<string, number> = {
  a: 0, ay: 0, eh: 0,
  b: 1, be: 1, bee: 1,
  c: 2, see: 2, sea: 2, si: 2,
  d: 3, dee: 3, de: 3,
};
const NUMBER_WORDS: Record<string, number> = { '1': 0, one: 0, '2': 1, two: 1, too: 1, '3': 2, three: 2, '4': 3, four: 3, for: 3 };
const FILLER = new Set(['option', 'letter', 'answer', 'its', 'it', 'is', 'i', 'say', 'pick', 'choose', 'number', 'go', 'with', 'think', 'final']);

/**
 * Works out which multiple-choice option someone said.
 * `heard` holds the speech engine's guesses, best first. Returns the option index, or -1.
 * Only options still on screen should be passed (after a 50:50, pass the remaining ones).
 */
export function matchSpokenOption(heard: string[], options: string[]): number {
  // 1. They said the answer itself.
  for (const h of heard) {
    const hits = options.map((o, i) => (checkAnswer(h, { a: o }) ? i : -1)).filter((i) => i >= 0);
    if (hits.length === 1) return hits[0];
  }
  // 2. They said a letter ("B", "option C") or a number ("two").
  for (const h of heard) {
    const words = h.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const rest = words.filter((w) => !FILLER.has(w));
    if (rest.length === 1 && rest[0] in LETTER_WORDS && LETTER_WORDS[rest[0]] < options.length) return LETTER_WORDS[rest[0]];
    if (rest.length === 1 && rest[0] in NUMBER_WORDS && NUMBER_WORDS[rest[0]] < options.length) return NUMBER_WORDS[rest[0]];
  }
  // 3. Closest sounding option.
  let best = -1;
  let bestScore = 0;
  for (const h of heard) {
    const nh = norm(h);
    options.forEach((o, i) => {
      const s = similarity(nh, norm(o));
      if (s > bestScore) {
        bestScore = s;
        best = i;
      }
    });
  }
  return bestScore >= 0.62 ? best : -1;
}
