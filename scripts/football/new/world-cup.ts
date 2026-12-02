// World Cup: new questions (v13), including the 2026 tournament.
import { P, type Hand } from '../types';

export const NEW_WORLD_CUP: Hand[] = [
  [1, 'Who won the Golden Ball as the best player of the 2026 World Cup?', 'Rodri', ['Lionel Messi', 'Kylian Mbappé', 'Lamine Yamal'], 'star'],
  [1, 'Who became the first player to win two World Cup Golden Boots, in 2026?', 'Kylian Mbappé', ['Lionel Messi', 'Harry Kane', 'Erling Haaland'], 'cleat', P],
  [1, 'Which country won the 2018 World Cup?', 'France', ['Croatia', 'Belgium', 'England'], 'trophy'],
  [1, 'Which country hosted the 2022 World Cup?', 'Qatar', ['Saudi Arabia', 'United Arab Emirates', 'Russia'], 'map'],
  [1, 'Which country hosted the 2010 World Cup, the first in Africa?', 'South Africa', ['Nigeria', 'Egypt', 'Morocco'], 'map'],
  [1, 'Who coached France to the 2018 World Cup?', 'Didier Deschamps', ['Laurent Blanc', 'Zinedine Zidane', 'Raymond Domenech'], 'tactics', P],
  [1, 'Who coached Argentina to the 2022 World Cup?', 'Lionel Scaloni', ['Jorge Sampaoli', 'Gerardo Martino', 'Alejandro Sabella'], 'tactics', P],
  [1, 'Who coached Spain to the 2010 World Cup?', 'Vicente del Bosque', ['Luis Aragonés', 'Julen Lopetegui', 'Luis Enrique'], 'tactics', ['del bosque']],
  [1, 'What were the loud plastic horns heard all through the 2010 World Cup called?', 'Vuvuzelas', ['Didgeridoos', 'Kazoos', 'Shofars'], 'note', ['vuvuzela']],
  [1, 'Which country won the 2014 World Cup?', 'Germany', ['Argentina', 'Netherlands', 'Brazil'], 'trophy'],
  [2, 'How many goals did Kylian Mbappé score at the 2026 World Cup?', '10', ['8', '9', '12'], 'cleat'],
  [2, 'Which Spain goalkeeper won the 2026 Golden Glove, conceding only once all tournament?', 'Unai Simón', ['David Raya', 'Álex Remiro', 'Kepa Arrizabalaga'], 'gloves', ['simon', 'unai simon']],
  [2, 'Which Spain teenager won the 2026 World Cup Young Player award?', 'Pau Cubarsí', ['Lamine Yamal', 'Gavi', 'Dean Huijsen'], 'star', ['cubarsi']],
  [2, 'Which country knocked Brazil out of the 2022 World Cup on penalties?', 'Croatia', ['Argentina', 'Morocco', 'Netherlands'], 'card'],
  [2, 'What was the original World Cup trophy called?', 'The Jules Rimet Trophy', ['The FIFA Cup', 'The Coupe du Monde', 'The Victory Cup'], 'trophy', ['jules rimet']],
  [2, 'Which country kept the Jules Rimet Trophy for good after winning their third World Cup in 1970?', 'Brazil', ['Italy', 'Uruguay', 'West Germany'], 'trophy'],
  [3, 'What was the name of the dog that found the stolen World Cup trophy in London in 1966?', 'Pickles', ['Rex', 'Lucky', 'Spot'], 'paw'],
  [3, 'Which Belgian scored the only goal Spain conceded at the 2026 World Cup?', 'Charles De Ketelaere', ['Romelu Lukaku', 'Jérémy Doku', 'Leandro Trossard'], 'ball', ['de ketelaere']],
  [3, 'Which country won the Fair Play award at the 2026 World Cup?', 'Netherlands', ['Spain', 'Japan', 'Morocco'], 'medal', ['holland']],
  [3, 'Who headed Cameroon’s winner against holders Argentina in the opening game of Italia 90?', 'François Omam-Biyik', ['Roger Milla', 'Emmanuel Kundé', 'Cyrille Makanaky'], 'ball', ['omam biyik']],
  [3, 'Who scored West Germany’s winner in the 1974 World Cup final?', 'Gerd Müller', ['Paul Breitner', 'Franz Beckenbauer', 'Uli Hoeneß'], 'ball', P],
];
