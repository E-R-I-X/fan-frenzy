'use client';
// Your profile: pick a picture and colour, set your name and favourite quiz, and see your numbers,
// badges, most-played quizzes and the challenges you've sent.
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Avatar from './Avatar';
import Switch from './Switch';
import Backdrop from './Backdrop';
import { ProfileNumbers } from './ProfileCard';
import SaveCard from './SaveCard';
import BottomNav from './BottomNav';
import { Flame } from './Icons';
import SiteHeader from './SiteHeader';
import Sprite from './Sprite';
import { logEvent } from '@/lib/analytics';
import { BADGES, dailyStreak, earnedBadges, playerStats } from '@/lib/badges';
import { challengePath, madeChallenges } from '@/lib/challenge';
import { AVATAR_COLORS, AVATARS, favouriteShow, publicStats, queueSync, syncProfile, updateProfile, useProfile } from '@/lib/profile';
import { updateSettings, useSettings } from '@/lib/settings';
import { ReminderSettings } from './Reminder';
import { dayKey, dailyResult } from '@/lib/daily';
import { dayBefore, quizStreak, type DailyQuiz } from '@/lib/streaks';
import type { ReminderInfo } from '@/lib/reminders';
import { QUIZ_LIST, QUIZ_NAMES } from '@/lib/catalog';
import { onlineReady, supabase } from '@/lib/supabase';

interface ChallengeSummary {
  played: number;
  beat: number;
}

export default function ProfileApp({ dailies = [] }: { dailies?: Pick<DailyQuiz, 'home' | 'id' | 'name'>[] }) {
  const profile = useProfile();
  const settings = useSettings();
  const [ready, setReady] = useState(false);
  const [name, setName] = useState('');
  const [online, setOnline] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [summaries, setSummaries] = useState<Record<string, ChallengeSummary>>({});
  const [edited, setEdited] = useState(false);
  const [peek, setPeek] = useState<string | null>(null);

  // everything here comes from this device, so wait until we're in the browser
  useEffect(() => {
    setReady(true);
  }, []);
  // show the saved name once it has loaded (and if it changes elsewhere, e.g. from a results screen)
  useEffect(() => {
    setName(settings.name);
  }, [settings.name]);

  const stats = useMemo(() => (ready ? publicStats() : {}), [ready, profile, settings.name]);
  const per = ready ? playerStats().per : {};
  const earned = ready ? earnedBadges() : {};
  const made = ready ? madeChallenges() : [];
  const fav = ready ? favouriteShow(profile) : '';
  const most = Object.entries(per)
    .map(([id, n]) => ({ id, n, name: id === 'mix' ? 'Mixed rounds' : (QUIZ_NAMES[id] ?? id) }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 6);
  const top = Math.max(1, ...most.map((m) => m.n));

  // how your challenges went: how many friends played, and how many beat you
  useEffect(() => {
    const sb = supabase();
    if (!ready || !sb || !made.length) return;
    const codes = made.slice(0, 30).map((m) => m.code);
    void (async () => {
      const { data } = await sb.from('challenge_results').select('code, score, correct').in('code', codes).limit(1000);
      const out: Record<string, ChallengeSummary> = {};
      for (const m of made) out[m.code] = { played: 0, beat: 0 };
      for (const r of (data || []) as { code: string; score: number; correct: number }[]) {
        const mine = made.find((m) => m.code === r.code);
        if (!mine) continue;
        out[r.code].played++;
        if (r.score > mine.score || (r.score === mine.score && r.correct > mine.correct)) out[r.code].beat++;
      }
      setSummaries(out);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  function change(patch: Parameters<typeof updateProfile>[0]) {
    updateProfile(patch);
    if (!edited) {
      setEdited(true);
      logEvent('profile', { info: { first: !settings.name } });
    }
  }

  async function saveName() {
    const n = name.trim().slice(0, 20);
    if (n === settings.name) return;
    updateSettings({ name: n, autoName: false });
    queueSync(0);
  }

  async function saveNow() {
    await saveName();
    setOnline('saving');
    setOnline((await syncProfile()) ? 'saved' : 'error');
  }

  return (
    <div className="app" data-theme="hub">
      <Backdrop theme="hub" />
      <SiteHeader />
      <main className="band">
        <div className="wrap narrow">
          <Link className="pill back" href="/">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
            Home
          </Link>

          <div className="card panel profile">
            <div className="pcard-top">
              {ready ? <Avatar name={profile.avatar} color={profile.color} size="lg" label="Your picture" /> : <span className="av av-lg" />}
              <div className="grow">
                <label className="field-label" htmlFor="p-name">
                  Your name
                </label>
                <input
                  id="p-name"
                  value={name}
                  maxLength={20}
                  placeholder="Pick a name"
                  autoComplete="nickname"
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => void saveName()}
                />
                <small className="note">Used on leaderboards, challenges and battles. Use a nickname rather than your real name.</small>
                <div className="boardswitch">
                  <Switch id="p-board" label="Show me on leaderboards" note="Your daily scores and new bests go up by themselves." checked={settings.board} onChange={(on) => updateSettings({ board: on })} />
                </div>
              </div>
            </div>

            <h2 className="sub">Daily reminders</h2>
            <div className="rm-settings">
              <ReminderSettings fallback={() => reminderFor(dailies, fav)} />
            </div>

            <h2 className="sub">Your picture</h2>
            <div className="avgrid" role="radiogroup" aria-label="Picture">
              {AVATARS.map((a) => (
                <button key={a} type="button" role="radio" aria-checked={ready && profile.avatar === a} aria-label={a} className={ready && profile.avatar === a ? 'on' : ''} onClick={() => change({ avatar: a })}>
                  <Avatar name={a} color={profile.color} size="sm" />
                </button>
              ))}
            </div>
            <h2 className="sub" id="badges">
              Badge pictures · {BADGES.filter((b) => earned[b.id]).length}/{BADGES.length}
            </h2>
            <p className="note">Every badge you earn unlocks its picture. Tap a locked one to see how to earn it.</p>
            <div className="avgrid badgegrid" role="radiogroup" aria-label="Badge pictures">
              {BADGES.map((b) => {
                const got = ready && !!earned[b.id];
                const on = ready && profile.avatar === b.icon;
                return (
                  <button
                    key={b.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    aria-label={got ? `${b.name} badge picture` : `${b.name}, locked: ${b.how}`}
                    className={`${on ? 'on' : ''}${got ? '' : ' locked'}${peek === b.id ? ' peek' : ''}`}
                    onClick={() => {
                      setPeek(b.id);
                      if (got) change({ avatar: b.icon });
                    }}
                  >
                    <Avatar name={b.icon} color={got ? profile.color : '#d9cbd9'} size="sm" />
                    {got ? null : (
                      <span className="lock" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="16" height="16">
                          <rect x="5" y="10" width="14" height="10" rx="2" fill="currentColor" />
                          <path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2.6" />
                        </svg>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {peek ? (
              (() => {
                const b = BADGES.find((x) => x.id === peek)!;
                const got = !!earned[b.id];
                return (
                  <p className={`badge-peek${got ? ' got' : ''}`} role="status">
                    <b>{b.name}</b> {got ? `· earned ${earned[b.id]}. ${profile.avatar === b.icon ? 'It’s your picture now.' : ''}` : `· ${b.how}`}
                  </p>
                );
              })()
            ) : null}
            <details className="badge-all">
              <summary>All badges and how to earn them</summary>
              <ul className="badge-list all">
                {BADGES.map((b) => (
                  <li key={b.id} className={earned[b.id] ? 'got' : 'not'}>
                    <svg viewBox="0 0 120 120" aria-hidden="true">
                      <Sprite name={b.icon} />
                    </svg>
                    <div>
                      <b>{b.name}</b>
                      <small>{earned[b.id] ? `Earned ${earned[b.id]}` : b.how}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </details>

            <h2 className="sub">Colour</h2>
            <div className="colgrid" role="radiogroup" aria-label="Colour">
              {AVATAR_COLORS.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={ready && profile.color === i}
                  aria-label={`Colour ${i + 1}`}
                  className={ready && profile.color === i ? 'on' : ''}
                  style={{ background: c }}
                  onClick={() => change({ color: i })}
                />
              ))}
            </div>

            <label className="field-label" htmlFor="p-fav">
              Favourite quiz
            </label>
            <select id="p-fav" value={ready ? profile.fav : ''} onChange={(e) => change({ fav: e.target.value })}>
              <option value="">{fav && !profile.fav ? `Most played (${QUIZ_NAMES[fav] ?? fav})` : 'Most played'}</option>
              {QUIZ_LIST.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            {onlineReady ? (
              <div className="row publicrow">
                <p className="note">
                  Other players see your picture, name, favourite quiz and the numbers below when they tap your name on a leaderboard or challenge.
                </p>
                <button type="button" className="btn" disabled={!name.trim() || online === 'saving'} onClick={() => void saveNow()}>
                  {online === 'saving' ? 'Saving…' : online === 'saved' ? 'Saved!' : 'Update my public card'}
                </button>
                {online === 'error' ? <p className="error">Couldn&apos;t save right now. It will try again after your next round.</p> : null}
              </div>
            ) : null}
          </div>

          <div className="card panel">
            <h2 className="sub">Your numbers</h2>
            {ready && dailyStreak() ? (
              <p className="daystreak">
                <Flame /> {dailyStreak()}-day streak on the dailies
              </p>
            ) : null}
            <ProfileNumbers stats={stats} />
            {ready && !stats.rounds ? <p className="note">Play a round and your numbers will start filling in.</p> : null}
          </div>

          {ready ? <SaveCard rounds={stats.rounds ?? 0} /> : null}

          {most.length ? (
            <div className="card panel">
              <h2 className="sub">Most played</h2>
              <ol className="mostlist">
                {most.map((m) => (
                  <li key={m.id}>
                    <span className="ml-name">{m.name}</span>
                    <span className="ml-bar" aria-hidden="true">
                      <i style={{ width: `${(m.n / top) * 100}%` }} />
                    </span>
                    <b>
                      {m.n} {m.n === 1 ? 'round' : 'rounds'}
                    </b>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {made.length ? (
            <div className="card panel">
              <h2 className="sub">Challenges you&apos;ve sent</h2>
              <ul className="madelist">
                {made.map((m) => {
                  const sum = summaries[m.code];
                  return (
                    <li key={m.code}>
                      <Link href={challengePath(m.show, m.code)}>
                        <b>{QUIZ_NAMES[m.show] ?? m.show}</b>
                        <small>
                          You: {m.correct}/{m.total} · {m.score.toLocaleString('en-US')} points ·{' '}
                          {new Date(m.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                        </small>
                        <span className="madestat">
                          {sum ? (sum.played ? `${sum.played} played · ${sum.beat ? `${sum.beat} beat you` : 'nobody has beaten you'}` : 'Nobody has played it yet') : ''}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </main>
      <BottomNav on="me" />
    </div>
  );
}

/**
 * Turning reminders on from the profile page: the daily they'll point to. Your favourite quiz's daily, else the
 * one with your longest streak going, else the most popular. Each daily you play moves it to that one.
 */
function reminderFor(dailies: Pick<DailyQuiz, 'home' | 'id' | 'name'>[], fav: string): ReminderInfo | null {
  if (!dailies.length) return null;
  const today = dayKey();
  const favDaily = dailies.find((d) => d.id === fav || d.home === fav);
  const best = [...dailies].sort((a, b) => quizStreak(b.home, today) - quizStreak(a.home, today))[0];
  const d = favDaily ?? (quizStreak(best.home, today) > 0 ? best : dailies[0]);
  const streak = quizStreak(d.home, today);
  const day = dailyResult(d.home, today) ? today : streak > 0 ? dayBefore(today) : null;
  return { quiz: d.id, name: d.name, streak, day };
}
