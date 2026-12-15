import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "framerusercontent.com" },
      // Payload CMS media (covers/avatars uploaded in the admin).
      { protocol: "https", hostname: "cms.ativaitsolutions.com" },
    ],
  },
  async headers() {
    return [
      {
        // Long-cache the static hero video + poster so repeat visits load instantly.
        // Bump the ?v= query in Hero.tsx when replacing these files to bust caches.
        source: "/ativa-hero.:ext(mp4|webp)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
