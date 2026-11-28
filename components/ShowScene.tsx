import type { ThemeId } from '@/lib/types';
import ScrollScene from './ScrollScene';
import SeaScene from './SeaScene';

/** The picture for a show's ticket and menu, matched to its theme. */
export default function ShowScene({ theme, uid }: { theme: ThemeId; uid: string }) {
  return theme === 'scroll' ? <ScrollScene uid={uid} /> : <SeaScene uid={uid} />;
}
