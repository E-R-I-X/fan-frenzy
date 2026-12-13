// Families of quizzes (the football competitions, the Barbie movies): what the home page's folder
// ticket says, the family page's words and sections, and each quiz's back link. Nothing here loads
// questions, so the home page and quiz pages can use it freely. The quizzes themselves are in lib/shows.
import type { Group } from './shows';
import type { ThemeId } from './types';

export interface FamilySection {
  title: string;
  ids: string[];
}

export interface FamilyInfo {
  /** The family's id: its page is /<id>, and its daily challenge and leaderboard use this id. */
  id: string;
  /** On the folder ticket and the family page's heading. */
  name: string;
  /** In a sentence: "today's football daily", "today's Barbie daily". */
  word: string;
  /** The back link on each member quiz. */
  back: string;
  /** The folder ticket's small line. */
  blurb: string;
  theme: ThemeId;
  group: Group;
  intro: string;
  /** "10 questions, one try, ___" under the family daily. */
  dailyFrom: string;
  /** The family page in groups, when it has a lot of quizzes (otherwise one plain list). */
  sections?: FamilySection[];
  /** A short name and a picture for each quiz on the family page (otherwise its full name and kind). */
  cards?: Record<string, { short: string; note: string; icon: string }>;
  foot: string;
  /** Page title and description for search engines. */
  seoTitle: string;
  seoDescription: string;
}

const BARBIE_CARDS: Record<string, { short: string; note: string; icon: string }> = {
  'barbie-nutcracker': { short: 'The Nutcracker', note: '2001', icon: 'snowflake' },
  'barbie-rapunzel': { short: 'Rapunzel', note: '2002', icon: 'brush' },
  'barbie-swan-lake': { short: 'Swan Lake', note: '2003', icon: 'swan' },
  'barbie-princess-and-the-pauper': { short: 'The Princess and the Pauper', note: '2004', icon: 'mirror' },
  'barbie-fairytopia': { short: 'Fairytopia', note: '2005', icon: 'flower' },
  'barbie-magic-of-pegasus': { short: 'Magic of Pegasus', note: '2005', icon: 'unicorn' },
  'barbie-mermaidia': { short: 'Mermaidia', note: '2006', icon: 'bubbles' },
  'barbie-12-dancing-princesses': { short: '12 Dancing Princesses', note: '2006', icon: 'slipper' },
  'barbie-magic-of-the-rainbow': { short: 'Magic of the Rainbow', note: '2007', icon: 'cloud' },
  'barbie-island-princess': { short: 'The Island Princess', note: '2007', icon: 'ship' },
  'barbie-mariposa': { short: 'Mariposa', note: '2008', icon: 'butterfly' },
  'barbie-diamond-castle': { short: 'The Diamond Castle', note: '2008', icon: 'gem' },
  'barbie-christmas-carol': { short: 'A Christmas Carol', note: '2008', icon: 'candle' },
  'barbie-thumbelina': { short: 'Thumbelina', note: '2009', icon: 'sprig' },
  'barbie-three-musketeers': { short: 'The Three Musketeers', note: '2009', icon: 'sword' },
  'barbie-mermaid-tale': { short: 'A Mermaid Tale', note: '2010', icon: 'tail' },
  'barbie-fashion-fairytale': { short: 'A Fashion Fairytale', note: '2010', icon: 'dress' },
  'barbie-fairy-secret': { short: 'A Fairy Secret', note: '2011', icon: 'wand' },
  'barbie-princess-charm-school': { short: 'Princess Charm School', note: '2011', icon: 'crown' },
  'barbie-perfect-christmas': { short: 'A Perfect Christmas', note: '2011', icon: 'plane' },
  'barbie-mermaid-tale-2': { short: 'A Mermaid Tale 2', note: '2012', icon: 'shell' },
  'barbie-princess-and-the-popstar': { short: 'The Princess & the Popstar', note: '2012', icon: 'mic' },
  'barbie-pink-shoes': { short: 'The Pink Shoes', note: '2013', icon: 'heart' },
  'barbie-mariposa-fairy-princess': { short: 'Mariposa & the Fairy Princess', note: '2013', icon: 'scroll' },
  'barbie-pony-tale': { short: 'A Pony Tale', note: '2013', icon: 'horse' },
  'barbie-pearl-princess': { short: 'The Pearl Princess', note: '2014', icon: 'wave' },
  'barbie-secret-door': { short: 'The Secret Door', note: '2014', icon: 'key' },
  'barbie-princess-power': { short: 'Princess Power', note: '2015', icon: 'bolt' },
  'barbie-rock-n-royals': { short: "Rock 'N Royals", note: '2015', icon: 'note' },
  'barbie-great-puppy-adventure': { short: 'The Great Puppy Adventure', note: '2015', icon: 'map' },
  'barbie-spy-squad': { short: 'Spy Squad', note: '2016', icon: 'mask' },
  'barbie-star-light-adventure': { short: 'Star Light Adventure', note: '2016', icon: 'star' },
  'barbie-puppy-chase': { short: 'A Puppy Chase', note: '2016', icon: 'paw' },
  'barbie-video-game-hero': { short: 'Video Game Hero', note: '2017', icon: 'gamepad' },
};

export const FAMILIES: FamilyInfo[] = [
  {
    id: 'football',
    name: 'Football',
    word: 'football',
    back: 'All football',
    blurb: '10 competitions · Premier League to the World Cup',
    theme: 'floodlit',
    group: 'Football',
    intro: "Ten competitions. Pick one, or take today's football daily: 10 questions from all of them.",
    dailyFrom: 'from every competition',
    foot: 'Fan Frenzy is an unofficial fan trivia game. It is not affiliated with the leagues or clubs mentioned.',
    seoTitle: 'Football Quizzes: Premier League, Champions League, NPFL and More',
    seoDescription:
      'Ten free football quizzes: Premier League, La Liga, Serie A, Bundesliga, Ligue 1, NPFL, Champions League, Europa League, Euros and World Cup, plus a daily.',
  },
  {
    id: 'barbie',
    name: 'Barbie Movies',
    word: 'Barbie',
    back: 'All Barbie movies',
    blurb: '34 films · The Nutcracker to Video Game Hero',
    theme: 'dream',
    group: 'Movies',
    intro: "A quiz for every film. Pick a favourite, or take today's Barbie daily: 10 questions from all of them.",
    dailyFrom: 'from every film',
    sections: [
      { title: 'Fairy tales and ballets', ids: ['barbie-nutcracker', 'barbie-rapunzel', 'barbie-swan-lake', 'barbie-princess-and-the-pauper', 'barbie-magic-of-pegasus', 'barbie-12-dancing-princesses', 'barbie-island-princess', 'barbie-diamond-castle', 'barbie-christmas-carol', 'barbie-three-musketeers'] },
      { title: 'Fairies and mermaids', ids: ['barbie-fairytopia', 'barbie-mermaidia', 'barbie-magic-of-the-rainbow', 'barbie-mariposa', 'barbie-thumbelina', 'barbie-mermaid-tale', 'barbie-fairy-secret', 'barbie-mermaid-tale-2', 'barbie-mariposa-fairy-princess', 'barbie-pearl-princess'] },
      { title: 'Modern princesses', ids: ['barbie-fashion-fairytale', 'barbie-princess-charm-school', 'barbie-princess-and-the-popstar', 'barbie-pink-shoes', 'barbie-secret-door', 'barbie-princess-power', 'barbie-rock-n-royals'] },
      { title: 'Barbie and her sisters', ids: ['barbie-perfect-christmas', 'barbie-pony-tale', 'barbie-great-puppy-adventure', 'barbie-spy-squad', 'barbie-star-light-adventure', 'barbie-puppy-chase', 'barbie-video-game-hero'] },
    ],
    cards: BARBIE_CARDS,
    foot: 'Fan Frenzy is an unofficial fan trivia game. It is not affiliated with Mattel or the Barbie brand.',
    seoTitle: 'Barbie Movie Quizzes: A Quiz for Every Classic Barbie Film',
    seoDescription:
      'Free quizzes for 34 Barbie movies, from The Nutcracker and Swan Lake to Mariposa, Princess Charm School and Video Game Hero, plus a daily Barbie challenge.',
  },
];

export function familyInfo(id: string | undefined): FamilyInfo | undefined {
  return id ? FAMILIES.find((f) => f.id === id) : undefined;
}

/** "film" for a movie quiz, otherwise "show" ("all from the film itself"). */
export function filmOrShow(show: { kind: string }): 'film' | 'show' {
  return /\bmovie\b/i.test(show.kind) ? 'film' : 'show';
}
