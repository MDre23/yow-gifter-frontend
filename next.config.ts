import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
  // ⬇️ Désactive le précache automatique
  additionalPrecacheEntries: [],
});

const nextConfig: NextConfig = {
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

// ⬇️ C'EST ICI QUE TOUT SE JOUE : on enveloppe nextConfig avec withSerwist
export default withSerwist(nextConfig);