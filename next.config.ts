import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: {
    // The type-check passes, so a type error now stops a deploy instead of reaching players.
    ignoreBuildErrors: false,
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
