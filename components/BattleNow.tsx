'use client';
// "Battle your friends" on the home page: tap it, pick a quiz, and a battle room opens ready to invite people.
// There's no box for a battle code here: a code only works on its own quiz's page, and friends join from the link.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ShowScene from './ShowScene';
import type { BattlePick } from '@/lib/battlepicks';
import { onlineReady } from '@/lib/supabase';

export default function BattleNow({ picks }: { picks: BattlePick[] }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!open) return;
    const d = box.current;
    d?.showModal();
    // the page behind stays where it is
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);
  if (!onlineReady) return null;
  return (
    <>
      <button type="button" className="btn battlenow" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <BattleIcon />
        <span>Battle your friends</span>
      </button>
      {open ? (
        <dialog
          ref={box}
          className="bpick"
          aria-labelledby="bpick-title"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            // a tap on the dark part closes it
            if (e.target === e.currentTarget) box.current?.close();
          }}
        >
          <div className="bpick-in">
            <div className="bpick-head">
              <h2 id="bpick-title">Pick a quiz to battle on</h2>
              <button type="button" className="bpick-x" aria-label="Close" onClick={() => box.current?.close()}>
                ×
              </button>
            </div>
            <div className="bpick-grid">
              {picks.map((p, n) => (
                <Link key={p.href} prefetch={false} href={p.href} className="hotone">
                  <span className="hotart" aria-hidden="true">
                    <ShowScene theme={p.theme} uid={`bp${n}`} />
                  </span>
                  <b>{p.name}</b>
                </Link>
              ))}
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}

function BattleIcon() {
  return (
    <svg viewBox="0 0 40 32" width="38" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="11" cy="10" r="6" fill="#ff5c5c" />
      <path d="M2 28c0-6 4-9 9-9s9 3 9 9z" fill="#ff5c5c" />
      <circle cx="29" cy="10" r="6" fill="#4aa8ff" />
      <path d="M20 28c0-6 4-9 9-9s9 3 9 9z" fill="#4aa8ff" />
    </svg>
  );
}
