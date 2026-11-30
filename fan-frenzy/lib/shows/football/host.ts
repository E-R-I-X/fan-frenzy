import { footballHost } from '../footballhost';

// Bola: an original, cheerful football who hosts the Football Knowledge quiz.
export const BOLA = footballHost({
  name: "Bola",
  avatar: "bola",
  voice: "am_michael",
  comp: "football",
  hello: ["Good morning! The whole world plays this game.", "Afternoon! From Lagos to Lisbon, everyone loves football.", "Evening! World Cups, legends and the rules. Let's play."],
  win: ["World class! A true football genius."],
});
