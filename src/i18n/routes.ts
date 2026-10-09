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
  // Frozen until 2026-10-09 (V2.1): /day-3-release-date + its es/ru/pt
  // translations must stay hreflang-free; add the whole family (with zh) in
  // the post-freeze commit, not before. Row removed 2026-10-08 after it
  // shipped accidentally in the sticky-nav deploy (ca7ba2be).
  // zh pilot P1 (2026-10-08): the 5 character deep-dives were translated with
  // hreflang held back because their EN pages were V2.1 metadata-frozen.
  // Freeze lifted 2026-10-09 — rows added now (P5 commit).
  "/characters/pierrot": { zh: "/zh/characters/pierrot" },
  "/characters/harlequin": { zh: "/zh/characters/harlequin" },
  "/characters/doctor": { zh: "/zh/characters/doctor" },
  "/characters/jester": { zh: "/zh/characters/jester" },
  "/characters/ticket-taker": { zh: "/zh/characters/ticket-taker" },
  // Post-freeze (2026-10-09): /day-3-release-date family (es/ru/pt + zh) is
  // registered in the day-3 commit, not here.
  "/characters/pierrot-endings": { zh: "/zh/characters/pierrot-endings" },
  "/characters/pierrot-route-guide": { zh: "/zh/characters/pierrot-route-guide" },
  // zh pilot P2 (2026-10-08): walkthrough & endings cluster
  "/walkthroughs": { zh: "/zh/walkthroughs" },
  "/walkthroughs/day-1": { zh: "/zh/walkthroughs/day-1" },
  "/walkthroughs/day-2": { zh: "/zh/walkthroughs/day-2" },
  "/walkthroughs/all-endings-guide": { zh: "/zh/walkthroughs/all-endings-guide" },
  "/walkthroughs/harlequin-true-route": { zh: "/zh/walkthroughs/harlequin-true-route" },
  "/walkthroughs/pierrot-main-route": { zh: "/zh/walkthroughs/pierrot-main-route" },
  "/guides/save-resume": { zh: "/zh/guides/save-resume" },
  "/guides/endings": { zh: "/zh/guides/endings" },
  "/endings": { zh: "/zh/endings" },
  // zh pilot P3 (2026-10-08): columbina catch-up + theories/lore cluster
  "/characters/columbina": { zh: "/zh/characters/columbina" },
  "/theories": { zh: "/zh/theories" },
  "/theories/pierrot-remembers-routes": { zh: "/zh/theories/pierrot-remembers-routes" },
  "/lore": { zh: "/zh/lore" },
  "/lore/mirror-hall": { zh: "/zh/lore/mirror-hall" },
  // zh pilot P4 (2026-10-08): long-tail cluster; day-3-release-date stays out
  // (frozen until 2026-10-09)
  "/android-installation": { zh: "/zh/android-installation" },
  "/play-online": { zh: "/zh/play-online" },
  "/resources": { zh: "/zh/resources" },
  "/contribute": { zh: "/zh/contribute" },
};

/** Localize an EN route for the current language; falls back to EN. */
export function localizedPath(route: string, lang: string): string {
  return ROUTE_LOCALES[route]?.[lang] ?? route;
}
