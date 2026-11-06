import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ENDINGS_STATUS_SENTENCE,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
  currentBuildSummary,
} from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Harlequin Route Guide — Community Walkthrough | Freak Circus Hub",
  description: "Community guide for Harlequin's route in The Freak Circus. Covers Day 1 introduction, the 'Missing' bad ending, and what the community has discovered about Harlequin's story path.",
  keywords: ["Harlequin route guide", "Harlequin walkthrough", "The Freak Circus Harlequin", "Missing ending"],
  alternates: {
    canonical: "https://freak-circus.com/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "Harlequin Route Guide — Community Walkthrough | Freak Circus Hub",
    description: "Community guide for Harlequin's route in The Freak Circus. Covers Day 1 introduction, the 'Missing' bad ending, and what the community has discovered about Harlequin's story path.",
    type: "website",
    url: "https://freak-circus.com/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harlequin Route Guide — Community Walkthrough | Freak Circus Hub",
    description: "Community guide for Harlequin's route in The Freak Circus. Covers Day 1 introduction, the 'Missing' bad ending, and community discoveries.",
  },
};

export default function HarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // HARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Harlequin Route
          </h1>
          <p className="text-on-surface-variant text-lg mb-4">
            The {HARLEQUIN_ARCHETYPE.toLowerCase()} — Pierrot&apos;s on-stage rival, introduced in Day 1.
            Home of the confirmed &quot;Missing&quot; bad ending.
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            {currentBuildSummary()} {ENDINGS_STATUS_SENTENCE} There is no &quot;true route&quot;
            or true ending in {CURRENT_VERSION}: Harlequin&apos;s own ending is listed by the
            developer as PLANNED (one of {ENDINGS_PLANNED} planned endings:
            {" "}{PLANNED_ENDINGS_LIST.join(", ")}), and none of them are implemented in the current
            build. The only ending that exists is &quot;Missing&quot;, a Day 1 bad ending.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin is introduced in Day 1 as Pierrot&apos;s rival. {HARLEQUIN_DESCRIPTION}
                {" "}The Day 2 Columbina legend sheds light on the backstory of his conflict with
                Pierrot. Note: &quot;Missing&quot; is a Day 1 ending — it is associated with
                Harlequin&apos;s route in the Ending Registry, but it triggers at the Day 1 opening
                confrontation, before any route split.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">What We Know (Verified)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin is one of the two main characters, introduced in Day 1 ({HARLEQUIN_ARCHETYPE})</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot; is the {ENDINGS_CONFIRMED} confirmed ending — a Day 1 bad ending associated with Harlequin&apos;s route in the Ending Registry</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot; is triggered by choosing &quot;Do nothing&quot; at the Day 1 opening confrontation (official devlog + two independent walkthroughs)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>The official itch.io page lists {ENDINGS_PLANNED} planned endings — including Harlequin&apos;s ending — none implemented in {CURRENT_VERSION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>The Day 2 Columbina legend reveals the backstory of his conflict with Pierrot</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">&quot;Missing&quot; — The Confirmed Bad Ending</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Ending: &quot;Missing&quot;</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Status:</strong> <span className="text-green-500">CONFIRMED</span> — the only
                    ending implemented in the current build ({ENDINGS_CONFIRMED} of{" "}
                    {ENDINGS_CONFIRMED + ENDINGS_PLANNED} total planned).
                  </p>
                  <p>
                    <strong>Type:</strong> Bad ending, Day 1.
                  </p>
                  <p>
                    <strong>How to get it:</strong> Choose &quot;Do nothing&quot; at the Day 1 opening
                    confrontation. The ending resolves at the circus; the Doctor, Jester, and Ticket
                    Taker appear in it — confirmed by the developer&apos;s pre-Day-2 devlog
                    &quot;Almost there!&quot;, corroborated by two independent fan walkthroughs.
                  </p>
                  <p>
                    <strong>Sources:</strong> Official itch.io page (&quot;1 bad ending&quot;) ·
                    devlog &quot;Almost there!&quot; (Nov 2025) · independent Day 1 walkthroughs.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Community Reports (Unverified)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  The following details are reported by community members (◐ COMMUNITY REPORTED) but
                  have not been verified against official sources or the current build. Treat them as
                  leads, not facts:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ Players report aggressive and comedic dialogue options in Harlequin scenes</li>
                  <li>◐ Some players describe a &quot;comedy vs aggression&quot; choice system — no official source confirms this mechanic</li>
                  <li>◐ Day 2 tent scenes featuring Harlequin are described in community playthroughs</li>
                  <li>◐ Whether Harlequin&apos;s PLANNED ending has any trigger data in the current build is unknown</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Tips</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Save before the Day 1 opening confrontation — &quot;Do nothing&quot; there leads to the &quot;Missing&quot; bad ending</li>
                  <li>• Day 1 and Day 2 are released; Day 3 (and all planned endings, including Harlequin&apos;s) are not out yet — no guide can unlock them in {CURRENT_VERSION}</li>
                  <li>• To avoid &quot;Missing&quot; on a first run, engage with the confrontation instead of doing nothing</li>
                  <li>• Community-reported: save before major Harlequin dialogue choices, in case scene variants matter later — unverified</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Sources</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Official itch.io page (Garula) — &quot;1 bad ending&quot;, 4 planned endings</p>
                <p>• Devlog &quot;Almost there!&quot; (Nov 2025) — &quot;Missing&quot; predates Day 2; Doctor/Jester/Ticket Taker appear in it</p>
                <p>• Two independent fan walkthroughs — &quot;do nothing&quot; trigger corroboration</p>
                <p>• Last verified: {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Back to Walkthrough Hub
            </Link>
            <Link href="/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              Harlequin Character Page →
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
