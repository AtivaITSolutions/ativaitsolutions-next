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
};

export default nextConfig;
