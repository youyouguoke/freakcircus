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
  "/": { es: "/es", ru: "/ru", pt: "/pt", zh: "/zh" , de: "/de", ja: "/ja", ko: "/ko", fr: "/fr", vi: "/vi" },
  "/guides": { es: "/es/guides", ru: "/ru/guides", pt: "/pt/guides", zh: "/zh/guides" , de: "/de/guides", ja: "/ja/guides", ko: "/ko/guides", fr: "/fr/guides", vi: "/vi/guides" },
  "/characters": { es: "/es/characters", ru: "/ru/characters", pt: "/pt/characters", zh: "/zh/characters" , de: "/de/characters", ja: "/ja/characters", ko: "/ko/characters", fr: "/fr/characters", vi: "/vi/characters" },
  "/download": { es: "/es/download", ru: "/ru/download", pt: "/pt/download", zh: "/zh/download" , de: "/de/download", ja: "/ja/download", ko: "/ko/download", fr: "/fr/download", vi: "/vi/download" },
  "/faq": { es: "/es/faq", ru: "/ru/faq", pt: "/pt/faq", zh: "/zh/faq" , de: "/de/faq", ja: "/ja/faq", ko: "/ko/faq", fr: "/fr/faq", vi: "/vi/faq" },
  // Frozen until 2026-10-09 (V2.1): /day-3-release-date + its es/ru/pt
  // translations must stay hreflang-free; add the whole family (with zh) in
  // the post-freeze commit, not before. Row removed 2026-10-08 after it
  // shipped accidentally in the sticky-nav deploy (ca7ba2be).
  // zh pilot P1 (2026-10-08): the 5 character deep-dives were translated with
  // hreflang held back because their EN pages were V2.1 metadata-frozen.
  // Freeze lifted 2026-10-09 — rows added now (P5 commit).
  "/characters/pierrot": { es: "/es/characters/pierrot", ru: "/ru/characters/pierrot", pt: "/pt/characters/pierrot", zh: "/zh/characters/pierrot" , de: "/de/characters/pierrot", ja: "/ja/characters/pierrot", ko: "/ko/characters/pierrot", fr: "/fr/characters/pierrot", vi: "/vi/characters/pierrot" },
  "/characters/harlequin": { es: "/es/characters/harlequin", ru: "/ru/characters/harlequin", pt: "/pt/characters/harlequin", zh: "/zh/characters/harlequin" , de: "/de/characters/harlequin", ja: "/ja/characters/harlequin", ko: "/ko/characters/harlequin", fr: "/fr/characters/harlequin", vi: "/vi/characters/harlequin" },
  "/characters/doctor": { es: "/es/characters/doctor", ru: "/ru/characters/doctor", pt: "/pt/characters/doctor", zh: "/zh/characters/doctor" , de: "/de/characters/doctor", ja: "/ja/characters/doctor", ko: "/ko/characters/doctor", fr: "/fr/characters/doctor", vi: "/vi/characters/doctor" },
  "/characters/jester": { es: "/es/characters/jester", ru: "/ru/characters/jester", pt: "/pt/characters/jester", zh: "/zh/characters/jester" , de: "/de/characters/jester", ja: "/ja/characters/jester", ko: "/ko/characters/jester", fr: "/fr/characters/jester", vi: "/vi/characters/jester" },
  "/characters/ticket-taker": { es: "/es/characters/ticket-taker", ru: "/ru/characters/ticket-taker", pt: "/pt/characters/ticket-taker", zh: "/zh/characters/ticket-taker" , de: "/de/characters/ticket-taker", ja: "/ja/characters/ticket-taker", ko: "/ko/characters/ticket-taker", fr: "/fr/characters/ticket-taker", vi: "/vi/characters/ticket-taker" },
  // Post-freeze (2026-10-09): /day-3-release-date family re-registered with
  // the full es/ru/pt/zh set now that the V2.1 freeze has lifted.
  "/day-3-release-date": { es: "/es/day-3", ru: "/ru/day-3", pt: "/pt/day-3", zh: "/zh/day-3-release-date" , de: "/de/day-3", ja: "/ja/day-3", ko: "/ko/day-3", fr: "/fr/day-3", vi: "/vi/day-3" },
  "/characters/pierrot-endings": { es: "/es/characters/pierrot-endings", ru: "/ru/characters/pierrot-endings", pt: "/pt/characters/pierrot-endings", zh: "/zh/characters/pierrot-endings" , de: "/de/characters/pierrot-endings", ja: "/ja/characters/pierrot-endings", ko: "/ko/characters/pierrot-endings", fr: "/fr/characters/pierrot-endings", vi: "/vi/characters/pierrot-endings" },
  "/characters/pierrot-route-guide": { es: "/es/characters/pierrot-route-guide", ru: "/ru/characters/pierrot-route-guide", pt: "/pt/characters/pierrot-route-guide", zh: "/zh/characters/pierrot-route-guide" , de: "/de/characters/pierrot-route-guide", ja: "/ja/characters/pierrot-route-guide", ko: "/ko/characters/pierrot-route-guide", fr: "/fr/characters/pierrot-route-guide", vi: "/vi/characters/pierrot-route-guide" },
  // zh pilot P2 (2026-10-08): walkthrough & endings cluster
  "/walkthroughs": { es: "/es/walkthroughs", pt: "/pt/walkthroughs", ru: "/ru/walkthroughs", zh: "/zh/walkthroughs" , de: "/de/walkthroughs", ja: "/ja/walkthroughs", ko: "/ko/walkthroughs", fr: "/fr/walkthroughs", vi: "/vi/walkthroughs" },
  "/walkthroughs/day-1": { es: "/es/walkthroughs/day-1", pt: "/pt/walkthroughs/day-1", ru: "/ru/walkthroughs/day-1", zh: "/zh/walkthroughs/day-1" , de: "/de/walkthroughs/day-1", ja: "/ja/walkthroughs/day-1", ko: "/ko/walkthroughs/day-1", fr: "/fr/walkthroughs/day-1", vi: "/vi/walkthroughs/day-1" },
  "/walkthroughs/day-2": { es: "/es/walkthroughs/day-2", pt: "/pt/walkthroughs/day-2", ru: "/ru/walkthroughs/day-2", zh: "/zh/walkthroughs/day-2" , de: "/de/walkthroughs/day-2", ja: "/ja/walkthroughs/day-2", ko: "/ko/walkthroughs/day-2", fr: "/fr/walkthroughs/day-2", vi: "/vi/walkthroughs/day-2" },
  "/walkthroughs/all-endings-guide": { es: "/es/walkthroughs/all-endings-guide", pt: "/pt/walkthroughs/all-endings-guide", ru: "/ru/walkthroughs/all-endings-guide", zh: "/zh/walkthroughs/all-endings-guide" , de: "/de/walkthroughs/all-endings-guide", ja: "/ja/walkthroughs/all-endings-guide", ko: "/ko/walkthroughs/all-endings-guide", fr: "/fr/walkthroughs/all-endings-guide", vi: "/vi/walkthroughs/all-endings-guide" },
  "/walkthroughs/harlequin-true-route": { es: "/es/walkthroughs/harlequin-true-route", pt: "/pt/walkthroughs/harlequin-true-route", ru: "/ru/walkthroughs/harlequin-true-route", zh: "/zh/walkthroughs/harlequin-true-route" , de: "/de/walkthroughs/harlequin-true-route", ja: "/ja/walkthroughs/harlequin-true-route", ko: "/ko/walkthroughs/harlequin-true-route", fr: "/fr/walkthroughs/harlequin-true-route", vi: "/vi/walkthroughs/harlequin-true-route" },
  "/walkthroughs/pierrot-main-route": { es: "/es/walkthroughs/pierrot-main-route", pt: "/pt/walkthroughs/pierrot-main-route", ru: "/ru/walkthroughs/pierrot-main-route", zh: "/zh/walkthroughs/pierrot-main-route" , de: "/de/walkthroughs/pierrot-main-route", ja: "/ja/walkthroughs/pierrot-main-route", ko: "/ko/walkthroughs/pierrot-main-route", fr: "/fr/walkthroughs/pierrot-main-route", vi: "/vi/walkthroughs/pierrot-main-route" },
  "/guides/save-resume": { es: "/es/guides/save-resume", pt: "/pt/guides/save-resume", ru: "/ru/guides/save-resume", zh: "/zh/guides/save-resume" , de: "/de/guides/save-resume", ja: "/ja/guides/save-resume", ko: "/ko/guides/save-resume", fr: "/fr/guides/save-resume", vi: "/vi/guides/save-resume" },
  "/guides/endings": { es: "/es/guides/endings", pt: "/pt/guides/endings", ru: "/ru/guides/endings", zh: "/zh/guides/endings" , de: "/de/guides/endings", ja: "/ja/guides/endings", ko: "/ko/guides/endings", fr: "/fr/guides/endings", vi: "/vi/guides/endings" },
  "/endings": { es: "/es/endings", pt: "/pt/endings", ru: "/ru/endings", zh: "/zh/endings" , de: "/de/endings", ja: "/ja/endings", ko: "/ko/endings", fr: "/fr/endings", vi: "/vi/endings" },
  // zh pilot P3 (2026-10-08): columbina catch-up + theories/lore cluster
  "/characters/columbina": { es: "/es/characters/columbina", ru: "/ru/characters/columbina", pt: "/pt/characters/columbina", zh: "/zh/characters/columbina" , de: "/de/characters/columbina", ja: "/ja/characters/columbina", ko: "/ko/characters/columbina", fr: "/fr/characters/columbina", vi: "/vi/characters/columbina" },
  "/theories": { es: "/es/theories", pt: "/pt/theories", ru: "/ru/theories", zh: "/zh/theories" , de: "/de/theories", ja: "/ja/theories", ko: "/ko/theories", fr: "/fr/theories", vi: "/vi/theories" },
  "/theories/pierrot-remembers-routes": { es: "/es/theories/pierrot-remembers-routes", pt: "/pt/theories/pierrot-remembers-routes", ru: "/ru/theories/pierrot-remembers-routes", zh: "/zh/theories/pierrot-remembers-routes" , de: "/de/theories/pierrot-remembers-routes", ja: "/ja/theories/pierrot-remembers-routes", ko: "/ko/theories/pierrot-remembers-routes", fr: "/fr/theories/pierrot-remembers-routes", vi: "/vi/theories/pierrot-remembers-routes" },
  "/lore": { es: "/es/lore", pt: "/pt/lore", ru: "/ru/lore", zh: "/zh/lore" , de: "/de/lore", ja: "/ja/lore", ko: "/ko/lore", fr: "/fr/lore", vi: "/vi/lore" },
  "/lore/mirror-hall": { es: "/es/lore/mirror-hall", pt: "/pt/lore/mirror-hall", ru: "/ru/lore/mirror-hall", zh: "/zh/lore/mirror-hall" , de: "/de/lore/mirror-hall", ja: "/ja/lore/mirror-hall", ko: "/ko/lore/mirror-hall", fr: "/fr/lore/mirror-hall", vi: "/vi/lore/mirror-hall" },
  // zh pilot P4 (2026-10-08): long-tail cluster; day-3-release-date stays out
  // (frozen until 2026-10-09)
  "/android-installation": { es: "/es/android-installation", pt: "/pt/android-installation", ru: "/ru/android-installation", zh: "/zh/android-installation" , de: "/de/android-installation", ja: "/ja/android-installation", ko: "/ko/android-installation", fr: "/fr/android-installation", vi: "/vi/android-installation" },
  "/play-online": { es: "/es/play-online", pt: "/pt/play-online", ru: "/ru/play-online", zh: "/zh/play-online" , de: "/de/play-online", ja: "/ja/play-online", ko: "/ko/play-online", fr: "/fr/play-online", vi: "/vi/play-online" },
  "/resources": { es: "/es/resources", pt: "/pt/resources", ru: "/ru/resources", zh: "/zh/resources" , de: "/de/resources", ja: "/ja/resources", ko: "/ko/resources", fr: "/fr/resources", vi: "/vi/resources" },
  "/contribute": { es: "/es/contribute", pt: "/pt/contribute", ru: "/ru/contribute", zh: "/zh/contribute" , de: "/de/contribute", ja: "/ja/contribute", ko: "/ko/contribute", fr: "/fr/contribute", vi: "/vi/contribute" },
};

/** Localize an EN route for the current language; falls back to EN. */
export function localizedPath(route: string, lang: string): string {
  return ROUTE_LOCALES[route]?.[lang] ?? route;
}

/**
 * Localized path → EN route key. Needed when a translation uses a different
 * slug than EN (day-3: EN /day-3-release-date vs es/ru/pt /es/day-3 …), so
 * prefix-stripping alone cannot recover the matrix key from the request path.
 */
const LOCALIZED_TO_EN: Record<string, string> = Object.fromEntries(
  Object.entries(ROUTE_LOCALES).flatMap(([en, locs]) =>
    Object.values(locs).map((p) => [p, en])
  )
);

/**
 * Resolve a request path to its EN route key in ROUTE_LOCALES, or null when
 * the route is not in the matrix (no hreflang / no localization).
 */
export function resolveRoute(pathname: string): string | null {
  const m = pathname.match(/^\/(es|ru|pt|zh|de|ja|ko|fr)(\/.*)?$/);
  const stripped =
    m
      ? m[2] === "/" || !m[2]
        ? "/"
        : m[2]
      : pathname !== "/" && pathname.endsWith("/")
        ? pathname.slice(0, -1)
        : pathname;
  if (ROUTE_LOCALES[stripped]) return stripped;
  return LOCALIZED_TO_EN[pathname] ?? LOCALIZED_TO_EN[stripped] ?? null;
}
