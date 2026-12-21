import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { SHOWS } from '@/lib/shows';

// Every public page, for Google Search Console (submit /sitemap.xml there). Profiles, the dashboard
// and challenge links are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/football`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/barbie`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/marvel`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/harry-potter`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    ...SHOWS.map((s) => ({ url: `${SITE_URL}/${s.id}`, lastModified: now, changeFrequency: 'daily' as const, priority: 0.8 })),
    { url: `${SITE_URL}/mix`, lastModified: now, changeFrequency: 'weekly', priority: 0.5 },
  ];
}
