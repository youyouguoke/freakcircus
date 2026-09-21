import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import { ENDING_REGISTRY, ENDINGS_STATUS_SENTENCE } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Endings & Routes — The Freak Circus Confirmed vs Planned | Freak Circus Hub",
  description:
    "Every ending in The Freak Circus with its status: 1 confirmed ending (\"Missing\", Day 1) and 4 planned endings from the developer's official list. Each card shows associated character, trigger evidence, and source.",
  keywords: [
    "The Freak Circus endings",
    "The Freak Circus ending guide",
    "The Freak Circus routes",
    "The Freak Circus Missing ending",
    "The Freak Circus how many endings",
  ],
  openGraph: {
    title: "Endings & Routes — The Freak Circus Confirmed vs Planned",
    description:
      "1 confirmed ending (\"Missing\", Day 1) + 4 planned endings. Every card shows status, character, trigger evidence, and source.",
    type: "website",
    url: "https://freak-circus.com/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Endings & Routes — The Freak Circus Confirmed vs Planned",
    description:
      "1 confirmed ending (\"Missing\", Day 1) + 4 planned endings, each with status, character, trigger evidence, and source.",
  },
  alternates: { canonical: "https://freak-circus.com/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const characterLinks: Record<string, string> = {
  pierrot: "/characters/pierrot",
  harlequin: "/characters/harlequin",
  mc: "/characters",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

export default function GuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          PLAYER GUIDE / ENDINGS &amp; ROUTES
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Which endings exist — and which are real?
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">QUICK ANSWER</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{ENDINGS_STATUS_SENTENCE}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "Unnamed ending"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">ASSOCIATED CHARACTER</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {e.characterId}
                      </Link>
                    ) : (
                      (e.characterId ?? "Unassociated")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">TRIGGER</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Community walkthroughs report it triggers when you choose \"Do nothing\" at the Day 1 opening confrontation."
                      : "Not independently verified."}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">EVIDENCE</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Official devlog (pre-Day-2) + two independent Day 1 walkthroughs. Content day: Day 1."
                      : "Developer-listed on the official itch.io \"What is planned?\" section. Not yet implemented in the current build."}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  FULL ENDING ARCHIVE →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          {ENDING_REGISTRY.length} endings are tracked in our{" "}
          <Link href="/endings" className="text-circus-red hover:underline">ending registry</Link>.
          Planned endings have no trigger or route data because none exists yet — we won&rsquo;t
          invent it.
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            HOW ENDINGS CONNECT
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            Ending → Character → Route → Evidence
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "ENDING", desc: "What outcomes exist and their status", href: "/guides/endings", current: true },
              { step: "CHARACTER", desc: "Who is tied to each outcome", href: "/characters" },
              { step: "ROUTE", desc: "How to reach them in Day 1 & Day 2", href: "/walkthroughs" },
              { step: "EVIDENCE", desc: "What source supports every claim", href: "/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContinueExploring />
      <Footer />
    </main>
  );
}
