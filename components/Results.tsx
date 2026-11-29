'use client';
import { useEffect, useState, type FormEvent } from 'react';
import HostBubble from './HostBubble';
import Sprite from './Sprite';
import { saveDailyResult, untilTomorrow } from '@/lib/daily';
import { resultLine } from '@/lib/host';
import { postScore } from '@/lib/online';
import { bestKey, rankIndex, ROUND_SIZE } from '@/lib/scoring';
import { getSettings, updateSettings, useSettings } from '@/lib/settings';
import { sfx } from '@/lib/sfx';
import { say } from '@/lib/speech';
import { load, save } from '@/lib/storage';
import { onlineReady } from '@/lib/supabase';
import type { RoundResult, ShowConfig } from '@/lib/types';

const BEST_KEY = 'ff-best';

export default function Results({
  show,
  result,
  onAgain,
  onSwitch,
  onMenu,
  onBoard,
}: {
  show: ShowConfig;
  result: RoundResult;
  onAgain: () => void;
  onSwitch: () => void;
  onMenu: () => void;
  onBoard: () => void;
}) {
  const settings = useSettings();
  const rank = rankIndex(result.correct, result.total);
  const r = show.ranks[rank];
  const [hostText] = useState(() => resultLine(show.host, rank, result.correct, result.total));
  const [best, setBest] = useState<{ value: number; isNew: boolean }>({ value: result.score, isNew: false });
  const [name, setName] = useState(settings.name);
  const [post, setPost] = useState<'idle' | 'posting' | 'posted' | 'error'>('idle');

  useEffect(() => {
    sfx.fanfare();
    if (result.kind === 'daily') saveDailyResult(result);
    else {
      const all = load<Record<string, number>>(BEST_KEY, {});
      const key = bestKey(result.show, result.mode, result.total);
      const prev = all[key] || 0;
      if (result.score > prev) {
        all[key] = result.score;
        save(BEST_KEY, all);
      }
      setBest({ value: Math.max(prev, result.score), isNew: result.score > prev && result.score > 0 });
    }
    if (getSettings().read) say(`${r.title}. ${hostText}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const avg = result.log.length ? result.log.reduce((n, l) => n + l.secs, 0) / result.log.length : 0;

  async function submit(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    updateSettings({ name: n });
    setPost('posting');
    const ok = await postScore({ show: result.show, mode: result.mode, kind: result.kind, day: result.day, name: n, score: result.score, correct: result.correct });
    setPost(ok ? 'posted' : 'error');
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
              <h1 className="rank">{r.title}</h1>
              <p className="rank-sub">{r.line}</p>
              <div className="final">
                <b>{result.score.toLocaleString('en-US')}</b>
                <span>points</span>
                {best.isNew ? <span className="newbest">New best!</span> : null}
              </div>
            </div>
          </div>

          <div className="stats">
            <div>
              <b>
                {result.correct}/{result.total}
              </b>
              <span>Correct</span>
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
              <b>{result.kind === 'daily' ? untilTomorrow() : best.value.toLocaleString('en-US')}</b>
              <span>{result.kind === 'daily' ? 'Until the next daily challenge' : result.total === ROUND_SIZE ? 'Your best, this mode' : `Your best, ${result.total}-question rounds`}</span>
            </div>
          </div>

          {onlineReady && result.total !== ROUND_SIZE ? (
            <p className="note">The all-time leaderboard is for 10-question rounds, so everyone is scored the same way.</p>
          ) : onlineReady ? (
            <form className="post" onSubmit={submit}>
              <label htmlFor="post-name">{result.kind === 'daily' ? "Post to today's leaderboard" : 'Post to the all-time leaderboard'}</label>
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
                  Play again
                </button>
                <button type="button" className="btn" onClick={onSwitch}>
                  {result.mode === 'mcq' ? 'Try straight answers' : 'Try multiple choice'}
                </button>
                <button type="button" className="btn" onClick={onMenu}>
                  Menu
                </button>
              </>
            )}
          </div>

          <h2 className="sub">Your answers</h2>
          <ol className="review">
            {result.log.map((l, n) => {
              const q = show.questions[l.qi];
              return (
                <li key={n} className={l.ok ? 'ok' : 'no'}>
                  <span className="mk">{l.ok ? '✓' : '✗'}</span>
                  <div>
                    <b>{q.q}</b>
                    <small>
                      {l.ok ? '' : `You: ${l.given || 'no answer'} · `}Answer: {q.a}
                    </small>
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
