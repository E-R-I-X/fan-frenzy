// Read aloud and answer by voice.
// Speaking uses the device's own voice (Web Speech API). Where a browser has none
// (some in-app browsers), a tiny retro speech synthesiser (SAM) is loaded instead.
// Listening uses the browser's speech recognition (Chrome, Edge, Safari).
import { audio } from './sfx';

const SAM_URL = 'https://cdn.jsdelivr.net/npm/sam-js@0.3.1/dist/samjs.js';

type SamInstance = { buf32?: (t: string) => Float32Array | false; buf8?: (t: string) => Uint8Array | false };
type SamCtor = new (opts: Record<string, number>) => SamInstance;

let voice: SpeechSynthesisVoice | null = null;
let nativeBroken = false;
let token = 0;
let current: AudioBufferSourceNode | null = null;
let samLoading: Promise<void> | null = null;

const hasNative = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

function pickVoice() {
  try {
    const vs = window.speechSynthesis.getVoices();
    voice =
      vs.find((v) => /^en[-_](US|GB)/i.test(v.lang) && /natural|google|samantha|daniel|aria|jenny/i.test(v.name)) ||
      vs.find((v) => /^en[-_]US/i.test(v.lang)) ||
      vs.find((v) => /^en/i.test(v.lang)) ||
      null;
  } catch {
    voice = null;
  }
}

if (hasNative()) {
  pickVoice();
  try {
    window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
  } catch {
    /* old browsers */
  }
}

export function usesDeviceVoice(): boolean {
  if (!hasNative() || nativeBroken) return false;
  if (voice) return true;
  try {
    return window.speechSynthesis.getVoices().length > 0;
  } catch {
    return false;
  }
}

function loadSam(): Promise<void> {
  if (samLoading) return samLoading;
  samLoading = new Promise<void>((resolve, reject) => {
    if ((window as unknown as { SamJs?: SamCtor }).SamJs) return resolve();
    const s = document.createElement('script');
    s.src = SAM_URL;
    s.async = true;
    s.onload = () => ((window as unknown as { SamJs?: SamCtor }).SamJs ? resolve() : reject(new Error('SAM missing')));
    s.onerror = () => reject(new Error('SAM failed to load'));
    document.head.appendChild(s);
  }).catch((e) => {
    samLoading = null;
    throw e;
  });
  return samLoading;
}

function samChunks(text: string): string[] {
  const clean = text
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^A-Za-z0-9 .,?!-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const out: string[] = [];
  for (let c of clean.match(/[^.?!,]+[.?!,]?/g) || []) {
    c = c.trim();
    while (c.length > 110) {
      let k = c.lastIndexOf(' ', 110);
      if (k < 20) k = 110;
      out.push(c.slice(0, k));
      c = c.slice(k).trim();
    }
    if (c) out.push(c);
  }
  return out;
}

function stopAudio() {
  if (hasNative()) {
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
      s.onended = null;
      s.stop();
    } catch {
      /* already stopped */
    }
  }
}

function samSay(text: string, finish: () => void, tok: number) {
  loadSam()
    .then(() => {
      if (tok !== token) return;
      const c = audio();
      const Sam = (window as unknown as { SamJs?: SamCtor }).SamJs;
      if (!c || !Sam) return finish();
      const sam = new Sam({ speed: 72, pitch: 64, mouth: 128, throat: 128 });
      const bufs: Float32Array[] = [];
      for (const part of samChunks(text)) {
        try {
          let b: Float32Array | null = null;
          const f = sam.buf32 ? sam.buf32(part) : false;
          if (f) b = f;
          else if (sam.buf8) {
            const u = sam.buf8(part);
            if (u) {
              b = new Float32Array(u.length);
              for (let i = 0; i < u.length; i++) b[i] = (u[i] - 128) / 128;
            }
          }
          if (b && b.length) bufs.push(b);
        } catch {
          /* skip words SAM can't say */
        }
      }
      if (!bufs.length) return finish();
      const gap = 2600;
      const len = bufs.reduce((n, b) => n + b.length + gap, 0);
      const buffer = c.createBuffer(1, len, 22050);
      const ch = buffer.getChannelData(0);
      let o = 0;
      for (const b of bufs) {
        ch.set(b, o);
        o += b.length + gap;
      }
      const src = c.createBufferSource();
      src.buffer = buffer;
      src.connect(c.destination);
      src.onended = () => {
        if (current === src) current = null;
        finish();
      };
      current = src;
      src.start();
    })
    .catch(() => finish());
}

/** Speaks text; `done` runs when it finishes (or after a safety timeout). */
export function say(text: string, done?: () => void): void {
  if (typeof window === 'undefined') return;
  const tok = ++token;
  let fired = false;
  const finish = () => {
    if (fired) return;
    fired = true;
    clearTimeout(guard);
    done?.();
  };
  stopAudio();
  const guard = setTimeout(finish, Math.min(30000, 3500 + text.split(/\s+/).length * 550));
  if (!usesDeviceVoice()) return samSay(text, finish, tok);
  try {
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice ? voice.lang : 'en-US';
    u.rate = 1.02;
    u.pitch = 1.05;
    let started = false;
    u.onstart = () => {
      started = true;
    };
    u.onend = finish;
    u.onerror = (e) => {
      if (!started && tok === token && e.error !== 'interrupted' && e.error !== 'canceled') {
        nativeBroken = true;
        samSay(text, finish, tok);
      } else finish();
    };
    const synth = window.speechSynthesis;
    const busy = synth.speaking || synth.pending;
    synth.cancel();
    try {
      synth.resume();
    } catch {
      /* ignore */
    }
    if (busy) setTimeout(() => tok === token && synth.speak(u), 80);
    else synth.speak(u);
  } catch {
    nativeBroken = true;
    samSay(text, finish, tok);
  }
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
