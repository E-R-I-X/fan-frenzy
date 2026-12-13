'use client';
// Challenge a friend: make a link after a solo round, accept one, and see the head-to-head.
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import Avatar from './Avatar';
import BadgeToast from './BadgeToast';
import { BackIcon } from './Battle';
import ProfileCard from './ProfileCard';
import ShareBar from './ShareBar';
import { PlayIcon } from './PlayNow';
import { logEvent } from '@/lib/analytics';
import { recordChallengeMade, recordChallengePlayed, type Badge } from '@/lib/badges';
import {
  challengeLink,
  challengePath,
  compare,
  FAN_NAME,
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
import { copyText, nativeShare, shareText, shareUrl, whatsappLink } from '@/lib/share';
import { shortName } from '@/lib/streaks';
import { onlineReady } from '@/lib/supabase';
import type { RoundResult, ShowConfig } from '@/lib/types';

export interface ChallengePlay {
  challenge: Challenge;
  ids: number[];
  opts: string[][];
  positions: number[];
}

const pts = (n: number) => n.toLocaleString('en-US');

// ---------------- after a solo round: challenge a friend, or share your score as a challenge ----------------

/**
 * One tap makes the link (with your profile name, or "A Fan Frenzy fan") and opens the phone's share
 * sheet. Phones and computers without a share sheet get WhatsApp and Copy buttons instead.
 * "Share your score" sends the same challenge, with your score grid in the message.
 */
export function ChallengeShare({ show, result, onOpen, rematch }: { show: ShowConfig; result: RoundResult; onOpen: (code: string) => void; rematch?: string }) {
  const settings = useSettings();
  const [asName, setAsName] = useState(() => settings.name.trim() || FAN_NAME);
  const [editing, setEditing] = useState(false);
  // follow the saved name (it can be set on this same screen when a score goes on the leaderboard)
  useEffect(() => {
    if (!editing) setAsName(settings.name.trim() || FAN_NAME);
  }, [settings.name, editing]);
  const [state, setState] = useState<'idle' | 'making' | 'ready' | 'error'>('idle');
  const [code, setCode] = useState<string | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [copied, setCopied] = useState(false);
  const making = useRef<Promise<string | null> | null>(null);
  const canNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  if (!onlineReady || result.kind !== 'solo' || result.seed == null || result.log.length < 5) return null;

  const name = shortName(show.name);
  const message = (c: string, what: 'challenge' | 'score') => {
    const ask = `Same ${result.total} questions, can you beat me?`;
    const text =
      what === 'score'
        ? `${shareText({ title: show.name, score: result.score, correct: result.correct, total: result.total, log: result.log })}\n${ask}`
        : `${rematch ? `Your turn, ${rematch}! ` : ''}I scored ${result.correct}/${result.total} on ${name} in Fan Frenzy 🎯 ${ask}`;
    return { text, url: shareUrl(challengeLink(c, what === 'score' ? 'share' : 'challenge')), title: `Fan Frenzy · ${name} challenge` };
  };

  // the link is made once, the first time either button is tapped
  const ensure = (): Promise<string | null> => {
    if (code) return Promise.resolve(code);
    if (!making.current) {
      making.current = (async () => {
        setState('making');
        setEditing(false);
        const n = asName.trim() || FAN_NAME;
        if (n !== FAN_NAME && n !== settings.name) updateSettings({ name: n });
        const c = await createChallenge(result, show.questions, n, getProfile().id);
        if (c) {
          setCode(c);
          setState('ready');
          setBadges(recordChallengeMade());
          queueSync(0);
          logEvent('challenge_make', { show: show.id, mode: result.mode, n: result.total, score: result.score, correct: result.correct, info: { code: c } });
        } else {
          setState('error');
          making.current = null;
        }
        return c;
      })();
    }
    return making.current;
  };

  const logged = (via: string, what: string, c: string) => logEvent('share', { show: show.id, info: { via, what, page: `/c/${c}` } });

  async function send(what: 'challenge' | 'score') {
    const c = await ensure();
    if (!c) return;
    const m = message(c, what);
    const r = await nativeShare(m.text, m.url, m.title);
    if (r === 'shared') logged('native', what, c);
    // no share sheet (or the phone blocked it): the WhatsApp and Copy buttons below do the job
  }

  return (
    <div className="card challenge-make">
      <h2 className="sub">{rematch ? `Send it back to ${rematch}` : 'Challenge a friend'}</h2>
      <p className="note">
        {rematch
          ? `Send ${rematch} these exact ${result.total} questions and see who comes out on top.`
          : `Send a friend these exact ${result.total} questions. They see your score and try to beat it. No sign-up.`}
      </p>
      <div className="row share-actions">
        <button type="button" className="btn btn-sun big" disabled={state === 'making'} onClick={() => void send('challenge')}>
          <TargetIcon /> {state === 'making' ? 'Making your link…' : rematch ? `Challenge ${rematch} back` : 'Challenge a friend'}
        </button>
        <button type="button" className="btn" disabled={state === 'making'} onClick={() => void send('score')}>
          Share your score
        </button>
      </div>
      {state === 'error' ? <p className="error">Couldn&apos;t make a link right now. Try again in a moment.</p> : null}
      {code ? (
        <div className="share-ready">
          <p className="note">
            Your challenge is ready. {canNative ? 'Send it again, or pick an app:' : 'Send it with:'}
          </p>
          <div className="row">
            <a
              className="btn wa"
              href={whatsappLink(message(code, 'challenge').text, message(code, 'challenge').url)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logged('whatsapp', 'challenge', code)}
            >
              WhatsApp
            </a>
            <button
              type="button"
              className="btn"
              onClick={async () => {
                const m = message(code, 'challenge');
                if (await copyText(`${m.text}\n${m.url}`)) {
                  logged('copy', 'challenge', code);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }
              }}
            >
              {copied ? 'Copied!' : 'Copy link'}
            </button>
            <button type="button" className="btn" onClick={() => onOpen(code)}>
              See who&apos;s played it
            </button>
          </div>
          <BadgeToast badges={badges} />
        </div>
      ) : (
        <p className="asname">
          {editing ? (
            <>
              <label htmlFor="as-name">Your name on the challenge</label>{' '}
              <input id="as-name" value={asName === FAN_NAME ? '' : asName} maxLength={20} placeholder="Your name" autoComplete="nickname" onChange={(e) => setAsName(e.target.value || FAN_NAME)} />
            </>
          ) : (
            <>
              As <b>{asName}</b> ·{' '}
              <button type="button" className="linkbtn" onClick={() => setEditing(true)}>
                change name
              </button>
            </>
          )}
        </p>
      )}
    </div>
  );
}

function TargetIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ marginRight: 8 }}>
      <circle cx="12" cy="12" r="9.5" fill="#fff" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="5.5" fill="#ff6b5b" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    </svg>
  );
}

// ---------------- opening a link ----------------

export interface ChallengePreview {
  name: string;
  correct: number;
  total: number;
}

export function ChallengeIntro({
  show,
  code,
  preview,
  onPlay,
  onBack,
}: {
  show: ShowConfig;
  code: string;
  /** What the server already knows about the challenge (on /c/CODE pages), shown while the rest loads. */
  preview?: ChallengePreview | null;
  onPlay: (p: ChallengePlay) => void;
  onBack: () => void;
}) {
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
  else if (data === null) {
    if (preview)
      return <ChallengeLanding show={show} name={preview.name} correct={preview.correct} total={preview.total} score={-1} profileId={null} detail="Getting the questions ready…" others={[]} onBack={onBack} />;
    body = <p className="note">Loading the challenge…</p>;
  }
  else if (data === 'missing') body = <p>There&apos;s no challenge with the code {code}. Check the link and try again.</p>;
  else if (data === 'error') body = <p className="error">Couldn&apos;t load the challenge right now. Try again in a moment.</p>;
  else if (data.challenge.show !== show.id) body = <p>This challenge is for a different quiz.</p>;
  else {
    const c = data.challenge;
    const mine = isMine(code);
    const done = playedChallenge(code);
    const usable = resolved && resolved.ids.length >= Math.min(5, c.total);
    // a friend who hasn't played it yet: who to beat and a big Start button, before anything else
    if (!mine && !done && usable) {
      return (
        <ChallengeLanding
          show={show}
          name={c.name}
          correct={c.correct}
          total={c.total}
          score={c.score}
          profileId={c.profile_id}
          detail={`Same ${resolved!.ids.length} questions, same order${c.mode === 'type' ? ', type your answers' : ''}. Free, no sign-up.`}
          others={data.entries}
          onStart={() => onPlay({ challenge: c, ...resolved! })}
          onBack={onBack}
        />
      );
    }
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
        ) : null}
        <ChallengeBoard challenge={c} entries={data.entries} me={done ? { ...done } : null} />
        {mine || done ? (
          <ShareBar
            text={`🎯 Fan Frenzy challenge · ${show.name}\n${c.name} got ${c.correct}/${c.total} (${pts(c.score)} points). Can you beat that?`}
            path={challengeLink(code)}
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

/** What a friend sees when they open a challenge link: who scored what, and a Start button on screen straight away. */
function ChallengeLanding({
  show,
  name,
  correct,
  total,
  score,
  profileId,
  detail,
  others,
  onStart,
  onBack,
}: {
  show: ShowConfig;
  name: string;
  correct: number;
  total: number;
  /** The challenger's points, to rank them against everyone else (-1 when not known yet). */
  score: number;
  profileId: string | null;
  detail: string;
  others: ChallengeEntry[];
  onStart?: () => void;
  onBack: () => void;
}) {
  const [p, setP] = useState<PublicProfile | null>(null);
  useEffect(() => {
    if (profileId) fetchProfiles([profileId]).then((m) => setP(m[profileId] ?? null));
  }, [profileId]);
  // everyone who has played it, the challenger included
  const all = [{ name, correct, total, score }, ...others];
  const top = [...all].sort((a, b) => -compare(a, b))[0];
  const players = all.length;
  return (
    <section className="band">
      <div className="wrap narrow">
        <div className="card panel ch-landing">
          <div className="ch-who">
            {p ? <Avatar name={p.avatar} color={p.color} size="md" /> : null}
            <span className="ch-kicker">🎯 Fan Frenzy challenge</span>
          </div>
          <h1 className="ch-title">
            {name} scored {correct}/{total} on {show.name}. Can you beat it?
          </h1>
          <button type="button" className="btn btn-sun big ch-start" disabled={!onStart} onClick={onStart}>
            <PlayIcon /> {onStart ? 'Start the challenge' : 'Loading…'}
          </button>
          <p className="note">{detail}</p>
          {players > 1 ? (
            <p className="ch-count">
              {players} people have played this challenge. Top score: {top.correct}/{top.total} ({top.name}).
            </p>
          ) : null}
          <button type="button" className="linkbtn" onClick={onBack}>
            Not now, show me the {shortName(show.name)} quiz
          </button>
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

export function ChallengeVersus({ show, result, play, onChallengeBack }: { show: ShowConfig; result: RoundResult; play: ChallengePlay; onChallengeBack?: (name: string) => void }) {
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
      {onChallengeBack ? (
        <div className="vs-back">
          <button type="button" className="btn btn-sun big" onClick={() => onChallengeBack(c.name)}>
            Challenge {c.name} back
          </button>
          <small>Play a new round of {result.total}, then send it to {c.name} to beat.</small>
        </div>
      ) : null}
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
        path={challengeLink(c.code)}
        label="Pass the challenge on"
        what="challenge"
      />
    </div>
  );
}
