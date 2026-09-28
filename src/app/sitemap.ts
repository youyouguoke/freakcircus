import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://freak-circus.com";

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
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
    // i18n tree (docs/i18n-plan-v1.md): hreflang lives ONLY in this sitemap, never in EN page heads
    { path: "/es/", priority: 0.7, changeFrequency: "weekly" as const, lang: "es" as const },
  ];

  return routes.map((route) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${baseUrl}${route.path}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    };
    if (route.path === "") {
      entry.alternates = {
        languages: { en: `${baseUrl}/`, es: `${baseUrl}/es/`, "x-default": `${baseUrl}/` },
      };
    }
    if (route.lang === "es") {
      entry.alternates = {
        languages: { es: `${baseUrl}/es/`, en: `${baseUrl}/`, "x-default": `${baseUrl}/` },
      };
    }
    return entry;
  });
}
