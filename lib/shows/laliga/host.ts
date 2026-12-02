import { footballHost } from '../footballhost';

// Kix: an original little football boot who hosts the La Liga quiz.
export const KIX = footballHost({
  name: "Kix",
  avatar: "kix",
  voice: "af_nova",
  comp: "La Liga",
  hello: ["Buenos días! Spanish football is on.", "Buenas tardes! From the Bernabéu to the Camp Nou, let's play.", "Buenas noches! Clásico time."],
  win: ["Campeón! The king of Spain."],
});
