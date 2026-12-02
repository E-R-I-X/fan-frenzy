// Champions League: new questions (v13).
import { P, type Hand } from '../types';

export const NEW_CHAMPIONS_LEAGUE: Hand[] = [
  [1, 'Which club has won the most European Cups and Champions Leagues?', 'Real Madrid', ['AC Milan', 'Bayern Munich', 'Liverpool'], 'bigcup'],
  [1, 'Who coached Liverpool to the 2019 Champions League?', 'Jürgen Klopp', ['Brendan Rodgers', 'Rafael Benítez', 'Arne Slot'], 'tactics', P],
  [1, 'Who coached Chelsea to the 2021 Champions League?', 'Thomas Tuchel', ['Frank Lampard', 'Antonio Conte', 'Maurizio Sarri'], 'tactics', P],
  [1, 'Who was Chelsea’s interim coach when they won the 2012 Champions League?', 'Roberto Di Matteo', ['Rafael Benítez', 'André Villas-Boas', 'Guus Hiddink'], 'tactics', ['di matteo']],
  [1, 'Who coached Manchester City to their first Champions League, in 2023?', 'Pep Guardiola', ['Manuel Pellegrini', 'Roberto Mancini', 'Enzo Maresca'], 'tactics', P],
  [1, 'Which club did Barcelona beat in the 2011 final at Wembley?', 'Manchester United', ['Arsenal', 'Chelsea', 'Bayern Munich'], 'bigcup'],
  [1, 'Which club did Liverpool beat in the 2019 final?', 'Tottenham Hotspur', ['Ajax', 'Barcelona', 'Manchester City'], 'bigcup'],
  [1, 'Which club did Manchester City beat in the 2023 final?', 'Inter Milan', ['Real Madrid', 'AC Milan', 'Bayern Munich'], 'bigcup'],
  [2, 'By the end of 2024, how many European Cups and Champions Leagues had Real Madrid won?', '15', ['13', '14', '16'], 'bigcup'],
  [2, 'In which city did Barcelona beat Manchester United in the 2009 final?', 'Rome', ['Moscow', 'Madrid', 'Athens'], 'map', ['roma']],
];
