"use client";

import Link from "next/link";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

interface Props {
  intent: string;
  title: string;
  desc: string;
  href: string;
  meta: string;
}

export default function GuideIntentCard({ intent, title, desc, href, meta }: Props) {
  const track = () => {
    window.gtag?.("event", "guide_start", {
      guide_intent: intent,
      guide_target: href,
    });
  };

  return (
    <Link
      href={href}
      onClick={track}
      className="group block"
      data-guide-intent={intent}
    >
      <div className="archive-card h-full flex flex-col transition-all duration-300 group-hover:border-circus-red/40">
        <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-3">
          {intent}
        </div>
        <h3 className="font-heading text-xl md:text-2xl text-paper mb-3 group-hover:text-circus-red transition-colors">
          {title}
        </h3>
        <p className="text-faint-paper text-sm leading-relaxed mb-6 flex-1">{desc}</p>
        <div className="flex items-center justify-between">
          <span className="font-label text-[0.55rem] text-muted-paper">{meta}</span>
          <span className="font-label text-[0.55rem] text-circus-red">OPEN →</span>
        </div>
      </div>
    </Link>
  );
}
