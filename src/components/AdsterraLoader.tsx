"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";

/**
 * Adsterra — restricted to download-intent pages only (user decision 2026-11-07:
 * keep Journey everywhere else; download-intent pages are Journey-free via
 * JourneyLoader). Format split:
 *   - download family (/download, /android-installation + locale variants) → Popunder
 *   - play-online (/play-online + locale variants) → Social Bar
 *
 * Script URLs come from env (full URL — Adsterra rotates CDN domains):
 *   NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC
 *   NEXT_PUBLIC_ADSTERRA_SOCIALBAR_SRC
 * Unset = silent no-op.
 *
 * NOTE (Mediavine policy): page-isolation keeps a single network per page;
 * accepted residual risk is Safe Browsing flags on download pages — monitor
 * Search Console weekly.
 */

const LOCALES = "(?:es|ru|pt|zh|de|ja|ko|fr)";
const DOWNLOAD_RE = new RegExp(`^/(?:${LOCALES}/)?(?:download|android-installation)/?$`);
const PLAYONLINE_RE = new RegExp(`^/(?:${LOCALES}/)?play-online/?$`);

export default function AdsterraLoader() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!mounted || !pathname) return null;

  const popunderSrc = process.env.NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC;
  const socialBarSrc = process.env.NEXT_PUBLIC_ADSTERRA_SOCIALBAR_SRC;

  if (popunderSrc && DOWNLOAD_RE.test(pathname)) {
    return (
      <Script
        id="adsterra-popunder"
        strategy="afterInteractive"
        data-cfasync="false"
        src={popunderSrc}
      />
    );
  }

  if (socialBarSrc && PLAYONLINE_RE.test(pathname)) {
    return (
      <Script
        id="adsterra-socialbar"
        strategy="afterInteractive"
        data-cfasync="false"
        src={socialBarSrc}
      />
    );
  }

  return null;
}
