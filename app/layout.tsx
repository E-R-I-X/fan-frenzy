import type { Metadata, Viewport } from 'next';
import { Lilita_One, Nunito } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const display = Lilita_One({ weight: '400', subsets: ['latin'], variable: '--font-display', display: 'swap' });
const text = Nunito({ weight: ['600', '800', '900'], subsets: ['latin'], variable: '--font-text', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Fan Frenzy', template: '%s · Fan Frenzy' },
  description: 'Trivia for cartoon, movie and TV fans. Play solo, take the daily challenge, or battle your friends live.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ff5a3c',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        {children}
        {/* Vercel Web Analytics: counts visitors and page views, no cookies */}
        <Analytics />
      </body>
    </html>
  );
}
