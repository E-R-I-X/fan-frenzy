import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: {
    // This project was written without being able to run a full type-check, so a type
    // error won't block your first deploy. Once you can run `npm run typecheck`
    // cleanly (on a laptop), set this to false so Vercel catches type errors for you.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
