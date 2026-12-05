import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
  additionalPrecacheEntries: [],
});

const nextConfig: NextConfig = {
  // Ajout pour satisfaire Next.js 16 et Turbopack
  turbopack: {},
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yow-gifter-backend-production.up.railway.app",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default withSerwist(nextConfig);