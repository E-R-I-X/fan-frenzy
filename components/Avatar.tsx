'use client';
// A player's picture: one of the drawings on a coloured disc.
import Sprite from './Sprite';
import { avatarColor } from '@/lib/profile';

export default function Avatar({ name, color, size = 'sm', label }: { name: string; color: number | string; size?: 'xs' | 'sm' | 'md' | 'lg'; label?: string }) {
  const bg = typeof color === 'number' ? avatarColor(color) : color;
  return (
    <span className={`av av-${size}`} style={{ background: bg }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg viewBox="0 0 120 120">
        <Sprite name={name} />
      </svg>
    </span>
  );
}
