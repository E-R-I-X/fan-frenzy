// The newest quizzes: they get a "New" label, a turn in "Big right now" and the New filter on /quizzes.
// Add each new quiz (or a family's page, like "dc") to the top with the day it came out; the label comes off by itself.

/** How many days a quiz counts as new. */
export const FRESH_DAYS = 10;

/** Newest first: the quiz or family id, and the day it was added. */
export const ADDED: { id: string; day: string }[] = [
  { id: 'suits', day: '2027-01-02' },
  { id: 'drake-and-josh', day: '2027-01-02' },
  { id: 'adventure-time', day: '2027-01-02' },
  { id: 'death-note', day: '2027-01-02' },
  { id: 'the-originals', day: '2027-01-02' },
  { id: 'my-hero-academia', day: '2027-01-02' },
  { id: 'the-amazing-world-of-gumball', day: '2027-01-02' },
  { id: 'brooklyn-nine-nine', day: '2027-01-02' },
  { id: 'squid-game', day: '2027-01-02' },
  { id: 'pokemon', day: '2027-01-02' },
  { id: 'greys-anatomy', day: '2027-01-02' },
  { id: 'dc', day: '2027-01-02' },
  { id: 'bridgerton', day: '2027-01-02' },
  { id: 'dragon-ball-z', day: '2027-01-02' },
  { id: 'jujutsu-kaisen', day: '2027-01-02' },
  { id: 'wwe', day: '2027-01-02' },
  { id: 'kpop-demon-hunters', day: '2027-01-02' },
  { id: 'merlin', day: '2027-01-02' },
  { id: '2-broke-girls', day: '2027-01-02' },
];

/** The ids that are still new on a day, newest first. */
export function freshOn(day: string): string[] {
  const now = Date.parse(`${day}T00:00:00Z`);
  return ADDED.filter((a) => {
    const age = (now - Date.parse(`${a.day}T00:00:00Z`)) / 86400000;
    return age < FRESH_DAYS;
  }).map((a) => a.id);
}
