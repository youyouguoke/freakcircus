import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Freak Circus Hub | Who Runs This Fan Archive",
  description:
    "Who is behind Freak Circus Hub: an independent, fan-maintained archive for The Freak Circus. Learn how our guides are researched, how we label evidence, and how to contact the maintainer.",
  keywords: [
    "Freak Circus Hub about",
    "who runs Freak Circus Hub",
    "Freak Circus fan site",
    "Freak Circus archive maintainer",
  ],
  openGraph: {
    title: "About Freak Circus Hub",
    description:
      "An independent, fan-maintained archive for The Freak Circus — who we are, how content is researched, and how to reach us.",
    type: "website",
    url: "https://freak-circus.com/about",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Freak Circus Hub",
    description:
      "An independent, fan-maintained archive for The Freak Circus — who we are, how content is researched, and how to reach us.",
  },
  alternates: {
    canonical: "https://freak-circus.com/about",
  },
};

const evidenceLabels = [
  {
    icon: "✓",
    name: "Confirmed",
    desc: "Verified against official sources or in-game files.",
  },
  {
    icon: "◐",
    name: "Community reported",
    desc: "Reported by players; not independently verified yet.",
  },
  {
    icon: "△",
    name: "Unverified",
    desc: "Limited or conflicting evidence.",
  },
  {
    icon: "🧠",
    name: "Theory",
    desc: "Community interpretation or speculation, clearly marked as such.",
  },
  {
    icon: "⏳",
    name: "Outdated",
    desc: "Was true in an earlier build of the game.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <section className="bg-cream py-32 px-4 md:px-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-[Epilogue] text-4xl md:text-5xl font-bold text-paper-heading mb-8 underline decoration-blood decoration-4">
            About Freak Circus Hub
          </h1>
          <div className="space-y-6 text-paper-text">
            <p className="italic">Last updated: December 2026.</p>

            <h2 className="font-[Epilogue] text-2xl font-semibold text-paper-heading mt-8">
              1. Who Runs This Site
            </h2>
            <p>
              Freak Circus Hub is an independent, fan-maintained archive for
              the horror visual novel <em>The Freak Circus</em>. It is written
              and maintained by a single fan of the game — not a company, not
              a studio, and not anyone connected to the developer. The site
              exists to help players find characters, endings, walkthroughs,
              and lore in one organized place.
            </p>

            <h2 className="font-[Epilogue] text-2xl font-semibold text-paper-heading mt-8">
              2. How Our Content Is Made
            </h2>
            <p>
              Guides and reference pages are based on direct playthroughs of
              the publicly released game, official developer updates, and
              reports from the player community. We do not paywall or
              gate anything — every page is free to read.
            </p>
            <p>
              Because a fan archive can be wrong, every claim carries an
              evidence label so you can judge sources yourself:
            </p>
            <ul className="list-none pl-0 space-y-3 my-2">
              {evidenceLabels.map((label) => (
                <li key={label.name} className="flex gap-3 items-start">
                  <span className="text-lg leading-snug" aria-hidden="true">
                    {label.icon}
                  </span>
                  <span>
                    <strong className="text-paper-heading">
                      {label.name}
                    </strong>{" "}
                    — {label.desc}
                  </span>
                </li>
              ))}
            </ul>

            <h2 className="font-[Epilogue] text-2xl font-semibold text-paper-heading mt-8">
              3. Relationship to the Game
            </h2>
            <p>
              This site is a fan project and is{" "}
              <strong>not affiliated with, endorsed by, or sponsored by</strong>{" "}
              the developers of The Freak Circus. All trademarks and game
              content belong to their respective owners. If you are a rights
              holder and want something removed, see the contact section
              below — removal requests are honored.
            </p>

            <h2 className="font-[Epilogue] text-2xl font-semibold text-paper-heading mt-8">
              4. Corrections Welcome
            </h2>
            <p>
              Spotted a wrong dialogue choice, an outdated ending condition,
              or a missing hidden route?{" "}
              <Link href="/contribute" className="text-blood underline">
                Corrections and contributions
              </Link>{" "}
              keep the archive accurate, and credit is given for published
              fixes.
            </p>

            <h2 className="font-[Epilogue] text-2xl font-semibold text-paper-heading mt-8">
              5. Contact
            </h2>
            <p>
              The fastest way to reach the maintainer is email:{" "}
              <a
                href="mailto:hello@freak-circus.com"
                className="text-blood underline"
              >
                hello@freak-circus.com
              </a>
              . Feedback in any language is welcome — messages in Spanish,
              Portuguese, Chinese, and other languages are read with the help
              of translation tools.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
