"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";

/**
 * Mediavine Journey script wrapper — page-isolation model (user decision
 * 2026-11-07): the wrapper is NOT loaded on download-intent pages
 * (/download, /android-installation, /play-online + locale variants), so
 * those pages run a single ad network (Adsterra). Every other page keeps
 * Journey. This avoids the same-page competition prohibited by Mediavine's
 * publisher agreement while keeping the network sitewide in aggregate.
 */

const LOCALES = "(?:es|ru|pt|zh|de|ja|ko|fr)";
const ADSTERRA_ONLY_RE = new RegExp(
  `^/(?:${LOCALES}/)?(?:download|android-installation|play-online)/?$`
);

const JOURNEY_SRC =
  "//scripts.scriptwrapper.com/tags/c7a4326c-0b25-4287-aad0-924f98f5c658.js";

export default function JourneyLoader() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!mounted || !pathname) return null;
  if (ADSTERRA_ONLY_RE.test(pathname)) return null;

  return (
    <Script
      id="mediavine-journey"
      strategy="afterInteractive"
      data-noptimize="1"
      data-cfasync="false"
      src={JOURNEY_SRC}
    />
  );
}
