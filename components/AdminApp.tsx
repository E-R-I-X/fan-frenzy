'use client';
// The admin dashboard (/admin). Everything private comes through passphrase-checked database functions
// (see supabase/v12.sql), so the site never holds a secret key.
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import Backdrop from './Backdrop';
import ShowScene from './ShowScene';
import { Bars, fmt, Heatmap, LineChart, Meter, pct, Section, Split, Stat, TableView } from './admin/charts';
import { biggestDrop, DAY_NAMES, PARTS, partsOfDay } from '@/lib/dashboard';
import { qid } from '@/lib/deck';
import { familyInfo } from '@/lib/families';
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
const showName = (id: string) => (id === 'mix' ? 'Mixed rounds' : (getShow(id)?.name ?? familyInfo(id)?.name ?? id));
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
  const [days, setDays] = useState(7);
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
      <main className="adm">
        <header className="ahead">
          <h1>Dashboard</h1>
          {pass ? <Menu busy={state === 'loading'} csv={csv} mine={mine} onRefresh={() => void load(pass, days)} onCsv={() => void downloadCsv()} onMine={() => countMine(!mine)} onLock={lock} /> : null}
        </header>
        {!onlineReady ? (
          <section className="acard">
            <p className="q">The dashboard needs Supabase. Add your Supabase URL and key (see the README) and redeploy.</p>
          </section>
        ) : !pass || state === 'wrong' ? (
          <form className="acard alogin" onSubmit={login}>
            <label htmlFor="admin-pass">Admin passphrase</label>
            <input id="admin-pass" type="password" autoComplete="current-password" value={input} onChange={(e) => setInput(e.target.value)} />
            <button type="submit" className="btn btn-sun big" disabled={!input.trim() || state === 'checking'}>
              {state === 'checking' ? 'Checking…' : 'Open dashboard'}
            </button>
            {state === 'wrong' ? <p className="error">That passphrase didn&apos;t work. After 10 wrong tries the dashboard locks for 15 minutes.</p> : null}
            {state === 'error' ? <p className="error">Couldn&apos;t reach the database. Try again in a moment.</p> : null}
            <p className="q">Forgot it? You can set a new one in Supabase (see “Admin dashboard” in the README).</p>
          </form>
        ) : (
          <>
            {csv === 'error' ? <p className="acard error">Couldn&apos;t download the events right now.</p> : null}
            {state === 'error' ? <p className="acard error">Couldn&apos;t refresh right now. Showing the last numbers.</p> : null}
            {data && overview ? (
              <div className={`viz${state === 'loading' ? ' busy' : ''}`} aria-busy={state === 'loading'}>
                <Dashboard
                  data={data}
                  overview={overview}
                  pass={pass}
                  days={days}
                  onDays={pickRange}
                  onResolved={(ids) => setOverview({ ...overview, reports: overview.reports.filter((r) => !ids.includes(r.id)) })}
                />
              </div>
            ) : null}
          </>
        )}
      </main>
    </div>
  );
}

// ---------------- the ••• button: what you need now and then ----------------

function Menu({ busy, csv, mine, onRefresh, onCsv, onMine, onLock }: { busy: boolean; csv: string; mine: boolean; onRefresh: () => void; onCsv: () => void; onMine: () => void; onLock: () => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      btn.current?.focus();
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  const pick = (f: () => void) => () => {
    setOpen(false);
    f();
  };
  return (
    <div className="amenu" ref={box}>
      <button ref={btn} type="button" className="icon-btn" aria-label="More" aria-expanded={open} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="2.4" />
          <circle cx="12" cy="12" r="2.4" />
          <circle cx="19" cy="12" r="2.4" />
        </svg>
      </button>
      {open ? (
        <div className="amenu-list">
          <button type="button" disabled={busy} onClick={pick(onRefresh)}>
            Refresh
          </button>
          <button type="button" disabled={csv === 'working'} onClick={pick(onCsv)}>
            {csv === 'working' ? 'Preparing the file…' : 'Download the raw data'}
            <small>A CSV file, for Excel or Sheets</small>
          </button>
          <button type="button" onClick={pick(onMine)}>
            {mine ? 'Stop counting my visits' : 'Count my visits'}
            <small>{mine ? 'Visits and games on this device are counted' : 'Visits and games on this device are left out'}</small>
          </button>
          <Link href="/">Go to Fan Frenzy</Link>
          <button type="button" onClick={pick(onLock)}>
            Lock
          </button>
        </div>
      ) : null}
    </div>
  );
}

// ---------------- the four tabs ----------------

type Tab = 'overview' | 'players' | 'quizzes' | 'todo';
const TABS: { id: Tab; name: string; icon: ReactNode }[] = [
  { id: 'overview', name: 'Overview', icon: <path d="M4 20v-9M12 20V4M20 20v-7" /> },
  {
    id: 'players',
    name: 'Players',
    icon: (
      <>
        <circle cx="12" cy="8" r="4.5" />
        <path d="M3.5 21c1-5 4.5-7 8.5-7s7.5 2 8.5 7" />
      </>
    ),
  },
  {
    id: 'quizzes',
    name: 'Quizzes',
    icon: (
      <>
        <path d="M4 5h16v14H4z" />
        <path d="M9 5v14M13 10h4M13 14h4" />
      </>
    ),
  },
  { id: 'todo', name: 'To do', icon: <path d="M4 6.5l2 2 3.5-4M4 16.5l2 2 3.5-4M13 7h7M13 17h7" /> },
];

function Dashboard({ data, overview, pass, days, onDays, onResolved }: { data: Analytics; overview: Overview; pass: string; days: number; onDays: (d: number) => void; onResolved: (ids: number[]) => void }) {
  const [tab, setTab] = useState<Tab>(() => TABS.find((t) => `#${t.id}` === window.location.hash)?.id ?? 'overview');
  const votes = useVotes(pass);
  const waiting = overview.reports.length + votes.suggestions.length;
  function go(t: Tab) {
    setTab(t);
    window.history.replaceState(window.history.state, '', `#${t}`);
    window.scrollTo({ top: 0 });
  }
  return (
    <>
      <div className="abar">
        <nav className="atabs" aria-label="Dashboard">
          {TABS.map((t) => (
            <button key={t.id} type="button" className={t.id === tab ? 'on' : ''} aria-current={t.id === tab ? 'page' : undefined} onClick={() => go(t.id)}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {t.icon}
              </svg>
              <span>{t.name}</span>
              {t.id === 'todo' && waiting ? (
                <i>
                  {waiting}
                  <span className="sr-only"> waiting</span>
                </i>
              ) : null}
            </button>
          ))}
        </nav>
        {tab === 'todo' ? null : (
          <div className="arange" role="group" aria-label="Date range">
            {RANGES.map((r) => (
              <button key={r.days} type="button" className={days === r.days ? 'on' : ''} aria-pressed={days === r.days} onClick={() => onDays(r.days)}>
                {r.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {tab === 'overview' ? <OverviewTab data={data} reports={overview.reports.length} votes={votes} go={go} /> : null}
      {tab === 'players' ? <PlayersTab data={data} overview={overview} /> : null}
      {tab === 'quizzes' ? <QuizzesTab data={data} /> : null}
      {tab === 'todo' ? (
        <div className="agrid">
          <Reports reports={overview.reports} pass={pass} onResolved={onResolved} />
          <VoteManager votes={votes} />
        </div>
      ) : null}
    </>
  );
}

const n0 = (x: number | null | undefined) => x ?? 0;
const plural = (n: number, one: string, many = `${one}s`) => `${fmt(n)} ${n === 1 ? one : many}`;

/** A quiz's own drawing in a small circle. */
function Art({ id, at }: { id: string; at: string }) {
  const theme = getShow(id)?.theme ?? familyInfo(id)?.theme;
  return (
    <span className="hotart">
      {theme ? (
        <ShowScene theme={theme} uid={`${at}-${id}`} />
      ) : (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M0 0h48v48H0z" fill="#ffd23f" />
          <path d="M14 12l22 12-22 12z" fill="#ff5a3c" stroke="#2b1035" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

/** The less-used numbers, folded away. */
function More({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="amore">
      <summary>{title}</summary>
      <div className="amore-in">{children}</div>
    </details>
  );
}

function OverviewTab({ data, reports, votes, go }: { data: Analytics; reports: number; votes: Votes; go: (t: Tab) => void }) {
  const k = data.kpi;
  const q = data.quality;
  const people = q?.visitors ?? n0(k.players);
  const before = n0(k.players_prev);
  const then = data.days === 1 ? 'yesterday' : data.days === 7 ? 'the week before' : `the ${data.days} days before`;
  const steps = q
    ? [
        { label: 'Visited', value: q.visitors },
        { label: 'Started a round', value: q.started },
        { label: 'Finished a round', value: q.finished },
        { label: 'Came back another day', value: n0(k.returning) },
        { label: 'Shared or challenged', value: q.shared },
      ]
    : [];
  const drop = q ? biggestDrop(q) : null;
  const top = data.shows.filter((s) => s.rounds).slice(0, 4);
  const leader = votes.shows?.filter((s) => !s.made_at).sort((a, b) => b.votes - a.votes)[0];
  return (
    <div className="agrid">
      <div>
        <section className="acard" aria-label="People who visited">
          <div className="abig">
            <b>{fmt(people)}</b>
            <span>
              {people === 1 ? 'person visited' : 'people visited'}
              {data.days === 1 ? ' today' : ''}
              <em className={people > before ? 'up' : people < before ? 'down' : ''}>
                {people > before ? 'up from' : people < before ? 'down from' : 'the same as'} {people === before ? then : `${fmt(before)} ${then}`}
              </em>
            </span>
          </div>
          {data.daily.length > 1 && data.daily.length <= 7 ? <DayColumns data={data.daily} /> : null}
          {data.daily.length > 7 ? (
            <LineChart
              data={data.daily}
              series={[
                { key: 'players', name: 'People', color: 'var(--series-1)' },
                { key: 'new', name: 'New people', color: 'var(--series-2)' },
              ]}
              label="People and new people each day"
            />
          ) : null}
        </section>
        <section className="acard">
          <h2>Most played</h2>
          {top.length ? (
            <ul className="arows">
              {top.map((s) => (
                <li key={s.show}>
                  <Art id={s.show} at="top" />
                  <span>
                    <b>{showName(s.show)}</b>
                    <small>
                      {fmt(s.rounds)} of {plural(Math.max(s.starts, s.rounds), 'round')} finished
                    </small>
                  </span>
                  <span className="n">{fmt(s.rounds)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="q">No rounds finished yet {data.days === 1 ? 'today' : 'in this time'}.</p>
          )}
        </section>
      </div>
      <div>
        <section className="acard">
          <h2>How far they got</h2>
          {steps.length ? (
            <ol className="asteps">
              {steps.map((s) => (
                <li key={s.label}>
                  <span className="bar">
                    <i style={{ width: `${steps[0].value ? Math.min(100, (s.value / steps[0].value) * 100) : 0}%` }} />
                    <span>{s.label}</span>
                  </span>
                  <b>{fmt(s.value)}</b>
                </li>
              ))}
            </ol>
          ) : null}
          {drop ? <p className="adrop">{drop}</p> : null}
        </section>
        <section className="acard">
          <h2>Waiting for you</h2>
          <ul className="arows two">
            <li>
              <span>
                <b>{reports ? plural(reports, 'question report') : 'No question reports'}</b>
                <small>{reports ? 'Someone thinks a question is wrong' : 'Nobody has reported a question'}</small>
              </span>
              {reports ? (
                <button type="button" className="btn btn-sun" onClick={() => go('todo')}>
                  Look
                </button>
              ) : null}
            </li>
            <li>
              <span>
                <b>{leader ? leader.name : 'Next show vote'}</b>
                <small>
                  {leader ? `Top of the vote, with ${plural(leader.votes, 'vote')}` : 'See what players want next'}
                  {votes.suggestions.length ? `. ${plural(votes.suggestions.length, 'new suggestion')}` : ''}
                </small>
              </span>
              <button type="button" className="btn" onClick={() => go('todo')}>
                Votes
              </button>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

/** One chunky column a day, for up to a week. */
function DayColumns({ data }: { data: Analytics['daily'] }) {
  const top = Math.max(1, ...data.map((d) => d.players));
  return (
    <ol className="acols">
      {data.map((d, i) => {
        const last = i === data.length - 1;
        const when = new Date(`${d.day}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' });
        return (
          <li key={d.day} className={last ? 'now' : ''}>
            <b>{fmt(d.players)}</b>
            <i style={{ height: d.players ? `${8 + (d.players / top) * 104}px` : '4px' }} />
            <small>{last ? 'Today' : when}</small>
          </li>
        );
      })}
    </ol>
  );
}

function PlayersTab({ data, overview }: { data: Analytics; overview: Overview }) {
  const k = data.kpi;
  const vs = data.days === 1 ? 'yesterday' : `in the ${data.days} days before`;
  const sources = data.sources ?? [];
  const visitors = sources.reduce((a, s) => a + s.visitors, 0);
  const tally = (key: 'via' | 'what', names: Record<string, string>) =>
    Object.entries(data.shares.reduce<Record<string, number>>((m, s) => ((m[s[key]] = (m[s[key]] || 0) + s.n), m), {}))
      .map(([id, v]) => ({ label: names[id] ?? id, value: v }))
      .sort((a, b) => b.value - a.value);
  const shares = data.shares.reduce((a, s) => a + s.n, 0);
  return (
    <div className="agrid">
      <div>
        <section className="acard">
          <h2>Where they came from</h2>
          {sources.length ? (
            <ul className="arows two">
              {sources.map((s) => (
                <li key={s.src}>
                  <span>
                    <b>{sourceName(s.src)}</b>
                    <small>
                      {fmt(s.starters)} started a round, {fmt(s.returning)} came back
                    </small>
                    <span className="ameter">
                      <i style={{ width: `${pct(s.visitors, visitors) ?? 0}%` }} />
                    </span>
                  </span>
                  <span className="n">{fmt(s.visitors)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="q">Nobody yet in this time.</p>
          )}
          <p className="q">Add a tag to each link you post, like fanfrenzy.tech/?src=tt for TikTok, and it gets its own line here.</p>
        </section>
        <section className="acard">
          <h2>Playing together</h2>
          <ul className="arows two">
            <li>
              <span>
                <b>Battles started</b>
                <small>
                  {plural(data.battles.hosted, 'room')} opened{data.battles.avg_players ? `, ${fmt(data.battles.avg_players, 1)} players each` : ''}
                </small>
              </span>
              <span className="n">{fmt(data.battles.started)}</span>
            </li>
            <li>
              <span>
                <b>Challenge links made</b>
                <small>
                  {data.challenges.opened ? `${fmt(data.challenges.opened)} opened, ${fmt(data.challenges.played)} played` : 'None opened yet'}
                  {data.challenges.played ? `, ${fmt(data.challenges.beaten)} beaten` : ''}
                </small>
              </span>
              <span className="n">{fmt(data.challenges.made)}</span>
            </li>
            <li>
              <span>
                <b>Scores shared</b>
                <small>{shares ? tally('via', VIA_NAMES).slice(0, 2).map((v) => `${v.label} ${fmt(v.value)}`).join(', ') : 'None yet'}</small>
              </span>
              <span className="n">{fmt(shares)}</span>
            </li>
          </ul>
        </section>
      </div>
      <div>
        <section className="acard">
          <h2>When they play</h2>
          <PartsOfDay cells={data.hours} />
        </section>
        <More title="Coming back">
          <div className="stat-grid">
            <Stat label="New people" value={fmt(k.new_players)} note={`${fmt(n0(k.new_players_prev))} ${vs}`} />
            <Stat label="Active today" value={fmt(k.dau)} />
            <Stat label="Active in 7 days" value={fmt(k.wau)} />
            <Stat label="Active in 30 days" value={fmt(k.mau)} />
            <Stat label="Came back the next day" value={k.d1 == null ? '–' : `${fmt(k.d1, 0)}%`} note={k.d1_base ? `of ${plural(n0(k.d1_base), 'new person', 'new people')}` : undefined} />
            <Stat label="Came back a week later" value={k.d7 == null ? '–' : `${fmt(k.d7, 0)}%`} note={k.d7_base ? `of ${plural(n0(k.d7_base), 'new person', 'new people')}` : undefined} />
          </div>
          <TableView head={['Day', 'People', 'New', 'Visits', 'Rounds', 'Battles']} rows={data.daily.map((d) => [d.day, d.players, d.new, d.sessions, d.rounds, d.battles])} />
        </More>
        <More title="Welcome screen picks">
          <WelcomePicks data={data} />
        </More>
        <More title="Sharing">
          <h3 className="mini">How they share</h3>
          <Bars items={tally('via', VIA_NAMES)} />
          <h3 className="mini">What they share</h3>
          <Bars items={tally('what', WHAT_NAMES)} />
          <div className="stat-grid">
            <Stat label="App installs" value={fmt(data.growth.installs)} />
            <Stat label="Votes for new shows" value={fmt(data.growth.votes)} />
            <Stat label="Profiles edited" value={fmt(data.growth.profiles)} />
            <Stat label="Team battles" value={fmt(data.battles.teams)} />
            <Stat label="Mixed battles" value={fmt(data.battles.mixed)} />
          </div>
        </More>
        <More title="Devices and first pages">
          <div className="dmeters">
            <Meter label="On a phone or tablet" part={data.tech.mobile} whole={data.tech.sessions} />
            <Meter label="From the installed app" part={data.tech.app} whole={data.tech.sessions} />
            <Meter label="Host reads questions aloud" part={data.tech.read} whole={data.tech.sessions} />
            <Meter label="Answers by voice" part={data.tech.voice} whole={data.tech.sessions} />
            <Meter label="Hands-free mode" part={data.tech.hands} whole={data.tech.sessions} />
          </div>
          <h3 className="mini">First page of a visit</h3>
          <Bars items={data.pages.map((p) => ({ label: p.page === '/' ? 'Home' : showName(p.page.replace(/^\//, '')), value: p.n }))} />
          <h3 className="mini">Sites that sent them</h3>
          <Bars items={data.refs.map((r) => ({ label: r.ref === 'direct' ? 'Direct or app' : r.ref, value: r.n }))} />
        </More>
        <More title="About these numbers">
          <p className="q">
            One person is one phone or computer. A visitor counts once they touch, scroll or play, so search engines and link previews are left out
            {data.quality ? ` (${plural(data.quality.left_out, 'visit')} this time)` : ''}. Before 21 December a visitor only counted once they played, so older days look smaller. Times are in {data.tz.replace('_', ' ')} time.
          </p>
          <div className="stat-grid">
            <Stat label="Profiles, all time" value={fmt(overview.profiles)} />
            <Stat label="Challenges, all time" value={fmt(overview.challenges)} />
            <Stat label="Challenge results, all time" value={fmt(overview.challenge_results)} />
            <Stat label="Leaderboard scores" value={fmt(overview.scores.reduce((a, s) => a + s.n, 0))} />
          </div>
          <TableView head={['Quiz', 'Leaderboard', 'Scores']} rows={overview.scores.map((s) => [showName(s.show), s.kind, s.n])} />
        </More>
      </div>
    </div>
  );
}

/** The week in 28 boxes: each day's morning, afternoon, evening and night. The exact hours are a tap away. */
function PartsOfDay({ cells }: { cells: [number, number, number][] }) {
  const { grid, top, best } = partsOfDay(cells);
  if (!top) return <p className="q">No rounds finished yet in this time.</p>;
  return (
    <>
      <p className="q">Busiest: {best}</p>
      <table className="aparts">
        <thead>
          <tr>
            <td />
            {PARTS.map((p) => (
              <th key={p.name} scope="col">
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.map((row, d) => (
            <tr key={DAY_NAMES[d]}>
              <th scope="row">{DAY_NAMES[d].slice(0, 3)}</th>
              {row.map((v, i) => (
                <td key={PARTS[i].name}>
                  <i className={v ? `h${Math.ceil((v / top) * 3)}` : ''}>{v || <span className="sr-only">0</span>}</i>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <details className="tableview">
        <summary>See the exact hours</summary>
        <Heatmap cells={cells} label="Rounds finished by day of the week and hour" />
      </details>
    </>
  );
}

function QuizzesTab({ data }: { data: Analytics }) {
  const k = data.kpi;
  const [all, setAll] = useState(false);
  const rows = data.shows.filter((s) => s.rounds || s.starts);
  const kinds = Object.entries(data.kinds)
    .map(([kind, v]) => ({ label: KIND_NAMES[kind] ?? kind, value: v, detail: `${fmt(pct(v, n0(k.rounds)), 0)}%` }))
    .sort((a, b) => b.value - a.value);
  const lengths = Object.entries(data.lengths)
    .map(([len, v]) => ({ label: `${len} questions`, value: v }))
    .sort((a, b) => parseInt(a.label, 10) - parseInt(b.label, 10));
  return (
    <div className="agrid">
      <section className="acard">
        <h2>Rounds finished</h2>
        {rows.length ? (
          <ul className="arows">
            {(all ? rows : rows.slice(0, 8)).map((s) => (
              <li key={s.show}>
                <Art id={s.show} at="all" />
                <span>
                  <b>{showName(s.show)}</b>
                  <small>
                    {s.rounds ? (s.accuracy == null ? 'Survival' : `${fmt(s.accuracy, 0)}% right`) : 'Nobody finished'}
                    {s.players ? `, ${plural(s.players, 'player')}` : ''}
                  </small>
                </span>
                <span className="n">
                  {fmt(s.rounds)}
                  <small>of {fmt(Math.max(s.starts, s.rounds))}</small>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="q">Nobody has played yet in this time.</p>
        )}
        {rows.length > 8 ? (
          <button type="button" className="btn awide" onClick={() => setAll(!all)}>
            {all ? 'Show fewer' : `Show all ${rows.length}`}
          </button>
        ) : null}
      </section>
      <div>
        <More title="How people play">
          <div className="stat-grid">
            <Stat label="Answers right" value={k.accuracy == null ? '–' : `${fmt(k.accuracy, 0)}%`} note="Survival left out" />
            <Stat label="Time per answer" value={k.avg_secs == null ? '–' : `${fmt(k.avg_secs, 1)}s`} />
            <Stat label="Rounds per person" value={k.players ? fmt(n0(k.rounds) / n0(k.players), 1) : '–'} />
            <Stat label="Quit part-way" value={fmt(k.quits)} />
          </div>
          <h3 className="mini">Kind of round</h3>
          <Bars items={kinds} />
          <h3 className="mini">How they answer</h3>
          <Split
            parts={[
              { label: 'Multiple choice', value: n0(data.modes.mcq), color: '#7ee8c8' },
              { label: 'Straight answer', value: n0(data.modes.type), color: 'var(--sun)' },
            ]}
          />
          <h3 className="mini">Round length picked</h3>
          <Bars items={lengths} />
        </More>
        <More title="Check the questions">
          <QuestionStats />
        </More>
      </div>
    </div>
  );
}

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

/** What first-time visitors picked, and how many went on to play. */
function WelcomePicks({ data }: { data: Analytics }) {
  const rows = data.welcome ?? [];
  if (!rows.length) return <p className="q">Nothing yet. Picks show here from the next first-time visitor.</p>;
  return (
    <ul className="arows two">
      {rows.map((r) => (
        <li key={r.choice}>
          <span>
            <b>{WELCOME_NAMES[r.choice] ?? r.choice}</b>
            <small>
              {fmt(r.started)} played, {fmt(r.finished)} finished
            </small>
          </span>
          <span className="n">{fmt(r.picked)}</span>
        </li>
      ))}
    </ul>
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
  const [min, setMin] = useState(5);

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
      <p className="q">{empty}</p>
    );

  return (
    <>
      <p className="q">From every multiple-choice answer ever given, in solo rounds, dailies and battles.</p>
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
      {state === 'loading' && !rows ? <p className="q">Loading answers…</p> : null}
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
          <p className="q">More people picked one wrong option than the right one. The answer might be wrong, or the question misleading.</p>
          {list(suspicious, 'Nothing stands out.', (r) => `Most picked: ${r.topWrong!.choice} (${fmt(r.topWrong!.votes)})`)}
          <h3 className="mini">Most missed</h3>
          {list(hardest, `No questions with ${min}+ answers yet.`)}
          <h3 className="mini">Maybe too easy for their level</h3>
          {list(tooEasy, 'None: tricky and expert questions are all under 90% right.')}
          <h3 className="mini">Maybe too hard to be easy</h3>
          {list(tooHard, 'None: easy questions are all at 40% right or more.')}
        </div>
      ) : null}
    </>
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
    <Section title="Question reports" sub={groups.length ? 'Most-reported first. Fix the question, then tap Dealt with.' : undefined}>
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
                  {busy === key ? 'Saving…' : 'Dealt with'}
                </button>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="q">None open. When someone reports a question, it shows here.</p>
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

interface Votes {
  shows: VoteShow[] | null;
  suggestions: Suggestion[];
  busy: string;
  failed: boolean;
  call: (key: string, fn: string, args: Record<string, unknown>) => Promise<void>;
}

/** The vote list, shared by the Overview and To do tabs. */
function useVotes(pass: string): Votes {
  const [shows, setShows] = useState<VoteShow[] | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [busy, setBusy] = useState('');
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    const sb = supabase();
    if (!sb) return;
    const { data, error } = await sb.rpc('admin_votes', { p_pass: pass });
    if (error || !data) return setFailed(true);
    setShows((data as { shows: VoteShow[] }).shows ?? []);
    setSuggestions((data as { suggestions: Suggestion[] }).suggestions ?? []);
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

  return { shows, suggestions, busy, failed, call };
}

function VoteManager({ votes }: { votes: Votes }) {
  const { shows, suggestions: sugg, busy, failed, call } = votes;
  const [name, setName] = useState('');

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
    <Section title="Next show vote" sub="Tap Made it when a quiz is live. It comes off the vote and keeps its votes.">
      {failed ? <p className="q">Couldn&apos;t load or save just now. Refresh to try again.</p> : null}
      {shows === null ? (
        <p className="q">Loading…</p>
      ) : (
        <>
          <ul className="arows two">
            {open.map((s) => (
              <li key={s.id}>
                <span>
                  <b>{s.name}</b>
                  <small>
                    {fmt(s.votes)} {s.votes === 1 ? 'vote' : 'votes'}
                    {total ? ` · ${fmt(pct(s.votes, total), 0)}%` : ''}
                  </small>
                </span>
                <button type="button" className="btn" disabled={!!busy} onClick={() => void call(s.id, 'admin_vote_made', { p_id: s.id, p_made: true })}>
                  {busy === s.id ? 'Saving…' : 'Made it'}
                </button>
              </li>
            ))}
          </ul>

          <form className="aadd" onSubmit={add}>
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
            <ul className="arows two">
              {sugg.map((g) => (
                <li key={g.name}>
                  <span>
                    <b>{g.name}</b>
                    <small>
                      {g.n > 1 ? `${fmt(g.n)} players` : '1 player'} · {new Date(g.last).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                    </small>
                  </span>
                  <span className="pair">
                    <button type="button" className="btn" disabled={!!busy} onClick={() => void call(`s:${g.name}`, 'admin_vote_add', { p_name: g.name })}>
                      {busy === `s:${g.name}` ? 'Adding…' : 'Add to vote'}
                    </button>
                    <button type="button" className="skip" disabled={!!busy} onClick={() => void call(`d:${g.name}`, 'admin_suggestion_done', { p_name: g.name })}>
                      Dismiss
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="q">No new suggestions.</p>
          )}

          {made.length ? (
            <>
              <h3 className="mini">Made, off the vote</h3>
              <ul className="arows two">
                {made.map((s) => (
                  <li key={s.id}>
                    <span>
                      <b>{s.name}</b>
                      <small>
                        {fmt(s.votes)} {s.votes === 1 ? 'vote' : 'votes'} · made {new Date(s.made_at!).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                      </small>
                    </span>
                    <button type="button" className="skip" disabled={!!busy} onClick={() => void call(s.id, 'admin_vote_made', { p_id: s.id, p_made: false })}>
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
