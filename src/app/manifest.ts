import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Yow Gifter',
    short_name: 'YowGifter',
    description: 'Don libre & réemploi citoyen',
    start_url: '/',
    display: 'standalone',
    background_color: '#0c996e', // La couleur de fond de ton logo
    theme_color: '#0A4533',      // La couleur de ton app
    icons: [
      {
        src: '/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}