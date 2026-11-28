import type { ShowConfig } from '../types';
import { aot } from './aot';
import { avatar } from './avatar';
import { barbie } from './barbie';
import { gameShakers } from './gameshakers';
import { henryDanger } from './henrydanger';
import { miraculous } from './miraculous';
import { spongebob } from './spongebob';
import { thundermans } from './thundermans';
import { tvd } from './tvd';
import { victorious } from './victorious';

export const SHOWS: ShowConfig[] = [spongebob, avatar, aot, barbie, tvd, gameShakers, thundermans, victorious, henryDanger, miraculous];

export const COMING_SOON = ['More shows soon'];

export function getShow(id: string) {
  return SHOWS.find((s) => s.id === id);
}
