// Shared by the app and the recording script (scripts/voice): how a line of text becomes the name of its recording.
// Every recording is named after its words, lower-cased with punctuation dropped, so "Correct!" and "correct" share one file.
// A spoken sentence is matched against the recordings piece by piece (see `segment`), which lets one recording of
// "Is it" or of an answer be reused in many sentences.

/** A short, stable name for a run of words (53-bit hash, base 36). */
export function hashWords(words: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < words.length; i++) {
    const ch = words.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

/** Splits text into lower-case words, noting which words end a sentence (for a slightly longer pause). */
export function tokens(text: string): { words: string[]; stops: boolean[] } {
  const words: string[] = [];
  const stops: boolean[] = [];
  for (const raw of text.replace(/&/g, ' and ').split(/\s+/)) {
    const clean = raw
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
    if (clean) {
      for (const w of clean.split(' ')) {
        words.push(w);
        stops.push(false);
      }
    }
    if (stops.length && /[.?!:;]["')\]]*$/.test(raw)) stops[stops.length - 1] = true;
  }
  return { words, stops };
}

/** The recording name for a whole line of text. */
export function keyOf(text: string): string {
  return hashWords(tokens(text).words.join(' '));
}

/** How a question is read out. "Is it" and "or" are recorded once and reused (see scripts/voice/lines.ts). */
export function spokenQuestion(q: { q: string }, opts: string[], mode: 'mcq' | 'type'): string {
  if (mode !== 'mcq') return q.q;
  return `${q.q} Is it ${opts.slice(0, -1).join(', ')}, or ${opts[opts.length - 1]}?`;
}

export type Piece = { key: string; pause: boolean } | { text: string };

/**
 * Splits text into as few recorded pieces as possible. Words with no recording (like a player's name)
 * come back as plain text, so they can be read by the device's own voice or skipped.
 */
export function segment(text: string, has: (key: string) => boolean, maxWords: number): Piece[] {
  const { words, stops } = tokens(text);
  const n = words.length;
  const cost = new Array<number>(n + 1).fill(0);
  const next = new Array<number>(n + 1).fill(n);
  const key = new Array<string>(n + 1).fill('');
  for (let i = n - 1; i >= 0; i--) {
    // an unrecorded word is allowed, but costs far more than any recording
    cost[i] = 100 + cost[i + 1];
    next[i] = i + 1;
    key[i] = '';
    let run = '';
    for (let j = i + 1; j <= Math.min(n, i + maxWords); j++) {
      run = j === i + 1 ? words[i] : `${run} ${words[j - 1]}`;
      const k = hashWords(run);
      // "<=" prefers the longer recording when two splits use the same number of pieces
      if (1 + cost[j] <= cost[i] && has(k)) {
        cost[i] = 1 + cost[j];
        next[i] = j;
        key[i] = k;
      }
    }
  }
  const out: Piece[] = [];
  for (let i = 0; i < n; i = next[i]) {
    if (key[i]) out.push({ key: key[i], pause: stops[next[i] - 1] });
    else {
      const last = out[out.length - 1];
      if (last && 'text' in last) last.text += ` ${words[i]}`;
      else out.push({ text: words[i] });
    }
  }
  return out;
}

/** Escapes text for use inside a regular expression. */
const escapeRe = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Finds a whole word or phrase (not part of a longer word), ignoring case. Works with accented letters. */
export function wordPattern(phrase: string, flags = 'gi'): RegExp {
  const p = escapeRe(phrase);
  try {
    return new RegExp(`(?<![\\p{L}\\p{N}])${p}(?![\\p{L}\\p{N}])`, `${flags}u`);
  } catch {
    // very old browsers without lookbehind
    return new RegExp(`\\b${p}\\b`, flags);
  }
}

/**
 * In battles, a player's name may not have a recording yet. Rather than mixing in a different voice,
 * the host says "Player 2" (recorded in every voice) until GitHub has recorded the name.
 * `names` is the battle's player list in joining order.
 */
export function swapNames(text: string, names: string[], has: (key: string) => boolean, maxWords: number): string {
  let out = text;
  names.forEach((raw, i) => {
    const name = raw.trim();
    if (!name) return;
    const words = tokens(name).words;
    const recorded = words.length > 0 && segment(name, has, maxWords).every((p) => 'key' in p);
    if (!recorded) out = out.replace(wordPattern(name), i < PLAYER_SLOTS ? `Player ${i + 1}` : 'Someone');
  });
  return out;
}

/** How many "Player N" stand-ins are recorded. */
export const PLAYER_SLOTS = 12;
