import { footballHost } from '../footballhost';

// Bola: an original, cheerful football who hosts the World Cup quiz.
export const BOLA = footballHost({
  name: "Bola",
  avatar: "bola",
  voice: "am_michael",
  comp: "the World Cup",
  hello: ["Good morning! The whole world is watching.", "Afternoon! From Lagos to Lisbon, everyone loves the World Cup.", "Evening! The biggest show on earth. Let's play."],
  win: ["World champion! A true football genius."],
});
