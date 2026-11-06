import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { currentBuildSummary, ENDING_REGISTRY } from "@/lib/site-facts";

const MISSING_ENDING = ENDING_REGISTRY.find((e) => e.id === "missing");

export const metadata: Metadata = {
  title: "Day 1 Walkthrough | Freak Circus — Pierrot Encounter, Cafe & Circus",
  description:
    "Day 1 walkthrough for The Freak Circus. Pierrot street encounter, café scene, circus entrance, and Day 1 ending. Based on official sources and community reports.",
  keywords: [
    "Freak Circus day 1",
    "day 1 walkthrough",
    "Pierrot encounter",
    "cafe scene",
    "circus entrance",
    "first day guide",
  ],
  openGraph: {
    title: "Day 1 Walkthrough | Freak Circus — Pierrot Encounter, Cafe & Circus",
    description:
      "Day 1 walkthrough for The Freak Circus. Pierrot street encounter, café scene, circus entrance.",
    type: "article",
    url: "https://freak-circus.com/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/walkthroughs/day-1",
  },
};

export default function Day1Page() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              PARTIALLY VERIFIED
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              WALKTHROUGH
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 1 Walkthrough
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Day 1 of The Freak Circus — the player&apos;s first encounter with Pierrot, the café scene, and the beginning of his obsession. Based on official itch.io description and community reports.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">QUICK ANSWER</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Day 1 is about meeting Pierrot — and it has one confirmed ending: &quot;Missing&quot;.
            </p>
            <p className="text-on-surface-variant text-sm mb-2">
              The core of Day 1 is the player&apos;s first encounter with Pierrot on the way to work — the official itch.io description confirms this is where his obsession begins. Per the site&apos;s ending registry, the only confirmed Day 1 ending is the bad ending &quot;Missing&quot;, triggered by choosing &quot;do nothing&quot; at the opening confrontation.
            </p>
            <p className="text-on-surface-variant text-xs">
              {currentBuildSummary()} For Day 3 status, see the{" "}
              <Link href="/day-3-release-date" className="text-primary hover:underline">
                Day 3 release tracker
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Sources:</strong> garula.itch.io/the-freak-circus (official itch.io page) · Official devlog &quot;Almost there!&quot; (Nov 2025) · Two independent community walkthroughs describing the &quot;Missing&quot; trigger · Multiple independent player reports. Last verified: November 2026, against the site fact registry (sources checked 2026-09-18).
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Day 1&apos;s core flow (meeting Pierrot on the way to work, his obsession beginning, Harlequin as stage rival) is confirmed by the official itch.io description. The &quot;Missing&quot; ending and its &quot;do nothing&quot; trigger are confirmed by the official devlog plus two independent community walkthroughs. All other scene details and dialogue options come from community reports and have not been verified against game files.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ Verified — Official Core
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Official itch.io Description
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-xs">
              Source: garula.itch.io/the-freak-circus
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Official Devlog — the &quot;Missing&quot; Ending
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Alongside Pierrot and Harlequin, this update will properly introduce you to Ticket Taker, Jester, and the Doctor — you probably remember them from the &apos;Missing&apos; bad end.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-xs mb-3">
              Source: official devlog &quot;Almost there!&quot; (Garula, Nov 2025). This establishes that the &quot;Missing&quot; bad ending predates the Day 2 release — i.e. it is a Day 1 ending — and that Ticket Taker, Jester, and the Doctor appear in it.
            </p>
            <p className="text-on-surface-variant text-sm">
              Trigger: two independent community walkthroughs describe the Day 1 opening confrontation, where choosing &quot;do nothing&quot; leads to the &quot;Missing&quot; ending (status per ending registry: {MISSING_ENDING?.status}).
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Confirmed facts:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Day 1 core = player meets Pierrot on the way to work, his obsession begins (official itch.io description)</li>
              <li>Harlequin enters as Pierrot&apos;s &quot;stage rival&quot; (official itch.io description)</li>
              <li>The only confirmed Day 1 ending is the bad ending &quot;Missing&quot;, triggered by &quot;do nothing&quot; at the opening confrontation (official devlog + two community walkthroughs)</li>
              <li>Ticket Taker, Jester, and the Doctor appear in the &quot;Missing&quot; ending (official devlog); they are properly introduced as characters in the Day 2 update</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Timeline
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Scene order based on multiple independent player reports. Specific dialogue and exact scene boundaries may vary.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "Morning",
                title: "Street — Pierrot Encounter",
                desc: "Player is on their way to work and crosses paths with Pierrot — confirmed by the official itch.io description. Community walkthroughs describe an opening confrontation with a choice: players who choose to \"do nothing\" here trigger the \"Missing\" bad ending.",
                status: "Official + Community",
              },
              {
                time: "↓",
                title: "Café",
                desc: "If the player helped Pierrot, community reports describe him following them to the café for a brief interaction. Specific dialogue claims (e.g. that he cannot speak during performances) are unverified.",
                status: "Community report",
              },
              {
                time: "↓",
                title: "Home",
                desc: "Community reports describe the player closing the café and going home, a figure (possibly Pierrot) seen outside the window, and a dream sequence. Exact content is unverified.",
                status: "Community report",
              },
              {
                time: "↓",
                title: "Circus Entrance",
                desc: "Player arrives at the circus with a ticket. Community reports place Ticket Taker at the entrance checking tickets; the official devlog confirms Ticket Taker appears in the \"Missing\" bad ending.",
                status: "Community report",
              },
              {
                time: "↓",
                title: "Tents",
                desc: "Community reports describe the player exploring different tents, with different characters and story threads.",
                status: "Community report",
              },
              {
                time: "↓",
                title: "Pierrot's Performance",
                desc: "Community reports describe the player watching Pierrot perform in one of the tents.",
                status: "Community report",
              },
              {
                time: "↓",
                title: "Branch Point",
                desc: "Community reports describe accepting food from the circus as a branch point; the exact mechanics and outcomes are unverified (see the Unverified section below).",
                status: "Community report",
              },
              {
                time: "Night",
                title: "Day 1 Ends",
                desc: "The one confirmed Day 1 ending is \"Missing\" (bad ending, triggered by \"do nothing\" at the opening confrontation). Community reports describe other exits from Day 1, but none besides \"Missing\" are officially confirmed.",
                status: "Official (Missing) / Community (other exits)",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  Status: {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Characters Appearing in Day 1
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                role: "Core character — Day 1 protagonist",
                desc: "The player's first encounter with Pierrot is the central event of Day 1. His obsession begins here.",
                href: "/characters/pierrot",
                status: "Confirmed (official)",
              },
              {
                name: "Harlequin",
                role: "Pierrot's stage rival",
                desc: "Enters as Pierrot's competitor. The official description mentions 'his stage rival decides to join the game.'",
                href: "/characters/harlequin",
                status: "Confirmed (official)",
              },
              {
                name: "Ticket Taker",
                role: "Appears in the \"Missing\" ending; reported at the circus entrance",
                desc: "Community reports place him at the circus entrance checking tickets. The official devlog confirms he appears in the \"Missing\" bad ending and is properly introduced in the Day 2 update.",
                href: "/characters/ticket-taker",
                status: "Community report",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>Note:</strong> Per the official devlog &quot;Almost there!&quot;, the Doctor — alongside Jester and Ticket Taker — appears in Day 1&apos;s &quot;Missing&quot; bad ending, which predates the Day 2 release. The Day 2 update properly introduces all three as characters. See the <Link href="/characters/doctor" className="text-primary hover:underline">Doctor character page</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ⚠️ Unverified — Pending Confirmation
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Specific Dialogue Options
              </h3>
              <p className="text-on-surface-variant text-sm">
                The exact dialogue choices (e.g., &quot;Ask / Ignore / Stay Silent&quot;) and their specific flag mechanics have not been verified against the game file. Community reports describe general choice directions, but the exact text and outcomes are unconfirmed.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Dream Sequence Content
              </h3>
              <p className="text-on-surface-variant text-sm">
                Multiple players report a dream sequence after the home scene, but the exact content and whether it varies based on choices is unverified.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Food/Branch Point Details
              </h3>
              <p className="text-on-surface-variant text-sm">
                Community reports mention accepting food from the circus as a branch point, but the exact mechanics and all possible outcomes are unverified.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Related Guides
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Pierrot Character →</Link>
            <Link href="/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Harlequin Character →</Link>
            <Link href="/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 2 Walkthrough →</Link>
            <Link href="/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">All Endings →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
