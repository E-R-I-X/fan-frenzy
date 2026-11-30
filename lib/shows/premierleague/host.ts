import { footballHost } from '../footballhost';

// Pip: an original little referee whistle who hosts the Premier League quiz.
export const PIP = footballHost({
  name: "Pip",
  avatar: "pip",
  voice: "bm_fable",
  comp: "the Premier League",
  hello: ["Morning! The referee is here, and that's me.", "Afternoon! Twenty clubs, one title. Let's go.", "Evening! Proper English football tonight."],
  win: ["Champions of England! Take a bow."],
});
