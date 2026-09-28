import Link from "next/link";

/**
 * Floating language pill — rendered ONLY on translated pages (per i18n plan §4).
 * EN site chrome is untouched. Bottom-left, opposite the feedback button.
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
      className="fixed bottom-4 left-4 z-40 flex items-center gap-1 rounded-full border border-dark-border bg-void-black/85 backdrop-blur px-2 py-1 text-[0.65rem] font-label tracking-widest"
    >
      {locales.map((l) =>
        l.code === current ? (
          <span key={l.code} className="px-2 py-1 text-circus-red" aria-current="true">
            {l.label}
          </span>
        ) : (
          <Link key={l.code} href={l.href} className="px-2 py-1 text-faint-paper hover:text-paper transition-colors">
            {l.label}
          </Link>
        )
      )}
    </nav>
  );
}
