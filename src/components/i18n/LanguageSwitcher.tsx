import Link from "next/link";

/**
 * Floating language pill — rendered ONLY on translated pages (per i18n plan §4).
 * EN site chrome is untouched. Bottom-left, opposite the feedback button.
 * v2: high-contrast styling — v1 dark-on-dark pill was invisible on mobile.
 */
export default function LanguageSwitcher({ current }: { current: "en" | "es" | "ru" | "pt" | "vi" }) {
  const locales: { code: "en" | "es" | "ru" | "pt"; label: string; href: string }[] = [
    { code: "en", label: "EN", href: "/" },
    { code: "es", label: "ES", href: "/es/" },
    { code: "ru", label: "RU", href: "/ru/" },
    { code: "pt", label: "PT", href: "/pt/" },
  ];

  return (
    <nav
      aria-label="Language"
      className="fixed bottom-6 left-4 z-50 flex items-center gap-1 rounded-full border border-circus-red/60 bg-void-black/95 shadow-[0_4px_20px_rgba(0,0,0,0.6)] backdrop-blur px-2 py-1.5 text-xs font-label tracking-widest"
    >
      <span aria-hidden className="px-1 text-circus-red">◍</span>
      {locales.map((l) =>
        l.code === current ? (
          <span
            key={l.code}
            className="rounded-full bg-circus-red px-2.5 py-1 text-void-black font-bold"
            aria-current="true"
          >
            {l.label}
          </span>
        ) : (
          <Link
            key={l.code}
            href={l.href}
            className="rounded-full px-2.5 py-1 text-paper/80 hover:text-paper hover:bg-circus-red/15 transition-colors"
          >
            {l.label}
          </Link>
        )
      )}
    </nav>
  );
}
