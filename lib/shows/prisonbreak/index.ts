import type { ShowConfig } from '../../types';
import { DIGBY } from './host';
import { PRISON_BREAK_QUESTIONS } from './questions';

export const prisonBreak: ShowConfig = {
  id: 'prison-break',
  name: 'Prison Break',
  kind: 'TV series',
  place: "Fox River",
  theme: 'yard',
  questions: PRISON_BREAK_QUESTIONS,
  host: DIGBY,
  ranks: [
    { title: "Master Planner", line: "Over the wall and far away. You know every step." },
    { title: "Map Reader", line: "One more fence to go. Play again for the top." },
    { title: "Tunnel Digger", line: "Good digging! Keep going and you will see daylight." },
    { title: "New Arrival", line: "Every great escape starts with a small spoon. Go again!" },
  ],
  medals: ["key", "map", "star"],
  pronounce: {
    "Scofield": "Skoh-field",
    "Sucre": "Soo-kray",
    "Abruzzi": "Uh-broot-see",
    "Mahone": "Muh-hone",
    "Tancredi": "Tan-kray-dee",
    "Maricruz": "Mah-ree-crooz",
    "Lechero": "Leh-chair-oh",
    "Scylla": "Sill-uh",
    "Patoshik": "Puh-toe-shick",
    "Ogygia": "Oh-jij-ee-uh",
    "Apolskis": "Uh-pol-skis",
    "Kaniel Outis": "Kan-yel Oh-tis",
    "Sana'a": "Sah-nah",
    "Steadman": "Sted-man",
  },
};
