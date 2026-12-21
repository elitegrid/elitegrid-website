import type { NextConfig } from "next";

// The per-framework manuals were merged into one page per topic. Every old
// URL redirects permanently, so the ranking each one earned moves to the new
// page instead of being lost. `?fw=` keeps the reader's framework: the inline
// script in app/layout.tsx stores it and strips it from the address.
const FW = ":fw(react|vue|vanilla|svelte|angular)";

const nextConfig: NextConfig = {
  // Pin the workspace root — stray lockfiles in parent dirs otherwise make
  // Next infer the wrong root, which can break output file tracing on deploy.
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      { source: `/docs/${FW}`, destination: "/docs?fw=:fw", permanent: true },
      { source: `/docs/${FW}/:slug`, destination: "/docs/:slug?fw=:fw", permanent: true },
    ];
  },
  // PostHog behind a first-party path. The audience here is developers, and
  // ad blockers block posthog.com by hostname — without this the data is
  // missing exactly the visitors the site is for.
  async rewrites() {
    return [
      { source: '/ingest/static/:path*', destination: 'https://eu-assets.i.posthog.com/static/:path*' },
      { source: '/ingest/:path*', destination: 'https://eu.i.posthog.com/:path*' },
    ]
  },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
