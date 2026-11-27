// Every show on Fan Frenzy. To add one: create lib/shows/<id>/ like the SpongeBob folder,
// give it a theme (see app/globals.css), and list it here.
import type { ShowConfig } from '../types';
import { spongebob } from './spongebob';

export const SHOWS: ShowConfig[] = [spongebob];

export const COMING_SOON = ['Next cartoon', 'Movie night', 'TV & anime'];

export function getShow(id: string): ShowConfig | undefined {
  return SHOWS.find((s) => s.id === id);
}
