// Every show on Fan Frenzy. To add one: create lib/shows/<id>/ like the SpongeBob folder,
// give it a theme (see app/globals.css), and list it here.
import type { ShowConfig } from '../types';
import { aot } from './aot';
import { avatar } from './avatar';
import { barbie } from './barbie';
import { spongebob } from './spongebob';
import { tvd } from './tvd';

export const SHOWS: ShowConfig[] = [spongebob, avatar, aot, barbie, tvd];

export const COMING_SOON = ['More shows soon'];

export function getShow(id: string): ShowConfig | undefined {
  return SHOWS.find((s) => s.id === id);
}
