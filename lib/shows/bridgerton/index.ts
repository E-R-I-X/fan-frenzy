import type { ShowConfig } from '../../types';
import { DUCHESS } from './host';
import { BRIDGERTON_QUESTIONS } from './questions';

export const bridgerton: ShowConfig = {
  id: 'bridgerton',
  name: 'Bridgerton',
  kind: 'TV series',
  place: "the balls, the love stories and the gossip",
  theme: 'garden',
  questions: BRIDGERTON_QUESTIONS,
  host: DUCHESS,
  ranks: [
    { title: "Diamond of the Season", line: "Simply dazzling. Nobody else came close!" },
    { title: "Toast of the Ball", line: "So nearly perfect. One more dance!" },
    { title: "Welcome Guest", line: "Charming work. More tea, then again." },
    { title: "Newcomer", line: "Everyone is nervous at a first ball. Try again!" },
  ],
  medals: ["gem", "trophy", "flower"],
  pronounce: {
    "Bridgerton": "Brid-jer-ton",
    "Whistledown": "Whistle-down",
    "Eloise": "El-oh-eez",
    "Hyacinth": "High-uh-sinth",
    "Featherington": "Feh-ther-ing-ton",
    "Featheringtons": "Feh-ther-ing-tons",
    "Basset": "Bass-it",
    "Siena": "See-en-uh",
    "Delacroix": "Deh-luh-kwah",
    "Clyvedon": "Clive-don",
    "Edwina": "Ed-wee-nuh",
    "Sharma": "Shar-muh",
    "Debling": "Deb-ling",
    "Kilmartin": "Kil-mar-tin",
    "Araminta": "Ah-ruh-min-tuh",
    "Baek": "Beck",
    "Brimsley": "Brims-lee",
    "Augusta": "Or-gus-tuh",
    "Kabhi": "Kub-hee",
    "Regé-Jean": "Reh-gay Zhon",
    "Adjoa Andoh": "Ah-joh-uh An-doh",
    "Golda Rosheuvel": "Gol-duh Roh-shoo-vel",
  },
};
