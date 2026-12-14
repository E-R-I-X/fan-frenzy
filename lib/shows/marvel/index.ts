// The Marvel movies: one quiz per film, all in the "marvel" family. They share Spark, the cosmic theme and
// one Marvel daily challenge (its id is "marvel"). The full list of films planned, with their short names,
// years and pictures for the /marvel page, is in lib/families.ts; a film appears there once its quiz is here.
// Every question starts "In <film's name>, ..." because the Marvel daily mixes films.
import type { Question, ShowConfig } from '../../types';
import { SPARK } from './host';
import { AVENGERS } from './films/avengers';
import { AGE_OF_ULTRON } from './films/ageofultron';
import { INFINITY_WAR } from './films/infinitywar';
import { ENDGAME } from './films/endgame';

/** In release order. `place` finishes "Questions from ___", so it should say what the film is about. */
const FILMS: { id: string; name: string; year: number; place: string; questions: Question[] }[] = [
  { id: 'the-avengers', name: 'The Avengers', year: 2012, place: 'the Battle of New York', questions: AVENGERS },
  { id: 'avengers-age-of-ultron', name: 'Avengers: Age of Ultron', year: 2015, place: 'Sokovia and the rise of Ultron', questions: AGE_OF_ULTRON },
  { id: 'avengers-infinity-war', name: 'Avengers: Infinity War', year: 2018, place: "Thanos's hunt for the Infinity Stones", questions: INFINITY_WAR },
  { id: 'avengers-endgame', name: 'Avengers: Endgame', year: 2019, place: 'the time heist and the final battle', questions: ENDGAME },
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
