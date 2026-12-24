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
import { DOOMSDAY } from './films/doomsday';
import { X_MEN } from './films/xmen';
import { X2 } from './films/x2';
import { LAST_STAND } from './films/laststand';
import { ORIGINS_WOLVERINE } from './films/originswolverine';
import { FIRST_CLASS } from './films/firstclass';
import { THE_WOLVERINE } from './films/thewolverine';
import { DAYS_OF_FUTURE_PAST } from './films/daysoffuturepast';
import { DEADPOOL } from './films/deadpool';
import { APOCALYPSE } from './films/apocalypse';
import { LOGAN } from './films/logan';
import { DEADPOOL_2 } from './films/deadpool2';
import { DARK_PHOENIX } from './films/darkphoenix';
import { SPIDER_MAN_2002 } from './films/spiderman2002';
import { SPIDER_MAN_2 } from './films/spiderman2';
import { SPIDER_MAN_3 } from './films/spiderman3';
import { AMAZING_SPIDER_MAN } from './films/amazingspiderman';
import { AMAZING_SPIDER_MAN_2 } from './films/amazingspiderman2';
import { VENOM } from './films/venom';
import { INTO_THE_SPIDER_VERSE } from './films/intothespiderverse';
import { LET_THERE_BE_CARNAGE } from './films/carnage';
import { ACROSS_THE_SPIDER_VERSE } from './films/acrossthespiderverse';
import { LAST_DANCE } from './films/lastdance';
import { FANTASTIC_FOUR_2005 } from './films/fantasticfour2005';
import { RISE_OF_THE_SILVER_SURFER } from './films/riseofthesilversurfer';
import { FANTASTIC_FOUR_2015 } from './films/fantasticfour2015';
import { AVENGERS } from './films/avengers';
import { AGE_OF_ULTRON } from './films/ageofultron';
import { INFINITY_WAR } from './films/infinitywar';
import { ENDGAME } from './films/endgame';

/** In release order. `place` finishes "Questions from ___", so it should say what the film is about. */
const FILMS: { id: string; name: string; year: number; place: string; questions: Question[]; spoilers?: boolean }[] = [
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
  { id: 'avengers-doomsday', name: 'Avengers: Doomsday', year: 2026, place: 'the fight against Doctor Doom for three Earths', questions: DOOMSDAY, spoilers: true },
  { id: 'x-men', name: "X-Men", year: 2000, place: "Xavier's school, Magneto and the Statue of Liberty", questions: X_MEN },
  { id: 'x2', name: "X2", year: 2003, place: "Stryker, Nightcrawler and Alkali Lake", questions: X2 },
  { id: 'x-men-the-last-stand', name: "X-Men: The Last Stand", year: 2006, place: "the mutant cure and the Phoenix", questions: LAST_STAND },
  { id: 'x-men-origins-wolverine', name: "X-Men Origins: Wolverine", year: 2009, place: "Logan, Victor and Team X", questions: ORIGINS_WOLVERINE },
  { id: 'x-men-first-class', name: "X-Men: First Class", year: 2011, place: "Charles, Erik and the Cuban missile crisis", questions: FIRST_CLASS },
  { id: 'the-wolverine', name: "The Wolverine", year: 2013, place: "Logan in Japan and the Silver Samurai", questions: THE_WOLVERINE },
  { id: 'x-men-days-of-future-past', name: "X-Men: Days of Future Past", year: 2014, place: "the Sentinels and a trip back to 1973", questions: DAYS_OF_FUTURE_PAST },
  { id: 'deadpool', name: "Deadpool", year: 2016, place: "Wade Wilson, Ajax and a red suit", questions: DEADPOOL },
  { id: 'x-men-apocalypse', name: "X-Men: Apocalypse", year: 2016, place: "En Sabah Nur and his Four Horsemen in 1983", questions: APOCALYPSE },
  { id: 'logan', name: "Logan", year: 2017, place: "an older Logan, Charles and a girl called Laura", questions: LOGAN },
  { id: 'deadpool-2', name: "Deadpool 2", year: 2018, place: "Cable, Russell and the birth of X-Force", questions: DEADPOOL_2 },
  { id: 'dark-phoenix', name: "Dark Phoenix", year: 2019, place: "Jean Grey, a cosmic force and the D'Bari", questions: DARK_PHOENIX },
  { id: 'spider-man-2002', name: "Spider-Man (2002)", year: 2002, place: "Peter Parker, the Green Goblin and Mary Jane", questions: SPIDER_MAN_2002 },
  { id: 'spider-man-2', name: "Spider-Man 2", year: 2004, place: "Doctor Octopus, a runaway train and Mary Jane", questions: SPIDER_MAN_2 },
  { id: 'spider-man-3', name: "Spider-Man 3", year: 2007, place: "Sandman, Venom and a black suit", questions: SPIDER_MAN_3 },
  { id: 'the-amazing-spider-man', name: "The Amazing Spider-Man", year: 2012, place: "Gwen Stacy, Oscorp and the Lizard", questions: AMAZING_SPIDER_MAN },
  { id: 'the-amazing-spider-man-2', name: "The Amazing Spider-Man 2", year: 2014, place: "Electro, Harry Osborn and Gwen Stacy", questions: AMAZING_SPIDER_MAN_2 },
  { id: 'venom', name: "Venom", year: 2018, place: "Eddie Brock, the Life Foundation and a symbiote from space", questions: VENOM },
  { id: 'spider-man-into-the-spider-verse', name: "Spider-Man: Into the Spider-Verse", year: 2018, place: "Miles Morales and the Kingpin", questions: INTO_THE_SPIDER_VERSE },
  { id: 'venom-let-there-be-carnage', name: "Venom: Let There Be Carnage", year: 2021, place: "Eddie, Venom and Cletus Kasady", questions: LET_THERE_BE_CARNAGE },
  { id: 'spider-man-across-the-spider-verse', name: "Spider-Man: Across the Spider-Verse", year: 2023, place: "Miles and the Spot", questions: ACROSS_THE_SPIDER_VERSE },
  { id: 'venom-the-last-dance', name: "Venom: The Last Dance", year: 2024, place: "Eddie, Venom and Knull's hunt", questions: LAST_DANCE },
  { id: 'fantastic-four-2005', name: "Fantastic Four (2005)", year: 2005, place: "a cosmic storm and Victor von Doom", questions: FANTASTIC_FOUR_2005 },
  { id: 'fantastic-four-rise-of-the-silver-surfer', name: "Fantastic Four: Rise of the Silver Surfer", year: 2007, place: "the Surfer and Galactus", questions: RISE_OF_THE_SILVER_SURFER },
  { id: 'fantastic-four-2015', name: "Fantastic Four (2015)", year: 2015, place: "Planet Zero and the Quantum Gate", questions: FANTASTIC_FOUR_2015 },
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
  Kaecilius: 'Kay-sill-ee-us',
  Dormammu: 'Dor-mah-moo',
  Agamotto: 'Ag-ah-mot-oh',
  Sakaar: 'Sah-kar',
  Surtur: 'Sur-tur',
  Skurge: 'Skurj',
  Killmonger: 'Kill-mung-er',
  "N'Jobu": 'En-joe-boo',
  "N'Jadaka": 'En-jah-dah-kah',
  "T'Challa": 'Tih-chah-lah',
  "T'Chaka": 'Tih-chah-kah',
  "W'Kabi": 'Wuh-kah-bee',
  Wenwu: 'Wen-woo',
  Xialing: 'Shah-ling',
  'Ta Lo': 'Tah Low',
  Arishem: 'Ah-rish-em',
  Tiamut: 'Tee-ah-moot',
  Ikaris: 'Ih-kar-iss',
  Sersi: 'Sur-see',
  Talokan: 'Tah-low-kan',
  "K'uk'ulkan": 'Koo-kool-kahn',
  Namor: 'Nay-mor',
  Jentorra: 'Jen-tor-ah',
  Xenophage: 'Zee-no-fayj',
  Xenophages: 'Zee-no-fay-jiz',
  Klyntar: 'Klin-tar',
  Genosha: 'Jeh-no-shah',
  Cerebro: 'Seh-reh-bro',
  Latveria: 'Lat-veer-ee-ah',
  Galactus: 'Gah-lak-tus',
  Sytsevich: 'Sit-seh-vitch',
  Yashida: 'Yah-shee-dah',
  Mariko: 'Mah-ree-ko',
  Yukio: 'Yoo-kee-oh',
  Shingen: 'Shin-gen',
  'En Sabah Nur': 'En Sah-bah Noor',
  "D'Bari": 'Dee-bar-ee',
  Mahd: 'Mahd',
  Ayesha: 'Eye-ee-shah',
  Kasady: 'Kass-ah-dee',
  Malachi: 'Mal-ah-kye',
  Odinforce: 'Oh-din-force',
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
  spoilers: f.spoilers,
}));
