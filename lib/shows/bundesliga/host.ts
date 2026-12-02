import { footballHost } from '../footballhost';

// Kix: an original little football boot who hosts the Bundesliga quiz.
export const KIX = footballHost({
  name: "Kix",
  avatar: "kix",
  voice: "af_nova",
  comp: "the Bundesliga",
  hello: ["Guten Morgen! German football is on.", "Guten Tag! From Munich to Dortmund, let's play.", "Guten Abend! The Yellow Wall is singing."],
  win: ["Meister! The champions of Germany."],
});
