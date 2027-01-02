// Joining a battle from its code alone. A battle's own channel is named after its quiz, so someone with only the four
// letters can't find it. The battle's host also answers on a small channel named after the code ("the door") and says
// which quiz the battle is on. Nothing is kept anywhere: when the host's page closes, the door is gone.
import type { RealtimeChannel, SupabaseClient } from '@supabase/supabase-js';

const door = (code: string) => `ff-find-${code}`;
/** Quiz ids are short words with dashes, so an answer can only ever lead to a page of this site. */
const okRoom = (r: unknown): r is string => typeof r === 'string' && /^[a-z0-9][a-z0-9-]{1,40}$/.test(r);

/** The host's side: answers anyone who asks. Close it with sb.removeChannel(). */
export function openDoor(sb: SupabaseClient, code: string, room: string): RealtimeChannel {
  const ch = sb.channel(door(code));
  ch.on('broadcast', { event: 'who' }, () => void ch.send({ type: 'broadcast', event: 'here', payload: { room } }));
  ch.subscribe((status) => {
    // someone may have asked while the host was still connecting
    if (status === 'SUBSCRIBED') void ch.send({ type: 'broadcast', event: 'here', payload: { room } });
  });
  return ch;
}

export type Found = { room: string } | 'none' | 'offline';

/** The quiz a battle is on ("mix" for a mixed battle), 'none' when nobody answers, 'offline' when we can't ask. */
export async function findBattle(sb: SupabaseClient, code: string, wait = 6000): Promise<Found> {
  const ch = sb.channel(door(code));
  let again: ReturnType<typeof setInterval> | undefined;
  let stop: ReturnType<typeof setTimeout> | undefined;
  let over = false;
  const found = await new Promise<Found>((done) => {
    let asked = false;
    const ask = () => void ch.send({ type: 'broadcast', event: 'who', payload: {} });
    stop = setTimeout(() => done(asked ? 'none' : 'offline'), wait);
    ch.on('broadcast', { event: 'here' }, ({ payload }) => {
      const room = (payload as { room?: unknown } | undefined)?.room;
      if (okRoom(room)) done({ room });
    });
    ch.subscribe((status) => {
      // the answer can come before we've finished connecting
      if (over) return;
      if (status === 'SUBSCRIBED') {
        asked = true;
        ask();
        // once more, in case the first one got lost on a weak signal
        again ??= setInterval(ask, 1500);
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') done('offline');
    });
  });
  over = true;
  clearInterval(again);
  clearTimeout(stop);
  void sb.removeChannel(ch);
  return found;
}
