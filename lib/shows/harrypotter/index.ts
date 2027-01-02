// The Harry Potter films: one quiz per film, all in the "harry-potter" family. They share Quill, the castle
// theme and one Harry Potter daily challenge (its id is "harry-potter"). The /harry-potter page's short names
// and pictures are in lib/families.ts. Every question starts "In <film>, ..." because the daily mixes films.
import type { Question, ShowConfig } from '../../types';
import { QUILL } from './host';
import { PHILOSOPHERS_STONE } from './films/philosophersstone';
import { CHAMBER_OF_SECRETS } from './films/chamberofsecrets';
import { PRISONER_OF_AZKABAN } from './films/prisonerofazkaban';
import { GOBLET_OF_FIRE } from './films/gobletoffire';
import { ORDER_OF_THE_PHOENIX } from './films/orderofthephoenix';
import { HALF_BLOOD_PRINCE } from './films/halfbloodprince';
import { DEATHLY_HALLOWS_1 } from './films/deathlyhallows1';
import { DEATHLY_HALLOWS_2 } from './films/deathlyhallows2';
import { MORE } from './more';

/** In release order. `place` finishes "Questions from ___", so it should say what the film is about. */
const FILMS: { id: string; name: string; year: number; place: string; questions: Question[] }[] = [
  { id: 'harry-potter-philosophers-stone', name: "Harry Potter and the Philosopher's Stone", year: 2001, place: 'a first year at Hogwarts and the hidden Stone', questions: PHILOSOPHERS_STONE },
  { id: 'harry-potter-chamber-of-secrets', name: 'Harry Potter and the Chamber of Secrets', year: 2002, place: 'a flying car, a secret diary and the monster below the school', questions: CHAMBER_OF_SECRETS },
  { id: 'harry-potter-prisoner-of-azkaban', name: 'Harry Potter and the Prisoner of Azkaban', year: 2004, place: 'Sirius Black, the Dementors and a Time-Turner', questions: PRISONER_OF_AZKABAN },
  { id: 'harry-potter-goblet-of-fire', name: 'Harry Potter and the Goblet of Fire', year: 2005, place: 'the Triwizard Tournament and the graveyard', questions: GOBLET_OF_FIRE },
  { id: 'harry-potter-order-of-the-phoenix', name: 'Harry Potter and the Order of the Phoenix', year: 2007, place: "Umbridge, Dumbledore's Army and the Ministry", questions: ORDER_OF_THE_PHOENIX },
  { id: 'harry-potter-half-blood-prince', name: 'Harry Potter and the Half-Blood Prince', year: 2009, place: "the Prince's old book and the hunt for Horcruxes", questions: HALF_BLOOD_PRINCE },
  { id: 'harry-potter-deathly-hallows-part-1', name: 'Harry Potter and the Deathly Hallows Part 1', year: 2010, place: 'life on the run and the Deathly Hallows', questions: DEATHLY_HALLOWS_1 },
  { id: 'harry-potter-deathly-hallows-part-2', name: 'Harry Potter and the Deathly Hallows Part 2', year: 2011, place: 'Gringotts and the Battle of Hogwarts', questions: DEATHLY_HALLOWS_2 },
];

const RANKS: ShowConfig['ranks'] = [
  { title: 'Headmaster', line: 'Outstanding. The castle is yours.' },
  { title: 'Prefect', line: 'Exceeds expectations. One step from the top.' },
  { title: 'Student', line: 'A solid year. Rewatch a favourite and come back.' },
  { title: 'First Year', line: 'Everyone starts at the Sorting. Go again!' },
];

/** How the host should say names a voice would get wrong (shared by every film, for the shared daily). */
const PRONOUNCE: Record<string, string> = {
  Hermione: 'Her-my-oh-nee',
  Hogwarts: 'Hog-warts',
  Voldemort: 'Vol-de-mor',
  Quidditch: 'Kwid-itch',
  Gryffindor: 'Griff-in-dor',
  Slytherin: 'Slith-er-in',
  Ravenclaw: 'Raven-claw',
  Hufflepuff: 'Huffle-puff',
  Dumbledore: 'Dum-bul-dor',
  McGonagall: 'Mac-gon-a-gul',
  Quirrell: 'Kwir-el',
  Erised: 'Air-ih-sed',
  Gringotts: 'Grin-gots',
  Hedwig: 'Hed-wig',
  Firenze: 'Fih-ren-zay',
  Flamel: 'Fla-mel',
  Petrificus: 'Peh-trif-ih-kus',
  Totalus: 'Toe-tah-lus',
  Leviosa: 'Lev-ee-oh-sa',
  Wingardium: 'Win-gar-dee-um',
  Parseltongue: 'Par-sel-tung',
  Polyjuice: 'Polly-juice',
  Azkaban: 'Az-ka-ban',
  Lupin: 'Loo-pin',
  Pettigrew: 'Pet-ih-grew',
  Riddikulus: 'Rid-ick-you-lus',
  Patronum: 'Pa-tro-num',
  Expecto: 'Ex-pek-toe',
  Hogsmeade: 'Hogs-meed',
  Honeydukes: 'Honey-dukes',
  Trelawney: 'Treh-law-nee',
  Shunpike: 'Shun-pike',
  Beauxbatons: 'Bo-ba-ton',
  Durmstrang: 'Derm-strang',
  Delacour: 'Del-a-cure',
  Karkaroff: 'Kar-ka-roff',
  Maxime: 'Max-eem',
  Accio: 'Ak-ee-oh',
  Incantatem: 'In-can-tah-tem',
  Priori: 'Pree-or-ee',
  Imperius: 'Im-peer-ee-us',
  Umbridge: 'Um-bridge',
  Thestrals: 'Thes-trals',
  Expelliarmus: 'Ex-pel-ee-ar-mus',
  Occlumency: 'Ock-loo-men-see',
  Wizengamot: 'Wiz-en-ga-mot',
  Grimmauld: 'Grim-old',
  Kreacher: 'Kree-cher',
  Nymphadora: 'Nim-fa-dor-a',
  Grawp: 'Grawp',
  Slughorn: 'Slug-horn',
  Felicis: 'Feh-lee-sis',
  Sectumsempra: 'Sek-tum-sem-pra',
  Levicorpus: 'Lev-ee-kor-pus',
  Horcruxes: 'Hor-crux-iz',
  Horcrux: 'Hor-crux',
  Amortentia: 'Am-or-ten-sha',
  Pensieve: 'Pen-seev',
  Inferi: 'In-fer-eye',
  Greyback: 'Grey-back',
  Lestrange: 'Leh-strange',
  Bellatrix: 'Bell-a-trix',
  Narcissa: 'Nar-sis-a',
  McLaggen: 'Mac-lag-en',
  Sopophorous: 'So-poff-or-us',
  Deluminator: 'Dee-loo-min-ay-tor',
  Bagshot: 'Bag-shot',
  Xenophilius: 'Zen-oh-fil-ee-us',
  Cattermole: 'Kat-er-mole',
  Runcorn: 'Run-corn',
  Hopkirk: 'Hop-kirk',
  Mafalda: 'Ma-fal-da',
  Ollivander: 'Ol-ih-van-der',
  Ollivanders: 'Ol-ih-van-ders',
  Griphook: 'Grip-hook',
  Fiendfyre: 'Feend-fire',
  Aberforth: 'Ab-er-forth',
  Ariana: 'Ar-ee-ah-na',
  Diadem: 'Dye-a-dem',
  Gregorovitch: 'Greg-or-o-vitch',
  Peverell: 'Pev-er-el',
};

export const HARRY_POTTER_FILMS: ShowConfig[] = FILMS.map((f) => ({
  id: f.id,
  name: f.name,
  kind: `Harry Potter movie · ${f.year}`,
  place: f.place,
  theme: 'castle',
  family: { id: 'harry-potter', name: 'Harry Potter' },
  questions: [...f.questions, ...(MORE[f.id] ?? [])],
  host: QUILL,
  ranks: RANKS,
  medals: ['trophy', 'wand', 'star'],
  pronounce: PRONOUNCE,
}));
