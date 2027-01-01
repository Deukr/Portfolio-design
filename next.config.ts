import type { NextConfig } from "next";
import { publishedWorkSlugs } from "./published-work";

// The Work pages read the cases and measure their pictures at request time. Next.js cannot
// see these files in the code, so without this list they are missing from the function on Vercel.
// Folder patterns, so a new case is included by the next build.
const workFiles = ["./src/content/work/**/*", "./public/images/work/**/*"];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingIncludes: {
    "/work": workFiles,
    "/work/*": workFiles,
    "/preview/work/*": workFiles,
  },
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
