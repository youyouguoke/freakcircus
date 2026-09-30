import { MetadataRoute } from "next";

export const dynamic = "force-static";

const baseUrl = "https://freak-circus.com";

// hreflang clusters (i18n plan §4): sitemap-level ONLY — no EN page <head> is ever modified.
// Each EN path maps to its translated variants. x-default always points to EN.
const enToLang: Record<string, { es: string; ru: string; pt: string }> = {
  "": { es: "/es/", ru: "/ru/", pt: "/pt/" },
  "/guides": { es: "/es/guides/", ru: "/ru/guides/", pt: "/pt/guides/" },
  "/download": { es: "/es/download/", ru: "/ru/download/", pt: "/pt/download/" },
  "/faq": { es: "/es/faq/", ru: "/ru/faq/", pt: "/pt/faq/" },
  "/characters": { es: "/es/characters/", ru: "/ru/characters/", pt: "/pt/characters/" },
  "/day-3-release-date": { es: "/es/day-3/", ru: "/ru/day-3/", pt: "/pt/day-3/" },
};

function cluster(enPath: string) {
  const { es, ru, pt } = enToLang[enPath];
  return {
    languages: {
      en: `${baseUrl}${enPath || "/"}`,
      es: `${baseUrl}${es}`,
      ru: `${baseUrl}${ru}`,
      pt: `${baseUrl}${pt}`,
      "x-default": `${baseUrl}${enPath || "/"}`,
    },
  };
}

function enPathForLangPath(langPath: string): string {
  return Object.keys(enToLang).find((k) => {
    const v = enToLang[k];
    return v.es === langPath || v.ru === langPath || v.pt === langPath;
  }) ?? "";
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
    // i18n trees (docs/i18n-plan-v1.md) — priority 0.7 per plan
    { path: "/es/", priority: 0.7, changeFrequency: "weekly" as const, lang: "es" as const },
    { path: "/es/guides/", priority: 0.7, changeFrequency: "monthly" as const, lang: "es" as const },
    { path: "/es/download/", priority: 0.7, changeFrequency: "weekly" as const, lang: "es" as const },
    { path: "/es/faq/", priority: 0.7, changeFrequency: "monthly" as const, lang: "es" as const },
    { path: "/es/characters/", priority: 0.7, changeFrequency: "weekly" as const, lang: "es" as const },
    { path: "/es/day-3/", priority: 0.7, changeFrequency: "weekly" as const, lang: "es" as const },
    { path: "/ru/", priority: 0.7, changeFrequency: "weekly" as const, lang: "ru" as const },
    { path: "/ru/guides/", priority: 0.7, changeFrequency: "monthly" as const, lang: "ru" as const },
    { path: "/ru/download/", priority: 0.7, changeFrequency: "weekly" as const, lang: "ru" as const },
    { path: "/ru/faq/", priority: 0.7, changeFrequency: "monthly" as const, lang: "ru" as const },
    { path: "/ru/characters/", priority: 0.7, changeFrequency: "weekly" as const, lang: "ru" as const },
    { path: "/ru/day-3/", priority: 0.7, changeFrequency: "weekly" as const, lang: "ru" as const },
    { path: "/pt/", priority: 0.7, changeFrequency: "weekly" as const, lang: "pt" as const },
    { path: "/pt/guides/", priority: 0.7, changeFrequency: "monthly" as const, lang: "pt" as const },
    { path: "/pt/download/", priority: 0.7, changeFrequency: "weekly" as const, lang: "pt" as const },
    { path: "/pt/faq/", priority: 0.7, changeFrequency: "monthly" as const, lang: "pt" as const },
    { path: "/pt/characters/", priority: 0.7, changeFrequency: "weekly" as const, lang: "pt" as const },
    { path: "/pt/day-3/", priority: 0.7, changeFrequency: "weekly" as const, lang: "pt" as const },
  ];

  return routes.map((route) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${baseUrl}${route.path || "/"}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    };
    if (route.lang) {
      entry.alternates = cluster(enPathForLangPath(route.path));
    } else if (route.path in enToLang) {
      entry.alternates = cluster(route.path);
    }
    return entry;
  });
}
