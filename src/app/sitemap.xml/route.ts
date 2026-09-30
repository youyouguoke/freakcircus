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

interface SitemapEntry {
  path: string;
  priority: number;
  changeFrequency: string;
  lang?: "es" | "ru" | "pt";
}

const routes: SitemapEntry[] = [
  { path: "", priority: 1.0, changeFrequency: "daily" },
  { path: "/characters", priority: 0.9, changeFrequency: "weekly" },
  { path: "/guides", priority: 0.9, changeFrequency: "monthly" },
  { path: "/guides/save-resume", priority: 0.8, changeFrequency: "monthly" },
  { path: "/guides/endings", priority: 0.9, changeFrequency: "weekly" },
  { path: "/characters/pierrot", priority: 0.9, changeFrequency: "weekly" },
  { path: "/characters/harlequin", priority: 0.9, changeFrequency: "weekly" },
  { path: "/characters/doctor", priority: 0.8, changeFrequency: "weekly" },
  { path: "/characters/jester", priority: 0.8, changeFrequency: "weekly" },
  { path: "/characters/ticket-taker", priority: 0.8, changeFrequency: "weekly" },
  { path: "/characters/columbina", priority: 0.6, changeFrequency: "monthly" },
  { path: "/characters/pierrot-endings", priority: 0.7, changeFrequency: "weekly" },
  { path: "/characters/pierrot-route-guide", priority: 0.7, changeFrequency: "weekly" },
  { path: "/endings", priority: 0.9, changeFrequency: "weekly" },
  { path: "/walkthroughs", priority: 0.9, changeFrequency: "weekly" },
  { path: "/walkthroughs/day-1", priority: 0.9, changeFrequency: "weekly" },
  { path: "/walkthroughs/day-2", priority: 0.9, changeFrequency: "weekly" },
  { path: "/walkthroughs/all-endings-guide", priority: 0.8, changeFrequency: "weekly" },
  { path: "/walkthroughs/harlequin-true-route", priority: 0.8, changeFrequency: "weekly" },
  { path: "/walkthroughs/pierrot-main-route", priority: 0.8, changeFrequency: "weekly" },
  { path: "/theories", priority: 0.8, changeFrequency: "weekly" },
  { path: "/theories/pierrot-remembers-routes", priority: 0.6, changeFrequency: "weekly" },
  { path: "/lore", priority: 0.8, changeFrequency: "weekly" },
  { path: "/lore/mirror-hall", priority: 0.6, changeFrequency: "weekly" },
  { path: "/play-online", priority: 0.8, changeFrequency: "weekly" },
  { path: "/download", priority: 0.9, changeFrequency: "weekly" },
  { path: "/android-installation", priority: 0.9, changeFrequency: "weekly" },
  { path: "/resources", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contribute", priority: 0.4, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/day-3-release-date", priority: 0.9, changeFrequency: "weekly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" },
  // i18n trees (docs/i18n-plan-v1.md) — priority 0.7 per plan
  { path: "/es/", priority: 0.7, changeFrequency: "weekly", lang: "es" },
  { path: "/es/guides/", priority: 0.7, changeFrequency: "monthly", lang: "es" },
  { path: "/es/download/", priority: 0.7, changeFrequency: "weekly", lang: "es" },
  { path: "/es/faq/", priority: 0.7, changeFrequency: "monthly", lang: "es" },
  { path: "/es/characters/", priority: 0.7, changeFrequency: "weekly", lang: "es" },
  { path: "/es/day-3/", priority: 0.7, changeFrequency: "weekly", lang: "es" },
  { path: "/ru/", priority: 0.7, changeFrequency: "weekly", lang: "ru" },
  { path: "/ru/guides/", priority: 0.7, changeFrequency: "monthly", lang: "ru" },
  { path: "/ru/download/", priority: 0.7, changeFrequency: "weekly", lang: "ru" },
  { path: "/ru/faq/", priority: 0.7, changeFrequency: "monthly", lang: "ru" },
  { path: "/ru/characters/", priority: 0.7, changeFrequency: "weekly", lang: "ru" },
  { path: "/ru/day-3/", priority: 0.7, changeFrequency: "weekly", lang: "ru" },
  { path: "/pt/", priority: 0.7, changeFrequency: "weekly", lang: "pt" },
  { path: "/pt/guides/", priority: 0.7, changeFrequency: "monthly", lang: "pt" },
  { path: "/pt/download/", priority: 0.7, changeFrequency: "weekly", lang: "pt" },
  { path: "/pt/faq/", priority: 0.7, changeFrequency: "monthly", lang: "pt" },
  { path: "/pt/characters/", priority: 0.7, changeFrequency: "weekly", lang: "pt" },
  { path: "/pt/day-3/", priority: 0.7, changeFrequency: "weekly", lang: "pt" },
];

function clusterLanguages(enPath: string): { code: string; url: string }[] {
  const full = (p: string) => `${baseUrl}${p || "/"}`;
  const langs: { code: string; url: string }[] = [
    { code: "en", url: full(enPath) },
    { code: "x-default", url: full(enPath) },
  ];
  const variants = enToLang[enPath];
  if (variants) {
    langs.splice(1, 0,
      { code: "es", url: full(variants.es) },
      { code: "ru", url: full(variants.ru) },
      { code: "pt", url: full(variants.pt) }
    );
  }
  return langs;
}

function enPathForLangPath(langPath: string): string {
  return (
    Object.keys(enToLang).find((k) => {
      const v = enToLang[k];
      return v.es === langPath || v.ru === langPath || v.pt === langPath;
    }) ?? ""
  );
}

function buildXml(): string {
  const lines: string[] = [];
  lines.push('<?xml version="1.0" encoding="UTF-8"?>');
  lines.push('<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>');
  lines.push('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">');

  for (const route of routes) {
    const url = `${baseUrl}${route.path || "/"}`;
    const enPath = route.lang ? enPathForLangPath(route.path) : route.path;
    const lastmod = new Date().toISOString().slice(0, 10);
    lines.push("  <url>");
    lines.push(`    <loc>${url}</loc>`);
    if (enPath in enToLang || route.lang) {
      for (const l of clusterLanguages(enPath)) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="${l.code}" href="${l.url}" />`);
      }
    }
    lines.push(`    <lastmod>${lastmod}</lastmod>`);
    lines.push(`    <changefreq>${route.changeFrequency}</changefreq>`);
    lines.push(`    <priority>${route.priority.toFixed(1)}</priority>`);
    lines.push("  </url>");
  }

  lines.push("</urlset>");
  return lines.join("\n");
}

export function GET(): Response {
  return new Response(buildXml(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
