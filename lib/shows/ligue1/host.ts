import { footballHost } from '../footballhost';

// Kix: an original little football boot who hosts the Ligue 1 quiz.
export const KIX = footballHost({
  name: "Kix",
  avatar: "kix",
  voice: "af_nova",
  comp: "Ligue 1",
  hello: ["Bonjour! French football is on.", "Bon après-midi! From Paris to Marseille, let's play.", "Bonsoir! Le Classique is calling."],
  win: ["Champion de France! Magnifique."],
});
