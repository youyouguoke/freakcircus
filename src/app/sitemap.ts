import { MetadataRoute } from "next";

export const dynamic = "force-static";

const baseUrl = "https://freak-circus.com";

// NOTE (2026-09-30): hreflang moved from sitemap xhtml:link to per-page <head>
// link tags (<HreflangLinks/> in root layout). Chromium refuses to pretty-print
// any XML sitemap containing xhtml: namespaced elements, and the user wants the
// browser-native tree view. Google treats both hreflang mechanisms as equivalent.
// Translation URLs use the no-trailing-slash canonical form (server 308s /es/x/ -> /es/x).

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/characters", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/guides", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/guides/save-resume", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/guides/endings", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/characters/pierrot", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/characters/harlequin", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/characters/doctor", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/characters/jester", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/characters/ticket-taker", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/characters/columbina", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/characters/pierrot-endings", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/characters/pierrot-route-guide", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/endings", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/walkthroughs", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/walkthroughs/day-1", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/walkthroughs/day-2", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/walkthroughs/all-endings-guide", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/walkthroughs/harlequin-true-route", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/walkthroughs/pierrot-main-route", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/theories", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/theories/pierrot-remembers-routes", priority: 0.6, changeFrequency: "weekly" as const },
    { path: "/lore", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/lore/mirror-hall", priority: 0.6, changeFrequency: "weekly" as const },
    { path: "/play-online", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/download", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/android-installation", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/resources", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/contribute", priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/day-3-release-date", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
    // i18n trees (docs/i18n-plan-v1.md) — priority 0.7 per plan, no-slash canonical form
    { path: "/es", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/es/guides", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/es/download", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/es/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/es/characters", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/es/day-3", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/ru", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/ru/guides", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/ru/download", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/ru/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/ru/characters", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/ru/day-3", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/pt", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/pt/guides", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/pt/download", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/pt/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/pt/characters", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/pt/day-3", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/guides", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/zh/download", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/zh/characters", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/characters/pierrot", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/characters/harlequin", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/characters/doctor", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/characters/jester", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/characters/ticket-taker", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/characters/pierrot-endings", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/characters/pierrot-route-guide", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/walkthroughs", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/walkthroughs/day-1", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/walkthroughs/day-2", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/walkthroughs/all-endings-guide", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/walkthroughs/harlequin-true-route", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/walkthroughs/pierrot-main-route", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/guides/save-resume", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/zh/guides/endings", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/endings", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/characters/columbina", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/theories", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/theories/pierrot-remembers-routes", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/lore", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/zh/lore/mirror-hall", priority: 0.7, changeFrequency: "weekly" as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path || "/"}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
