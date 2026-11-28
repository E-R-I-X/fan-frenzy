import type { RefObject } from 'react';
import type { ThemeId } from '@/lib/types';
import Medallion from './Medallion';
import Porthole from './Porthole';

export { RING } from './Porthole';

/** Picks the timer that fits the show's theme. Both use the same ring size, so the countdown works the same. */
export default function TimerFrame(props: {
  theme: ThemeId;
  sprite: string;
  secs: number;
  hurry: boolean;
  reading: boolean;
  ringRef: RefObject<SVGCircleElement | null>;
}) {
  const { theme, ...rest } = props;
  return theme === 'scroll' ? <Medallion {...rest} /> : <Porthole {...rest} />;
}
