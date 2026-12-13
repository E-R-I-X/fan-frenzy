import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: {
    // This project was written without being able to run a full type-check, so a type
    // error won't block your first deploy. Once you can run `npm run typecheck`
    // cleanly (on a laptop), set this to false so Vercel catches type errors for you.
    ignoreBuildErrors: true,
  },
  // Old football quiz pages that no longer exist go to the home page, where the Football tab lists
  // all ten competitions. (Not permanent, so a quiz can come back under the same address later.)
  async redirects() {
    // the old "Top leagues" page now lives in the Football section
    return [{ source: '/top-leagues', destination: '/football', permanent: false }];
  },
  // The hosts' recorded voices (public/voice) rarely change, so phones can keep them for a week.
  async headers() {
    return [
      { source: '/voice/:voice/:file*.mp3', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
      { source: '/voice/:voice/index.json', headers: [{ key: 'Cache-Control', value: 'public, max-age=300' }] },
      // the offline helper must always be checked for updates
      { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }, { key: 'Service-Worker-Allowed', value: '/' }] },
    ];
  },
};

export default nextConfig;
