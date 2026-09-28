import { MetadataRoute } from "next";

export const dynamic = "force-static";

const baseUrl = "https://freak-circus.com";

// hreflang clusters (i18n plan §4): sitemap-level ONLY — no EN page <head> is ever modified.
// Each EN path maps to its Spanish variant. x-default always points to EN.
const enToEs: Record<string, string> = {
  "": "/es/",
  "/guides": "/es/guides/",
  "/download": "/es/download/",
  "/faq": "/es/faq/",
  "/characters": "/es/characters/",
  "/day-3-release-date": "/es/day-3/",
};

function cluster(enPath: string, esPath: string) {
  return {
    languages: {
      en: `${baseUrl}${enPath || "/"}`,
      es: `${baseUrl}${esPath}`,
      "x-default": `${baseUrl}${enPath || "/"}`,
    },
  };
}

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
    { path: "/endings", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/walkthroughs", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/walkthroughs/day-1", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/walkthroughs/day-2", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/theories", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/lore", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/play-online", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/download", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/day-3-release-date", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
    // ES tree (docs/i18n-plan-v1.md) — priority 0.7 per plan
    { path: "/es/", priority: 0.7, changeFrequency: "weekly" as const, es: true },
    { path: "/es/guides/", priority: 0.7, changeFrequency: "monthly" as const, es: true },
    { path: "/es/download/", priority: 0.7, changeFrequency: "weekly" as const, es: true },
    { path: "/es/faq/", priority: 0.7, changeFrequency: "monthly" as const, es: true },
    { path: "/es/characters/", priority: 0.7, changeFrequency: "weekly" as const, es: true },
    { path: "/es/day-3/", priority: 0.7, changeFrequency: "weekly" as const, es: true },
  ];

  return routes.map((route) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${baseUrl}${route.path || "/"}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    };
    if (route.es) {
      const enPath = Object.keys(enToEs).find((k) => enToEs[k] === route.path) ?? "";
      entry.alternates = cluster(enPath, route.path);
    } else if (route.path in enToEs) {
      entry.alternates = cluster(route.path, enToEs[route.path]);
    }
    return entry;
  });
}
