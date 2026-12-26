'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import BadgeToast from './BadgeToast';
import { ChallengeShare, ChallengeVersus, type ChallengePlay } from './Challenge';
import SignInPrompt from './SignInPrompt';
import Reminder from './Reminder';
import { Flame } from './Icons';
import HostBubble from './HostBubble';
import ReportQuestion from './ReportQuestion';
import ScorePicture from './ScorePicture';
import Sprite from './Sprite';
import { logEvent } from '@/lib/analytics';
import { recordRound, type Badge } from '@/lib/badges';
import { dayKey, saveDailyResult, untilTomorrow } from '@/lib/daily';
import { familyWord } from '@/lib/family';
import { dailyLabel, quizStreak, shortName } from '@/lib/streaks';
import { resultLine, survivalLine } from '@/lib/host';
import { postScore } from '@/lib/online';
import { boardName } from '@/lib/boardname';
import { getProfile, queueSync } from '@/lib/profile';
import { bestKey, rankIndex, ROUND_SIZE } from '@/lib/scoring';
import { getSettings, updateSettings, useSettings } from '@/lib/settings';
import { picCaption } from '@/lib/scorepic';
import { shareUrl } from '@/lib/share';
import { QUIZ_LIST } from '@/lib/catalog';
import { sfx } from '@/lib/sfx';
import { say } from '@/lib/speech';
import { load, save } from '@/lib/storage';
import { onlineReady } from '@/lib/supabase';
import type { RoundResult, ShowConfig } from '@/lib/types';

const BEST_KEY = 'ff-best';

/** Survival has no fixed length, so its ranks go by how many you got right. */
function survivalRank(correct: number): 0 | 1 | 2 | 3 {
  return correct >= 25 ? 0 : correct >= 15 ? 1 : correct >= 7 ? 2 : 3;
}

export default function Results({
  show,
  result,
  onAgain,
  onMenu,
  onBoard,
  ownerOf,
  challenge,
  onChallenge,
  onChallengeBack,
  rematch,
  pageId,
}: {
  show: ShowConfig;
  result: RoundResult;
  onAgain: () => void;
  onMenu: () => void;
  onBoard: () => void;
  /** Mixed rounds: which show each question came from. */
  ownerOf?: (qi: number) => ShowConfig;
  /** Challenge rounds: the challenge that was played. */
  challenge?: ChallengePlay;
  /** Opens a challenge's page (after making one). */
  onChallenge?: (code: string) => void;
  /** After a challenge: play a new round to send back to the challenger. */
  onChallengeBack?: (name: string) => void;
  /** Set when this round is the one to send back to a challenger (their name). */
  rematch?: string;
  /** The quiz page this round was played on (a family's daily has the family's id instead). */
  pageId?: string;
}) {
  const settings = useSettings();
  const survival = result.kind === 'survival';
  const mix = !!ownerOf;
  const isChallenge = result.kind === 'challenge' && !!challenge;
  const rank = survival ? survivalRank(result.correct) : rankIndex(result.correct, result.total);
  const r = show.ranks[rank];
  const [hostText] = useState(() => (survival ? survivalLine(show.host, rank, result.correct) : resultLine(show.host, rank, result.correct, result.total)));
  const [best, setBest] = useState<{ value: number; isNew: boolean }>({ value: result.score, isNew: false });
  const [name, setName] = useState(settings.name);
  const [post, setPost] = useState<'idle' | 'posting' | 'posted' | 'error'>('idle');
  // scores go on the leaderboard by themselves: a daily always, other rounds when they beat your best
  const [auto, setAuto] = useState<'none' | 'posting' | 'posted' | 'kept'>('none');
  const [renaming, setRenaming] = useState(false);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [streak, setStreak] = useState(0);
  // set once this round is counted, so the install tip sees the right number of rounds
  const [counted, setCounted] = useState(false);
  const recorded = useRef(false);

  const topRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    // the game's buttons are gone: carry on from the result, not the top of the page
    topRef.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    // once per round (React may run this twice while developing)
    if (recorded.current) return;
    recorded.current = true;
    sfx.fanfare();
    const played = mix ? [...new Set(result.log.map((l) => ownerOf!(l.qi).id))] : [show.id];
    setBadges(recordRound(result, show.questions, played, QUIZ_LIST, mix));
    queueSync();
    const secs = result.log.length ? result.log.reduce((n, l) => n + l.secs, 0) / result.log.length : undefined;
    logEvent('round_end', {
      show: mix ? 'mix' : result.show,
      kind: mix && result.kind !== 'survival' ? 'mix' : result.kind,
      mode: result.mode,
      n: result.total,
      score: result.score,
      correct: result.correct,
      secs,
      info: { streak: result.bestStreak },
    });
    let newBest = false;
    if (result.kind === 'daily') {
      saveDailyResult(result);
      setStreak(quizStreak(result.show));
    }
    else if (result.kind !== 'challenge') {
      const all = load<Record<string, number>>(BEST_KEY, {});
      const key = survival ? `${result.show}-survival` : bestKey(result.show, result.mode, result.total);
      const prev = all[key] || 0;
      if (result.score > prev) {
        all[key] = result.score;
        save(BEST_KEY, all);
      }
      newBest = result.score > prev && result.score > 0;
      setBest({ value: Math.max(prev, result.score), isNew: newBest });
    }
    if (onlineReady && postable && getSettings().board) {
      if (result.kind === 'daily' || newBest) {
        const n = boardName();
        setName(n);
        setAuto('posting');
        void postScore({ show: result.show, mode: result.mode, kind: result.kind, day: result.day, name: n, score: result.score, correct: result.correct, total: result.total, autoName: getSettings().autoName }).then((ok) => {
          if (ok) {
            setAuto('posted');
            queueSync(0);
          } else {
            // couldn't post by itself: show the usual Post score form instead
            setAuto('none');
            setPost('error');
          }
        });
      } else setAuto('kept');
    }
    setCounted(true);
    if (getSettings().read) say(`${r.title}. ${hostText}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const avg = result.log.length ? result.log.reduce((n, l) => n + l.secs, 0) / result.log.length : 0;
  // solo rounds share as a challenge (same questions for the friend); everything else shares a link to the quiz
  const canChallenge = !mix && !!onChallenge && onlineReady && result.kind === 'solo' && result.seed != null && result.log.length >= 5;
  const page = pageId ?? show.id;
  const dailyName = show.family ? familyWord(show.family.name) : shortName(show.name);
  const shareLink =
    mix
      ? '/mix?src=share'
      : result.kind === 'daily'
        ? `/${page}?daily=invite${settings.name.trim() ? `&by=${encodeURIComponent(settings.name.trim().slice(0, 20))}` : ''}&c=${result.correct}&src=share`
        : `/${page}?src=share`;
  // dailies, survival runs and normal rounds of 5 to 30 questions (Classic, ranked by points per question)
  const postable = !mix && !isChallenge && (survival || result.kind === 'daily' || (result.total >= 5 && result.total <= 30));
  const daily = result.kind === 'daily';
  const picTitle = daily ? `${show.family?.name ?? show.name} daily` : show.name;

  async function submit(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    updateSettings({ name: n });
    setPost('posting');
    const ok = await postScore({ show: result.show, mode: result.mode, kind: result.kind, day: result.day, name: n, score: result.score, correct: result.correct, total: result.total });
    setPost(ok ? 'posted' : 'error');
    queueSync(0);
  }

  return (
    <section className="band">
      <div className="wrap narrow">
        <HostBubble host={show.host} text={hostText} />
        <div className="card result">
          <div className="res-top">
            <div className="medal">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <Sprite name={show.medals[rank < 2 ? 0 : rank < 3 ? 1 : 2]} />
              </svg>
            </div>
            <div>
              <h1 className="rank" ref={topRef} tabIndex={-1}>{r.title}</h1>
              <p className="rank-sub">{r.line}</p>
              <div className="final">
                <b>{result.score.toLocaleString('en-US')}</b>
                <span>points</span>
                {best.isNew ? <span className="newbest">New best!</span> : null}
              </div>
            </div>
          </div>

          {canChallenge ? (
            <ChallengeShare show={show} result={result} rank={r.title} onOpen={onChallenge!} rematch={rematch} />
          ) : isChallenge ? null : (
            <ScorePicture
              show={show}
              main
              pic={{ title: picTitle, correct: result.correct, total: result.total, survival, points: result.score, marks: result.log.map((l) => l.ok), rank: r.title, name: settings.name }}
              what={daily ? 'daily' : 'score'}
              page={shareLink.split('?')[0]}
              link={async () => ({
                text: picCaption({ title: daily ? `today's ${dailyLabel(dailyName)} daily` : mix ? 'a mixed round' : shortName(show.name), correct: result.correct, total: result.total, survival, same: daily ? 'daily' : null }),
                url: shareUrl(shareLink),
              })}
            />
          )}

          <div className="stats">
            <div>
              <b>{survival ? result.correct : `${result.correct}/${result.total}`}</b>
              <span>{survival ? 'Right before you ran out of lives' : 'Correct'}</span>
            </div>
            <div>
              <b>{result.bestStreak}</b>
              <span>Best streak</span>
            </div>
            <div>
              <b>{avg.toFixed(1)}s</b>
              <span>Average answer time</span>
            </div>
            <div>
              <b>{isChallenge ? challenge!.challenge.score.toLocaleString('en-US') : result.kind === 'daily' ? streak : best.value.toLocaleString('en-US')}</b>
              <span>
                {isChallenge
                  ? `${challenge!.challenge.name}'s score`
                  : result.kind === 'daily'
                  ? `Days in a row, ${dailyLabel(dailyName)} daily`
                  : survival
                    ? 'Your best survival score'
                    : result.total === ROUND_SIZE
                      ? 'Your best, this mode'
                      : `Your best, ${result.total}-question rounds`}
              </span>
            </div>
          </div>

          <BadgeToast badges={badges} />

          {result.kind === 'daily' ? (
            <div className="daily-next rm-box">
              <div className="rm-top">
                <Flame />
                <span>
                  {streak > 1 ? `${streak} days in a row. ` : streak === 1 ? 'Day 1 of your streak. ' : ''}Come back tomorrow for new questions. Next daily in <b>{untilTomorrow()}</b>.
                </span>
              </div>
              {streak > 0 ? <Reminder info={{ quiz: page, name: dailyName, streak, day: dayKey() }} /> : null}
            </div>
          ) : null}

          {isChallenge ? (
            <ChallengeVersus show={show} result={result} play={challenge!} onChallengeBack={onChallengeBack} />
          ) : onlineReady && mix ? (
            <p className="note">Mixed rounds aren&apos;t on the leaderboards, because everyone picks different quizzes.</p>
          ) : onlineReady && !postable ? (
            <p className="note">The Classic leaderboard is for rounds of 5 to 30 questions.</p>
          ) : onlineReady && auto !== 'none' ? (
            <div className="post autopost">
              {auto === 'posting' ? (
                <p>Adding your score to the leaderboard…</p>
              ) : auto === 'kept' ? (
                best.value > 0 ? (
                  <p>
                    Your best on the {survival ? 'survival' : 'Classic'} leaderboard is still <b>{best.value.toLocaleString('en-US')}</b>. Beat it to move up.
                  </p>
                ) : (
                  <p>Score some points to get on the {survival ? 'survival' : 'Classic'} leaderboard.</p>
                )
              ) : renaming ? (
                <form
                  className="row"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const n = name.trim().slice(0, 20);
                    if (n) {
                      updateSettings({ name: n, autoName: false });
                      queueSync(0);
                    }
                    setRenaming(false);
                  }}
                >
                  <label className="sr-only" htmlFor="post-rename">
                    Your name on the leaderboards
                  </label>
                  <input id="post-rename" value={name} maxLength={20} placeholder="A nickname" autoComplete="nickname" onChange={(e) => setName(e.target.value)} autoFocus />
                  <button type="submit" className="btn btn-sun" disabled={!name.trim()}>
                    Save
                  </button>
                </form>
              ) : (
                <p>
                  <span className="tick" aria-hidden="true">
                    ✓
                  </span>{' '}
                  Added to {result.kind === 'daily' ? "today's" : survival ? 'the survival' : 'the Classic'} leaderboard as <b>{settings.name || name}</b> ·{' '}
                  <button type="button" className="linkbtn" onClick={() => setRenaming(true)}>
                    change name
                  </button>
                </p>
              )}
              {renaming ? <small className="note">Use a nickname rather than your real name. It changes on your past scores too.</small> : null}
              <button type="button" className="btn" onClick={onBoard}>
                See leaderboard
              </button>
            </div>
          ) : onlineReady ? (
            <form className="post" onSubmit={submit}>
              <label htmlFor="post-name">
                {result.kind === 'daily' ? "Post to today's leaderboard" : survival ? 'Post to the survival leaderboard' : 'Post to the Classic leaderboard'}
              </label>
              <div className="row">
                <input
                  id="post-name"
                  value={name}
                  maxLength={20}
                  placeholder="Your name"
                  autoComplete="nickname"
                  disabled={post === 'posted' || post === 'posting'}
                  onChange={(e) => setName(e.target.value)}
                />
                <button type="submit" className="btn btn-sun" disabled={!name.trim() || post === 'posted' || post === 'posting'}>
                  {post === 'posted' ? 'Posted!' : post === 'posting' ? 'Posting…' : 'Post score'}
                </button>
                <button type="button" className="btn" onClick={onBoard}>
                  Leaderboard
                </button>
              </div>
              {post === 'error' ? <p className="error">Couldn&apos;t post right now. Try again in a moment.</p> : null}
            </form>
          ) : null}

          <div className="row">
            {result.kind === 'daily' ? (
              <button type="button" className="btn btn-sun" onClick={onMenu}>
                Back to the show
              </button>
            ) : (
              <>
                <button type="button" className="btn btn-sun" onClick={onAgain}>
                  {isChallenge ? 'Play a normal round' : 'Play again'}
                </button>
                <button type="button" className="btn" onClick={onMenu}>
                  Menu
                </button>
              </>
            )}
          </div>

          {counted ? <SignInPrompt /> : null}

          <h2 className="sub">Your answers</h2>
          <ol className="review">
            {result.log.map((l, n) => {
              const q = show.questions[l.qi];
              const from = ownerOf ? ownerOf(l.qi) : show;
              return (
                <li key={n} className={l.ok ? 'ok' : 'no'}>
                  <span className="mk">{l.ok ? '✓' : '✗'}</span>
                  <div>
                    <b>{q.q}</b>
                    <small>
                      {mix ? `${from.name} · ` : ''}
                      {l.ok ? '' : `You: ${l.given || 'no answer'} · `}Answer: {q.a}
                    </small>
                    <ReportQuestion show={from.id} question={q} compact />
                  </div>
                  <span className="pts">+{l.pts.toLocaleString('en-US')}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
