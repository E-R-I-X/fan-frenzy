// The Marvel movies: one quiz per film, all in the "marvel" family. They share Spark, the cosmic theme and
// one Marvel daily challenge (its id is "marvel"). The full list of films planned, with their short names,
// years and pictures for the /marvel page, is in lib/families.ts; a film appears there once its quiz is here.
// Every question starts "In <film's name>, ..." because the Marvel daily mixes films.
import type { Question, ShowConfig } from '../../types';
import { SPARK } from './host';
import { IRON_MAN } from './films/ironman';
import { INCREDIBLE_HULK } from './films/incrediblehulk';
import { IRON_MAN_2 } from './films/ironman2';
import { THOR } from './films/thor';
import { FIRST_AVENGER } from './films/firstavenger';
import { IRON_MAN_3 } from './films/ironman3';
import { DARK_WORLD } from './films/darkworld';
import { WINTER_SOLDIER } from './films/wintersoldier';
import { GUARDIANS } from './films/guardians';
import { ANT_MAN } from './films/antman';
import { CIVIL_WAR } from './films/civilwar';
import { DOCTOR_STRANGE } from './films/doctorstrange';
import { GUARDIANS_2 } from './films/guardians2';
import { HOMECOMING } from './films/homecoming';
import { RAGNAROK } from './films/ragnarok';
import { BLACK_PANTHER } from './films/blackpanther';
import { ANT_MAN_WASP } from './films/antmanwasp';
import { CAPTAIN_MARVEL } from './films/captainmarvel';
import { FAR_FROM_HOME } from './films/farfromhome';
import { BLACK_WIDOW } from './films/blackwidow';
import { SHANG_CHI } from './films/shangchi';
import { ETERNALS } from './films/eternals';
import { NO_WAY_HOME } from './films/nowayhome';
import { MULTIVERSE_OF_MADNESS } from './films/multiverseofmadness';
import { LOVE_AND_THUNDER } from './films/loveandthunder';
import { WAKANDA_FOREVER } from './films/wakandaforever';
import { QUANTUMANIA } from './films/quantumania';
import { GUARDIANS_3 } from './films/guardians3';
import { MARVELS } from './films/marvels';
import { DEADPOOL_WOLVERINE } from './films/deadpoolwolverine';
import { BRAVE_NEW_WORLD } from './films/bravenewworld';
import { THUNDERBOLTS } from './films/thunderbolts';
import { FANTASTIC_FOUR } from './films/fantasticfour';
import { BRAND_NEW_DAY } from './films/brandnewday';
import { AVENGERS } from './films/avengers';
import { AGE_OF_ULTRON } from './films/ageofultron';
import { INFINITY_WAR } from './films/infinitywar';
import { ENDGAME } from './films/endgame';

/** In release order. `place` finishes "Questions from ___", so it should say what the film is about. */
const FILMS: { id: string; name: string; year: number; place: string; questions: Question[] }[] = [
  { id: 'iron-man', name: 'Iron Man', year: 2008, place: 'the cave in Afghanistan and the very first suit', questions: IRON_MAN },
  { id: 'incredible-hulk', name: 'The Incredible Hulk', year: 2008, place: 'Bruce Banner on the run from the army', questions: INCREDIBLE_HULK },
  { id: 'iron-man-2', name: 'Iron Man 2', year: 2010, place: 'Monaco, the Stark Expo and a new arc reactor', questions: IRON_MAN_2 },
  { id: 'thor', name: 'Thor', year: 2011, place: 'Asgard, Jotunheim and a small town in New Mexico', questions: THOR },
  { id: 'captain-america-the-first-avenger', name: 'Captain America: The First Avenger', year: 2011, place: 'Steve Rogers in World War II', questions: FIRST_AVENGER },
  { id: 'the-avengers', name: 'The Avengers', year: 2012, place: 'the Battle of New York', questions: AVENGERS },
  { id: 'iron-man-3', name: 'Iron Man 3', year: 2013, place: 'the Mandarin, Extremis and a Christmas in Tennessee', questions: IRON_MAN_3 },
  { id: 'thor-the-dark-world', name: 'Thor: The Dark World', year: 2013, place: 'the Dark Elves, the Aether and a battle in London', questions: DARK_WORLD },
  { id: 'captain-america-the-winter-soldier', name: 'Captain America: The Winter Soldier', year: 2014, place: 'Hydra hiding inside S.H.I.E.L.D.', questions: WINTER_SOLDIER },
  { id: 'guardians-of-the-galaxy', name: 'Guardians of the Galaxy', year: 2014, place: 'a gang of outlaws and the Orb', questions: GUARDIANS },
  { id: 'avengers-age-of-ultron', name: 'Avengers: Age of Ultron', year: 2015, place: 'Sokovia and the rise of Ultron', questions: AGE_OF_ULTRON },
  { id: 'ant-man', name: 'Ant-Man', year: 2015, place: 'Scott Lang, Hank Pym and a suit that shrinks', questions: ANT_MAN },
  { id: 'captain-america-civil-war', name: 'Captain America: Civil War', year: 2016, place: 'the Sokovia Accords and a team split in two', questions: CIVIL_WAR },
  { id: 'doctor-strange', name: 'Doctor Strange', year: 2016, place: 'Kamar-Taj and the mystic arts', questions: DOCTOR_STRANGE },
  { id: 'guardians-of-the-galaxy-vol-2', name: 'Guardians of the Galaxy Vol. 2', year: 2017, place: "Ego's planet and the truth about Quill's father", questions: GUARDIANS_2 },
  { id: 'spider-man-homecoming', name: 'Spider-Man: Homecoming', year: 2017, place: 'Queens, the Vulture and a school dance', questions: HOMECOMING },
  { id: 'thor-ragnarok', name: 'Thor: Ragnarok', year: 2017, place: 'Sakaar, Hela and the end of Asgard', questions: RAGNAROK },
  { id: 'black-panther', name: 'Black Panther', year: 2018, place: 'Wakanda and the fight for its throne', questions: BLACK_PANTHER },
  { id: 'avengers-infinity-war', name: 'Avengers: Infinity War', year: 2018, place: "Thanos's hunt for the Infinity Stones", questions: INFINITY_WAR },
  { id: 'ant-man-and-the-wasp', name: 'Ant-Man and the Wasp', year: 2018, place: 'Ghost, Janet and the Quantum Realm', questions: ANT_MAN_WASP },
  { id: 'captain-marvel', name: 'Captain Marvel', year: 2019, place: 'Carol Danvers, the Kree and 1995', questions: CAPTAIN_MARVEL },
  { id: 'avengers-endgame', name: 'Avengers: Endgame', year: 2019, place: 'the time heist and the final battle', questions: ENDGAME },
  { id: 'spider-man-far-from-home', name: 'Spider-Man: Far From Home', year: 2019, place: 'a school trip to Europe and Mysterio', questions: FAR_FROM_HOME },
  { id: 'black-widow', name: 'Black Widow', year: 2021, place: 'Natasha, Yelena and the Red Room', questions: BLACK_WIDOW },
  { id: 'shang-chi', name: 'Shang-Chi and the Legend of the Ten Rings', year: 2021, place: 'the Ten Rings and the hidden village of Ta Lo', questions: SHANG_CHI },
  { id: 'eternals', name: 'Eternals', year: 2021, place: 'ten ancient heroes and the Emergence', questions: ETERNALS },
  { id: 'spider-man-no-way-home', name: 'Spider-Man: No Way Home', year: 2021, place: "Doctor Strange's spell and villains from other worlds", questions: NO_WAY_HOME },
  { id: 'doctor-strange-multiverse-of-madness', name: 'Doctor Strange in the Multiverse of Madness', year: 2022, place: 'America Chavez, the Darkhold and Earth-838', questions: MULTIVERSE_OF_MADNESS },
  { id: 'thor-love-and-thunder', name: 'Thor: Love and Thunder', year: 2022, place: 'Gorr the God Butcher and the Mighty Thor', questions: LOVE_AND_THUNDER },
  { id: 'black-panther-wakanda-forever', name: 'Black Panther: Wakanda Forever', year: 2022, place: 'Shuri, Namor and the kingdom of Talokan', questions: WAKANDA_FOREVER },
  { id: 'ant-man-quantumania', name: 'Ant-Man and the Wasp: Quantumania', year: 2023, place: 'Kang the Conqueror and the Quantum Realm', questions: QUANTUMANIA },
  { id: 'guardians-of-the-galaxy-vol-3', name: 'Guardians of the Galaxy Vol. 3', year: 2023, place: "Rocket's past and the High Evolutionary", questions: GUARDIANS_3 },
  { id: 'the-marvels', name: 'The Marvels', year: 2023, place: 'Carol, Monica, Kamala and the Quantum Bands', questions: MARVELS },
  { id: 'deadpool-and-wolverine', name: 'Deadpool & Wolverine', year: 2024, place: 'the TVA, the Void and the worst Wolverine', questions: DEADPOOL_WOLVERINE },
  { id: 'captain-america-brave-new-world', name: 'Captain America: Brave New World', year: 2025, place: 'Sam Wilson, President Ross and Celestial Island', questions: BRAVE_NEW_WORLD },
  { id: 'thunderbolts', name: 'Thunderbolts*', year: 2025, place: 'Yelena, Bob and the Void', questions: THUNDERBOLTS },
  { id: 'fantastic-four-first-steps', name: 'The Fantastic Four: First Steps', year: 2025, place: 'the Silver Surfer, Galactus and baby Franklin', questions: FANTASTIC_FOUR },
  { id: 'spider-man-brand-new-day', name: 'Spider-Man: Brand New Day', year: 2026, place: 'a lonely Peter Parker and the mystery of Jean Grey', questions: BRAND_NEW_DAY },
];

const RANKS: ShowConfig['ranks'] = [
  { title: 'Legend', line: 'A legend of the multiverse. The whole team salutes you.' },
  { title: 'Hero', line: 'Heroic work. One step from legend.' },
  { title: 'Sidekick', line: 'A solid sidekick. Rewatch a favourite and come back.' },
  { title: 'Recruit', line: 'Every hero has an origin story. Go again!' },
];

/** How the host should say names a voice would get wrong (shared by every film, for the shared daily). */
const PRONOUNCE: Record<string, string> = {
  Chitauri: 'Chi-tow-ree',
  Sokovia: 'So-ko-vee-ah',
  Mjolnir: 'Myol-neer',
  Nidavellir: 'Nee-dah-vel-ir',
  Eitri: 'Eye-tree',
  Vormir: 'Vor-meer',
  "M'Baku": 'Em-bah-koo',
  Heimdall: 'Hime-dahl',
  Gamora: 'Ga-more-ah',
  Xandar: 'Zan-dar',
  Okoye: 'Oh-koy-ay',
  Shuri: 'Shoo-ree',
  Frigga: 'Frig-ah',
  Lehigh: 'Lee-high',
  Maximoff: 'Max-ih-moff',
  Strucker: 'Strook-er',
  Tesseract: 'Tess-er-act',
  Thanos: 'Than-oss',
};

export const MARVEL_FILMS: ShowConfig[] = FILMS.map((f) => ({
  id: f.id,
  name: f.name,
  kind: `Marvel movie · ${f.year}`,
  place: f.place,
  theme: 'cosmic',
  family: { id: 'marvel', name: 'Marvel' },
  questions: f.questions,
  host: SPARK,
  ranks: RANKS,
  medals: ['trophy', 'star', 'shield'],
  pronounce: PRONOUNCE,
}));
