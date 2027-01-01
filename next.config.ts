import type { NextConfig } from "next";
import { publishedWorkSlugs } from "./published-work";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // src/proxy.ts answers 404 for every other /work/<slug>.
  env: { PUBLISHED_WORK_SLUGS: publishedWorkSlugs().join(",") },
  // The site and the admin have separate root layouts, so unknown addresses
  // use app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Keystatic's local mode runs on 127.0.0.1, which the dev server blocks by default.
  allowedDevOrigins: ["127.0.0.1"],
  // Next.js does not serve index.html for folders in public/. Redirect, not
  // rewrite: Storybook loads its files by relative paths.
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
