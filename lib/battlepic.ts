// The picture of a battle's result: the same ticket as a solo score (lib/scorepic.ts), with the players on it.
// Two players (or two teams) stand face to face; three or more are a list with the winner on top.
import { ticketCanvas, type PicLook } from './scorepic';

export interface BattleFace {
  name: string;
  score: number;
  color: string;
  /** The player's picture (components/Sprite.tsx). Without one, the first letter of the name is drawn. */
  av?: string;
  /** For a team: who was in it. */
  who?: string;
}

export interface BattlePicData {
  /** The quiz: "Naruto", "Marvel", "Mixed". */
  title: string;
  /** Best first. */
  faces: BattleFace[];
  teams?: boolean;
}

/** The most players in the list. */
export const LIST_MAX = 5;

const pts = (n: number) => n.toLocaleString('en-US');

/** What the picture says, worked out apart from the drawing so it can be tested. */
export function battleWords(b: BattlePicData): { title: string; headline: string; duel: boolean; draw: boolean; note: string; rows: BattleFace[]; more: number } {
  const [a, z] = b.faces;
  const duel = b.faces.length === 2;
  const draw = b.faces.length > 1 && a.score === z.score;
  const gap = duel ? a.score - z.score : 0;
  const close = duel && !draw && gap <= a.score * 0.12;
  // more players than fit: the last line says how many
  const more = b.faces.length > LIST_MAX ? b.faces.length - (LIST_MAX - 1) : 0;
  return {
    title: `${b.title} battle`,
    headline: !a ? 'Battle over' : draw ? 'It’s a draw!' : `${a.name} wins!`,
    duel,
    draw,
    note: !duel ? '' : draw ? 'Not one point in it.' : close ? `So close! Only ${pts(gap)} ${gap === 1 ? 'point' : 'points'} in it.` : `${pts(gap)} points ahead.`,
    rows: duel ? [] : b.faces.slice(0, more ? LIST_MAX - 1 : LIST_MAX),
    more,
  };
}

/** The message that goes with the picture. */
export function battleCaption(b: BattlePicData): string {
  const [a, z] = b.faces;
  const where = `${/^mixed$/i.test(b.title) ? 'a mixed' : `a ${b.title}`} battle on Fan Frenzy`.replace(/^a (?=[AEIO])/, 'an ');
  if (!a) return `We just played ${where}. Who’s next?`;
  const w = battleWords(b);
  if (w.draw) return `${a.name} and ${z.name} drew on ${pts(a.score)} points in ${where}! Who’s next?`;
  if (w.duel) return `${a.name} beat ${z.name} ${pts(a.score)} to ${pts(z.score)} in ${where}! Who’s next?`;
  return `${a.name} won ${where} with ${pts(a.score)} points! Who’s next?`;
}

export async function drawBattlePic(b: BattlePicData, look: PicLook, art: { scene: string; host: string; faces: (string | null)[] }): Promise<Blob> {
  const { ink, hi } = look;
  const k = await ticketCanvas(look, art, 250);
  const { c, box, fit, disp, body } = k;
  const w = battleWords(b);
  const pics = await Promise.all(b.faces.map((_, i) => (art.faces[i] ? k.image(art.faces[i]!).catch(() => null) : null)));

  c.fillStyle = ink;
  fit(w.title, 54, 800, disp);
  c.fillText(w.title, 540, 738);
  // a team's win is in the team's own colour, a little darker so it reads on white
  const won = !b.teams || w.draw ? hi : /red/i.test(b.faces[0].name) ? '#c8301f' : '#1769c4';
  c.fillStyle = won;
  fit(w.headline, 92, 810, disp);
  c.fillText(w.headline, 540, 838);

  /** A player's picture on a disc of their colour. */
  const face = (i: number, x: number, y: number, r: number) => {
    const f = b.faces[i];
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = f.color;
    c.fill();
    c.lineWidth = Math.max(5, r / 11);
    c.strokeStyle = ink;
    c.stroke();
    const pic = pics[i];
    if (pic) c.drawImage(pic, x - r * 0.8, y - r * 0.8, r * 1.6, r * 1.6);
    else {
      c.font = disp(r * 1.05);
      c.textAlign = 'center';
      c.lineWidth = Math.max(5, r / 9);
      const letter = [...(b.teams ? f.name.replace(/^Team /, '') : f.name)][0]?.toUpperCase() ?? '?';
      c.strokeText(letter, x, y + r * 0.37);
      c.fillStyle = '#fff';
      c.fillText(letter, x, y + r * 0.37);
    }
  };

  if (w.duel) {
    for (const i of [0, 1]) {
      const x = i ? 772 : 308;
      const f = b.faces[i];
      face(i, x, 1012, 92);
      if (!i && !w.draw) {
        // the crown
        c.beginPath();
        ([[-48, 2], [-58, -52], [-26, -26], [0, -66], [26, -26], [58, -52], [48, 2]] as const).forEach(([dx, dy], n) => (n ? c.lineTo(x + dx, 930 + dy) : c.moveTo(x + dx, 930 + dy)));
        c.closePath();
        c.fillStyle = '#ffd23f';
        c.fill();
        c.lineWidth = 8;
        c.stroke();
      }
      c.fillStyle = ink;
      c.textAlign = 'center';
      fit(f.name, 46, 380, disp);
      c.fillText(f.name, x, 1160);
      c.fillStyle = !i || w.draw ? won : ink;
      c.font = disp(84);
      c.fillText(pts(f.score), x, 1240);
    }
    c.fillStyle = ink;
    c.font = disp(60);
    c.fillText('vs', 540, 1034);
    if (b.teams && b.faces.every((f) => f.who)) {
      for (const i of [0, 1]) {
        fit(b.faces[i].who!, 36, 390, body);
        c.fillText(b.faces[i].who!, i ? 772 : 308, 1300);
      }
    } else {
      fit(w.note, 38, 800, body);
      c.fillText(w.note, 540, 1300);
    }
  } else {
    const n = w.rows.length + (w.more ? 1 : 0);
    const gap = 12;
    const h = Math.min(104, (1318 - 880 - gap * (n - 1)) / Math.max(1, n));
    const top = 880 + (438 - (h * n + gap * (n - 1))) / 2;
    w.rows.forEach((f, i) => {
      const y = top + i * (h + gap);
      const mid = y + h / 2;
      box(135, y, 810, h, 22);
      // everyone level at the top shares the gold
      c.fillStyle = f.score === b.faces[0].score ? '#ffe27a' : '#f2f5fb';
      c.fill();
      c.lineWidth = 7;
      c.strokeStyle = ink;
      c.stroke();
      c.textAlign = 'center';
      c.fillStyle = ink;
      c.font = disp(46);
      // level scores share a place
      c.fillText(String(b.faces.findIndex((x) => x.score === f.score) + 1), 180, mid + 16);
      face(i, 262, mid, h * 0.37);
      c.fillStyle = ink;
      c.textAlign = 'right';
      c.font = disp(48);
      const s = pts(f.score);
      c.fillText(s, 915, mid + 17);
      const room = 915 - c.measureText(s).width - 30 - 330;
      c.textAlign = 'left';
      fit(f.name, 46, room, disp);
      c.fillText(f.name, 330, mid + 16);
    });
    c.textAlign = 'center';
    if (w.more) {
      c.fillStyle = ink;
      c.font = body(38);
      c.fillText(`and ${w.more} more`, 540, top + (n - 1) * (h + gap) + h / 2 + 12);
    }
  }
  c.textAlign = 'center';
  c.strokeStyle = ink;
  return k.finish('Who’s next?');
}
