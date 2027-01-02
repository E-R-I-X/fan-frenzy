'use client';
// "Show the result" after a battle: a picture with everyone's score on it, like the one after a solo round.
import { useEffect, useState } from 'react';
import Avatar from './Avatar';
import { PictureCard } from './ScorePicture';
import { battleCaption, battleWords, drawBattlePic, type BattlePicData } from '@/lib/battlepic';
import { shareUrl } from '@/lib/share';
import type { ShowConfig } from '@/lib/types';

export default function BattlePicture({ show, data, page }: { show: ShowConfig; data: BattlePicData; page: string }) {
  // the picture keeps everyone who played, even after they leave the room
  const [kept, setKept] = useState(data);
  useEffect(() => {
    if (data.faces.length > kept.faces.length) setKept(data);
  }, [data, kept]);
  const w = battleWords(kept);
  return (
    <PictureCard
      show={show}
      id={JSON.stringify(kept)}
      heading="Show the result"
      button="result"
      alt={`The result picture: ${w.title}. ${w.headline}`}
      faces={kept.faces.map((f, i) => (
        <div key={i}>{f.av ? <Avatar name={f.av} color={f.color} /> : null}</div>
      ))}
      draw={(look, art) => drawBattlePic(kept, look, art)}
      what="battle"
      page={page}
      link={async () => ({ text: battleCaption(kept), url: shareUrl(page) })}
    />
  );
}
