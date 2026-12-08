import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development", // Normal : on ne teste pas le SW en dev
  register: true, // <--- S'assure que le SW s'enregistre automatiquement
  additionalPrecacheEntries: [],
});

const nextConfig: NextConfig = {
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