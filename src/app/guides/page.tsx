import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import GuideIntentCard from "@/components/guides/GuideIntentCard";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CHARACTERS_COUNT,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Player Guides — The Freak Circus Tasks, Walkthroughs & Status | Freak Circus Hub",
  description:
    "Task-based help for The Freak Circus: where to play, Day 1 & Day 2 walkthroughs, ending status, character dossiers, and Day 3 release tracking — every fact labeled verified, community-reported, or theory.",
  keywords: [
    "The Freak Circus guide",
    "The Freak Circus help",
    "The Freak Circus walkthrough",
    "The Freak Circus how to play",
    "The Freak Circus endings guide",
    "The Freak Circus Day 3",
    "player guide",
  ],
  openGraph: {
    title: "Player Guides — The Freak Circus Tasks, Walkthroughs & Status",
    description:
      "Where to play, walkthroughs, endings, characters, and Day 3 status — organized by what you want to do, with evidence labels on every fact.",
    type: "website",
    url: "https://freak-circus.com/guides",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Player Guides — The Freak Circus Tasks, Walkthroughs & Status",
    description:
      "Where to play, walkthroughs, endings, characters, and Day 3 status — organized by what you want to do.",
  },
  alternates: { canonical: "https://freak-circus.com/guides" },
};

const intents = [
  {
    intent: "I WANT TO PLAY",
    title: "Where & How to Play",
    desc: "Start playing through the official itch.io source: browser or download, platform support, and safety notes. No mirrors, no unverified downloads.",
    href: "/play-online",
    meta: "OFFICIAL SOURCE ONLY",
  },
  {
    intent: "I'M PLAYING",
    title: "Walkthroughs & Routes",
    desc: "Day 1 and Day 2 walkthroughs with choices and outcomes. Every step is labeled confirmed or community-reported.",
    href: "/walkthroughs",
    meta: "DAY 1 + DAY 2",
  },
  {
    intent: "I WANT AN ENDING",
    title: "Endings & Routes",
    desc: `${ENDINGS_CONFIRMED} confirmed + ${ENDINGS_PLANNED} planned endings. Every card shows status, character, trigger evidence, and source.`,
    href: "/guides/endings",
    meta: "EVIDENCE TRACKED",
  },
  {
    intent: "I WANT TO KNOW A CHARACTER",
    title: "Character Dossiers",
    desc: `Dossiers for ${CHARACTERS_COUNT} entities: verified facts separated from community reports and theories.`,
    href: "/characters",
    meta: "VERIFIED VS THEORY",
  },
  {
    intent: "I WANT TO KNOW WHAT'S NEXT",
    title: "Day 3 Status",
    desc: "Day 3 release status: what's officially confirmed, the latest verified developer update, and what remains unknown.",
    href: "/day-3-release-date",
    meta: "STATUS TRACKED",
  },
];

const legend = [
  { mark: "✓", label: "VERIFIED", def: "Direct official or reproducible evidence." },
  { mark: "◉", label: "SUPPORTED", def: "Consistent with official material, not directly stated." },
  { mark: "?", label: "COMMUNITY REPORTED", def: "Player reports; not independently verified." },
  { mark: "△", label: "UNVERIFIED", def: "Claim exists but cannot be confirmed." },
  { mark: "◇", label: "THEORY", def: "Interpretive speculation." },
  { mark: "—", label: "UNKNOWN", def: "Not enough evidence to say anything." },
];

export default function GuidesPage() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero */}
      <section className="relative px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          PLAYER GUIDES
        </div>
        <h1 className="font-heading text-4xl md:text-6xl text-paper font-bold leading-tight mb-4">
          What do you need<br className="hidden md:block" /> help with?
        </h1>
        <p className="text-faint-paper text-sm md:text-base max-w-xl leading-relaxed">
          Pick your task. Each destination answers one player question and
          labels every fact as verified, community-reported, or theory — so you
          always know what is confirmed and what isn&apos;t.
        </p>
      </section>

      {/* Intent cards — mobile-first single column */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {intents.map((c) => (
            <GuideIntentCard key={c.intent} {...c} />
          ))}
        </div>
      </section>

      {/* Evidence legend (V3 §24/31) */}
      <section className="bg-archive-black py-14 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            HOW TO READ OUR LABELS
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            Every fact carries an evidence status
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-dark-border">
            {legend.map((l) => (
              <div key={l.label} className="bg-void-black p-4 md:p-5">
                <div className="font-horror text-xl text-circus-red mb-2">{l.mark}</div>
                <div className="font-label text-[0.55rem] text-paper mb-2">{l.label}</div>
                <p className="text-faint-paper text-xs leading-relaxed">{l.def}</p>
              </div>
            ))}
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            We never upgrade a community report to &quot;verified&quot; without
            independent evidence. Found something we should check?{" "}
            <Link href="/contribute" className="text-circus-red hover:underline">
              Submit evidence →
            </Link>
          </p>
        </div>
      </section>

      <ContinueExploring />
      <Footer />
    </main>
  );
}
