// The DC quizzes: one for each film and series, all in the "dc" family. They share Ledge, the metro theme and
// one DC daily challenge (its id is "dc"). The /dc page's groups, short names and pictures are in lib/families.ts.
// Every question starts "In <its name>, ..." because the DC daily mixes them.
import type { Question, ShowConfig } from '../../types';
import { LEDGE } from './host';
import { DARK_KNIGHT } from './films/thedarkknight';
import { THE_BATMAN } from './films/thebatman';
import { SUPERMAN_2025 } from './films/superman2025';
import { MAN_OF_STEEL } from './films/manofsteel';
import { WONDER_WOMAN } from './films/wonderwoman';
import { JUSTICE_LEAGUE } from './films/justiceleague';
import { AQUAMAN } from './films/aquaman';
import { THE_FLASH } from './films/theflash';
import { TEEN_TITANS } from './films/teentitans';
import { BATMAN_ANIMATED } from './films/batmantheanimatedseries';

/** `place` finishes "Questions from ___", so it says what the film or series is about. */
const TITLES: { id: string; name: string; year: number; kind: 'movie' | 'series' | 'cartoon'; place: string; questions: Question[]; spoilers?: boolean }[] = [
  { id: "the-dark-knight", name: "The Dark Knight", year: 2008, kind: 'movie', place: "the Joker's games and the fall of Harvey Dent", questions: DARK_KNIGHT },
  { id: "the-batman", name: "The Batman", year: 2022, kind: 'movie', place: "the Riddler's clues and the Iceberg Lounge", questions: THE_BATMAN },
  { id: "superman-2025", name: "Superman (2025)", year: 2025, kind: 'movie', place: "Lois, Lex and a very good dog called Krypto", questions: SUPERMAN_2025 },
  { id: "man-of-steel", name: "Man of Steel", year: 2013, kind: 'movie', place: "Krypton, Smallville and General Zod", questions: MAN_OF_STEEL },
  { id: "wonder-woman", name: "Wonder Woman", year: 2017, kind: 'movie', place: "Themyscira, London and the war to end all wars", questions: WONDER_WOMAN },
  { id: "justice-league", name: "Justice League", year: 2017, kind: 'movie', place: "Steppenwolf and the three Mother Boxes", questions: JUSTICE_LEAGUE },
  { id: "aquaman", name: "Aquaman", year: 2018, kind: 'movie', place: "Atlantis and the lost trident of its first king", questions: AQUAMAN },
  { id: "the-flash", name: "The Flash", year: 2014, kind: 'series', place: "S.T.A.R. Labs, the speedsters and nine seasons of running", questions: THE_FLASH },
  { id: "teen-titans", name: "Teen Titans", year: 2003, kind: 'cartoon', place: "Titans Tower, Slade and the five heroes of Jump City", questions: TEEN_TITANS },
  { id: "batman-the-animated-series", name: "Batman: The Animated Series", year: 1992, kind: 'cartoon', place: "Gotham's strangest villains and the night shift at the Batcave", questions: BATMAN_ANIMATED },
];

const RANKS: ShowConfig['ranks'] = [
  { title: 'Guardian of the City', line: 'Not one mystery left. Light the signal!' },
  { title: 'Caped Hero', line: 'So close to legend. One more patrol!' },
  { title: 'Sidekick', line: "A good night's work. Rest your boots and go again." },
  { title: 'Citizen', line: 'Every hero has an origin story. Start yours again!' },
];

const PRONOUNCE: Record<string, string> = {
  "Gotham": "Goth-um",
  "Falcone": "Fal-coh-nee",
  "Maroni": "Muh-roh-nee",
  "Selina": "Seh-lee-nuh",
  "Annika": "Ah-nee-kuh",
  "Reál": "Ray-al",
  "Boravia": "Boh-ray-vee-uh",
  "Jarhanpur": "Jar-han-poor",
  "Ghurkos": "Gur-kohs",
  "Krypto": "Krip-toh",
  "Metamorpho": "Met-uh-mor-foh",
  "Kal-El": "Kal-ell",
  "Jor-El": "Jor-ell",
  "Faora": "Fay-or-uh",
  "Jax-Ur": "Jax-er",
  "Themyscira": "Theh-mis-keer-uh",
  "Hippolyta": "Hih-pol-ih-tuh",
  "Antiope": "An-tie-oh-pee",
  "Ares": "Air-eez",
  "Ludendorff": "Loo-den-dorf",
  "Maru": "Mah-roo",
  "Steppenwolf": "Step-en-wolf",
  "Apokolips": "Uh-pok-uh-lips",
  "Mera": "Meer-uh",
  "Atlanna": "At-lan-uh",
  "Vulko": "Vul-koh",
  "Orm": "Orm",
  "Nereus": "Neer-ee-us",
  "Karathen": "Kuh-rath-en",
  "Xebel": "Zeh-bel",
  "Eobard": "Ee-oh-bard",
  "Thawne": "Thawn",
  "Savitar": "Sav-ih-tar",
  "Grodd": "Grod",
  "Cicada": "Sih-kay-duh",
  "Khione": "Kee-oh-nee",
  "Sherloque": "Sher-lock",
  "Azarath": "Az-uh-rath",
  "Trigon": "Try-gon",
  "Blorthog": "Blor-thog",
  "Tamaran": "Tam-uh-ran",
  "Gnarrk": "Nark",
  "Malchior": "Mal-kee-or",
  "Ra's al Ghul": "Raysh al Gool",
  "Talia": "Tah-lee-uh",
  "Zatanna": "Zuh-tah-nuh",
  "Kyodai": "Kee-oh-dye",
  "HARDAC": "Har-dack",
};

export const DC_QUIZZES: ShowConfig[] = TITLES.map((t) => ({
  id: t.id,
  name: t.name,
  kind: `DC ${t.kind} · ${t.year}`,
  place: t.place,
  theme: 'metro',
  family: { id: 'dc', name: 'DC' },
  questions: t.questions,
  host: LEDGE,
  ranks: RANKS,
  medals: ['trophy', 'star', 'moon'],
  pronounce: PRONOUNCE,
  spoilers: t.spoilers,
}));
