import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Yow Gifter',
    short_name: 'YowGifter',
    description: 'Don libre & réemploi citoyen',
    start_url: '/',
    display: 'standalone',
    background_color: '#0c996e', 
    theme_color: '#0A4533',      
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
    // Optionnel : Ajout de captures d'écran pour corriger les 2 avertissements en haut
    screenshots: [
      {
        src: '/images/image3.png', // Remplace par une vraie capture d'écran de ton app mobile
        sizes: '1080x1920',
        type: 'image/png',
        form_factor: 'narrow',
      },
      {
        src: '/images/image3.png', // Remplace par une capture de l'écran PC
        sizes: '1920x1080',
        type: 'image/png',
        form_factor: 'wide',
      }
    ]
  };
}