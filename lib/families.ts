// Families of quizzes (the football competitions, the Barbie movies): what the home page's folder
// ticket says, the family page's words and sections, and each quiz's back link. Nothing here loads
// questions, so the home page and quiz pages can use it freely. The quizzes themselves are in lib/shows.
import type { Group } from './shows';
import type { ThemeId } from './types';

export interface FamilySection {
  title: string;
  /** On its chip, when the title is long. */
  chip?: string;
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
  /** What its quizzes are called: 'films' unless the family has series too. */
  noun?: string;
  /** Quizzes shown on the page that belong to themselves: they keep their own daily (Teen Titans Go! on /dc). */
  guests?: string[];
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
      { title: 'Fairy tales and ballets', chip: 'Fairy tales', ids: ['barbie-nutcracker', 'barbie-rapunzel', 'barbie-swan-lake', 'barbie-princess-and-the-pauper', 'barbie-magic-of-pegasus', 'barbie-12-dancing-princesses', 'barbie-island-princess', 'barbie-diamond-castle', 'barbie-christmas-carol', 'barbie-three-musketeers'] },
      { title: 'Fairies and mermaids', chip: 'Fairies', ids: ['barbie-fairytopia', 'barbie-mermaidia', 'barbie-magic-of-the-rainbow', 'barbie-mariposa', 'barbie-thumbelina', 'barbie-mermaid-tale', 'barbie-fairy-secret', 'barbie-mermaid-tale-2', 'barbie-mariposa-fairy-princess', 'barbie-pearl-princess'] },
      { title: 'Modern princesses', chip: 'Princesses', ids: ['barbie-fashion-fairytale', 'barbie-princess-charm-school', 'barbie-princess-and-the-popstar', 'barbie-pink-shoes', 'barbie-secret-door', 'barbie-princess-power', 'barbie-rock-n-royals'] },
      { title: 'Barbie and her sisters', chip: 'Sisters', ids: ['barbie-perfect-christmas', 'barbie-pony-tale', 'barbie-great-puppy-adventure', 'barbie-spy-squad', 'barbie-star-light-adventure', 'barbie-puppy-chase', 'barbie-video-game-hero'] },
    ],
    cards: BARBIE_CARDS,
    foot: 'Fan Frenzy is an unofficial fan trivia game. It is not affiliated with Mattel or the Barbie brand.',
    seoTitle: 'Barbie Movie Quizzes: A Quiz for Every Classic Barbie Film',
    seoDescription:
      'Free quizzes for 34 Barbie movies, from The Nutcracker and Swan Lake to Mariposa, Princess Charm School and Video Game Hero, plus a daily Barbie challenge.',
  },
];


/**
 * Every Marvel film planned, in release order within its section. A film shows on /marvel once its quiz
 * exists in lib/shows/marvel (the page skips the rest), so this list can run ahead of the quizzes.
 */
const MARVEL_CARDS: Record<string, { short: string; note: string; icon: string }> = {
  'iron-man': { short: "Iron Man", note: '2008', icon: 'helmet' },
  'incredible-hulk': { short: "The Incredible Hulk", note: '2008', icon: 'rock' },
  'iron-man-2': { short: "Iron Man 2", note: '2010', icon: 'heart' },
  'thor': { short: "Thor", note: '2011', icon: 'hammer' },
  'captain-america-the-first-avenger': { short: "The First Avenger", note: '2011', icon: 'shield' },
  'the-avengers': { short: "The Avengers", note: '2012', icon: 'globe' },
  'iron-man-3': { short: "Iron Man 3", note: '2013', icon: 'flame' },
  'thor-the-dark-world': { short: "The Dark World", note: '2013', icon: 'moon' },
  'captain-america-the-winter-soldier': { short: "The Winter Soldier", note: '2014', icon: 'snowflake' },
  'guardians-of-the-galaxy': { short: "Guardians of the Galaxy", note: '2014', icon: 'note' },
  'avengers-age-of-ultron': { short: "Age of Ultron", note: '2015', icon: 'robot' },
  'ant-man': { short: "Ant-Man", note: '2015', icon: 'atom' },
  'captain-america-civil-war': { short: "Civil War", note: '2016', icon: 'scroll' },
  'doctor-strange': { short: "Doctor Strange", note: '2016', icon: 'cape' },
  'guardians-of-the-galaxy-vol-2': { short: "Guardians Vol. 2", note: '2017', icon: 'tree' },
  'spider-man-homecoming': { short: "Homecoming", note: '2017', icon: 'spider' },
  'thor-ragnarok': { short: "Ragnarok", note: '2017', icon: 'trophy' },
  'black-panther': { short: "Black Panther", note: '2018', icon: 'paw' },
  'avengers-infinity-war': { short: "Infinity War", note: '2018', icon: 'gem' },
  'ant-man-and-the-wasp': { short: "Ant-Man and the Wasp", note: '2018', icon: 'butterfly' },
  'captain-marvel': { short: "Captain Marvel", note: '2019', icon: 'star' },
  'avengers-endgame': { short: "Endgame", note: '2019', icon: 'hourglass' },
  'spider-man-far-from-home': { short: "Far From Home", note: '2019', icon: 'map' },
  'black-widow': { short: "Black Widow", note: '2021', icon: 'mask' },
  'shang-chi': { short: "Shang-Chi", note: '2021', icon: 'ring' },
  'eternals': { short: "Eternals", note: '2021', icon: 'sun' },
  'spider-man-no-way-home': { short: "No Way Home", note: '2021', icon: 'wand' },
  'doctor-strange-multiverse-of-madness': { short: "Multiverse of Madness", note: '2022', icon: 'book' },
  'thor-love-and-thunder': { short: "Love and Thunder", note: '2022', icon: 'bolt' },
  'black-panther-wakanda-forever': { short: "Wakanda Forever", note: '2022', icon: 'wave' },
  'ant-man-quantumania': { short: "Quantumania", note: '2023', icon: 'bubbles' },
  'guardians-of-the-galaxy-vol-3': { short: "Guardians Vol. 3", note: '2023', icon: 'ship' },
  'the-marvels': { short: "The Marvels", note: '2023', icon: 'cat' },
  'deadpool-and-wolverine': { short: "Deadpool & Wolverine", note: '2024', icon: 'sword' },
  'captain-america-brave-new-world': { short: "Brave New World", note: '2025', icon: 'bird' },
  'thunderbolts': { short: "Thunderbolts*", note: '2025', icon: 'cloud' },
  'fantastic-four-first-steps': { short: "First Steps", note: '2025', icon: 'globe' },
  'spider-man-brand-new-day': { short: "Brand New Day", note: '2026', icon: 'spider' },
  'avengers-doomsday': { short: "Doomsday", note: '2026', icon: 'crown' },
  'x-men': { short: "X-Men", note: '2000', icon: 'key' },
  'x2': { short: "X2", note: '2003', icon: 'snowflake' },
  'x-men-the-last-stand': { short: "The Last Stand", note: '2006', icon: 'flame' },
  'x-men-origins-wolverine': { short: "Origins: Wolverine", note: '2009', icon: 'claws' },
  'x-men-first-class': { short: "First Class", note: '2011', icon: 'medal' },
  'the-wolverine': { short: "The Wolverine", note: '2013', icon: 'sword' },
  'x-men-days-of-future-past': { short: "Days of Future Past", note: '2014', icon: 'hourglass' },
  'deadpool': { short: "Deadpool", note: '2016', icon: 'mask' },
  'x-men-apocalypse': { short: "Apocalypse", note: '2016', icon: 'sun' },
  'logan': { short: "Logan", note: '2017', icon: 'car' },
  'deadpool-2': { short: "Deadpool 2", note: '2018', icon: 'unicorn' },
  'dark-phoenix': { short: "Dark Phoenix", note: '2019', icon: 'feather' },
  'spider-man-2002': { short: "Spider-Man", note: '2002', icon: 'spider' },
  'spider-man-2': { short: "Spider-Man 2", note: '2004', icon: 'train' },
  'spider-man-3': { short: "Spider-Man 3", note: '2007', icon: 'rock' },
  'the-amazing-spider-man': { short: "The Amazing Spider-Man", note: '2012', icon: 'skate' },
  'the-amazing-spider-man-2': { short: "The Amazing Spider-Man 2", note: '2014', icon: 'bolt' },
  'venom': { short: "Venom", note: '2018', icon: 'moon' },
  'spider-man-into-the-spider-verse': { short: "Into the Spider-Verse", note: '2018', icon: 'brush' },
  'venom-let-there-be-carnage': { short: "Let There Be Carnage", note: '2021', icon: 'flame' },
  'spider-man-across-the-spider-verse': { short: "Across the Spider-Verse", note: '2023', icon: 'globe' },
  'venom-the-last-dance': { short: "The Last Dance", note: '2024', icon: 'horse' },
  'fantastic-four-2005': { short: "Fantastic Four", note: '2005', icon: 'rock' },
  'fantastic-four-rise-of-the-silver-surfer': { short: "Rise of the Silver Surfer", note: '2007', icon: 'wave' },
  'fantastic-four-2015': { short: "Fantastic Four", note: '2015', icon: 'screen' },
};

const MARVEL: FamilyInfo = {
  id: 'marvel',
  name: 'Marvel Movies',
  word: 'Marvel',
  back: 'All Marvel movies',
  blurb: 'A quiz for every film, plus a Marvel daily',
  theme: 'cosmic',
  group: 'Movies',
  intro: 'A quiz for every Marvel movie, easy to expert and all from the films themselves. One Marvel daily challenge, drawn from every film.',
  dailyFrom: 'from every film',
  sections: [
      { title: "The Infinity Saga", chip: "Infinity Saga", ids: ['iron-man', 'incredible-hulk', 'iron-man-2', 'thor', 'captain-america-the-first-avenger', 'the-avengers', 'iron-man-3', 'thor-the-dark-world', 'captain-america-the-winter-soldier', 'guardians-of-the-galaxy', 'avengers-age-of-ultron', 'ant-man', 'captain-america-civil-war', 'doctor-strange', 'guardians-of-the-galaxy-vol-2', 'spider-man-homecoming', 'thor-ragnarok', 'black-panther', 'avengers-infinity-war', 'ant-man-and-the-wasp', 'captain-marvel', 'avengers-endgame', 'spider-man-far-from-home'] },
      { title: "The Multiverse Saga", chip: "Multiverse Saga", ids: ['black-widow', 'shang-chi', 'eternals', 'spider-man-no-way-home', 'doctor-strange-multiverse-of-madness', 'thor-love-and-thunder', 'black-panther-wakanda-forever', 'ant-man-quantumania', 'guardians-of-the-galaxy-vol-3', 'the-marvels', 'deadpool-and-wolverine', 'captain-america-brave-new-world', 'thunderbolts', 'fantastic-four-first-steps', 'spider-man-brand-new-day', 'avengers-doomsday'] },
      { title: "X-Men and Deadpool", chip: "X-Men", ids: ['x-men', 'x2', 'x-men-the-last-stand', 'x-men-origins-wolverine', 'x-men-first-class', 'the-wolverine', 'x-men-days-of-future-past', 'deadpool', 'x-men-apocalypse', 'logan', 'deadpool-2', 'dark-phoenix'] },
      { title: "Spider-Man and Venom", chip: "Spider-Man", ids: ['spider-man-2002', 'spider-man-2', 'spider-man-3', 'the-amazing-spider-man', 'the-amazing-spider-man-2', 'venom', 'spider-man-into-the-spider-verse', 'venom-let-there-be-carnage', 'spider-man-across-the-spider-verse', 'venom-the-last-dance'] },
      { title: "Fantastic Four", ids: ['fantastic-four-2005', 'fantastic-four-rise-of-the-silver-surfer', 'fantastic-four-2015'] },
  ],
  cards: MARVEL_CARDS,
  foot: 'Fan Frenzy is an unofficial fan trivia game. It is not affiliated with Marvel, Disney or Sony.',
  seoTitle: 'Marvel Movie Quizzes: A Quiz for Every Marvel Film',
  seoDescription:
    'Free quizzes for the Marvel movies, from The Avengers and Infinity War to Endgame, with every round easy to expert, plus a daily Marvel challenge.',
};
FAMILIES.push(MARVEL);

/** The DC page is grouped by hero, films and series together. Like Marvel's, a group can run ahead of its quizzes. */
const DC_CARDS: Record<string, { short: string; note: string; icon: string }> = {
  'the-dark-knight': { short: "The Dark Knight", note: '2008', icon: 'car' },
  'the-batman': { short: "The Batman", note: '2022', icon: 'moon' },
  'superman-2025': { short: "Superman", note: '2025', icon: 'paw' },
  'man-of-steel': { short: "Man of Steel", note: '2013', icon: 'cape' },
  'wonder-woman': { short: "Wonder Woman", note: '2017', icon: 'shield' },
  'justice-league': { short: "Justice League", note: '2017', icon: 'globe' },
  'aquaman': { short: "Aquaman", note: '2018', icon: 'wave' },
  'the-flash': { short: "The Flash", note: '2014', icon: 'bolt' },
  'teen-titans': { short: "Teen Titans", note: '2003', icon: 'feather' },
  'batman-the-animated-series': { short: "Batman: Animated Series", note: '1992', icon: 'mask' },
  'teen-titans-go': { short: 'Teen Titans Go!', note: '2013', icon: 'pizza' },
};

const DC: FamilyInfo = {
  id: 'dc',
  name: 'DC Films and Series',
  word: 'DC',
  back: 'All DC quizzes',
  blurb: 'Batman, Superman, The Flash and more',
  theme: 'metro',
  group: 'Movies',
  intro: "Batman, Superman and the rest, film by film and series by series. Pick a favourite, or take today's DC daily: 10 questions from all of them.",
  dailyFrom: 'from every film and series',
  noun: 'quizzes',
  guests: ['teen-titans-go'],
  sections: [
    { title: 'Batman', ids: ['the-dark-knight', 'the-batman', 'batman-the-animated-series'] },
    { title: 'Superman', ids: ['superman-2025', 'man-of-steel'] },
    { title: 'Justice League heroes', chip: 'Justice League', ids: ['justice-league', 'wonder-woman', 'aquaman', 'the-flash'] },
    { title: 'The Titans', chip: 'Titans', ids: ['teen-titans', 'teen-titans-go'] },
  ],
  cards: DC_CARDS,
  foot: 'Fan Frenzy is an unofficial fan trivia game. It is not affiliated with DC or Warner Bros.',
  seoTitle: 'DC Quizzes: Batman, Superman, The Flash and More',
  seoDescription:
    'Free DC quizzes on The Dark Knight, The Batman, Superman, Wonder Woman, Aquaman, The Flash and Teen Titans, easy to expert, plus a daily DC challenge.',
};
FAMILIES.push(DC);

const HARRY_POTTER_CARDS: Record<string, { short: string; note: string; icon: string }> = {
  'harry-potter-philosophers-stone': { short: "Philosopher's Stone", note: '2001', icon: 'gem' },
  'harry-potter-chamber-of-secrets': { short: 'Chamber of Secrets', note: '2002', icon: 'book' },
  'harry-potter-prisoner-of-azkaban': { short: 'Prisoner of Azkaban', note: '2004', icon: 'hourglass' },
  'harry-potter-goblet-of-fire': { short: 'Goblet of Fire', note: '2005', icon: 'goblet' },
  'harry-potter-order-of-the-phoenix': { short: 'Order of the Phoenix', note: '2007', icon: 'feather' },
  'harry-potter-half-blood-prince': { short: 'Half-Blood Prince', note: '2009', icon: 'scroll' },
  'harry-potter-deathly-hallows-part-1': { short: 'Deathly Hallows Part 1', note: '2010', icon: 'wand' },
  'harry-potter-deathly-hallows-part-2': { short: 'Deathly Hallows Part 2', note: '2011', icon: 'castle' },
};

const HARRY_POTTER: FamilyInfo = {
  id: 'harry-potter',
  name: 'Harry Potter',
  word: 'Harry Potter',
  back: 'All Harry Potter films',
  blurb: "8 films · Philosopher's Stone to Deathly Hallows",
  theme: 'castle',
  group: 'Movies',
  intro: "A quiz for every Harry Potter film, easy to expert and all from the films themselves. One Harry Potter daily, drawn from every film.",
  dailyFrom: 'from every film',
  cards: HARRY_POTTER_CARDS,
  foot: 'Fan Frenzy is an unofficial fan trivia game. It is not affiliated with Warner Bros. or the Harry Potter brand.',
  seoTitle: 'Harry Potter Quizzes: A Quiz for Every Harry Potter Film',
  seoDescription:
    "Free quizzes for all eight Harry Potter films, from Philosopher's Stone to Deathly Hallows Part 2, easy to expert, plus a daily Harry Potter challenge.",
};
FAMILIES.push(HARRY_POTTER);


export function familyInfo(id: string | undefined): FamilyInfo | undefined {
  return id ? FAMILIES.find((f) => f.id === id) : undefined;
}

/** "film" for a movie quiz, "book" for a book quiz, otherwise "show" ("all from the film itself"). */
export function filmOrShow(show: { kind: string }): 'film' | 'show' | 'book' {
  if (/\bbook\b/i.test(show.kind)) return 'book';
  return /\bmovie\b/i.test(show.kind) ? 'film' : 'show';
}
