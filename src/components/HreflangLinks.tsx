"use client";

import { usePathname } from "next/navigation";

const BASE = "https://freak-circus.com";

// 5-way hreflang cluster (i18n plan). /day-3-release-date is excluded on
// purpose: its metadata is frozen until the 2026-10-09 GSC re-check (V2.1).
const CLUSTER = ["/", "/download", "/guides", "/faq", "/characters"];
const LANGS = ["es", "ru", "pt", "zh"] as const;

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

  if (!CLUSTER.includes(enPath)) return null;

  const urlFor = (lang: "en" | (typeof LANGS)[number] | "x-default") =>
    lang === "en" || lang === "x-default"
      ? `${BASE}${enPath}`
      : `${BASE}/${lang}${enPath === "/" ? "" : enPath}`;

  return (
    <>
      <link rel="alternate" hrefLang="en" href={urlFor("en")} />
      {LANGS.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={urlFor(l)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={urlFor("x-default")} />
    </>
  );
}
