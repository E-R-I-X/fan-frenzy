// Read aloud and answer by voice.
// Speaking: every host has a recorded voice. Each line of the quiz is recorded ahead of time
// (see scripts/voice and .github/workflows/voice.yml) and played back in pieces, so it sounds
// natural and starts straight away on any phone. Players' names in battles are recorded too; a name
// that isn't recorded yet is read as "Player 2" (see swapNames). Any other word without a recording
// is read by the device's own voice when it has one, or skipped.
// Listening uses the browser's speech recognition (Chrome, Edge, Safari).
import { audio } from './sfx';
import { segment, swapNames, type Piece } from './voice-keys';

type Pack = { voice: string; keys: Set<string>; max: number };
export type VoiceKind = 'recorded' | 'device' | 'none';

let packVoice = '';
let pack: Pack | null = null;
let packLoading: Promise<Pack | null> | null = null;
let packFailedAt = 0;

let token = 0;
let current: AudioBufferSourceNode | null = null;
let device: SpeechSynthesisVoice | null = null;
let deviceBroken = false;

// ---------- recorded voice ----------

/**
 * Where the recordings live. They ship with the site (public/voice) by default. To serve them from
 * somewhere else, copy the voice folders there and set NEXT_PUBLIC_VOICE_BASE to that address.
 */
export const VOICE_BASE = (process.env.NEXT_PUBLIC_VOICE_BASE || '/voice').replace(/\/+$/, '');

// packs already loaded (or loading), so mixed rounds can switch hosts without waiting
const packCache = new Map<string, Pack>();
const packFetches = new Map<string, Promise<Pack | null>>();

function fetchPack(v: string): Promise<Pack | null> {
  const have = packCache.get(v);
  if (have) return Promise.resolve(have);
  const busy = packFetches.get(v);
  if (busy) return busy;
  const p = fetch(`${VOICE_BASE}/${v}/index.json`)
    .then((r) => (r.ok ? r.json() : null))
    .then((j: { keys?: string[]; max?: number } | null) => {
      if (!j || !Array.isArray(j.keys) || !j.keys.length) throw new Error('no recordings');
      const got: Pack = { voice: v, keys: new Set(j.keys), max: j.max || 40 };
      packCache.set(v, got);
      return got;
    })
    .catch(() => null)
    .finally(() => packFetches.delete(v));
  packFetches.set(v, p);
  return p;
}

/** Chooses whose voice reads (the show's host). Call it as soon as the show is known, so the list loads early. */
export function setVoicePack(voice: string): void {
  if (voice === packVoice) return;
  packVoice = voice;
  pack = packCache.get(voice) ?? null;
  packLoading = null;
  packFailedAt = 0;
  void loadPack();
}

/** Loads the lists for other hosts too (mixed rounds switch host every question). */
export function preloadVoicePacks(voices: string[]): void {
  if (typeof window === 'undefined') return;
  voices.forEach((v) => void fetchPack(v));
}

function loadPack(): Promise<Pack | null> {
  if (typeof window === 'undefined' || !packVoice) return Promise.resolve(null);
  if (pack) return Promise.resolve(pack);
  if (packLoading) return packLoading;
  if (packFailedAt && Date.now() - packFailedAt < 60000) return Promise.resolve(null);
  const v = packVoice;
  packLoading = fetchPack(v).then((p) => {
    if (v !== packVoice) return p;
    if (p) pack = p;
    else {
      packFailedAt = Date.now();
      packLoading = null;
    }
    return p;
  });
  return packLoading;
}

function within<T>(p: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([p, new Promise<T>((r) => setTimeout(() => r(fallback), ms))]);
}

// Recordings are small MP3s; keep the most recent few hundred in memory (still compressed).
const clips = new Map<string, Promise<ArrayBuffer | null>>();

function fetchClip(voice: string, key: string): Promise<ArrayBuffer | null> {
  const url = `${VOICE_BASE}/${voice}/${key}.mp3`;
  const hit = clips.get(url);
  if (hit) {
    clips.delete(url);
    clips.set(url, hit);
    return hit;
  }
  const p = fetch(url)
    .then((r) => (r.ok ? r.arrayBuffer() : null))
    .catch(() => null)
    .then((b) => {
      if (!b) clips.delete(url);
      return b;
    });
  clips.set(url, p);
  if (clips.size > 400) clips.delete(clips.keys().next().value as string);
  return p;
}

function decode(c: AudioContext, bytes: ArrayBuffer): Promise<AudioBuffer | null> {
  return new Promise((resolve) => {
    try {
      const r = c.decodeAudioData(bytes.slice(0), (b) => resolve(b), () => resolve(null));
      if (r && typeof r.catch === 'function') r.catch(() => resolve(null));
    } catch {
      resolve(null);
    }
  });
}

function playBuffer(c: AudioContext, b: AudioBuffer, tok: number): Promise<void> {
  return new Promise((resolve) => {
    if (tok !== token) return resolve();
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      clearTimeout(guard);
      if (current === src) current = null;
      resolve();
    };
    const src = c.createBufferSource();
    src.buffer = b;
    src.connect(c.destination);
    src.onended = end;
    // if the phone blocks audio, don't hang the quiz
    const guard = setTimeout(end, (b.duration + 1.5) * 1000);
    current = src;
    try {
      src.start();
    } catch {
      end();
    }
  });
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function playPieces(pieces: Piece[], voice: string, c: AudioContext, tok: number): Promise<void> {
  // fetch and decode everything at once, then play in order
  const loads = pieces.map((p) =>
    'key' in p ? fetchClip(voice, p.key).then((b) => (b ? decode(c, b) : null)) : Promise.resolve(null),
  );
  for (let i = 0; i < pieces.length; i++) {
    if (tok !== token) return;
    const p = pieces[i];
    if ('key' in p) {
      const b = await loads[i];
      if (tok !== token) return;
      if (b) {
        await playBuffer(c, b, tok);
        if (i < pieces.length - 1) await wait(p.pause ? 200 : 70);
      }
    } else if (deviceUsable()) {
      await speakDevice(p.text, tok);
    }
  }
}

/** Downloads the recordings for lines that are about to be read, so they start instantly. */
export function preloadSpeech(texts: string[]): void {
  if (typeof window === 'undefined') return;
  void loadPack().then((p) => {
    if (!p) return;
    for (const t of texts) for (const piece of segment(t, (k) => p.keys.has(k), p.max)) if ('key' in piece) void fetchClip(p.voice, piece.key);
  });
}

// ---------- the device's own voice (only for words with no recording) ----------

const hasDevice = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

function pickDeviceVoice() {
  try {
    const vs = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
    device =
      vs.find((v) => /natural|neural|online|enhanced|premium/i.test(v.name)) ||
      vs.find((v) => /google|samantha|daniel|aria|jenny/i.test(v.name)) ||
      vs.find((v) => /^en[-_]US/i.test(v.lang)) ||
      vs[0] ||
      null;
  } catch {
    device = null;
  }
}

if (hasDevice()) {
  pickDeviceVoice();
  try {
    window.speechSynthesis.addEventListener('voiceschanged', pickDeviceVoice);
  } catch {
    /* old browsers */
  }
}

function deviceUsable(): boolean {
  return hasDevice() && !deviceBroken;
}

function speakDevice(text: string, tok: number): Promise<void> {
  return new Promise((resolve) => {
    if (tok !== token || !deviceUsable()) return resolve();
    let done = false;
    let started = false;
    const end = () => {
      if (done) return;
      done = true;
      clearTimeout(noStart);
      clearTimeout(guard);
      resolve();
    };
    // some in-app browsers pretend to have a voice but never speak
    const noStart = setTimeout(() => {
      if (!started) {
        deviceBroken = true;
        try {
          window.speechSynthesis.cancel();
        } catch {
          /* ignore */
        }
        end();
      }
    }, 2500);
    const guard = setTimeout(end, 4000 + text.split(/\s+/).length * 600);
    try {
      const u = new SpeechSynthesisUtterance(text);
      if (device) {
        u.voice = device;
        u.lang = device.lang;
      } else u.lang = 'en-US';
      u.rate = 1.08;
      u.onstart = () => {
        started = true;
      };
      u.onend = end;
      u.onerror = (e) => {
        if (!started && e.error !== 'interrupted' && e.error !== 'canceled') deviceBroken = true;
        end();
      };
      const synth = window.speechSynthesis;
      synth.cancel();
      try {
        synth.resume();
      } catch {
        /* ignore */
      }
      synth.speak(u);
    } catch {
      deviceBroken = true;
      end();
    }
  });
}

// ---------- public ----------

function stopAudio() {
  if (hasDevice()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
  }
  if (current) {
    const s = current;
    current = null;
    try {
      s.stop();
    } catch {
      /* already stopped */
    }
  }
}

/** Which voice will read: the host's recordings, the device's own voice, or none. */
export async function voiceKind(): Promise<VoiceKind> {
  if (await within(loadPack(), 4000, null)) return 'recorded';
  return deviceUsable() ? 'device' : 'none';
}

export interface SayOptions {
  /** Battle players in joining order, so unrecorded names can be read as "Player 1", "Player 2"... */
  names?: string[];
}

/** Speaks text; `done` runs once it has finished, been stopped, or failed. */
export function say(text: string, done?: () => void, opts: SayOptions = {}): void {
  if (typeof window === 'undefined') return;
  const tok = ++token;
  stopAudio();
  // wake the sound system now, while we may still be inside the tap that asked for speech (phones require this)
  audio();
  let fired = false;
  const finish = () => {
    if (fired) return;
    fired = true;
    done?.();
  };
  void (async () => {
    try {
      const p = await within(loadPack(), 2500, null);
      if (tok !== token) return;
      const c = p ? audio() : null;
      if (p && c) {
        const has = (k: string) => p.keys.has(k);
        const spoken = opts.names?.length ? swapNames(text, opts.names, has, p.max) : text;
        const pieces = segment(spoken, has, p.max);
        if (pieces.some((x) => 'key' in x)) {
          await playPieces(pieces, p.voice, c, tok);
          return;
        }
      }
      if (deviceUsable()) await speakDevice(text, tok);
    } catch {
      /* never let speech break the game */
    } finally {
      finish();
    }
  })();
}

/** Stops anything being spoken. */
export function hush(): void {
  token++;
  stopAudio();
}

// ---------- listening ----------

interface RecognitionAlt {
  transcript: string;
}
interface RecognitionResult {
  isFinal: boolean;
  length: number;
  [i: number]: RecognitionAlt;
}
interface RecognitionEvent {
  results: { length: number; [i: number]: RecognitionResult };
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function canListen(): boolean {
  return recognitionCtor() !== null;
}

export interface ListenHandlers {
  onHeard: (alternatives: string[], final: boolean) => void;
  onEnd: () => void;
  onError?: (code: string) => void;
}

/** Starts listening for one answer. Returns a function that stops listening. */
export function listen(h: ListenHandlers): () => void {
  const R = recognitionCtor();
  if (!R) {
    h.onError?.('unsupported');
    h.onEnd();
    return () => {};
  }
  hush();
  const r = new R();
  r.lang = 'en-US';
  r.interimResults = true;
  r.maxAlternatives = 4;
  r.continuous = false;
  r.onresult = (e) => {
    const res = e.results[e.results.length - 1];
    const alts: string[] = [];
    for (let i = 0; i < res.length; i++) alts.push(res[i].transcript.trim());
    h.onHeard(alts.filter(Boolean), res.isFinal);
  };
  r.onerror = (e) => h.onError?.(e.error);
  r.onend = () => h.onEnd();
  try {
    r.start();
  } catch {
    h.onEnd();
  }
  return () => {
    try {
      r.abort();
    } catch {
      /* already stopped */
    }
  };
}
