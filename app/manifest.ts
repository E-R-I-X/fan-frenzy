import type { MetadataRoute } from 'next';

// Lets players install Fan Frenzy on their phone's home screen like an app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Fan Frenzy',
    short_name: 'Fan Frenzy',
    description: 'Trivia for cartoon, movie, TV and football fans. Play solo, take the daily challenge, or battle your friends live.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#ff5a3c',
    theme_color: '#ff5a3c',
    categories: ['games', 'entertainment', 'sports'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
