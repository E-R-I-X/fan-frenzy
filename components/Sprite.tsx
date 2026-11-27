import { SPRITES } from '@/lib/sprites';

/** One of the original drawings (see lib/sprites.ts), placed inside an <svg>. */
export default function Sprite({ name }: { name: string }) {
  return <g className="spr" dangerouslySetInnerHTML={{ __html: SPRITES[name] ?? SPRITES.shell }} />;
}
