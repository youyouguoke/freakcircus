/**
 * Route → translated page paths (i18n availability matrix).
 *
 * Single source of truth for:
 * - Navigation localized links (user directive 2026-09-30: switching language
 *   must stick when navigating)
 * - HreflangLinks availability (hreflang is only emitted for language versions
 *   that actually exist, keeping Google reciprocity valid)
 *
 * Rules:
 * - Keys are EN routes. Values map lang code → actual translated path
 *   (day-3 is /day-3 in every tree while EN is /day-3-release-date).
 * - Add an entry ONLY in the same commit that ships the translated page,
 *   otherwise hreflang points at a 404 and reciprocity breaks.
 */

export const ROUTE_LOCALES: Record<string, Record<string, string>> = {
  "/": { es: "/es", ru: "/ru", pt: "/pt", zh: "/zh" },
  "/guides": { es: "/es/guides", ru: "/ru/guides", pt: "/pt/guides", zh: "/zh/guides" },
  "/characters": { es: "/es/characters", ru: "/ru/characters", pt: "/pt/characters", zh: "/zh/characters" },
  "/download": { es: "/es/download", ru: "/ru/download", pt: "/pt/download", zh: "/zh/download" },
  "/faq": { es: "/es/faq", ru: "/ru/faq", pt: "/pt/faq", zh: "/zh/faq" },
  "/day-3-release-date": { es: "/es/day-3", ru: "/ru/day-3", pt: "/pt/day-3" },
  // zh pilot P1 (2026-10-08): the 5 character deep-dives are translated but
  // intentionally NOT hreflang'd — their EN pages are V2.1 metadata-frozen
  // until 2026-10-09 and frozen pages carry zero <head> changes. Add the 5
  // routes here after the freeze lifts.
  "/characters/pierrot-endings": { zh: "/zh/characters/pierrot-endings" },
  "/characters/pierrot-route-guide": { zh: "/zh/characters/pierrot-route-guide" },
};

/** Localize an EN route for the current language; falls back to EN. */
export function localizedPath(route: string, lang: string): string {
  return ROUTE_LOCALES[route]?.[lang] ?? route;
}
