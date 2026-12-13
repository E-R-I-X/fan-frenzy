// A fun name for players who haven't picked one, so their scores can go on the leaderboards
// ("Coral Captain 42"). It comes from the device's id, so it's the same every time.
import { hashString } from './random';

const FIRST = ['Coral', 'Swift', 'Lucky', 'Cosmic', 'Golden', 'Mighty', 'Sunny', 'Turbo', 'Clever', 'Brave', 'Jolly', 'Rapid', 'Starry', 'Super', 'Bold', 'Witty', 'Zippy', 'Neon', 'Royal', 'Sparky'];
const SECOND = ['Captain', 'Fox', 'Comet', 'Panda', 'Rocket', 'Tiger', 'Falcon', 'Pixel', 'Otter', 'Wizard', 'Hero', 'Star', 'Ninja', 'Lion', 'Eagle', 'Dolphin', 'Phoenix', 'Ranger', 'Champ', 'Spark'];

/** "Coral Captain 42": at most 20 characters, the same for the same seed. */
export function funNickname(seed: string): string {
  const h = hashString(`nick|${seed}`);
  const name = `${FIRST[h % FIRST.length]} ${SECOND[Math.floor(h / FIRST.length) % SECOND.length]} ${10 + (Math.floor(h / 400) % 90)}`;
  return name.slice(0, 20);
}
