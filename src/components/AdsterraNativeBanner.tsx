"use client";

import Script from "next/script";

/**
 * Adsterra Native Banner + Smartlink (freak-circus.com).
 * - The container div is rendered in SSR markup so it exists before the async
 *   Adsterra script executes.
 * - Script src / container id / smartlink come from env (CDN domain rotates;
 *   never reconstruct the URL from the key).
 */
export default function AdsterraNativeBanner() {
  const src = process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_SRC;
  const containerId = process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID;
  const smartlink = process.env.NEXT_PUBLIC_ADSTERRA_SMARTLINK_URL;

  if (!src || !containerId) return null;

  return (
    <aside className="bg-void-black px-4 py-6" aria-label="Advertisement">
      <div className="max-w-4xl mx-auto">
        <div id={containerId} />
        {smartlink && (
          <div className="mt-2 text-right">
            <a
              href={smartlink}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="text-[0.65rem] text-faint-paper/60 hover:text-faint-paper underline-offset-2 hover:underline"
            >
              Sponsored
            </a>
          </div>
        )}
      </div>
      <Script
        id="adsterra-native"
        src={src}
        strategy="afterInteractive"
        data-cfasync="false"
      />
    </aside>
  );
}
