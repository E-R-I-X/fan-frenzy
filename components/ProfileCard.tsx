'use client';
// Another player's card: their picture, favourite quiz and numbers. Opens when you tap their name.
import { useEffect, useRef } from 'react';
import Avatar from './Avatar';
import { BADGES } from '@/lib/badges';
import type { PublicProfile } from '@/lib/profile';
import { QUIZ_NAMES } from '@/lib/catalog';

export default function ProfileCard({ profile, onClose }: { profile: PublicProfile; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const st = profile.stats || {};
  const fav = profile.fav ? QUIZ_NAMES[profile.fav] : null;
  const since = profile.created_at ? new Date(profile.created_at).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : null;
  return (
    <div className="pcard-wrap" role="presentation" onClick={onClose}>
      <div className="card pcard" role="dialog" aria-modal="true" aria-label={`${profile.name}'s profile`} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="icon-btn pcard-x" aria-label="Close" onClick={onClose}>
          ✕
        </button>
        <div className="pcard-top">
          <Avatar name={profile.avatar} color={profile.color} size="lg" />
          <div>
            <h2 className="title">{profile.name}</h2>
            {fav ? <p className="note">Favourite quiz: {fav}</p> : null}
            {since ? <p className="note">Playing since {since}</p> : null}
          </div>
        </div>
        <ProfileNumbers stats={st} />
      </div>
    </div>
  );
}

export function ProfileNumbers({ stats: st }: { stats: PublicProfile['stats'] }) {
  return (
    <div className="stats pstats">
      <div>
        <b>{(st.rounds ?? 0).toLocaleString('en-US')}</b>
        <span>Rounds played</span>
      </div>
      <div>
        <b>{st.accuracy ?? 0}%</b>
        <span>Answers right</span>
      </div>
      <div>
        <b>{st.bestStreak ?? 0}</b>
        <span>Best streak</span>
      </div>
      <div>
        <b>{st.streak ?? 0}</b>
        <span>Daily streak</span>
      </div>
      <div>
        <b>{st.wins ?? 0}</b>
        <span>Battles won{st.battles ? ` of ${st.battles}` : ''}</span>
      </div>
      <div>
        <b>
          {st.badges ?? 0}/{BADGES.length}
        </b>
        <span>Badges</span>
      </div>
    </div>
  );
}
