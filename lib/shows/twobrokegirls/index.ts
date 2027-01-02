import type { ShowConfig } from '../../types';
import { BUTTERCUP } from './host';
import { TWO_BROKE_GIRLS_QUESTIONS } from './questions';

export const twoBrokeGirls: ShowConfig = {
  id: '2-broke-girls',
  name: '2 Broke Girls',
  kind: 'TV series',
  place: "the diner",
  theme: 'diner',
  questions: TWO_BROKE_GIRLS_QUESTIONS,
  host: BUTTERCUP,
  ranks: [
    { title: "Owner of the Diner", line: "Every order right. The tip jar is overflowing." },
    { title: "Head Baker", line: "So nearly perfect. One more batch!" },
    { title: "Good Waitress", line: "Solid shift. Coffee break, then go again." },
    { title: "New Hire", line: "Your first shift is always the hardest. Try again!" },
  ],
  medals: ["cupcake", "coins", "star"],
  pronounce: {
    "Oleg": "Oh-leg",
    "Golishevsky": "Goh-lih-shev-skee",
    "Kaczynski": "Kuh-zin-skee",
    "Joedth": "Joh-deth",
    "Nicolas": "Nee-koh-lah",
    "Deke": "Deek",
    "Cashandra": "Kuh-shan-druh",
    "Lamborghini": "Lam-bor-gee-nee",
    "Cronuts": "Kroh-nuts",
    "Ponzi": "Pon-zee",
    "Ruehl": "Rool",
    "Behrs": "Bairz",
  },
};
