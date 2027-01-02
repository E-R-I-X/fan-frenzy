import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { SHOWS } from '@/lib/shows';

// Every public page, for Google Search Console (submit /sitemap.xml there). Profiles, the dashboard
// and challenge links are left out on purpose, and so are "last changed" dates: a date that's always today tells Google nothing.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/quizzes`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/football`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/barbie`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/marvel`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/dc`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/harry-potter`, changeFrequency: 'daily', priority: 0.9 },
    ...SHOWS.map((s) => ({ url: `${SITE_URL}/${s.id}`, changeFrequency: 'daily' as const, priority: 0.8 })),
    { url: `${SITE_URL}/mix`, changeFrequency: 'weekly', priority: 0.5 },
    { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
