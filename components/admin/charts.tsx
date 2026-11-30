'use client';
// Small, dependency-free charts for the admin dashboard: stat tiles, a line chart with a crosshair,
// a column chart, horizontal bars, a weekday × hour heatmap and a funnel.
// Colours come from CSS variables on .viz (see globals.css); every chart has hover/focus readouts
// and a table view, so no number depends on colour or hovering alone.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

export const fmt = (n: number | null | undefined, digits = 0): string => {
  if (n == null || !Number.isFinite(n)) return '–';
  if (Math.abs(n) >= 10000) return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
  return n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: 0 });
};
export const pct = (part: number, whole: number): number | null => (whole ? (part / whole) * 100 : null);

function useWidth<T extends HTMLElement>(): [{ current: T | null }, number] {
  const ref = useRef<T>(null);
  const [w, setW] = useState(320);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setW(Math.max(240, Math.floor(el.clientWidth)));
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

/** Clean axis steps: the top tick and a tick size that reads well. */
function niceMax(max: number, ticks = 4): { top: number; step: number } {
  if (max <= 0) return { top: ticks, step: 1 };
  const raw = max / ticks;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag;
  const s = step < 1 ? 1 : step;
  return { top: Math.ceil(max / s) * s, step: s };
}

const shortDay = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

// ---------------- stat tile ----------------

export function Stat({ label, value, delta, deltaLabel, note, suffix }: { label: string; value: string; delta?: number | null; deltaLabel?: string; note?: string; suffix?: string }) {
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <b className="stat-value">
        {value}
        {suffix ? <small>{suffix}</small> : null}
      </b>
      {delta != null && Number.isFinite(delta) ? (
        <span className={`stat-delta ${delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat'}`}>
          <span aria-hidden="true">{delta > 0 ? '▲' : delta < 0 ? '▼' : '■'}</span> {delta > 0 ? '+' : ''}
          {fmt(delta, Math.abs(delta) < 10 ? 1 : 0)}% {deltaLabel ?? 'vs previous period'}
        </span>
      ) : null}
      {note ? <span className="stat-note">{note}</span> : null}
    </div>
  );
}

export function change(now: number, before: number): number | null {
  return before ? ((now - before) / before) * 100 : null;
}

// ---------------- table view (every chart has one) ----------------

export function TableView({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <details className="tableview">
      <summary>Show as a table</summary>
      <div className="tv-scroll">
        <table>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j}>{typeof c === 'number' ? fmt(c, 1) : c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

// ---------------- line chart (time series, up to 3 lines) ----------------

export interface Series {
  key: string;
  name: string;
  /** CSS colour, e.g. 'var(--series-1)'. */
  color: string;
}

export function LineChart({ data, series, height = 220, label }: { data: { day: string; [k: string]: number | string }[]; series: Series[]; height?: number; label: string }) {
  const rows = data;
  const [ref, w] = useWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const pad = { l: 40, r: 14, t: 12, b: 26 };
  const iw = w - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const max = Math.max(0, ...rows.flatMap((r) => series.map((s) => Number(r[s.key]) || 0)));
  const { top, step } = niceMax(max);
  const x = (i: number) => pad.l + (rows.length <= 1 ? iw / 2 : (i / (rows.length - 1)) * iw);
  const y = (v: number) => pad.t + ih - (v / top) * ih;
  const ticks: number[] = [];
  for (let v = 0; v <= top + 1e-9; v += step) ticks.push(v);
  const every = Math.max(1, Math.ceil(rows.length / Math.max(2, Math.floor(iw / 64))));

  function pick(clientX: number, el: Element) {
    const box = el.getBoundingClientRect();
    const px = clientX - box.left - pad.l;
    const i = rows.length <= 1 ? 0 : Math.round((px / iw) * (rows.length - 1));
    setHover(Math.max(0, Math.min(rows.length - 1, i)));
  }

  const h = hover != null ? rows[hover] : null;
  return (
    <div className="chart" ref={ref}>
      {series.length > 1 ? (
        <ul className="legend">
          {series.map((s) => (
            <li key={s.key}>
              <i className="lkey line" style={{ background: s.color }} />
              {s.name}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="chart-box">
        <svg
          width={w}
          height={height}
          role="img"
          aria-label={label}
          tabIndex={0}
          onPointerMove={(e) => pick(e.clientX, e.currentTarget)}
          onPointerLeave={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') setHover((v) => Math.min(rows.length - 1, (v ?? -1) + 1));
            if (e.key === 'ArrowLeft') setHover((v) => Math.max(0, (v ?? rows.length) - 1));
          }}
          onBlur={() => setHover(null)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'axis' : 'grid'} />
              <text x={pad.l - 6} y={y(t)} className="tick" textAnchor="end" dominantBaseline="middle">
                {fmt(t)}
              </text>
            </g>
          ))}
          {rows.map((r, i) =>
            (i % every === 0 && rows.length - 1 - i >= every * 0.8) || i === rows.length - 1 ? (
              <text key={r.day} x={x(i)} y={height - 8} className="tick" textAnchor={i === 0 ? 'start' : i === rows.length - 1 ? 'end' : 'middle'}>
                {shortDay(r.day)}
              </text>
            ) : null,
          )}
          {series.map((s) => (
            <g key={s.key}>
              <polygon className="area" style={{ fill: s.color }} points={`${x(0)},${y(0)} ${rows.map((r, i) => `${x(i)},${y(Number(r[s.key]) || 0)}`).join(' ')} ${x(rows.length - 1)},${y(0)}`} />
              <polyline className="line" style={{ stroke: s.color }} points={rows.map((r, i) => `${x(i)},${y(Number(r[s.key]) || 0)}`).join(' ')} />
            </g>
          ))}
          {/* the latest value of each line, labelled at its end */}
          {rows.length
            ? series.map((s) => {
                const v = Number(rows[rows.length - 1][s.key]) || 0;
                return <circle key={s.key} className="dot" cx={x(rows.length - 1)} cy={y(v)} r={4} style={{ fill: s.color }} />;
              })
            : null}
          {h ? (
            <g>
              <line className="cross" x1={x(hover!)} x2={x(hover!)} y1={pad.t} y2={pad.t + ih} />
              {series.map((s) => (
                <circle key={s.key} className="dot" cx={x(hover!)} cy={y(Number(h[s.key]) || 0)} r={4.5} style={{ fill: s.color }} />
              ))}
            </g>
          ) : null}
        </svg>
        {h ? (
          <div className="tip" style={{ left: Math.min(w - 150, Math.max(0, x(hover!) - 70)) }} role="status">
            <span className="tip-head">{shortDay(h.day)}</span>
            {series.map((s) => (
              <span key={s.key} className="tip-row">
                <i className="lkey line" style={{ background: s.color }} />
                <b>{fmt(Number(h[s.key]) || 0)}</b> {s.name}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

// ---------------- column chart (one series per day) ----------------

export function ColumnChart({ data, valueKey, name, height = 180, label }: { data: { day: string; [k: string]: number | string }[]; valueKey: string; name: string; height?: number; label: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const pad = { l: 40, r: 10, t: 18, b: 26 };
  const iw = w - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const vals = data.map((d) => Number(d[valueKey]) || 0);
  const max = Math.max(0, ...vals);
  const { top, step } = niceMax(max);
  const band = data.length ? iw / data.length : iw;
  const bw = Math.max(2, Math.min(24, band - 2));
  const y = (v: number) => pad.t + ih - (v / top) * ih;
  const ticks: number[] = [];
  for (let v = 0; v <= top + 1e-9; v += step) ticks.push(v);
  const peak = vals.indexOf(max);
  const every = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(iw / 64))));
  return (
    <div className="chart" ref={ref}>
      <div className="chart-box">
        <svg width={w} height={height} role="img" aria-label={label}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'axis' : 'grid'} />
              <text x={pad.l - 6} y={y(t)} className="tick" textAnchor="end" dominantBaseline="middle">
                {fmt(t)}
              </text>
            </g>
          ))}
          {data.map((d, i) => {
            const v = vals[i];
            const cx = pad.l + band * i + band / 2;
            const hgt = Math.max(0, y(0) - y(v));
            const r = Math.min(4, bw / 2, hgt);
            const x0 = cx - bw / 2;
            const y0 = y(v);
            // rounded at the data end, square on the baseline
            const path = hgt > 0 ? `M${x0},${y(0)} V${y0 + r} Q${x0},${y0} ${x0 + r},${y0} H${x0 + bw - r} Q${x0 + bw},${y0} ${x0 + bw},${y0 + r} V${y(0)} Z` : '';
            return (
              <g key={d.day}>
                {path ? <path d={path} className={`bar${hover === i ? ' hot' : ''}`} /> : null}
                <rect
                  x={pad.l + band * i}
                  y={pad.t}
                  width={band}
                  height={ih}
                  className="hit"
                  tabIndex={0}
                  aria-label={`${shortDay(d.day)}: ${fmt(v)} ${name}`}
                  onPointerEnter={() => setHover(i)}
                  onPointerLeave={() => setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                />
                {i === peak && v > 0 ? (
                  <text x={cx} y={y0 - 5} className="vlabel" textAnchor="middle">
                    {fmt(v)}
                  </text>
                ) : null}
                {(i % every === 0 && data.length - 1 - i >= every * 0.8) || i === data.length - 1 ? (
                  <text x={cx} y={height - 8} className="tick" textAnchor="middle">
                    {shortDay(d.day)}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        {hover != null ? (
          <div className="tip" style={{ left: Math.min(w - 140, Math.max(0, pad.l + band * hover + band / 2 - 60)) }} role="status">
            <span className="tip-head">{shortDay(data[hover].day)}</span>
            <span className="tip-row">
              <b>{fmt(vals[hover])}</b> {name}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

// ---------------- horizontal bars (categories) ----------------

export interface BarItem {
  label: string;
  value: number;
  /** Shown after the value, e.g. "42% of rounds". */
  detail?: string;
}

export function Bars({ items, unit = '', color = 'var(--series-1)' }: { items: BarItem[]; unit?: string; color?: string }) {
  const top = Math.max(1, ...items.map((i) => i.value));
  if (!items.length) return <p className="note">Nothing yet for this period.</p>;
  return (
    <ul className="hbars">
      {items.map((it) => (
        <li key={it.label} tabIndex={0} title={`${it.label}: ${fmt(it.value, 1)}${unit}${it.detail ? ` · ${it.detail}` : ''}`}>
          <span className="hb-label">{it.label}</span>
          <span className="hb-track">
            <i style={{ width: `${(it.value / top) * 100}%`, background: color }} />
          </span>
          <span className="hb-value">
            <b>
              {fmt(it.value, 1)}
              {unit}
            </b>
            {it.detail ? <small>{it.detail}</small> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ---------------- two-part split (e.g. multiple choice vs typed) ----------------

export function Split({ parts }: { parts: { label: string; value: number; color: string }[] }) {
  const total = parts.reduce((n, p) => n + p.value, 0);
  if (!total) return <p className="note">Nothing yet for this period.</p>;
  return (
    <div className="split">
      <div className="split-bar" role="img" aria-label={parts.map((p) => `${p.label} ${fmt(pct(p.value, total), 0)}%`).join(', ')}>
        {parts.map((p) =>
          p.value ? <i key={p.label} style={{ flexGrow: p.value, background: p.color }} title={`${p.label}: ${fmt(p.value)} (${fmt(pct(p.value, total), 0)}%)`} /> : null,
        )}
      </div>
      <ul className="legend">
        {parts.map((p) => (
          <li key={p.label}>
            <i className="lkey" style={{ background: p.color }} />
            {p.label} · <b>{fmt(pct(p.value, total), 0)}%</b> ({fmt(p.value)})
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------- meter (share of sessions) ----------------

export function Meter({ label, part, whole }: { label: string; part: number; whole: number }) {
  const p = pct(part, whole) ?? 0;
  return (
    <div className="dmeter">
      <span className="dmeter-top">
        <span>{label}</span>
        <b>{whole ? `${fmt(p, 0)}%` : '–'}</b>
      </span>
      <span className="dmeter-track" role="img" aria-label={`${label}: ${fmt(p, 0)}%`}>
        <i style={{ width: `${p}%` }} />
      </span>
    </div>
  );
}

// ---------------- heatmap: day of week × hour ----------------

const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// sequential blue, light → dark
const RAMP = ['#cce3fd', '#9dc8f7', '#6aabf1', '#338ced', '#2370cd', '#1757ac', '#0e3d7e'];

export function Heatmap({ cells, label }: { cells: [number, number, number][]; label: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [hover, setHover] = useState<[number, number] | null>(null);
  const grid = useMemo(() => {
    const g = Array.from({ length: 7 }, () => Array<number>(24).fill(0));
    for (const [dow, hr, c] of cells) if (dow >= 1 && dow <= 7 && hr >= 0 && hr < 24) g[dow - 1][hr] = c;
    return g;
  }, [cells]);
  const max = Math.max(0, ...grid.flat());
  const left = 34;
  const cw = Math.max(8, Math.floor((w - left - 4) / 24));
  const ch = Math.max(14, Math.min(26, cw));
  const shade = (v: number) => (v <= 0 ? 'var(--empty)' : RAMP[Math.min(RAMP.length - 1, Math.floor((v / max) * (RAMP.length - 1e-9)))]);
  const hv = hover ? grid[hover[0]][hover[1]] : 0;
  const busiest = (() => {
    let best = [0, 0, -1];
    grid.forEach((r, d) => r.forEach((v, h) => v > best[2] && (best = [d, h, v])));
    return best[2] > 0 ? `${DOW[best[0]]} ${String(best[1]).padStart(2, '0')}:00` : null;
  })();
  return (
    <div className="chart" ref={ref}>
      {busiest ? <p className="note">Busiest hour: {busiest}</p> : null}
      <div className="chart-box">
        <svg width={left + cw * 24 + 4} height={ch * 7 + 22} role="img" aria-label={label}>
          {grid.map((row, d) => (
            <g key={d}>
              <text x={left - 6} y={d * ch + ch / 2} className="tick" textAnchor="end" dominantBaseline="middle">
                {DOW[d]}
              </text>
              {row.map((v, h) => (
                <rect
                  key={h}
                  x={left + h * cw}
                  y={d * ch}
                  width={cw - 2}
                  height={ch - 2}
                  rx={2}
                  className={`cell${hover && hover[0] === d && hover[1] === h ? ' hot' : ''}`}
                  style={{ fill: shade(v) }}
                  tabIndex={v ? 0 : -1}
                  aria-label={`${DOW[d]} ${h}:00, ${v} rounds`}
                  onPointerEnter={() => setHover([d, h])}
                  onPointerLeave={() => setHover(null)}
                  onFocus={() => setHover([d, h])}
                  onBlur={() => setHover(null)}
                />
              ))}
            </g>
          ))}
          {[0, 6, 12, 18, 23].map((h) => (
            <text key={h} x={left + h * cw + (cw - 2) / 2} y={ch * 7 + 14} className="tick" textAnchor="middle">
              {String(h).padStart(2, '0')}
            </text>
          ))}
        </svg>
        {hover ? (
          <div className="tip" style={{ left: Math.min(w - 150, Math.max(0, left + hover[1] * cw - 60)), top: (hover[0] + 1) * ch + 4 }} role="status">
            <span className="tip-head">
              {DOW[hover[0]]} {String(hover[1]).padStart(2, '0')}:00–{String(hover[1]).padStart(2, '0')}:59
            </span>
            <span className="tip-row">
              <b>{fmt(hv)}</b> rounds and battles finished
            </span>
          </div>
        ) : null}
      </div>
      <div className="ramp-legend" aria-hidden="true">
        <span>Fewer</span>
        {RAMP.map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

// ---------------- funnel ----------------

export function Funnel({ steps }: { steps: { label: string; value: number }[] }) {
  const top = Math.max(1, steps[0]?.value ?? 1);
  return (
    <ol className="funnel">
      {steps.map((s, i) => (
        <li key={s.label}>
          <span className="fn-label">{s.label}</span>
          <span className="fn-track">
            <i style={{ width: `${Math.max(s.value ? 2 : 0, (s.value / top) * 100)}%` }} />
          </span>
          <span className="fn-value">
            <b>{fmt(s.value)}</b>
            {i > 0 && steps[i - 1].value ? <small>{fmt(pct(s.value, steps[i - 1].value), 0)}% of the step before</small> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Section({ title, sub, children, id }: { title: string; sub?: string; children: ReactNode; id?: string }) {
  return (
    <section className="card panel dash-sec" id={id}>
      <h2 className="sub">{title}</h2>
      {sub ? <p className="note">{sub}</p> : null}
      {children}
    </section>
  );
}
