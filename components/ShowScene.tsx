import type { ThemeId } from '@/lib/types';
import { DreamScene, NightScene, WallScene } from './Scenes';
import ScrollScene from './ScrollScene';
import SeaScene from './SeaScene';

/** The picture for a show's ticket and menu, matched to its theme. */
export default function ShowScene({ theme, uid }: { theme: ThemeId; uid: string }) {
  switch (theme) {
    case 'scroll':
      return <ScrollScene uid={uid} />;
    case 'wall':
      return <WallScene uid={uid} />;
    case 'dream':
      return <DreamScene uid={uid} />;
    case 'night':
      return <NightScene uid={uid} />;
    default:
      return <SeaScene uid={uid} />;
  }
}
