"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";

/**
 * Adsterra — restricted to download-intent pages only (user decision 2026-11-07:
 * keep Journey everywhere else). Format split:
 *   - download family (/download, /android-installation + locale variants) → Popunder
 *   - play-online (/play-online + locale variants) → Social Bar
 *
 * Keys come from env so codes can be rotated without a code change:
 *   NEXT_PUBLIC_ADSTERRA_POPUNDER_KEY
 *   NEXT_PUBLIC_ADSTERRA_SOCIALBAR_KEY
 * When a key is unset the corresponding format silently does nothing.
 *
 * NOTE (Mediavine policy): popunders on pages that also run Journey ads can
 * breach Mediavine terms — accepted risk, scoped to download pages only.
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

  const popunderKey = process.env.NEXT_PUBLIC_ADSTERRA_POPUNDER_KEY;
  const socialBarKey = process.env.NEXT_PUBLIC_ADSTERRA_SOCIALBAR_KEY;

  if (popunderKey && DOWNLOAD_RE.test(pathname)) {
    return (
      <Script
        id="adsterra-popunder"
        strategy="afterInteractive"
        src={`https://www.profitableratecpm.com/${popunderKey}/invoke.js`}
      />
    );
  }

  if (socialBarKey && PLAYONLINE_RE.test(pathname)) {
    return (
      <Script
        id="adsterra-socialbar"
        strategy="afterInteractive"
        src={`https://pl25951878.profitablecpmrate.com/${socialBarKey}/invoke.js`}
      />
    );
  }

  return null;
}
