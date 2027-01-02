// The preview pictures WhatsApp, X, Telegram and Facebook show for links (1200 × 630).
// Used by app/opengraph-image.tsx (home), app/[show]/opengraph-image.tsx (each quiz) and
// app/c/[code]/opengraph-image.tsx (a challenge: who scored what).
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import type { ThemeId } from './types';

export const OG_SIZE = { width: 1200, height: 630 };

/** Background and ink for each quiz's colours (the same as its page). */
const COLOURS: Record<ThemeId | 'hub', { bg: string; ink: string }> = {
  hub: { bg: '#ff5a3c', ink: '#2b1035' },
  sea: { bg: '#14a8dd', ink: '#0e2a47' },
  scroll: { bg: '#3b3270', ink: '#2a1d17' },
  wall: { bg: '#8fb8d4', ink: '#1f2328' },
  dream: { bg: '#ff8fc8', ink: '#4a2350' },
  night: { bg: '#2b1838', ink: '#16121c' },
  arcade: { bg: '#2a1a5e', ink: '#1b1233' },
  hero: { bg: '#3b7be0', ink: '#13203a' },
  cosmic: { bg: '#2a1463', ink: '#1b1033' },
  stage: { bg: '#5c0f2a', ink: '#2a0f1a' },
  castle: { bg: '#2a2160', ink: '#120f26' },
  candle: { bg: '#17453a', ink: '#0f211b' },
  upside: { bg: '#3a0c1e', ink: '#0d0812' },
  pizza: { bg: '#ff8b4a', ink: '#2a1147' },
  bistro: { bg: '#ffc4cf', ink: '#3a1626' },
  lantern: { bg: '#14484c', ink: '#071a1c' },
  cafe: { bg: '#a8435a', ink: '#2d1738' },
  frost: { bg: '#8f7fc0', ink: '#17223a' },
  lab: { bg: '#35b6a8', ink: '#1b1d4d' },
  yard: { bg: '#3b86c9', ink: '#0f2136' },
  gloom: { bg: '#8677b5', ink: '#1a1426' },
  vault: { bg: '#d23a3c', ink: '#2a0f18' },
  lake: { bg: '#5bb7ea', ink: '#1a2440' },
  road: { bg: '#1f8f6a', ink: '#10281f' },
  wisteria: { bg: '#6a4fb0', ink: '#1a1430' },
  diner: { bg: '#58c9c0', ink: '#26143a' },
  arena: { bg: '#b3245f', ink: '#1c1030' },
  concert: { bg: '#9a2fb8', ink: '#1d0f3d' },
  charm: { bg: '#3f63c9', ink: '#161a3a' },
  crater: { bg: '#1f8fe0', ink: '#3a1d12' },
  metro: { bg: '#33479a', ink: '#141a33' },
  play: { bg: '#7fd8e8', ink: '#4a2140' },
  trail: { bg: '#58c0ff', ink: '#173b2e' },
  ward: { bg: '#6fa3cb', ink: '#123049' },
  garden: { bg: '#8fc4f2', ink: '#3d2a5c' },
  station: { bg: '#3fa9e0', ink: '#1f2a44' },
  silly: { bg: '#5fc8ff', ink: '#2b2352' },
  jazz: { bg: '#a04a78', ink: '#231033' },
  academy: { bg: '#3fa2f5', ink: '#16284f' },
  study: { bg: '#4a437a', ink: '#17162b' },
  kingdom: { bg: '#7fd0ff', ink: '#3b1f5c' },
  street: { bg: '#4fb8c9', ink: '#2c2140' },
  office: { bg: '#4f9fe0', ink: '#14273d' },
  bamboo: { bg: '#7fd6d0', ink: '#1d2a33' },
  webcam: { bg: '#7a3ff0', ink: '#26104a' },
  court: { bg: '#f58aa0', ink: '#2a1630' },
  lagoon: { bg: '#d5467a', ink: '#24103a' },
  voyage: { bg: '#2fa4f0', ink: '#10294d' },
  sitter: { bg: '#ff8fc0', ink: '#3a1530' },
  lair: { bg: '#0f3a4a', ink: '#0d1b24' },
  paris: { bg: '#f7a8b8', ink: '#2b1630' },
  floodlit: { bg: '#2a1a5e', ink: '#12172b' },
  starnight: { bg: '#0e1f4d', ink: '#0e1a33' },
  golden: { bg: '#f29e4c', ink: '#2a1608' },
  pitch: { bg: '#2f8f46', ink: '#0f2a14' },
  sunset: { bg: '#e0533c', ink: '#2a0f12' },
  azure: { bg: '#4aa3f0', ink: '#0b1f3d' },
  crimson: { bg: '#7a0f1f', ink: '#1f0a0d' },
  riviera: { bg: '#14506b', ink: '#0a1a2b' },
  eagles: { bg: '#1e7a3c', ink: '#0b2a17' },
  amber: { bg: '#5c2a0c', ink: '#21130a' },
  continental: { bg: '#1d4fb8', ink: '#0b1a3d' },
};

let font: Promise<Buffer> | null = null;
function lilita(): Promise<Buffer> {
  font ??= readFile(join(process.cwd(), 'assets/LilitaOne-Regular.ttf'));
  return font;
}

export interface OgText {
  theme: ThemeId | 'hub';
  /** Small line above the title. */
  kicker?: string;
  title: string;
  subtitle?: string;
  /** The yellow pill at the bottom. */
  pill: string;
}

export async function ogImage({ theme, kicker, title, subtitle, pill }: OgText): Promise<ImageResponse> {
  const c = COLOURS[theme] ?? COLOURS.hub;
  const big = title.length > 34 ? 70 : title.length > 22 ? 84 : 100;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(160deg, ${c.bg} 0%, ${c.bg} 55%, ${c.ink} 140%)`,
          fontFamily: 'Lilita One',
        }}
      >
        <div
          style={{
            width: 1080,
            height: 510,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '44px 56px',
            background: '#fff8ea',
            border: `8px solid ${c.ink}`,
            borderRadius: 44,
            boxShadow: `0 14px 0 ${c.ink}`,
            color: c.ink,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', fontSize: 64, color: '#ffd23f', textShadow: `4px 4px 0 ${c.ink}, -2px -2px 0 ${c.ink}, 2px -2px 0 ${c.ink}, -2px 2px 0 ${c.ink}` }}>Fan Frenzy</div>
            {kicker ? <div style={{ display: 'flex', fontSize: 34, opacity: 0.75 }}>{kicker}</div> : null}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: big, lineHeight: 1.02 }}>{title}</div>
            {subtitle ? <div style={{ display: 'flex', fontSize: 46, marginTop: 14, opacity: 0.85 }}>{subtitle}</div> : null}
          </div>
          <div style={{ display: 'flex' }}>
            <div style={{ display: 'flex', fontSize: 38, padding: '12px 30px', background: '#ffd23f', border: `5px solid ${c.ink}`, borderRadius: 999 }}>{pill}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: 'Lilita One', data: await lilita(), style: 'normal', weight: 400 }],
    },
  );
}
