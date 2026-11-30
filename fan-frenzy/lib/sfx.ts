// Sound effects made with the Web Audio API (no audio files).
import { getSettings } from './settings';

let ctx: AudioContext | null = null;

export function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!ctx && AC) ctx = new AC();
    if (ctx && ctx.state === 'suspended') void ctx.resume();
  } catch {
    return null;
  }
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType, vol: number, delay = 0) {
  if (getSettings().muted) return;
  const c = audio();
  if (!c) return;
  try {
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  } catch {
    /* ignore */
  }
}

export const sfx = {
  ok: () => [660, 880, 1320].forEach((f, i) => tone(f, 0.18, 'triangle', 0.09, i * 0.07)),
  bad: () => {
    tone(220, 0.25, 'sawtooth', 0.05);
    tone(150, 0.32, 'sawtooth', 0.05, 0.12);
  },
  tick: () => tone(1150, 0.05, 'square', 0.025),
  go: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.2, 'triangle', 0.08, i * 0.09)),
  lock: () => tone(520, 0.08, 'triangle', 0.06),
  lifeline: () => [392, 523].forEach((f, i) => tone(f, 0.14, 'sine', 0.08, i * 0.08)),
  fanfare: () => [523, 659, 784, 659, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.08, i * 0.12)),
};
