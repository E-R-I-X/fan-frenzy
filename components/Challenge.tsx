'use client';
// Challenge a friend: make a link after a solo round, accept one, and see the head-to-head.
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import Avatar from './Avatar';
import BadgeToast from './BadgeToast';
import { BackIcon } from './Battle';
import ProfileCard from './ProfileCard';
import ShareBar from './ShareBar';
import { logEvent } from '@/lib/analytics';
import { recordChallengeMade, recordChallengePlayed, type Badge } from '@/lib/badges';
import {
  challengePath,
  compare,
  isMine,
  marksOf,
  playedChallenge,
  rememberPlayed,
  resolveChallenge,
  type Challenge,
  type ChallengeEntry,
} from '@/lib/challenge';
import { createChallenge, loadChallenge, postChallengeResult } from '@/lib/challenge-online';
import { fetchProfiles, getProfile, queueSync, type PublicProfile } from '@/lib/profile';
import { MODES } from '@/lib/scoring';
import { updateSettings, useSettings } from '@/lib/settings';
import { onlineReady } from '@/lib/supabase';
import type { RoundResult, ShowConfig } from '@/lib/types';

export interface ChallengePlay {
  challenge: Challenge;
  ids: number[];
  opts: string[][];
  positions: number[];
}

const pts = (n: number) => n.toLocaleString('en-US');

// ---------------- after a solo round: make a link ----------------

export function ChallengeMaker({ show, result, onOpen }: { show: ShowConfig; result: RoundResult; onOpen: (code: string) => void }) {
  const settings = useSettings();
  const [name, setName] = useState(settings.name);
  const [state, setState] = useState<'idle' | 'making' | 'error'>('idle');
  const [code, setCode] = useState<string | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);
  if (!onlineReady || result.kind !== 'solo' || result.seed == null || result.log.length < 5) return null;

  async function make(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    updateSettings({ name: n });
    setState('making');
    const c = await createChallenge(result, show.questions, n, getProfile().id);
    if (c) {
      setCode(c);
      setState('idle');
      setBadges(recordChallengeMade());
      queueSync(0);
      logEvent('challenge_make', { show: show.id, mode: result.mode, n: result.total, score: result.score, correct: result.correct, info: { code: c } });
    } else setState('error');
  }

  const text = [
    `🎯 Fan Frenzy challenge · ${show.name}`,
    `I got ${result.correct}/${result.total} (${pts(result.score)} points) in ${MODES[result.mode].label.toLowerCase()}.`,
    `Same ${result.total} questions, same order. Can you beat me?`,
  ].join('\n');

  return (
    <div className="card challenge-make">
      <h2 className="sub">Challenge a friend</h2>
      {code ? (
        <>
          <p className="note">
            Your challenge is ready. Whoever opens the link gets these exact {result.total} questions, then sees how they did against you.
          </p>
          <ShareBar text={text} path={challengePath(show.id, code)} label="Send your challenge" what="challenge" />
          <BadgeToast badges={badges} />
          <button type="button" className="btn" onClick={() => onOpen(code)}>
            See who&apos;s played it
          </button>
        </>
      ) : (
        <form onSubmit={make}>
          <p className="note">Send a friend these exact {result.total} questions and find out who knows {show.name} better.</p>
          <div className="row">
            {settings.name ? null : (
              <input value={name} maxLength={20} placeholder="Your name" autoComplete="nickname" aria-label="Your name" onChange={(e) => setName(e.target.value)} />
            )}
            <button type="submit" className="btn btn-sun" disabled={!name.trim() || state === 'making'}>
              {state === 'making' ? 'Making your link…' : 'Get a challenge link'}
            </button>
          </div>
          {state === 'error' ? <p className="error">Couldn&apos;t make a link right now. Try again in a moment.</p> : null}
        </form>
      )}
    </div>
  );
}

// ---------------- opening a link ----------------

export function ChallengeIntro({ show, code, onPlay, onBack }: { show: ShowConfig; code: string; onPlay: (p: ChallengePlay) => void; onBack: () => void }) {
  const [data, setData] = useState<{ challenge: Challenge; entries: ChallengeEntry[] } | 'missing' | 'error' | null>(null);
  const opened = useRef(false);

  useEffect(() => {
    let alive = true;
    if (!onlineReady) return;
    loadChallenge(code).then((r) => {
      if (!alive) return;
      setData(r === null ? 'error' : r);
      if (r && typeof r === 'object' && !isMine(code) && !opened.current) {
        opened.current = true;
        logEvent('challenge_open', { show: show.id, info: { code, played: !!playedChallenge(code) } });
      }
    });
    return () => {
      alive = false;
    };
  }, [code]);

  const resolved = useMemo(() => (data && typeof data === 'object' ? resolveChallenge(show.questions, data.challenge) : null), [data, show.questions]);

  let body: ReactNode;
  if (!onlineReady) body = <p>Challenges need Supabase. Add your Supabase URL and key (see the README) and redeploy.</p>;
  else if (data === null) body = <p className="note">Loading the challenge…</p>;
  else if (data === 'missing') body = <p>There&apos;s no challenge with the code {code}. Check the link and try again.</p>;
  else if (data === 'error') body = <p className="error">Couldn&apos;t load the challenge right now. Try again in a moment.</p>;
  else if (data.challenge.show !== show.id) body = <p>This challenge is for a different quiz.</p>;
  else {
    const c = data.challenge;
    const mine = isMine(code);
    const done = playedChallenge(code);
    const usable = resolved && resolved.ids.length >= Math.min(5, c.total);
    body = (
      <>
        <ChallengerHead challenge={c} mine={mine} />
        {mine ? (
          <p className="note">This is your challenge. Send the link to more friends, and check back here to see how they did.</p>
        ) : done ? (
          <p className="note">
            You&apos;ve played this one: {done.correct}/{done.total} for {pts(done.score)} points.
          </p>
        ) : !usable ? (
          <p>This challenge&apos;s questions have changed since it was made, so it can&apos;t be played any more.</p>
        ) : (
          <>
            <p className="lead">
              Same {resolved!.ids.length} questions, same order, same options{c.mode === 'type' ? ' (type your answers)' : ''}. Can you beat {c.name}?
            </p>
            <div className="row">
              <button type="button" className="btn btn-sun" onClick={() => onPlay({ challenge: c, ...resolved! })}>
                Accept the challenge
              </button>
              <button type="button" className="btn" onClick={onBack}>
                Not now
              </button>
            </div>
          </>
        )}
        <ChallengeBoard challenge={c} entries={data.entries} me={done ? { ...done } : null} />
        {mine || done ? (
          <ShareBar
            text={`🎯 Fan Frenzy challenge · ${show.name}\n${c.name} got ${c.correct}/${c.total} (${pts(c.score)} points). Can you beat that?`}
            path={challengePath(show.id, code)}
            label="Send this challenge to someone else"
            what="challenge"
          />
        ) : null}
      </>
    );
  }

  return (
    <section className="band">
      <div className="wrap narrow">
        <button type="button" className="pill back" onClick={onBack}>
          <BackIcon /> Back
        </button>
        <div className="card panel challenge">
          <h2 className="title">Challenge</h2>
          {body}
        </div>
      </div>
    </section>
  );
}

function ChallengerHead({ challenge: c, mine }: { challenge: Challenge; mine: boolean }) {
  const [p, setP] = useState<PublicProfile | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (c.profile_id) fetchProfiles([c.profile_id]).then((m) => setP(m[c.profile_id!] ?? null));
  }, [c.profile_id]);
  return (
    <div className="ch-head">
      {p ? (
        <button type="button" className="ch-av" aria-label={`See ${c.name}'s profile`} onClick={() => setOpen(true)}>
          <Avatar name={p.avatar} color={p.color} size="md" />
        </button>
      ) : null}
      <div>
        <b>{mine ? 'You' : c.name}</b> {mine ? 'scored' : 'challenged you and scored'}{' '}
        <b>
          {c.correct}/{c.total}
        </b>{' '}
        · {pts(c.score)} points
        <small>{MODES[c.mode].label}</small>
      </div>
      {open && p ? <ProfileCard profile={p} onClose={() => setOpen(false)} /> : null}
    </div>
  );
}

// ---------------- everyone who has taken it ----------------

interface Row extends ChallengeEntry {
  tag?: string;
  you?: boolean;
}

export function ChallengeBoard({ challenge: c, entries, me }: { challenge: Challenge; entries: ChallengeEntry[]; me: ChallengeEntry | null }) {
  const [profiles, setProfiles] = useState<Record<string, PublicProfile>>({});
  const [open, setOpen] = useState<PublicProfile | null>(null);
  const myId = getProfile().id;
  const rows = useMemo(() => {
    const out: Row[] = [{ name: c.name, profile_id: c.profile_id, score: c.score, correct: c.correct, total: c.total, marks: c.marks, created_at: c.created_at, tag: 'Challenger', you: isMine(c.code) }];
    let foundMe = false;
    for (const e of entries) {
      const you = !!me && !foundMe && ((e.profile_id && e.profile_id === myId) || (e.name === me.name && e.score === me.score));
      if (you) foundMe = true;
      out.push({ ...e, you });
    }
    // our own result may not be back from the server yet
    if (me && !foundMe) out.push({ ...me, you: true });
    return out.sort((a, b) => -compare(a, b) || a.created_at.localeCompare(b.created_at));
  }, [c, entries, me, myId]);

  useEffect(() => {
    fetchProfiles(rows.map((r) => r.profile_id)).then(setProfiles);
  }, [rows]);

  if (rows.length < 2) return <p className="note">Nobody has taken this challenge yet.</p>;
  return (
    <>
      <h3 className="sub">Who&apos;s played it</h3>
      <ol className="board chboard">
        {rows.map((r, i) => {
          const p = r.profile_id ? profiles[r.profile_id] : undefined;
          return (
            <li key={`${r.name}-${r.created_at}-${i}`} className={`${i < 3 ? `top${i + 1}` : ''}${r.you ? ' me' : ''}`}>
              <span className="place">{i + 1}</span>
              {p ? (
                <button type="button" className="who-btn" onClick={() => setOpen(p)} aria-label={`See ${r.name}'s profile`}>
                  <Avatar name={p.avatar} color={p.color} size="xs" />
                </button>
              ) : null}
              <span className="who">
                <span className="nm">
                  {r.name}
                  {r.you ? ' (you)' : ''}
                </span>
                {r.tag ? <small className="tagchip">{r.tag}</small> : null}
              </span>
              <span className="nums">
                <b>{pts(r.score)}</b>
                <small>
                  {r.correct}/{r.total}
                </small>
              </span>
            </li>
          );
        })}
      </ol>
      {open ? <ProfileCard profile={open} onClose={() => setOpen(null)} /> : null}
    </>
  );
}

// ---------------- after playing a challenge ----------------

export function ChallengeVersus({ show, result, play }: { show: ShowConfig; result: RoundResult; play: ChallengePlay }) {
  const settings = useSettings();
  const c = play.challenge;
  const [name, setName] = useState(settings.name);
  const [post, setPost] = useState<'idle' | 'posting' | 'posted' | 'error'>(settings.name ? 'posting' : 'idle');
  const [entries, setEntries] = useState<ChallengeEntry[]>([]);
  const [myProfile, setMyProfile] = useState<PublicProfile | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);
  const me: ChallengeEntry = useMemo(
    () => ({ name: (name || 'You').trim(), profile_id: getProfile().id, score: Math.round(result.score), correct: result.correct, total: result.total, marks: marksOf(result.log), created_at: new Date().toISOString() }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [result],
  );
  // the challenger's marks, for the questions that were played
  const theirMarks = play.positions.map((p) => c.marks[p] === '1');
  const theirs = { score: c.score, correct: c.correct };
  const verdict = compare(me, theirs);

  async function send(n: string) {
    setPost('posting');
    const entry = { ...me, name: n };
    rememberPlayed(c.code, entry);
    const ok = await postChallengeResult(c.code, { name: n, profile_id: entry.profile_id, score: entry.score, correct: entry.correct, total: entry.total, marks: entry.marks });
    setPost(ok ? 'posted' : 'error');
    queueSync(0);
    const fresh = await loadChallenge(c.code);
    if (fresh && typeof fresh === 'object') setEntries(fresh.entries);
  }

  const once = useRef(false);
  useEffect(() => {
    // once per round, even when React runs effects twice while developing
    if (once.current) return;
    once.current = true;
    // remember it straight away, so the same link can't be replayed for a better score
    rememberPlayed(c.code, me);
    setBadges(recordChallengePlayed(verdict > 0));
    logEvent('challenge_play', { show: show.id, mode: c.mode, n: result.total, score: result.score, correct: result.correct, won: verdict > 0, info: { code: c.code, tie: verdict === 0 } });
    if (settings.name) void send(settings.name);
    fetchProfiles([c.profile_id]).then((m) => setMyProfile(c.profile_id ? (m[c.profile_id] ?? null) : null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submit(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    updateSettings({ name: n });
    void send(n);
  }

  const p = getProfile();
  return (
    <div className="card versus">
      <h2 className="sub">{verdict > 0 ? `You beat ${c.name}!` : verdict < 0 ? `${c.name} wins this time` : `It's a tie with ${c.name}!`}</h2>
      <BadgeToast badges={badges} />
      <div className="vs-row">
        <div className={`vs-side${verdict > 0 ? ' win' : ''}`}>
          <Avatar name={p.avatar} color={p.color} size="md" />
          <b>You</b>
          <span>
            {result.correct}/{result.total}
          </span>
          <strong>{pts(result.score)}</strong>
        </div>
        <span className="vs">VS</span>
        <div className={`vs-side${verdict < 0 ? ' win' : ''}`}>
          {myProfile ? <Avatar name={myProfile.avatar} color={myProfile.color} size="md" /> : <span className="av av-md av-blank">?</span>}
          <b>{c.name}</b>
          <span>
            {c.correct}/{c.total}
          </span>
          <strong>{pts(c.score)}</strong>
        </div>
      </div>
      <ol className="vs-marks" aria-label="Question by question">
        {result.log.map((l, i) => (
          <li key={i}>
            <span className="n">{i + 1}</span>
            <span className={l.ok ? 'ok' : 'no'} aria-label={l.ok ? 'You: right' : 'You: wrong'}>
              {l.ok ? '✓' : '✗'}
            </span>
            <span className={theirMarks[i] ? 'ok' : 'no'} aria-label={theirMarks[i] ? `${c.name}: right` : `${c.name}: wrong`}>
              {theirMarks[i] ? '✓' : '✗'}
            </span>
          </li>
        ))}
      </ol>
      <p className="note vs-key">Top row: you. Bottom row: {c.name}. Points also count how fast you answered.</p>
      {post === 'idle' ? (
        <form className="post" onSubmit={submit}>
          <label htmlFor="ch-name">Add your name to this challenge&apos;s scores</label>
          <div className="row">
            <input id="ch-name" value={name} maxLength={20} placeholder="Your name" autoComplete="nickname" onChange={(e) => setName(e.target.value)} />
            <button type="submit" className="btn btn-sun" disabled={!name.trim()}>
              Add my score
            </button>
          </div>
        </form>
      ) : null}
      {post === 'error' ? <p className="error">Couldn&apos;t save your score to the challenge right now.</p> : null}
      <ChallengeBoard challenge={c} entries={entries} me={post === 'idle' ? null : { ...me, name: name.trim() || me.name }} />
      <ShareBar
        text={`🎯 Fan Frenzy challenge · ${show.name}\n${verdict > 0 ? `I beat ${c.name}` : `${c.name} beat me`}: ${result.correct}/${result.total} vs ${c.correct}/${c.total}. Your turn!`}
        path={challengePath(show.id, c.code)}
        label="Pass the challenge on"
        what="challenge"
      />
    </div>
  );
}
