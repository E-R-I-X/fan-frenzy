// Every quiz's id and name, without its questions, for code that runs in the browser (profile cards,
// badges, links). Pages pass a quiz's full questions in only where they're needed, so a quiz page
// doesn't download every other quiz. tests/v17.test.ts checks this list matches lib/shows.
// When you add a quiz, add a line here too.

export interface QuizName {
  id: string;
  name: string;
  /** Its family, if it has one ("football", "barbie"). */
  family?: string;
}

export const QUIZ_LIST: QuizName[] = [
  { id: "spongebob", name: "SpongeBob SquarePants" },
  { id: "avatar", name: "Avatar: The Last Airbender" },
  { id: "attack-on-titan", name: "Attack on Titan" },
  { id: "barbie-nutcracker", name: "Barbie in the Nutcracker", family: "barbie" },
  { id: "barbie-rapunzel", name: "Barbie as Rapunzel", family: "barbie" },
  { id: "barbie-swan-lake", name: "Barbie of Swan Lake", family: "barbie" },
  { id: "barbie-princess-and-the-pauper", name: "Barbie as the Princess and the Pauper", family: "barbie" },
  { id: "barbie-fairytopia", name: "Barbie: Fairytopia", family: "barbie" },
  { id: "barbie-magic-of-pegasus", name: "Barbie and the Magic of Pegasus", family: "barbie" },
  { id: "barbie-mermaidia", name: "Barbie Fairytopia: Mermaidia", family: "barbie" },
  { id: "barbie-12-dancing-princesses", name: "Barbie in the 12 Dancing Princesses", family: "barbie" },
  { id: "barbie-magic-of-the-rainbow", name: "Barbie Fairytopia: Magic of the Rainbow", family: "barbie" },
  { id: "barbie-island-princess", name: "Barbie as the Island Princess", family: "barbie" },
  { id: "barbie-mariposa", name: "Barbie Mariposa", family: "barbie" },
  { id: "barbie-diamond-castle", name: "Barbie & the Diamond Castle", family: "barbie" },
  { id: "barbie-christmas-carol", name: "Barbie in A Christmas Carol", family: "barbie" },
  { id: "barbie-thumbelina", name: "Barbie Presents: Thumbelina", family: "barbie" },
  { id: "barbie-three-musketeers", name: "Barbie and the Three Musketeers", family: "barbie" },
  { id: "barbie-mermaid-tale", name: "Barbie in A Mermaid Tale", family: "barbie" },
  { id: "barbie-fashion-fairytale", name: "Barbie: A Fashion Fairytale", family: "barbie" },
  { id: "barbie-fairy-secret", name: "Barbie: A Fairy Secret", family: "barbie" },
  { id: "barbie-princess-charm-school", name: "Barbie: Princess Charm School", family: "barbie" },
  { id: "barbie-perfect-christmas", name: "Barbie: A Perfect Christmas", family: "barbie" },
  { id: "barbie-mermaid-tale-2", name: "Barbie in A Mermaid Tale 2", family: "barbie" },
  { id: "barbie-princess-and-the-popstar", name: "Barbie: The Princess & the Popstar", family: "barbie" },
  { id: "barbie-pink-shoes", name: "Barbie in the Pink Shoes", family: "barbie" },
  { id: "barbie-mariposa-fairy-princess", name: "Barbie: Mariposa & the Fairy Princess", family: "barbie" },
  { id: "barbie-pony-tale", name: "Barbie & Her Sisters in A Pony Tale", family: "barbie" },
  { id: "barbie-pearl-princess", name: "Barbie: The Pearl Princess", family: "barbie" },
  { id: "barbie-secret-door", name: "Barbie and the Secret Door", family: "barbie" },
  { id: "barbie-princess-power", name: "Barbie in Princess Power", family: "barbie" },
  { id: "barbie-rock-n-royals", name: "Barbie in Rock 'N Royals", family: "barbie" },
  { id: "barbie-great-puppy-adventure", name: "Barbie & Her Sisters in The Great Puppy Adventure", family: "barbie" },
  { id: "barbie-spy-squad", name: "Barbie: Spy Squad", family: "barbie" },
  { id: "barbie-star-light-adventure", name: "Barbie: Star Light Adventure", family: "barbie" },
  { id: "barbie-puppy-chase", name: "Barbie & Her Sisters in A Puppy Chase", family: "barbie" },
  { id: "barbie-video-game-hero", name: "Barbie: Video Game Hero", family: "barbie" },
  { id: "the-avengers", name: "The Avengers", family: "marvel" },
  { id: "avengers-age-of-ultron", name: "Avengers: Age of Ultron", family: "marvel" },
  { id: "avengers-infinity-war", name: "Avengers: Infinity War", family: "marvel" },
  { id: "avengers-endgame", name: "Avengers: Endgame", family: "marvel" },
  { id: "the-vampire-diaries", name: "The Vampire Diaries" },
  { id: "game-shakers", name: "Game Shakers" },
  { id: "the-thundermans", name: "The Thundermans" },
  { id: "victorious", name: "Victorious" },
  { id: "henry-danger", name: "Henry Danger" },
  { id: "miraculous", name: "Miraculous" },
  { id: "premier-league", name: "Premier League", family: "football" },
  { id: "champions-league", name: "Champions League", family: "football" },
  { id: "la-liga", name: "La Liga", family: "football" },
  { id: "serie-a", name: "Serie A", family: "football" },
  { id: "bundesliga", name: "Bundesliga", family: "football" },
  { id: "ligue-1", name: "Ligue 1", family: "football" },
  { id: "npfl", name: "NPFL", family: "football" },
  { id: "europa-league", name: "Europa League", family: "football" },
  { id: "euros", name: "Euros", family: "football" },
  { id: "world-cup", name: "World Cup", family: "football" },
];

/**
 * Names by id. Also covers ids that aren't one quiz: a family (its daily is saved under the family's id),
 * which is also where the old single Barbie quiz's saved favourites and stats now point.
 */
export const QUIZ_NAMES: Record<string, string> = {
  football: 'Football',
  barbie: 'Barbie Movies',
  ...Object.fromEntries(QUIZ_LIST.map((q) => [q.id, q.name])),
};
