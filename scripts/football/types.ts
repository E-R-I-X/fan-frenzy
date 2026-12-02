import type { Difficulty } from '../../lib/types';

/** Marks a person: their surname is accepted too ("Didier Drogba" → "drogba"). */
export const P = ['@person'];

/**
 * One hand-written question:
 * [difficulty 1–3, question, answer, three wrong choices, picture, other accepted answers (or P), multiple choice only?]
 */
export type Hand = [Difficulty, string, string, string[], string, string[]?, boolean?];
