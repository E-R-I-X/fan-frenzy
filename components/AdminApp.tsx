'use client';
// The admin dashboard (/admin). Everything private comes through passphrase-checked database functions
// (see supabase/v12.sql), so the site never holds a secret key.
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import Backdrop from './Backdrop';
import SiteHeader from './SiteHeader';
import { Bars, change, ColumnChart, fmt, Funnel, Heatmap, LineChart, Meter, pct, Section, Split, Stat, TableView } from './admin/charts';
import { qid } from '@/lib/deck';
import { DIFFICULTY_NAMES } from '@/lib/scoring';
import { isStaffDevice, setStaffDevice } from '@/lib/analytics';
import { getProfile } from '@/lib/profile';
import { getShow, SHOWS } from '@/lib/shows';
import { onlineReady, supabase } from '@/lib/supabase';
import type { Question } from '@/lib/types';

interface Analytics {
  days: number;
  tz: string;
  from: string;
  kpi: Record<string, number | null>;
  daily: { day: string; players: number; new: number; rounds: number; sessions: number; battles: number }[];
  shows: { show: string; starts: number; rounds: number; quits: number; players: number; mcq: number; typed: number; accuracy: number | null; avg_score: number | null }[];
  kinds: Record<string, number>;
  modes: Record<string, number>;
  lengths: Record<string, number>;
  hours: [number, number, number][];
  challenges: { made: number; opened: number; played: number; beaten: number };
  battles: { hosted: number; joined: number; started: number; avg_players: number | null; teams: number; mixed: number; finished: number };
  shares: { via: string; what: string; n: number }[];
  growth: { installs: number; reports: number; votes: number; profiles: number };
  tech: { sessions: number; app: number; mobile: number; read: number; hands: number; voice: number };
  refs: { ref: string; n: number }[];
  pages: { page: string; n: number }[];
  /** Added by supabase/v14.sql; missing until that's been run. */
  sources?: SourceRow[];
  /** Added by supabase/v17.sql: people at each step, and devices left out as bots. */
  quality?: { real: number; left_out: number; visitors: number; started: number; finished: number; shared: number };
  /** Added by supabase/v17.sql: the welcome screen's choices, and what those players did next. */
  welcome?: { choice: string; picked: number; started: number; finished: number }[];
}

interface SourceRow {
  src: string;
  visitors: number;
  starters: number;
  starts: number;
  rounds: number;
  shares: number;
  made: number;
  opened: number;
  returning: number;
}

interface Report {
  id: number;
  show: string;
  qid: string;
  question: string;
  reason: string;
  note: string | null;
  created_at: string;
}

interface Overview {
  reports: Report[];
  scores: { show: string; kind: string; n: number }[];
  profiles: number;
  challenges: number;
  challenge_results: number;
}

const RANGES = [
  { days: 1, label: 'Today' },
  { days: 7, label: '7 days' },
  { days: 30, label: '30 days' },
  { days: 90, label: '90 days' },
];
const KIND_NAMES: Record<string, string> = { solo: 'Solo rounds', daily: 'Daily challenge', survival: 'Survival', mix: 'Mixed rounds', challenge: 'Challenges', other: 'Other' };
const VIA_NAMES: Record<string, string> = { whatsapp: 'WhatsApp', copy: 'Copied link', native: "Phone's share sheet", picture: 'Shared a picture', save: 'Saved the picture', other: 'Other' };
const WHAT_NAMES: Record<string, string> = { score: 'scores', picture: 'result pictures', challenge: 'challenges', daily: 'daily scores', battle: 'battle invites' };
// the ?src= tags suggested for each place you post a link
const SOURCE_NAMES: Record<string, string> = {
  direct: 'Direct or untagged',
  'wa-test': 'WhatsApp test',
  wa: 'WhatsApp',
  tt: 'TikTok',
  ig: 'Instagram',
  yt: 'YouTube Shorts',
  x: 'X',
  tg: 'Telegram',
  rd: 'Reddit',
  dc: 'Discord',
  itch: 'itch.io',
  cg: 'CrazyGames',
  crazygames: 'CrazyGames',
  ph: 'Product Hunt',
  challenge: 'Challenge links',
  share: 'Shared scores',
};
const sourceName = (src: string) => SOURCE_NAMES[src] ?? src;
const REASONS: Record<string, string> = { wrong: 'Wrong answer', typo: 'Typo', unclear: 'Unclear', other: 'Other' };
const PASS_KEY = 'ff-admin';
const showName = (id: string) => (id === 'mix' ? 'Mixed rounds' : (getShow(id)?.name ?? id));
const tz = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
};

export default function AdminApp() {
  const [pass, setPass] = useState('');
  const [input, setInput] = useState('');
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Analytics | null>(null);
  const [mine, setMine] = useState(false);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [state, setState] = useState<'login' | 'checking' | 'loading' | 'ready' | 'wrong' | 'error'>('login');
  const [csv, setCsv] = useState<'idle' | 'working' | 'error'>('idle');

  const load = useCallback(async (p: string, d: number) => {
    const sb = supabase();
    if (!sb) return;
    setState((s) => (s === 'ready' ? 'loading' : 'checking'));
    // one check first, so a wrong passphrase only counts once towards the lockout
    const a = await sb.rpc('admin_analytics', { p_pass: p, p_days: d, p_tz: tz() });
    if (a.error) {
      setState('error');
      return;
    }
    if ((a.data as { error?: string })?.error) {
      sessionStorage.removeItem(PASS_KEY);
      setPass('');
      setState('wrong');
      return;
    }
    const o = await sb.rpc('admin_overview', { p_pass: p, p_days: d });
    if (o.error || (o.data as { error?: string })?.error) {
      setState('error');
      return;
    }
    sessionStorage.setItem(PASS_KEY, p);
    setPass(p);
    // the first time this device opens the dashboard, its own visits and games stop counting
    if (localStorage.getItem('ff-staff-set') !== '1') {
      try {
        localStorage.setItem('ff-staff-set', '1');
      } catch {
        /* storage blocked */
      }
      setStaffDevice(true);
      void sb.rpc('admin_staff_device', { p_pass: p, p_device: getProfile().id, p_on: true }).then(
        () => undefined,
        () => undefined,
      );
    }
    setMine(!isStaffDevice());
    setData(a.data as Analytics);
    setOverview(o.data as Overview);
    setState('ready');
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(PASS_KEY);
    if (saved) void load(saved, days);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function login(e: FormEvent) {
    e.preventDefault();
    if (input.trim()) void load(input.trim(), days);
  }

  function pickRange(d: number) {
    setDays(d);
    if (pass) void load(pass, d);
  }

  function lock() {
    sessionStorage.removeItem(PASS_KEY);
    setPass('');
    setInput('');
    setData(null);
    setOverview(null);
    setState('login');
  }

  /** Whether this device's own visits and games count in the numbers. */
  function countMine(on: boolean) {
    setStaffDevice(!on);
    setMine(on);
    const sb = supabase();
    if (sb) void sb.rpc('admin_staff_device', { p_pass: pass, p_device: getProfile().id, p_on: !on }).then(() => void load(pass, days), () => undefined);
  }

  async function downloadCsv() {
    const sb = supabase();
    if (!sb || !pass) return;
    setCsv('working');
    const { data: rows, error } = await sb.rpc('admin_events', { p_pass: pass, p_days: days, p_limit: 50000 });
    if (error || !Array.isArray(rows)) {
      setCsv('error');
      return;
    }
    const cols = ['at', 'device', 'event', 'show', 'kind', 'mode', 'n', 'score', 'correct', 'secs', 'won', 'info'];
    const cell = (v: unknown) => {
      const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const text = [cols.join(','), ...(rows as Record<string, unknown>[]).map((r) => cols.map((c) => cell(r[c])).join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `fan-frenzy-events-${days}d-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setCsv('idle');
  }

  return (
    <div className="app" data-theme="hub">
      <Backdrop theme="hub" />
      <SiteHeader />
      <main className="band">
        <div className="wrap dash">
          <Link className="pill back" href="/">
            Home
          </Link>
          <h1 className="title dash-title">Dashboard</h1>
          {!onlineReady ? (
            <div className="card panel">
              <p>The dashboard needs Supabase. Add your Supabase URL and key (see the README) and redeploy.</p>
            </div>
          ) : !pass || state === 'wrong' ? (
            <form className="card panel dash-login" onSubmit={login}>
              <label className="field-label" htmlFor="admin-pass">
                Admin passphrase
              </label>
              <div className="row">
                <input id="admin-pass" type="password" autoComplete="current-password" value={input} onChange={(e) => setInput(e.target.value)} />
                <button type="submit" className="btn btn-sun" disabled={!input.trim() || state === 'checking'}>
                  {state === 'checking' ? 'Checking…' : 'Open dashboard'}
                </button>
              </div>
              {state === 'wrong' ? (
                <p className="error">That passphrase didn&apos;t work. After 10 wrong tries the dashboard locks for 15 minutes.</p>
              ) : null}
              {state === 'error' ? <p className="error">Couldn&apos;t reach the database. Has supabase/v12.sql been run?</p> : null}
              <p className="note">Set or change the passphrase in Supabase (see the README, “Admin dashboard”).</p>
            </form>
          ) : (
            <>
              <div className="dash-filters" role="group" aria-label="Date range">
                {RANGES.map((r) => (
                  <button key={r.days} type="button" className={`pill${days === r.days ? ' on' : ''}`} aria-pressed={days === r.days} onClick={() => pickRange(r.days)}>
                    {days === r.days ? '✓ ' : ''}
                    {r.label}
                  </button>
                ))}
                <button type="button" className="pill" onClick={() => void load(pass, days)}>
                  Refresh
                </button>
                <button type="button" className="pill" disabled={csv === 'working'} onClick={() => void downloadCsv()}>
                  {csv === 'working' ? 'Preparing…' : 'Download CSV'}
                </button>
                <button type="button" className="pill" onClick={lock}>
                  Lock
                </button>
              </div>
              <p className="note dash-mine">
                {mine ? 'Your visits and games on this device are counted.' : 'Your visits and games on this device aren’t counted, and neither is this page.'}{' '}
                <button type="button" className="linkish" onClick={() => countMine(!mine)}>
                  {mine ? 'Stop counting them' : 'Count them'}
                </button>
              </p>
              {csv === 'error' ? <p className="error">Couldn&apos;t download the events right now.</p> : null}
              {state === 'error' ? <p className="error">Couldn&apos;t refresh right now. Showing the last numbers.</p> : null}
              {data && overview ? (
                <div className={`viz${state === 'loading' ? ' busy' : ''}`}>
                  <Dashboard data={data} overview={overview} pass={pass} onResolved={(ids) => setOverview({ ...overview, reports: overview.reports.filter((r) => !ids.includes(r.id)) })} />
                </div>
              ) : null}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

function Dashboard({ data, overview, pass, onResolved }: { data: Analytics; overview: Overview; pass: string; onResolved: (ids: number[]) => void }) {
  const k = data.kpi;
  const n = (x: number | null | undefined) => x ?? 0;
  const period = data.days === 1 ? 'today' : `the last ${data.days} days`;
  const vs = data.days === 1 ? 'vs yesterday' : `vs the ${data.days} days before`;
  const finishRate = pct(n(k.rounds), n(k.starts));
  const empty = !n(k.sessions) && !n(k.rounds) && !n(k.players);
  const kindItems = Object.entries(data.kinds)
    .map(([kind, v]) => ({ label: KIND_NAMES[kind] ?? kind, value: v, detail: `${fmt(pct(v, n(k.rounds)), 0)}% of rounds` }))
    .sort((a, b) => b.value - a.value);
  const lengthItems = Object.entries(data.lengths)
    .map(([len, v]) => ({ label: `${len} questions`, value: v, detail: `${fmt(pct(v, Object.values(data.lengths).reduce((a, b) => a + b, 0)), 0)}%` }))
    .sort((a, b) => Number(a.label.split(' ')[0]) - Number(b.label.split(' ')[0]));
  const viaTotals = Object.entries(
    data.shares.reduce<Record<string, number>>((m, s) => {
      m[s.via] = (m[s.via] || 0) + s.n;
      return m;
    }, {}),
  )
    .map(([via, v]) => ({ label: VIA_NAMES[via] ?? via, value: v }))
    .sort((a, b) => b.value - a.value);
  const whatTotals = Object.entries(
    data.shares.reduce<Record<string, number>>((m, s) => {
      m[s.what] = (m[s.what] || 0) + s.n;
      return m;
    }, {}),
  )
    .map(([what, v]) => ({ label: `Shared ${WHAT_NAMES[what] ?? what}`, value: v }))
    .sort((a, b) => b.value - a.value);

  return (
    <>
      <p className="note dash-scope">
        Showing {period} (since {data.from}), in {data.tz.replace('_', ' ')} time. A “player” is one phone or computer.
      </p>
      {empty ? (
        <div className="card panel">
          <p>No activity recorded yet for this period. Numbers appear as people play (the log starts once v12 is live and supabase/v12.sql has been run).</p>
        </div>
      ) : null}

      <RealPlayers data={data} />

      <Section title="At a glance">
        <div className="stat-grid">
          <Stat label="Players" value={fmt(k.players)} delta={change(n(k.players), n(k.players_prev))} deltaLabel={vs} />
          <Stat label="Rounds finished" value={fmt(k.rounds)} delta={change(n(k.rounds), n(k.rounds_prev))} deltaLabel={vs} />
          <Stat label="Rounds finished, of those started" value={finishRate == null ? '–' : `${fmt(finishRate, 0)}%`} note={`${fmt(k.quits)} quit part-way`} />
          <Stat label="Rounds per player" value={k.players ? fmt(n(k.rounds) / n(k.players), 1) : '–'} />
          <Stat label="Answers right" value={k.accuracy == null ? '–' : `${fmt(k.accuracy, 1)}%`} note="Survival rounds left out" />
          <Stat label="Average answer time" value={k.avg_secs == null ? '–' : `${fmt(k.avg_secs, 1)}s`} />
          <Stat label="Active today · 7 days · 30 days" value={`${fmt(k.dau)} · ${fmt(k.wau)} · ${fmt(k.mau)}`} />
          <Stat
            label="Came back next day · a week later"
            value={`${k.d1 == null ? '–' : `${fmt(k.d1, 0)}%`} · ${k.d7 == null ? '–' : `${fmt(k.d7, 0)}%`}`}
            note={k.d1_base ? `of ${fmt(k.d1_base)} and ${fmt(k.d7_base)} new players` : 'Needs new players from before today'}
          />
        </div>
      </Section>

      <WelcomePicks data={data} />

      <Sources data={data} />

      {data.daily.length > 1 ? (
        <Section title="Players each day" sub="Everyone who used the site that day, and how many of them were new.">
          <LineChart
            data={data.daily}
            series={[
              { key: 'players', name: 'Players', color: 'var(--series-1)' },
              { key: 'new', name: 'New players', color: 'var(--series-2)' },
            ]}
            label="Players and new players each day"
          />
          <TableView head={['Day', 'Players', 'New players', 'Visits', 'Rounds', 'Battles']} rows={data.daily.map((d) => [d.day, d.players, d.new, d.sessions, d.rounds, d.battles])} />
        </Section>
      ) : null}

      {data.daily.length > 1 ? (
        <Section title="Rounds finished each day">
          <ColumnChart data={data.daily} valueKey="rounds" name="rounds finished" label="Rounds finished each day" />
          <TableView head={['Day', 'Rounds finished']} rows={data.daily.map((d) => [d.day, d.rounds])} />
        </Section>
      ) : null}

      <Section title="Quizzes" sub="Rounds finished per quiz. Mixed rounds are counted once, under Mixed rounds.">
        <Bars
          items={data.shows
            .filter((s) => s.rounds)
            .map((s) => ({ label: showName(s.show), value: s.rounds, detail: `${fmt(s.players)} players` }))}
        />
        {data.shows.length ? (
          <div className="tv-scroll">
            <table className="dash-table">
              <thead>
                <tr>
                  <th scope="col">Quiz</th>
                  <th scope="col">Rounds</th>
                  <th scope="col">Players</th>
                  <th scope="col">Finished</th>
                  <th scope="col">Right answers</th>
                  <th scope="col">Typed</th>
                  <th scope="col">Avg points</th>
                </tr>
              </thead>
              <tbody>
                {data.shows.map((s) => (
                  <tr key={s.show}>
                    <th scope="row">{showName(s.show)}</th>
                    <td>{fmt(s.rounds)}</td>
                    <td>{fmt(s.players)}</td>
                    <td>{s.starts ? `${fmt(pct(s.rounds, s.starts), 0)}%` : '–'}</td>
                    <td>{s.accuracy == null ? '–' : `${fmt(s.accuracy, 0)}%`}</td>
                    <td>{s.rounds ? `${fmt(pct(s.typed, s.rounds), 0)}%` : '–'}</td>
                    <td>{fmt(s.avg_score)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </Section>

      <Section title="How people play">
        <h3 className="mini">Kind of round</h3>
        <Bars items={kindItems} />
        <h3 className="mini">Multiple choice or typed answers</h3>
        <Split
          parts={[
            { label: 'Multiple choice', value: n(data.modes.mcq), color: 'var(--series-1)' },
            { label: 'Straight answer', value: n(data.modes.type), color: 'var(--series-2)' },
          ]}
        />
        <h3 className="mini">Round length picked (solo rounds)</h3>
        <Bars items={lengthItems} />
      </Section>

      <Section title="When people play" sub={`Rounds and battles finished, by day and hour (${data.tz.replace('_', ' ')} time).`}>
        <Heatmap cells={data.hours} label="Rounds finished by day of the week and hour" />
        <TableView
          head={['Day', 'Hour', 'Rounds']}
          rows={[...data.hours].sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([d, h, c]) => [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][d - 1], `${String(h).padStart(2, '0')}:00`, c])}
        />
      </Section>

      <Section title="Challenges" sub="From a link being made, to friends opening it, to friends playing it.">
        <Funnel
          steps={[
            { label: 'Challenge links made', value: data.challenges.made },
            { label: 'Opened by a friend', value: data.challenges.opened },
            { label: 'Played by a friend', value: data.challenges.played },
          ]}
        />
        <p className="note">
          {data.challenges.played
            ? `Friends beat the challenger ${fmt(pct(data.challenges.beaten, data.challenges.played), 0)}% of the time.`
            : 'No challenges played yet in this period.'}
        </p>
      </Section>

      <Section title="Live battles">
        <div className="stat-grid">
          <Stat label="Rooms opened" value={fmt(data.battles.hosted)} note={`${fmt(data.battles.joined)} joins by other players`} />
          <Stat label="Battles started" value={fmt(data.battles.started)} note={data.battles.hosted ? `${fmt(pct(data.battles.started, data.battles.hosted), 0)}% of rooms` : undefined} />
          <Stat label="Players per battle" value={fmt(data.battles.avg_players, 1)} />
          <Stat label="Team battles" value={fmt(data.battles.teams)} note={data.battles.started ? `${fmt(pct(data.battles.teams, data.battles.started), 0)}% of battles` : undefined} />
          <Stat label="Mixed battles" value={fmt(data.battles.mixed)} />
        </div>
      </Section>

      <Section title="Sharing and growth">
        <div className="stat-grid">
          <Stat label="Shares" value={fmt(data.shares.reduce((a, s) => a + s.n, 0))} note={k.rounds ? `${fmt(pct(data.shares.reduce((a, s) => a + s.n, 0) + data.challenges.made, n(k.rounds)), 0)}% of finished rounds, with challenge links` : undefined} />
          <Stat label="Challenge links opened by a friend" value={data.challenges.made ? `${fmt(pct(data.challenges.opened, data.challenges.made), 0)}%` : '–'} note={`${fmt(data.challenges.opened)} of ${fmt(data.challenges.made)}`} />
          <Stat label="App installs" value={fmt(data.growth.installs)} />
          <Stat label="Votes for new shows" value={fmt(data.growth.votes)} />
          <Stat label="Questions reported" value={fmt(data.growth.reports)} />
          <Stat label="Players who edited their profile" value={fmt(data.growth.profiles)} />
        </div>
        <div className="two-col">
          <div>
            <h3 className="mini">How people share</h3>
            <Bars items={viaTotals} />
          </div>
          <div>
            <h3 className="mini">What they share</h3>
            <Bars items={whatTotals} />
          </div>
        </div>
        <div className="two-col">
          <div>
            <h3 className="mini">Where visitors come from</h3>
            <Bars items={data.refs.map((r) => ({ label: r.ref === 'direct' ? 'Direct or app' : r.ref, value: r.n }))} />
          </div>
          <div>
            <h3 className="mini">First page of a visit</h3>
            <Bars items={data.pages.map((p) => ({ label: p.page === '/' ? 'Home' : showName(p.page.replace(/^\//, '')), value: p.n }))} />
          </div>
        </div>
      </Section>

      <Section title="Devices and settings" sub="Share of visits.">
        <div className="dmeters">
          <Meter label="On a phone or tablet" part={data.tech.mobile} whole={data.tech.sessions} />
          <Meter label="From the installed app" part={data.tech.app} whole={data.tech.sessions} />
          <Meter label="Host reads questions aloud" part={data.tech.read} whole={data.tech.sessions} />
          <Meter label="Answers by voice" part={data.tech.voice} whole={data.tech.sessions} />
          <Meter label="Hands-free mode" part={data.tech.hands} whole={data.tech.sessions} />
        </div>
      </Section>

      <QuestionStats />

      <Reports reports={overview.reports} pass={pass} onResolved={onResolved} />

      <VoteManager pass={pass} />

      <Section title="In the database" sub="All-time totals.">
        <div className="stat-grid">
          <Stat label="Player profiles" value={fmt(overview.profiles)} />
          <Stat label="Challenges made" value={fmt(overview.challenges)} />
          <Stat label="Challenge results" value={fmt(overview.challenge_results)} />
          <Stat label="Leaderboard scores" value={fmt(overview.scores.reduce((a, s) => a + s.n, 0))} />
        </div>
        <TableView head={['Quiz', 'Leaderboard', 'Scores']} rows={overview.scores.map((s) => [showName(s.show), s.kind, s.n])} />
      </Section>
    </>
  );
}

// ---------------- where players come from: the four steps, and one row per ?src= tag ----------------

const WELCOME_NAMES: Record<string, string> = {
  cartoons: 'Cartoons',
  anime: 'Anime',
  tv: 'TV series',
  marvel: 'Marvel',
  barbie: 'Barbie',
  football: 'Football',
  skip: 'Looked around',
  restore: 'Restored progress',
};

/** The one funnel that matters: real people at each step. Bots (never touched the page) are left out. */
function RealPlayers({ data }: { data: Analytics }) {
  const q = data.quality;
  const returning = data.kpi.returning ?? 0;
  if (!q) {
    return (
      <Section title="Real players">
        <p className="note">Run supabase/v17.sql in Supabase to leave bots out and see this.</p>
      </Section>
    );
  }
  return (
    <Section
      title="Real players"
      sub="People, not page loads. A visitor counts once they touch, scroll or play. Search engines and link previews are left out."
    >
      <Funnel
        steps={[
          { label: 'Visited', value: q.visitors },
          { label: 'Started a round', value: q.started },
          { label: 'Finished a round', value: q.finished },
          { label: 'Came back another day', value: returning },
          { label: 'Shared or challenged', value: q.shared },
        ]}
      />
      <p className="note dash-bots">
        <b>{fmt(q.left_out)}</b> bot {q.left_out === 1 ? 'visit' : 'visits'} left out. Before 21 Dec a visitor only counted once they played, so
        “Started a round” reads close to 100% for older days.
      </p>
    </Section>
  );
}

function WelcomePicks({ data }: { data: Analytics }) {
  if (!data.welcome) return null;
  const rows = data.welcome;
  const rate = (part: number, whole: number) => (whole ? `${fmt(pct(part, whole), 0)}%` : '');
  return (
    <Section title="Welcome screen" sub="What first-time visitors picked, and how many of them went on to play a round and finish one.">
      {rows.length ? (
        <div className="tv-scroll">
          <table className="dash-table dash-compact">
            <thead>
              <tr>
                <th scope="col">Picked</th>
                <th scope="col">Players</th>
                <th scope="col">Played</th>
                <th scope="col">Finished</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.choice}>
                  <th scope="row">{WELCOME_NAMES[r.choice] ?? r.choice}</th>
                  <td>{fmt(r.picked)}</td>
                  <td>
                    {fmt(r.started)}
                    <small>{rate(r.started, r.picked)}</small>
                  </td>
                  <td>
                    {fmt(r.finished)}
                    <small>{rate(r.finished, r.picked)}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="note">Nothing yet. Picks show here from the next first-time visitor.</p>
      )}
    </Section>
  );
}

function Sources({ data }: { data: Analytics }) {
  const rows = data.sources ?? [];
  const rate = (part: number, whole: number) => (whole ? `${fmt(pct(part, whole), 0)}%` : '–');
  return (
    <Section
      title="Where players come from"
      sub="Add a tag to every link you post, like ?⁠src=tt for TikTok. Each player counts under the first tag they arrived with. Players without one show as Direct."
    >
      {data.sources ? (
        rows.length ? (
          <div className="tv-scroll">
            <table className="dash-table">
              <thead>
                <tr>
                  <th scope="col">Source</th>
                  <th scope="col">Visitors</th>
                  <th scope="col">Started a round</th>
                  <th scope="col">Rounds finished</th>
                  <th scope="col">Shares and challenges</th>
                  <th scope="col">Challenges opened</th>
                  <th scope="col">Came back another day</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.src}>
                    <th scope="row">{sourceName(r.src)}</th>
                    <td>{fmt(r.visitors)}</td>
                    <td>
                      {fmt(r.starters)}
                      {r.visitors ? <small> ({rate(r.starters, r.visitors)})</small> : null}
                    </td>
                    <td>{fmt(r.rounds)}</td>
                    <td>{fmt(r.shares + r.made)}</td>
                    <td>{fmt(r.opened)}</td>
                    <td>{fmt(r.returning)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="note">No visits in this period yet.</p>
        )
      ) : (
        <p className="note">Run supabase/v14.sql in Supabase to see players by source.</p>
      )}
    </Section>
  );
}

// ---------------- per-question accuracy, from the multiple-choice answers everyone gives ----------------

interface QRow {
  q: Question;
  total: number;
  right: number;
  topWrong: { choice: string; votes: number } | null;
}

function QuestionStats() {
  const [show, setShow] = useState(SHOWS[0].id);
  const [rows, setRows] = useState<QRow[] | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [min, setMin] = useState(10);

  useEffect(() => {
    const sb = supabase();
    if (!sb) return;
    let alive = true;
    setState('loading');
    void (async () => {
      const all: { qid: string; choice: string; votes: number }[] = [];
      for (let from = 0; from < 40000; from += 1000) {
        const { data, error } = await sb.from('answer_stats').select('qid, choice, votes').eq('show', show).range(from, from + 999);
        if (error) {
          if (alive) setState('error');
          return;
        }
        all.push(...((data || []) as typeof all));
        if (!data || data.length < 1000) break;
      }
      const bank = getShow(show)?.questions ?? [];
      const byId = new Map(bank.map((q) => [qid(q), q]));
      const grouped = new Map<string, { choice: string; votes: number }[]>();
      for (const r of all) grouped.set(r.qid, [...(grouped.get(r.qid) || []), r]);
      const out: QRow[] = [];
      for (const [id, choices] of grouped) {
        const q = byId.get(id);
        if (!q) continue;
        const total = choices.reduce((a, c) => a + c.votes, 0);
        const right = choices.find((c) => c.choice === q.a)?.votes ?? 0;
        const topWrong = choices.filter((c) => c.choice !== q.a).sort((a, b) => b.votes - a.votes)[0] ?? null;
        out.push({ q, total, right, topWrong });
      }
      if (alive) {
        setRows(out);
        setState('idle');
      }
    })();
    return () => {
      alive = false;
    };
  }, [show]);

  const bank = getShow(show)?.questions ?? [];
  const enough = (rows || []).filter((r) => r.total >= min);
  const rate = (r: QRow) => r.right / r.total;
  const hardest = [...enough].sort((a, b) => rate(a) - rate(b)).slice(0, 10);
  const tooEasy = enough.filter((r) => r.q.d >= 2 && rate(r) >= 0.9).sort((a, b) => rate(b) - rate(a)).slice(0, 10);
  const tooHard = enough.filter((r) => r.q.d === 1 && rate(r) < 0.4).sort((a, b) => rate(a) - rate(b)).slice(0, 10);
  const suspicious = enough.filter((r) => r.topWrong && r.topWrong.votes > r.right).sort((a, b) => b.topWrong!.votes - b.right - (a.topWrong!.votes - a.right)).slice(0, 10);
  const answers = (rows || []).reduce((a, r) => a + r.total, 0);
  const rights = (rows || []).reduce((a, r) => a + r.right, 0);
  const byLevel = [1, 2, 3].map((d) => {
    const lv = (rows || []).filter((r) => r.q.d === d);
    const t = lv.reduce((a, r) => a + r.total, 0);
    return { label: DIFFICULTY_NAMES[d - 1], value: t ? (lv.reduce((a, r) => a + r.right, 0) / t) * 100 : 0, detail: `${fmt(t)} answers` };
  });

  const list = (items: QRow[], empty: string, extra?: (r: QRow) => string) =>
    items.length ? (
      <ol className="qlist">
        {items.map((r) => (
          <li key={qid(r.q)}>
            <b>{r.q.q}</b>
            <small>
              {DIFFICULTY_NAMES[r.q.d - 1]} · {fmt((r.right / r.total) * 100, 0)}% right of {fmt(r.total)} · Answer: {r.q.a}
              {extra ? ` · ${extra(r)}` : ''}
            </small>
          </li>
        ))}
      </ol>
    ) : (
      <p className="note">{empty}</p>
    );

  return (
    <Section title="Questions" sub="From every multiple-choice answer given in solo rounds, the daily challenge and battles (all time).">
      <div className="row dash-qpick">
        <label className="field-label" htmlFor="q-show">
          Quiz
        </label>
        <select id="q-show" value={show} onChange={(e) => setShow(e.target.value)}>
          {SHOWS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <label className="field-label" htmlFor="q-min">
          At least
        </label>
        <select id="q-min" value={min} onChange={(e) => setMin(Number(e.target.value))}>
          {[5, 10, 25, 50].map((m) => (
            <option key={m} value={m}>
              {m} answers
            </option>
          ))}
        </select>
      </div>
      {state === 'loading' && !rows ? <p className="note">Loading answers…</p> : null}
      {state === 'error' ? <p className="error">Couldn&apos;t load the answers right now.</p> : null}
      {rows ? (
        <div className={state === 'loading' ? 'busy' : ''}>
          <div className="stat-grid">
            <Stat label="Questions answered at least once" value={`${fmt(rows.length)} of ${fmt(bank.length)}`} />
            <Stat label="Answers given" value={fmt(answers)} />
            <Stat label="Right" value={answers ? `${fmt((rights / answers) * 100, 0)}%` : '–'} />
          </div>
          <h3 className="mini">Right answers by level</h3>
          <Bars items={byLevel} unit="%" />
          <h3 className="mini">Check the answer</h3>
          <p className="note">More people picked one wrong option than the right one. The answer might be wrong, or the question misleading.</p>
          {list(suspicious, 'Nothing stands out.', (r) => `Most picked: ${r.topWrong!.choice} (${fmt(r.topWrong!.votes)})`)}
          <h3 className="mini">Most missed</h3>
          {list(hardest, `No questions with ${min}+ answers yet.`)}
          <h3 className="mini">Maybe too easy for their level</h3>
          {list(tooEasy, 'None: tricky and expert questions are all under 90% right.')}
          <h3 className="mini">Maybe too hard to be easy</h3>
          {list(tooHard, 'None: easy questions are all at 40% right or more.')}
        </div>
      ) : null}
    </Section>
  );
}

// ---------------- question reports ----------------

function Reports({ reports, pass, onResolved }: { reports: Report[]; pass: string; onResolved: (ids: number[]) => void }) {
  const [busy, setBusy] = useState('');
  const groups = useMemo(() => {
    const m = new Map<string, { show: string; qid: string; question: string; items: Report[] }>();
    for (const r of reports) {
      const key = `${r.show}|${r.qid}`;
      const g = m.get(key) ?? { show: r.show, qid: r.qid, question: r.question, items: [] };
      g.items.push(r);
      m.set(key, g);
    }
    return [...m.values()].sort((a, b) => b.items.length - a.items.length || b.items[0].created_at.localeCompare(a.items[0].created_at));
  }, [reports]);

  async function resolve(key: string, ids: number[]) {
    const sb = supabase();
    if (!sb) return;
    setBusy(key);
    const { data, error } = await sb.rpc('admin_resolve', { p_pass: pass, p_ids: ids });
    setBusy('');
    if (!error && data) onResolved(ids);
  }

  return (
    <Section title={`Question reports · ${fmt(reports.length)} open`} sub="Most-reported first. Fix the question in the code, then mark it as dealt with.">
      {groups.length ? (
        <ol className="qlist reports">
          {groups.map((g) => {
            const key = `${g.show}|${g.qid}`;
            const q = getShow(g.show)?.questions.find((x) => qid(x) === g.qid);
            const reasons = g.items.reduce<Record<string, number>>((m, r) => ((m[r.reason] = (m[r.reason] || 0) + 1), m), {});
            return (
              <li key={key}>
                <b>{g.question}</b>
                <small>
                  {showName(g.show)} · {g.items.length} {g.items.length === 1 ? 'report' : 'reports'} ·{' '}
                  {Object.entries(reasons)
                    .map(([r, c]) => `${REASONS[r] ?? r}${c > 1 ? ` ×${c}` : ''}`)
                    .join(', ')}
                  {q ? ` · Answer now: ${q.a}` : ' · No longer in the quiz'}
                </small>
                {g.items
                  .filter((r) => r.note)
                  .slice(0, 4)
                  .map((r) => (
                    <q key={r.id}>{r.note}</q>
                  ))}
                <button
                  type="button"
                  className="btn"
                  disabled={busy === key}
                  onClick={() =>
                    void resolve(
                      key,
                      g.items.map((r) => r.id),
                    )
                  }
                >
                  {busy === key ? 'Saving…' : 'Mark as dealt with'}
                </button>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="note">No open reports.</p>
      )}
    </Section>
  );
}

// ---------------- "Vote for the next show": take out the shows already made, add new ones ----------------

interface VoteShow {
  id: string;
  name: string;
  votes: number;
  made_at: string | null;
}
interface Suggestion {
  name: string;
  n: number;
  last: string;
}

function VoteManager({ pass }: { pass: string }) {
  const [shows, setShows] = useState<VoteShow[] | null>(null);
  const [sugg, setSugg] = useState<Suggestion[]>([]);
  const [busy, setBusy] = useState('');
  const [name, setName] = useState('');
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    const sb = supabase();
    if (!sb) return;
    const { data, error } = await sb.rpc('admin_votes', { p_pass: pass });
    if (error || !data) return setFailed(true);
    setShows((data as { shows: VoteShow[] }).shows ?? []);
    setSugg((data as { suggestions: Suggestion[] }).suggestions ?? []);
  }, [pass]);

  useEffect(() => {
    void load();
  }, [load]);

  async function call(key: string, fn: string, args: Record<string, unknown>) {
    const sb = supabase();
    if (!sb || busy) return;
    setBusy(key);
    const { error } = await sb.rpc(fn, { p_pass: pass, ...args });
    if (error) setFailed(true);
    await load();
    setBusy('');
  }

  async function add(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (n.length < 2) return;
    await call('add', 'admin_vote_add', { p_name: n });
    setName('');
  }

  const open = (shows ?? []).filter((s) => !s.made_at);
  const made = (shows ?? []).filter((s) => s.made_at);
  const total = open.reduce((a, s) => a + s.votes, 0);

  return (
    <Section title={`Vote for the next show · ${fmt(open.length)} on the vote`} sub="Once a show is made, take it off the vote. Players stop seeing it; its votes are kept.">
      {failed ? <p className="note">Couldn't load or save just now. Refresh to try again.</p> : null}
      {shows === null ? (
        <p className="note">Loading…</p>
      ) : (
        <>
          <ul className="vm-list">
            {open.map((s) => (
              <li key={s.id}>
                <span className="vm-name">
                  <b>{s.name}</b>
                  <small>
                    {fmt(s.votes)} {s.votes === 1 ? 'vote' : 'votes'}
                    {total ? ` · ${fmt(pct(s.votes, total), 0)}%` : ''}
                  </small>
                </span>
                <button type="button" className="btn vm-btn" disabled={!!busy} onClick={() => void call(s.id, 'admin_vote_made', { p_id: s.id, p_made: true })}>
                  {busy === s.id ? 'Saving…' : 'Made it ✓'}
                </button>
              </li>
            ))}
          </ul>

          <form className="vm-add" onSubmit={add}>
            <label htmlFor="vm-new">Add a show to the vote</label>
            <div>
              <input id="vm-new" value={name} maxLength={60} placeholder="e.g. Teen Titans" onChange={(e) => setName(e.target.value)} />
              <button type="submit" className="btn" disabled={!!busy || name.trim().length < 2}>
                {busy === 'add' ? 'Adding…' : 'Add'}
              </button>
            </div>
          </form>

          <h3 className="mini">Suggested by players</h3>
          {sugg.length ? (
            <ul className="vm-list">
              {sugg.map((g) => (
                <li key={g.name}>
                  <span className="vm-name">
                    <b>{g.name}</b>
                    <small>
                      {g.n > 1 ? `${fmt(g.n)} players` : '1 player'} · {new Date(g.last).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                    </small>
                  </span>
                  <span className="vm-two">
                    <button type="button" className="btn vm-btn" disabled={!!busy} onClick={() => void call(`s:${g.name}`, 'admin_vote_add', { p_name: g.name })}>
                      {busy === `s:${g.name}` ? 'Adding…' : 'Add to vote'}
                    </button>
                    <button type="button" className="vm-skip" disabled={!!busy} onClick={() => void call(`d:${g.name}`, 'admin_suggestion_done', { p_name: g.name })}>
                      Dismiss
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="note">No new suggestions.</p>
          )}

          {made.length ? (
            <>
              <h3 className="mini">Made, off the vote</h3>
              <ul className="vm-list vm-made">
                {made.map((s) => (
                  <li key={s.id}>
                    <span className="vm-name">
                      <b>{s.name}</b>
                      <small>
                        {fmt(s.votes)} {s.votes === 1 ? 'vote' : 'votes'} · made {new Date(s.made_at!).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                      </small>
                    </span>
                    <button type="button" className="vm-skip" disabled={!!busy} onClick={() => void call(s.id, 'admin_vote_made', { p_id: s.id, p_made: false })}>
                      Put back
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </>
      )}
    </Section>
  );
}
