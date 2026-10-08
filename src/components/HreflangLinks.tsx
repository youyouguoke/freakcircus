"use client";

import { usePathname } from "next/navigation";
import { ROUTE_LOCALES } from "@/i18n/routes";

// hreflang is emitted ONLY for routes in ROUTE_LOCALES (every listed language
// version actually exists — Google reciprocity stays valid). x-default always
// points to EN. /zh tree is the full-site pilot (user directive 2026-09-30):
// extend ROUTE_LOCALES as batches land.
const LANGS = ["es", "ru", "pt", "zh"] as const;
const BASE = "https://freak-circus.com";

export default function HreflangLinks() {
  const pathname = usePathname() || "/";
  const m = pathname.match(/^\/(es|ru|pt|zh)(\/.*)?$/);
  const enPath = m
    ? m[2] === "/" || !m[2]
      ? "/"
      : m[2]
    : pathname !== "/" && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  const locales = ROUTE_LOCALES[enPath];
  if (!locales) return null;

  return (
    <>
      <link rel="alternate" hrefLang="en" href={`${BASE}${enPath}`} />
      {LANGS.map((l) =>
        locales[l] ? (
          <link key={l} rel="alternate" hrefLang={l} href={`${BASE}${locales[l]}`} />
        ) : null
      )}
      <link rel="alternate" hrefLang="x-default" href={`${BASE}${enPath}`} />
    </>
  );
}
