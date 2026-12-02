import { footballHost } from '../footballhost';

// Kix: an original little football boot who hosts the Serie A quiz.
export const KIX = footballHost({
  name: "Kix",
  avatar: "kix",
  voice: "af_nova",
  comp: "Serie A",
  hello: ["Buongiorno! Italian football awaits.", "Buon pomeriggio! Calcio time.", "Buonasera! Under the lights in Italy."],
  win: ["Scudetto! Bravissimo."],
});
