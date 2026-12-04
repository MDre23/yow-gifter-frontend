/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'yow-gifter-backend-production.up.railway.app',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;