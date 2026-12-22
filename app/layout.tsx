import type { Metadata, Viewport } from 'next';
import { Lilita_One, Nunito } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import CloudSave from '@/components/CloudSave';
import BackNav from '@/components/BackNav';
import NavProgress from '@/components/NavProgress';
import RegisterSW from '@/components/RegisterSW';
import { moved, OLD_URL, sendOnScript } from '@/lib/carry';
import { FIRST_PAINT_SCRIPT } from '@/lib/firstpaint';
import { HOME_DESCRIPTION, SITE_URL } from '@/lib/seo';
import './globals.css';

const display = Lilita_One({ weight: '400', subsets: ['latin'], variable: '--font-display', display: 'swap' });
const text = Nunito({ weight: ['600', '800', '900'], subsets: ['latin'], variable: '--font-text', display: 'swap' });

export const metadata: Metadata = {
  // full addresses for link previews and canonical links (see lib/seo.ts to change the site's address)
  metadataBase: new URL(SITE_URL),
  title: { default: 'Fan Frenzy', template: '%s | Fan Frenzy' },
  description: HOME_DESCRIPTION,
  applicationName: 'Fan Frenzy',
  openGraph: { type: 'website', siteName: 'Fan Frenzy', locale: 'en' },
  twitter: { card: 'summary_large_image' },
  // Google Search Console's "HTML tag" check: put the code it gives you in Vercel as NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } } : {}),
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
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        {/* once there's a new address: visitors to the old one are sent on, with their progress (lib/carry.ts) */}
        {moved ? <script dangerouslySetInnerHTML={{ __html: sendOnScript(OLD_URL, SITE_URL) }} /> : null}
        {/* runs before the page is drawn: the welcome screen and "Get ready" never flash (lib/firstpaint.ts) */}
        <script dangerouslySetInnerHTML={{ __html: FIRST_PAINT_SCRIPT }} />
      </head>
      <body>
        <NavProgress />
        <BackNav />
        <script dangerouslySetInnerHTML={{ __html: keepInstallOffer }} />
        {children}
        {/* Vercel Web Analytics: counts visitors and page views, no cookies */}
        <Analytics />
        <RegisterSW />
        <CloudSave />
      </body>
    </html>
  );
}
