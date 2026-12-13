// The Barbie movies: one quiz per film (2001 to 2017, Nutcracker to Video Game Hero), all in the
// "barbie" family. They share Glimmer, the dreamy theme and one Barbie daily challenge, which keeps the
// old Barbie quiz's daily (its id is "barbie"). Netflix specials and the live-action film aren't included.
// The film list without questions, for the /barbie page and the home page, is in lib/families.ts.
import type { Question, ShowConfig } from '../../types';
import { GLIMMER } from './host';
import { NUTCRACKER } from './films/nutcracker';
import { RAPUNZEL } from './films/rapunzel';
import { SWAN_LAKE } from './films/swanlake';
import { PRINCESS_PAUPER } from './films/princesspauper';
import { FAIRYTOPIA } from './films/fairytopia';
import { PEGASUS } from './films/pegasus';
import { MERMAIDIA } from './films/mermaidia';
import { TWELVE_PRINCESSES } from './films/twelveprincesses';
import { MAGIC_RAINBOW } from './films/magicrainbow';
import { ISLAND_PRINCESS } from './films/islandprincess';
import { MARIPOSA } from './films/mariposa';
import { DIAMOND_CASTLE } from './films/diamondcastle';
import { CHRISTMAS_CAROL } from './films/christmascarol';
import { THUMBELINA } from './films/thumbelina';
import { MUSKETEERS } from './films/musketeers';
import { MERMAID_TALE } from './films/mermaidtale';
import { FASHION_FAIRYTALE } from './films/fashionfairytale';
import { FAIRY_SECRET } from './films/fairysecret';
import { CHARM_SCHOOL } from './films/charmschool';
import { PERFECT_CHRISTMAS } from './films/perfectchristmas';
import { MERMAID_TALE_2 } from './films/mermaidtale2';
import { POPSTAR } from './films/popstar';
import { PINK_SHOES } from './films/pinkshoes';
import { MARIPOSA_FAIRY_PRINCESS } from './films/mariposafairyprincess';
import { PONY_TALE } from './films/ponytale';
import { PEARL_PRINCESS } from './films/pearlprincess';
import { SECRET_DOOR } from './films/secretdoor';
import { PRINCESS_POWER } from './films/princesspower';
import { ROCK_N_ROYALS } from './films/rocknroyals';
import { PUPPY_ADVENTURE } from './films/puppyadventure';
import { SPY_SQUAD } from './films/spysquad';
import { STAR_LIGHT } from './films/starlight';
import { PUPPY_CHASE } from './films/puppychase';
import { VIDEO_GAME_HERO } from './films/videogamehero';

const FILMS: { id: string; name: string; year: number; questions: Question[] }[] = [
  { id: "barbie-nutcracker", name: "Barbie in the Nutcracker", year: 2001, questions: NUTCRACKER },
  { id: "barbie-rapunzel", name: "Barbie as Rapunzel", year: 2002, questions: RAPUNZEL },
  { id: "barbie-swan-lake", name: "Barbie of Swan Lake", year: 2003, questions: SWAN_LAKE },
  { id: "barbie-princess-and-the-pauper", name: "Barbie as the Princess and the Pauper", year: 2004, questions: PRINCESS_PAUPER },
  { id: "barbie-fairytopia", name: "Barbie: Fairytopia", year: 2005, questions: FAIRYTOPIA },
  { id: "barbie-magic-of-pegasus", name: "Barbie and the Magic of Pegasus", year: 2005, questions: PEGASUS },
  { id: "barbie-mermaidia", name: "Barbie Fairytopia: Mermaidia", year: 2006, questions: MERMAIDIA },
  { id: "barbie-12-dancing-princesses", name: "Barbie in the 12 Dancing Princesses", year: 2006, questions: TWELVE_PRINCESSES },
  { id: "barbie-magic-of-the-rainbow", name: "Barbie Fairytopia: Magic of the Rainbow", year: 2007, questions: MAGIC_RAINBOW },
  { id: "barbie-island-princess", name: "Barbie as the Island Princess", year: 2007, questions: ISLAND_PRINCESS },
  { id: "barbie-mariposa", name: "Barbie Mariposa", year: 2008, questions: MARIPOSA },
  { id: "barbie-diamond-castle", name: "Barbie & the Diamond Castle", year: 2008, questions: DIAMOND_CASTLE },
  { id: "barbie-christmas-carol", name: "Barbie in A Christmas Carol", year: 2008, questions: CHRISTMAS_CAROL },
  { id: "barbie-thumbelina", name: "Barbie Presents: Thumbelina", year: 2009, questions: THUMBELINA },
  { id: "barbie-three-musketeers", name: "Barbie and the Three Musketeers", year: 2009, questions: MUSKETEERS },
  { id: "barbie-mermaid-tale", name: "Barbie in A Mermaid Tale", year: 2010, questions: MERMAID_TALE },
  { id: "barbie-fashion-fairytale", name: "Barbie: A Fashion Fairytale", year: 2010, questions: FASHION_FAIRYTALE },
  { id: "barbie-fairy-secret", name: "Barbie: A Fairy Secret", year: 2011, questions: FAIRY_SECRET },
  { id: "barbie-princess-charm-school", name: "Barbie: Princess Charm School", year: 2011, questions: CHARM_SCHOOL },
  { id: "barbie-perfect-christmas", name: "Barbie: A Perfect Christmas", year: 2011, questions: PERFECT_CHRISTMAS },
  { id: "barbie-mermaid-tale-2", name: "Barbie in A Mermaid Tale 2", year: 2012, questions: MERMAID_TALE_2 },
  { id: "barbie-princess-and-the-popstar", name: "Barbie: The Princess & the Popstar", year: 2012, questions: POPSTAR },
  { id: "barbie-pink-shoes", name: "Barbie in the Pink Shoes", year: 2013, questions: PINK_SHOES },
  { id: "barbie-mariposa-fairy-princess", name: "Barbie: Mariposa & the Fairy Princess", year: 2013, questions: MARIPOSA_FAIRY_PRINCESS },
  { id: "barbie-pony-tale", name: "Barbie & Her Sisters in A Pony Tale", year: 2013, questions: PONY_TALE },
  { id: "barbie-pearl-princess", name: "Barbie: The Pearl Princess", year: 2014, questions: PEARL_PRINCESS },
  { id: "barbie-secret-door", name: "Barbie and the Secret Door", year: 2014, questions: SECRET_DOOR },
  { id: "barbie-princess-power", name: "Barbie in Princess Power", year: 2015, questions: PRINCESS_POWER },
  { id: "barbie-rock-n-royals", name: "Barbie in Rock 'N Royals", year: 2015, questions: ROCK_N_ROYALS },
  { id: "barbie-great-puppy-adventure", name: "Barbie & Her Sisters in The Great Puppy Adventure", year: 2015, questions: PUPPY_ADVENTURE },
  { id: "barbie-spy-squad", name: "Barbie: Spy Squad", year: 2016, questions: SPY_SQUAD },
  { id: "barbie-star-light-adventure", name: "Barbie: Star Light Adventure", year: 2016, questions: STAR_LIGHT },
  { id: "barbie-puppy-chase", name: "Barbie & Her Sisters in A Puppy Chase", year: 2016, questions: PUPPY_CHASE },
  { id: "barbie-video-game-hero", name: "Barbie: Video Game Hero", year: 2017, questions: VIDEO_GAME_HERO },
];

const RANKS: ShowConfig['ranks'] = [
  { title: 'Queen', line: 'Royalty of every kingdom, from Parthenia to Paris.' },
  { title: 'Princess', line: 'Truly magical. One step from the crown.' },
  { title: 'Fairy', line: 'Lovely work. Rewatch a favourite and come back.' },
  { title: 'Dreamer', line: 'Every fairy tale starts with a dream. Go again!' },
];

/** How the hosts should say names that a voice would get wrong (shared by every film, for the shared daily). */
const PRONOUNCE: Record<string, string> = {
  Anneliese: 'Ah-nah-lee-zah',
  Preminger: 'Prem-ing-er',
  Genevieve: 'Zhahn-vee-ev',
  Rothbart: 'Rot-bart',
  Odile: 'Oh-deel',
  Fairytopia: 'Fairy-toe-pee-ah',
  Mariposa: 'Mah-ree-po-sah',
  Merliah: 'Mer-lie-ah',
  Calissa: 'Kah-liss-ah',
  Parthenia: 'Par-thee-nee-ah',
  Apollonia: 'Ah-po-lo-nee-ah',
  Paladia: 'Pah-lah-dee-ah',
  Brietta: 'Bree-et-ah',
  Annika: 'Ah-nee-kah',
  Chuzzlewit: 'Chuzzle-wit',
  Miette: 'Mee-et',
  Renée: 'Ruh-nay',
  Hélène: 'Ay-len',
  Bossé: 'Boss-ay',
  Xylie: 'Zy-lee',
  Flairies: 'Flair-eez',
  Skeezites: 'Skee-zites',
  Albrecht: 'Al-brekt',
  Hilarion: 'Hi-lair-ee-on',
  Siegfried: 'Seeg-freed',
  Catania: 'Kah-tah-nee-ah',
  Regellius: 'Reh-jell-ee-us',
  Gwyllion: 'Gwil-ee-on',
  Seagundia: 'Sea-gun-dee-ah',
  Caligo: 'Kah-lee-go',
  Scylla: 'Sill-ah',
  Malucia: 'Mah-loo-see-ah',
  Graciella: 'Grah-see-el-ah',
  Merillia: 'Mer-ill-ee-ah',
  Aquellia: 'Ah-kwell-ee-ah',
  Majestiques: 'Ma-jes-teeks',
  Etienne: 'Ay-tee-en',
};

export const BARBIE_FILMS: ShowConfig[] = FILMS.map((f) => ({
  id: f.id,
  name: f.name,
  kind: `Barbie movie · ${f.year}`,
  place: `the ${f.year} film`,
  theme: 'dream',
  family: { id: 'barbie', name: 'Barbie' },
  questions: f.questions,
  host: GLIMMER,
  ranks: RANKS,
  medals: ['trophy', 'crown', 'wand'],
  pronounce: PRONOUNCE,
}));
