import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// Search engines may read every public page. The dashboard and profiles are private; challenge links
// stay readable so WhatsApp and X can show their preview, but their pages ask not to be listed.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/me'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
