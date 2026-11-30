import type { ShowConfig } from '../../types';
import { GLIMMER } from './host';
import { BARBIE_QUESTIONS } from './questions';
import { BARBIE_MERMAIDIA, BARBIE_RAINBOW, BARBIE_THUMBELINA, BARBIE_CHARM_SCHOOL, BARBIE_FAIRYTOPIA_MORE, BARBIE_FAIRY_SECRET, BARBIE_POPSTAR, BARBIE_MERMAID2, BARBIE_SECRET_DOOR } from './more';

export const barbie: ShowConfig = {
  id: 'barbie',
  name: 'Barbie Movies',
  kind: 'Animated movies',
  place: 'the classic animated movies',
  theme: 'dream',
  questions: [...BARBIE_QUESTIONS, ...BARBIE_MERMAIDIA, ...BARBIE_RAINBOW, ...BARBIE_THUMBELINA, ...BARBIE_CHARM_SCHOOL, ...BARBIE_FAIRYTOPIA_MORE, ...BARBIE_FAIRY_SECRET, ...BARBIE_POPSTAR, ...BARBIE_MERMAID2, ...BARBIE_SECRET_DOOR],
  host: GLIMMER,
  ranks: [
    { title: 'Queen', line: 'Royalty of every kingdom, from Parthenia to Paris.' },
    { title: 'Princess', line: 'Truly magical. One step from the crown.' },
    { title: 'Fairy', line: 'Lovely work. Rewatch a favorite and come back.' },
    { title: 'Dreamer', line: 'Every fairy tale starts with a dream. Go again!' },
  ],
  medals: ['trophy', 'crown', 'wand'],
  pronounce: {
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
  },
};
