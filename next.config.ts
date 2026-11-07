import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  async redirects() {
  return [
    // Mediavine ads.txt → Mediavine-hosted file (auto-updated partner list, dashboard-recommended)
    {
      source: "/ads.txt",
      destination: "https://adstxt.journeymv.com/sites/c7a4326c-0b25-4287-aad0-924f98f5c658/ads.txt",
      permanent: true,
    },
    // Stale duplicate Day 3 page → maintained tracker (V3 audit 2026-09-28, user-approved)
    {
      source: "/day-3",
      destination: "/day-3-release-date",
      permanent: true,
    },
    // Locale-prefixed release-date slugs that never existed → locale tracker home
    // (GSC 404 report 2026-11-06: external traffic hits these; only EN + zh have
    // the /day-3-release-date route, all other locales keep /day-3)
    {
      source: "/de/day-3-release-date",
      destination: "/de/day-3",
      permanent: true,
    },
    {
      source: "/es/day-3-release-date",
      destination: "/es/day-3",
      permanent: true,
    },
    {
      source: "/fr/day-3-release-date",
      destination: "/fr/day-3",
      permanent: true,
    },
    {
      source: "/ja/day-3-release-date",
      destination: "/ja/day-3",
      permanent: true,
    },
    {
      source: "/ko/day-3-release-date",
      destination: "/ko/day-3",
      permanent: true,
    },
    {
      source: "/pt/day-3-release-date",
      destination: "/pt/day-3",
      permanent: true,
    },
    {
      source: "/ru/day-3-release-date",
      destination: "/ru/day-3",
      permanent: true,
    },
    // Columbina orphan pages → her character page (preserve link equity)
      {
        source: "/walkthroughs/columbina-fractured-route",
        destination: "/characters/columbina",
        permanent: true,
      },
      {
        source: "/endings/columbinas-truth",
        destination: "/characters/columbina",
        permanent: true,
      },
      // Fabricated ending pages → main endings page
      {
        source: "/endings/the-grand-finale",
        destination: "/endings",
        permanent: true,
      },
      {
        source: "/endings/eternal-silence",
        destination: "/endings",
        permanent: true,
      },
      {
        source: "/endings/doctors-note",
        destination: "/endings",
        permanent: true,
      },
      {
        source: "/endings/corrupted-data",
        destination: "/endings",
        permanent: true,
      },
      // Fabricated walkthrough pages → main walkthroughs page
      {
        source: "/walkthroughs/pierrot-silent-route",
        destination: "/walkthroughs",
        permanent: true,
      },
      {
        source: "/walkthroughs/doctor-memory-route",
        destination: "/walkthroughs",
        permanent: true,
      },
      {
        source: "/walkthroughs/null-route",
        destination: "/walkthroughs",
        permanent: true,
      },
      // Canonical walkthrough/character URLs
      {
        source: "/day-1",
        destination: "/walkthroughs/day-1",
        permanent: true,
      },
      {
        source: "/day-2",
        destination: "/walkthroughs/day-2",
        permanent: true,
      },
      {
        source: "/ticket-taker",
        destination: "/characters/ticket-taker",
        permanent: true,
      },
      // Save guide canonical URL (V3 Sprint 2: evidence-based rewrite lives under /guides/)
      {
        source: "/walkthroughs/save-guide",
        destination: "/guides/save-resume",
        permanent: true,
      },
      // Play page alias
      {
        source: "/play",
        destination: "/play-online",
        permanent: true,
      },
      // Fabricated lore pages → main lore page
      {
        source: "/lore/founding-myth",
        destination: "/lore",
        permanent: true,
      },
      {
        source: "/lore/first-circus-fire",
        destination: "/lore",
        permanent: true,
      },
      {
        source: "/lore/mask-ceremony",
        destination: "/lore",
        permanent: true,
      },
      {
        source: "/lore/silent-exit",
        destination: "/lore",
        permanent: true,
      },
      {
        source: "/lore/null-performer",
        destination: "/lore",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      // Keep HTML fresh so metadata updates (favicon, etc.) invalidate quickly
      {
        source: "/:path*",
        has: [
          { type: "header", key: "Accept", value: "(.*html.*)" },
        ],
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate, s-maxage=300, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
