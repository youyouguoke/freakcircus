"use client";

import { useEffect, useRef } from "react";

/**
 * Adsterra iframe banners (atOptions format).
 * `window.atOptions` is a shared global read when the banner script executes,
 * so each slot sets atOptions and injects its script sequentially on mount.
 * Only the matching viewport size is loaded:
 *   - < 768px  → 320x50
 *   - >= 768px → 728x90
 *   - >= 1024px additionally → 300x250
 * Script URLs come from env; atOptions.key is the filename of the script URL.
 */

function mountBanner(
  el: HTMLDivElement | null,
  src: string | undefined,
  width: number,
  height: number
) {
  if (!el || !src) return;
  const key = src.split("/").filter(Boolean).pop();
  if (!key) return;
  el.innerHTML = "";
  (window as unknown as Record<string, unknown>).atOptions = {
    key,
    format: "iframe",
    height,
    width,
    params: {},
  };
  const script = document.createElement("script");
  script.src = src;
  script.setAttribute("data-cfasync", "false");
  el.appendChild(script);
}

export default function AdsterraBanner() {
  const mainRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const isWide = window.matchMedia("(min-width: 1024px)").matches;

    if (isDesktop) {
      mountBanner(mainRef.current, process.env.NEXT_PUBLIC_ADSTERRA_BANNER_728_SRC, 728, 90);
    } else {
      mountBanner(mainRef.current, process.env.NEXT_PUBLIC_ADSTERRA_BANNER_320_SRC, 320, 50);
    }
    if (isWide) {
      mountBanner(rectRef.current, process.env.NEXT_PUBLIC_ADSTERRA_BANNER_300_SRC, 300, 250);
    }
  }, []);

  return (
    <section className="bg-void-black px-4 pt-6" aria-label="Advertisement">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
        <div
          ref={mainRef}
          className="flex items-center justify-center overflow-hidden"
          style={{ minWidth: 320, minHeight: 50 }}
        />
        <div ref={rectRef} className="hidden lg:block min-w-[300px] min-h-[250px]" />
      </div>
    </section>
  );
}
