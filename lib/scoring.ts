import type { Difficulty, Mode } from './types';

export const MODES: Record<Mode, { time: number; base: number; label: string; blurb: string }> = {
  mcq: { time: 15, base: 100, label: 'Multiple choice', blurb: 'Pick from four · 15 seconds each' },
  type: { time: 25, base: 150, label: 'Straight answer', blurb: 'Type or say it · 25 seconds · 1.5× points' },
};

/** Questions per round at each difficulty: 4 easy, 3 tricky, 3 expert. */
export const PER_ROUND: [number, number, number] = [4, 3, 3];
export const ROUND_SIZE = PER_ROUND[0] + PER_ROUND[1] + PER_ROUND[2];
export const DIFFICULTY_NAMES = ['Easy', 'Tricky', 'Expert'] as const;

export function multiplier(streak: number): number {
  return streak >= 5 ? 2 : streak >= 3 ? 1.5 : 1;
}

/** Points for a right answer: base for the difficulty, up to double for speed, times the streak bonus. */
export function points(mode: Mode, d: Difficulty, secsLeft: number, total: number, streak: number, halved: boolean): number {
  const base = MODES[mode].base * (1 + (d - 1) * 0.25);
  const speed = base * Math.max(0, Math.min(secsLeft, total)) / total;
  return Math.round(((base + speed) * multiplier(streak) * (halved ? 0.5 : 1)) / 5) * 5;
}

/** 0 is the best rank. */
export function rankIndex(correct: number, total: number): 0 | 1 | 2 | 3 {
  const r = total ? correct / total : 0;
  return r >= 0.9 ? 0 : r >= 0.7 ? 1 : r >= 0.4 ? 2 : 3;
}

/** Battle points: 100 for a right answer, up to 100 more for speed, 50 extra for the fastest right answer. */
export function battlePoints(ms: number, durationMs: number, fastest: boolean): number {
  const speed = Math.round(100 * Math.max(0, 1 - ms / durationMs));
  return 100 + speed + (fastest ? 50 : 0);
}
