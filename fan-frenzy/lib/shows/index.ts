import type { ShowConfig } from '../types';
import { aot } from './aot';
import { avatar } from './avatar';
import { barbie } from './barbie';
import { championsLeague } from './championsleague';
import { footballQuiz } from './football';
import { gameShakers } from './gameshakers';
import { henryDanger } from './henrydanger';
import { miraculous } from './miraculous';
import { premierLeague } from './premierleague';
import { spongebob } from './spongebob';
import { thundermans } from './thundermans';
import { topLeagues } from './topleagues';
import { tvd } from './tvd';
import { victorious } from './victorious';

export const SHOWS: ShowConfig[] = [spongebob, avatar, aot, barbie, tvd, gameShakers, thundermans, victorious, henryDanger, miraculous, premierLeague, championsLeague, topLeagues, footballQuiz];


export function getShow(id: string) {
  return SHOWS.find((s) => s.id === id);
}
