'use client';
// A mixed battle. Someone joining doesn't know which quizzes the host picked until they're in, so this brings every
// quiz with it. It's only loaded when a mixed battle is opened (components/Later.tsx).
import { useMemo } from 'react';
import Battle from './Battle';
import { mixConfig } from '@/lib/mix';
import { SHOWS } from '@/lib/shows';
import type { ThemeId } from '@/lib/types';

export default function MixBattle({ ids, code, start, onTheme, onExit }: { ids: string[]; code?: string; start?: boolean; onTheme: (theme: ThemeId | 'hub') => void; onExit: () => void }) {
  const show = useMemo(() => mixConfig(SHOWS.filter((s) => ids.includes(s.id)), SHOWS[0]), [ids]);
  return <Battle show={show} mixIds={ids} allShows={SHOWS} initialCode={code} start={start} onTheme={onTheme} onExit={onExit} />;
}
