import type { ShowConfig } from '../../types';
import { TICK } from './host';
import { MONEY_HEIST_QUESTIONS } from './questions';

export const moneyHeist: ShowConfig = {
  id: 'money-heist',
  name: 'Money Heist',
  kind: 'TV series',
  place: "the Royal Mint",
  theme: 'vault',
  questions: MONEY_HEIST_QUESTIONS,
  host: TICK,
  ranks: [
    { title: "The Mastermind", line: "The whole plan is in your head. Not one mistake." },
    { title: "Right Hand", line: "So close to running the show. Once more." },
    { title: "Crew Member", line: "You earned your city name. Play again to move up." },
    { title: "New Recruit", line: "Take a seat in class. The lesson starts again!" },
  ],
  medals: ["coins", "hourglass", "star"],
  pronounce: {
    "Bogotá": "Boh-goh-tah",
    "Gaztambide": "Gaz-tam-bee-day",
    "Raquel": "Rah-kell",
    "Murillo": "Moo-ree-yo",
    "Gandía": "Gan-dee-uh",
    "Álex Pina": "Ah-lex Pee-nah",
    "Álvaro Morte": "Al-vah-roh Mor-tay",
    "Úrsula Corberó": "Oor-soo-luh Kor-beh-roh",
    "Fonollosa": "Foh-noh-yoh-suh",
    "Dalí": "Dah-lee",
    "Ágata": "Ah-gah-tah",
    "Aníbal": "Ah-nee-bal",
    "Cortés": "Kor-tez",
    "Sergio": "Sair-hee-oh",
    "Andrés": "Ahn-dress",
    "Bella Ciao": "Bell-uh Chow",
    "La Casa de Papel": "Lah Kah-sah day Pah-pell",
    "Tamayo": "Tah-my-oh",
    "Urbaneja": "Oor-bah-nay-hah",
    "Mariví": "Mah-ree-vee",
    "Palawan": "Puh-lah-wan",
  },
};
