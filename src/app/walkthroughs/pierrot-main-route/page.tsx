import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  LAST_VERIFIED_LABEL,
  MAIN_CHARACTERS,
  PIERROT_ARCHETYPE,
  PIERROT_DESCRIPTION,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const metadata: Metadata = {
  title: "Pierrot Route Guide — Community Walkthrough | Freak Circus Hub",
  description: `Community guide for Pierrot's route in The Freak Circus (${CURRENT_VERSION}). Pierrot's own ending is listed by the developer as planned but NOT yet implemented — the current build has only ${ENDINGS_CONFIRMED} confirmed ending ("Missing").`,
  keywords: ["Pierrot route guide", "Pierrot walkthrough", "The Freak Circus Pierrot"],
  alternates: {
    canonical: "https://freak-circus.com/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Pierrot Route Guide — Community Walkthrough | Freak Circus Hub",
    description: `Community guide for Pierrot's route in The Freak Circus. Pierrot's ending is planned but not yet implemented in ${CURRENT_VERSION}; only "Missing" is confirmed.`,
    type: "website",
    url: "https://freak-circus.com/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot Route Guide — Community Walkthrough | Freak Circus Hub",
    description: "Community guide for Pierrot's route. Pierrot's ending is planned, not yet implemented — only 'Missing' is confirmed.",
  },
};

export default function PierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot Route
          </h1>
          <p className="text-on-surface-variant text-lg mb-4">
            The melancholic clown — one of the {CHARACTERS_COUNT} main characters in The Freak Circus.
          </p>

          {/* Current build status — per ENDING_REGISTRY */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">Current build ({CURRENT_VERSION}):</strong> only{" "}
              {ENDINGS_CONFIRMED} ending exists in the game — &quot;{missingEnding?.name}&quot; (Day 1,
              bad ending). Pierrot&apos;s own ending is listed by the developer as{" "}
              <strong>planned but not yet implemented</strong>. See{" "}
              <Link href="/endings" className="text-primary hover:underline">
                the endings page
              </Link>{" "}
              or{" "}
              <Link href="/day-3-release-date" className="text-primary hover:underline">
                what&apos;s coming next
              </Link>{" "}
              for details.
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot is one of the {CHARACTERS_COUNT} main characters in The Freak Circus (
                {MAIN_CHARACTERS.join(", ")}). His archetype is &quot;{PIERROT_ARCHETYPE}&quot; —{" "}
                {PIERROT_DESCRIPTION} The developer has listed &quot;{pierrotEnding?.name}&quot; among{" "}
                {ENDINGS_PLANNED} planned endings on the official itch.io page, which is why community
                guides treat Pierrot as one of the two primary character paths (the other being Harlequin).
                Note that the day-based route structure with character branches is official, but the exact
                branch layout has not been formally detailed by the developer.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">What We Know (Verified)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Pierrot is one of the {CHARACTERS_COUNT} main characters in the game (source:
                    official site/itch.io)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    His official archetype is &quot;{PIERROT_ARCHETYPE}&quot; — &quot;quiet, watchful, and
                    deeply possessive&quot; (source: thefreakcircus.my)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    The developer has listed &quot;{pierrotEnding?.name}&quot; as PLANNED on the official
                    itch.io page — it is NOT implemented in the current build
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    The only ending confirmed to exist in {CURRENT_VERSION} is &quot;{missingEnding?.name}
                    &quot; ({missingEnding?.day}, bad ending) — and the Ending Registry associates it with
                    Harlequin, not Pierrot
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    He appears alongside Harlequin in the Day 1 story (source: official devlog &quot;Almost
                    there!&quot;, Nov 2025)
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Planned Endings (Not Yet Implemented)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  The official itch.io page lists {ENDINGS_PLANNED} planned endings under &quot;What is
                  planned?&quot;. None of these are in the current {CURRENT_VERSION} build — the developer
                  notes the script is still a work in progress.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} — PLANNED</li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Community Reports (Unverified)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  The following details are reported by community members but have not been independently verified.
                  Specific dialogue choices, scene names, and mechanics may be inaccurate.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Community members describe Day 2 scenes involving a Columbina legend that provides backstory for Pierrot and Harlequin&apos;s dynamic — not officially confirmed</li>
                  <li>• Some players report &quot;comfort&quot; vs &quot;confess&quot; type choices in Day 1</li>
                  <li>• Day 2 reportedly features tent-based scenes involving Pierrot</li>
                  <li>• The exact number of decision points and branching paths is unknown</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Tips</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Keep your save files — the developer has listed Pierrot&apos;s ending as planned, so future builds may branch differently</li>
                  <li>• The current build only contains Day 1 and Day 2 content; anything beyond that is planned, not playable</li>
                  <li>• If you want the one confirmed ending (&quot;Missing&quot;, Day 1), check the endings page for the community-reported trigger</li>
                  <li>• Treat detailed choice-by-choice walkthroughs with caution — route mechanics beyond the day structure are community-reported</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Sources</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Official itch.io page (Garula) — v0.2 build status, 1 confirmed ending, {ENDINGS_PLANNED} planned endings</p>
                <p>• Official devlog &quot;Almost there!&quot; (Nov 2025) — Pierrot & Harlequin presence in Day 1 story</p>
                <p>• Community player reports — unverified route details (dialogue choices, tent scenes)</p>
                <p>• Last verified: {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Back to Walkthrough Hub
            </Link>
            <Link href="/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Pierrot Character Page →
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
