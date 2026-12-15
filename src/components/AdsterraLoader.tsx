"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";

/**
 * Adsterra — sole ad network (user decision 2026-12-08, Mediavine removed).
 * Format split:
 *   - download family (/download, /android-installation + locale variants) → Popunder
 *   - every other page sitewide (all locales) → Social Bar
 *
 * Script URLs come from env (full URL — Adsterra rotates CDN domains):
 *   NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC
 *   NEXT_PUBLIC_ADSTERRA_SOCIALBAR_SRC
 * Unset = silent no-op.
 *
 * Residual risk: Safe Browsing / GSC flags on popunder — monitor GSC weekly.
 */

export default function AdsterraLoader() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!mounted || !pathname) return null;

  // Strip 2-letter locale prefix (es/ru/pt/zh/de/ja/ko/fr/vi) to match EN route names
  const route = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";
  const isDownloadFamily = /^\/(?:download|android-installation)\/?$/.test(route);

  const src = isDownloadFamily
    ? process.env.NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC
    : process.env.NEXT_PUBLIC_ADSTERRA_SOCIALBAR_SRC;

  if (!src) return null;

  return (
    <Script
      id={isDownloadFamily ? "adsterra-popunder" : "adsterra-socialbar"}
      strategy="afterInteractive"
      data-cfasync="false"
      src={src}
    />
  );
}
