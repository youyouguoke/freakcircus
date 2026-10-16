import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Guides — Walkthroughs, Enden & Speichern | Deutsch",
  description:
    "The Freak Circus Guides auf Deutsch: Walkthroughs für Tag 1 und Tag 2, wie man das Ende «Missing» erreicht, wie Speichern funktioniert und Charakter-Guides. Mit Evidenzstufen.",
  keywords: [
    "The Freak Circus Guide",
    "The Freak Circus Walkthrough",
    "The Freak Circus Enden",
    "The Freak Circus Ende Missing",
    "The Freak Circus speichern",
  ],
  alternates: { canonical: "https://freak-circus.com/de/guides" },
};

const intents = [
  {
    title: "ICH WILL SPIELEN",
    desc: "Offizieller Download für Windows, macOS, Linux und Android, mit Sicherheitshinweisen.",
    href: "/de/download/",
    cta: "Herunterladen",
    lang: null,
  },
  {
    title: "ICH SPIELE GERADE",
    desc: "Vollständige Walkthroughs für Tag 1 und Tag 2, Wahl für Wahl.",
    href: "/de/walkthroughs/",
    cta: "Walkthroughs öffnen",
    lang: null,
  },
  {
    title: "ICH WILL EIN ENDE",
    desc: "Wie man das bestätigte Ende «Missing» erreicht und welche Enden geplant sind.",
    href: "/de/endings/",
    cta: "Enden-Guide",
    lang: null,
  },
  {
    title: "ICH WILL EINEN CHARAKTER KENNENLERNEN",
    desc: "Pierrot, Harlequin, Der Doktor, Jester und Ticket Taker: das Bestätigte und das Spekulierte.",
    href: "/de/characters/",
    cta: "Charaktere ansehen",
    lang: null,
  },
  {
    title: "ICH WILL WISSEN, WAS ALS NÄCHSTES KOMMT",
    desc: "Echter Status von Tag 3: kein offizielles Datum, mit den neuesten Aussagen der Entwicklerin.",
    href: "/de/day-3/",
    cta: "Tag-3-Status",
    lang: null,
  },
];

export default function DeGuides() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            GUIDES · VON FANS · MIT QUELLEN
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">SPIEL-GUIDES</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Was brauchst du? Jeder Guide trennt das Verifizierte von dem, was nur die Community
            berichtet.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {intents.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors flex items-center gap-2">
                {card.title}
                {card.lang && (
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5">
                    {card.lang}
                  </span>
                )}
              </h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="border border-dark-border p-5 mb-12">
          <p className="font-label text-circus-red text-xs tracking-widest mb-3">DAS ENDE «MISSING» — KURZZUSAMMENFASSUNG</p>
          <p className="text-faint-paper text-sm leading-relaxed">
            Es ist das einzige in der aktuellen Version implementierte Ende. Es geschieht am{" "}
            <strong className="text-paper">Tag 1</strong>: Wähle im ersten Konflikt{" "}
            <strong className="text-paper">«Do nothing»</strong> (nichts tun). Es ist ein
            schlechtes Ende. Die anderen 4 Enden (von Pierrot, Harlequin, dem Protagonisten und
            einem gemeinsamen Ende) wurden von der Entwicklerin angekündigt, sind aber{" "}
            <strong className="text-paper">noch nicht im Spiel</strong>.{" "}
            <Link href="/de/endings/" className="text-circus-red hover:opacity-80">
              Vollständiger Enden-Guide →
            </Link>
          </p>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Zuletzt geprüft am 28. September 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← START (DE)
            </Link>
            <Link href="/guides/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
