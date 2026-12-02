import { footballHost } from '../footballhost';

// Bola: an original, cheerful football who hosts the NPFL quiz.
export const BOLA = footballHost({
  name: "Bola",
  avatar: "bola",
  voice: "am_michael",
  comp: "the NPFL",
  hello: ["Good morning! Nigerian football, here we go.", "Afternoon! From Aba to Kano, the NPFL is on.", "Good evening! Matchday in Naija."],
  win: ["Champions of Nigeria! Oya, celebrate!"],
});
