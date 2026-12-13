// Every quiz's id and name, without its questions, for code that runs in the browser (profile cards,
// badges, links). Pages pass a quiz's full questions in only where they're needed, so a quiz page
// doesn't download every other quiz. tests/v17.test.ts checks this list matches lib/shows.
// When you add a quiz, add a line here too.

export interface QuizName {
  id: string;
  name: string;
}

export const QUIZ_LIST: QuizName[] = [
  { id: "spongebob", name: "SpongeBob SquarePants" },
  { id: "avatar", name: "Avatar: The Last Airbender" },
  { id: "attack-on-titan", name: "Attack on Titan" },
  { id: "barbie", name: "Barbie Movies" },
  { id: "the-vampire-diaries", name: "The Vampire Diaries" },
  { id: "game-shakers", name: "Game Shakers" },
  { id: "the-thundermans", name: "The Thundermans" },
  { id: "victorious", name: "Victorious" },
  { id: "henry-danger", name: "Henry Danger" },
  { id: "miraculous", name: "Miraculous" },
  { id: "premier-league", name: "Premier League" },
  { id: "champions-league", name: "Champions League" },
  { id: "la-liga", name: "La Liga" },
  { id: "serie-a", name: "Serie A" },
  { id: "bundesliga", name: "Bundesliga" },
  { id: "ligue-1", name: "Ligue 1" },
  { id: "npfl", name: "NPFL" },
  { id: "europa-league", name: "Europa League" },
  { id: "euros", name: "Euros" },
  { id: "world-cup", name: "World Cup" },
];

export const QUIZ_NAMES: Record<string, string> = Object.fromEntries(QUIZ_LIST.map((q) => [q.id, q.name]));
