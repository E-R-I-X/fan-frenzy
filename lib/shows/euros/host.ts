import { footballHost } from '../footballhost';

// Bola: an original, cheerful football who hosts the Euros quiz.
export const BOLA = footballHost({
  name: "Bola",
  avatar: "bola",
  voice: "am_michael",
  comp: "the Euros",
  hello: ["Good morning! Europe's nations are lining up.", "Afternoon! Anthems ready? Let's play.", "Evening! Summer tournament football, my favourite."],
  win: ["Champions of Europe! A golden summer."],
});
