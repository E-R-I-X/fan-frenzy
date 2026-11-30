import { footballHost } from '../footballhost';

// Kix: an original little football boot who hosts the Europe's Top Leagues quiz.
export const KIX = footballHost({
  name: "Kix",
  avatar: "kix",
  voice: "af_nova",
  comp: "Europe's top leagues",
  hello: ["Buenos días! From Madrid to Munich, let's play.", "Afternoon! Four leagues, a hundred years of champions.", "Good evening! Time for some calcio, fútbol and Fußball."],
  win: ["A true legend of European football!"],
});
