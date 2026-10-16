import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { CURRENT_VERSION, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Wann erscheint Tag 3 von The Freak Circus? Echter Entwicklungsstatus | Deutsch",
  description:
    "Tag 3 von The Freak Circus hat noch kein offizielles Datum. Echter Status: AMA vom 28.08.2026 (die Entwicklerin hofft auf eine Veröffentlichung «noch in diesem Jahr», ohne Verpflichtung), Wochen-Update vom 18.09.2026, keine offene Beta und keine spielbare Build.",
  keywords: [
    "The Freak Circus Tag 3",
    "The Freak Circus Day 3 Datum",
    "The Freak Circus wann erscheint",
    "The Freak Circus Update",
  ],
  alternates: { canonical: "https://freak-circus.com/de/day-3" },
};

const confirmed = [
  "Die Entwicklung läuft. Das offizielle Blog veröffentlicht wöchentliche Fortschritts-Updates.",
  "Update vom 18. September 2026: Eine Route ist bereits nahezu vollständig funktionsfähig; visuelle Bugs und Dialogfehler wurden behoben; mindestens 3-4 neue Platzhalter-Skizzen mit Szenen-Varianten.",
  "In einer AMA vom 28. August 2026 sagte die Entwicklerin, dass die Beta-Tests viel Zeit in Anspruch nehmen, und dass sie hofft, das Update «noch in diesem Jahr» zu veröffentlichen.",
];

const unconfirmed = [
  "Ein genaues Veröffentlichungsdatum — existiert nicht.",
  "Ein Zeitfenster für eine offene Beta — nicht angekündigt.",
  "Eine spielbare Build von Tag 3 — es gibt keine öffentliche Version.",
  "Konkrete Änderungen an Routen oder Enden von Tag 3.",
  "Jedes APK oder jeder Spiegel, der «Day 3 komplett» verspricht.",
];

export default function DeDay3() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ENTWICKLUNGSSTATUS · STAND 2026-09-28
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            IST TAG 3 ERSCHIENEN?
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">NEIN — KEIN OFFIZIELLES DATUM</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Die aktuelle Version des Spiels (<strong className="text-paper">{CURRENT_VERSION}</strong>) umfasst{" "}
            {RELEASED_DAYS_LABEL}. Tag 3 befindet sich in Entwicklung. Es gibt kein Veröffentlichungsdatum, keine
            offene Beta und keine spielbare Build. Alles, was das Gegenteil verspricht, ist falsch.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-circus-red tracking-widest mb-5">✓ BESTÄTIGT</p>
            <ul className="space-y-4">
              {confirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="text-circus-red shrink-0">✓</span>
                  {item}
                </li>
              ))}
              <li className="text-faint-paper text-sm leading-relaxed flex gap-3">
                <span className="text-circus-red shrink-0">✓</span>
                Die Aussage «noch in diesem Jahr» wurde als Aspiration formuliert, nicht als Verpflichtung.
              </li>
            </ul>
          </div>
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-faint-paper tracking-widest mb-5">✗ NICHT BESTÄTIGT / EXISTIERT NICHT</p>
            <ul className="space-y-4">
              {unconfirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="shrink-0">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-circus-red/40 bg-circus-red/5 p-5 mb-12">
          <p className="text-sm text-faint-paper leading-relaxed">
            ⚠ <strong className="text-paper">Vorsicht vor falschen Spoilern.</strong> Es gibt keine offiziellen
            Screenshots von Tag 3 und kein bestätigtes Datum. «Trailer zu Tag 3» und «Leaks», die in sozialen Netzwerken
            kursieren, sind Fan-Inhalte oder Spekulation, kein offizielles Material.
          </p>
        </div>

        <div className="max-w-3xl mb-12">
          <p className="font-label text-circus-red mb-6">HÄUFIGE FRAGEN ZU TAG 3</p>
          <div className="space-y-4">
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Kann ich Tag 3 jetzt spielen?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                Nein. Die aktuelle öffentliche Build endet am Ende von Tag 2. Es gibt keine offene Beta und keinen
                Frühzugang.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Was genau hat die Entwicklerin zum Datum gesagt?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                In der AMA vom 28. August 2026 (offizielles TFC-Blog, AMA 2, Teil 24): Die Beta-Tests nehmen viel Zeit in
                Anspruch, und sie würde das Update gerne «noch in diesem Jahr» veröffentlichen — machte aber klar, dass
                sie nichts versprechen kann. Das ist kein Datum.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Wo wird die Veröffentlichung angekündigt?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                Über die offiziellen Kanäle: die itch.io-Seite des Spiels und das offizielle TFC-Blog. Jede andere Quelle
                ist sekundär, bis die Ankündigung dort erscheint.
              </p>
            </details>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Stand: 28. September 2026 · Quelle: offizielles TFC-Blog (Wochen-Updates und AMA).
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← STARTSEITE (DE)
            </Link>
            <Link href="/day-3-release-date" className="text-faint-paper hover:text-paper">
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
