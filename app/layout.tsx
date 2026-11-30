import type { Metadata, Viewport } from 'next';
import { Lilita_One, Nunito } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import RegisterSW from '@/components/RegisterSW';
import './globals.css';

const display = Lilita_One({ weight: '400', subsets: ['latin'], variable: '--font-display', display: 'swap' });
const text = Nunito({ weight: ['600', '800', '900'], subsets: ['latin'], variable: '--font-text', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Fan Frenzy', template: '%s · Fan Frenzy' },
  description: 'Trivia for cartoon, movie, TV and football fans. Play solo, take the daily challenge, or battle your friends live.',
  applicationName: 'Fan Frenzy',
  appleWebApp: { capable: true, title: 'Fan Frenzy', statusBarStyle: 'default' },
  icons: { apple: '/icons/apple-touch-icon.png' },
};

// Chrome offers "Install app" as soon as the page loads, sometimes before React is ready, so this
// keeps hold of that offer for the Install button on the home page (components/InstallApp.tsx).
const keepInstallOffer = `window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__ffInstall=e;window.dispatchEvent(new Event('ff-installable'));});`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ff5a3c',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: keepInstallOffer }} />
        {children}
        {/* Vercel Web Analytics: counts visitors and page views, no cookies */}
        <Analytics />
        <RegisterSW />
      </body>
    </html>
  );
}
