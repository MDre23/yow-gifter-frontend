import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Yow Gifter',
    short_name: 'YowGifter',
    description: 'Don libre & réemploi citoyen',
    start_url: '/?source=pwa', // <--- Modifié pour Chrome
    display: 'standalone',
    background_color: '#07241B', // Assorti à ton thème sombre
    theme_color: '#07241B',      
    orientation: 'portrait',
    icons: [
      {
        src: '/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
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
        purpose: 'any',
      },
      {
        src: '/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    screenshots: [
      {
        src: '/images/image3.png',
        sizes: '1080x1920',
        type: 'image/png',
        form_factor: 'narrow',
      },
      {
        src: '/images/image3.png',
        sizes: '1920x1080',
        type: 'image/png',
        form_factor: 'wide',
      }
    ]
  };
}