// Small sums for the admin dashboard, kept apart from the screens so they can be tested.

export const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
/** Night runs past midnight, so its early hours count with the evening before. */
export const PARTS = [
  { name: 'Morning', from: 5, to: 12 },
  { name: 'Afternoon', from: 12, to: 17 },
  { name: 'Evening', from: 17, to: 22 },
  { name: 'Night', from: 22, to: 29 },
];

/** [weekday 1–7, hour, count] cells as a week of mornings, afternoons, evenings and nights. */
export function partsOfDay(cells: [number, number, number][]): { grid: number[][]; top: number; best: string } {
  const grid = DAY_NAMES.map(() => PARTS.map(() => 0));
  for (const [day, hour, n] of cells) {
    if (day < 1 || day > 7 || hour < 0 || hour > 23) continue;
    const late = hour < 5;
    const h = late ? hour + 24 : hour;
    grid[(day - 1 + (late ? 6 : 0)) % 7][PARTS.findIndex((p) => h >= p.from && h < p.to)] += n;
  }
  const top = Math.max(0, ...grid.flat());
  let best = '';
  if (top) {
    const d = grid.findIndex((r) => r.includes(top));
    best = `${DAY_NAMES[d]} ${PARTS[grid[d].indexOf(top)].name.toLowerCase()}s`;
  }
  return { grid, top, best };
}

/** In a sentence, where most people stop: before starting a round, or before finishing one. */
export function biggestDrop(q: { visitors: number; started: number; finished: number }): string | null {
  const start = q.visitors - q.started;
  const finish = q.started - q.finished;
  if (q.visitors < 5 || Math.max(start, finish) <= 0) return null;
  const n = (x: number) => x.toLocaleString('en-US');
  return start >= finish
    ? `${n(start)} of the ${n(q.visitors)} left without starting a round. That’s where you lose the most people.`
    : `${n(finish)} of the ${n(q.started)} who started a round didn’t finish one. That’s where you lose the most people.`;
}
