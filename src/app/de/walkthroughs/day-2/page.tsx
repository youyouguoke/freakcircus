import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { DAY2_RELEASE_DATE, PLAYTIME_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Tag-2-Guide | The Freak Circus — Doctor, Jester & neue Charaktere",
  description:
    "Tag-2-Guide für The Freak Circus. Doctor, Jester und die erweiterte Rolle des Ticket Takers. Inhalt in den Zelten, Szenen in der Mirror Hall, die Puppenshow im lila Zelt und Columbinas Vergangenheit.",
  keywords: [
    "The Freak Circus Tag 2",
    "Tag-2-Guide",
    "Auftritt des Doctor",
    "Jester-Sichtungen",
    "lila Zelt",
    "Columbinas Vergangenheit",
    "Mirror Hall",
  ],
  openGraph: {
    title: "Tag-2-Guide | The Freak Circus — Doctor, Jester & neue Charaktere",
    description:
      "Tag-2-Guide. Doctor, Jester, erweiterter Ticket Taker. Inhalt in den Zelten und Columbinas Vergangenheit.",
    type: "article",
    url: "https://freak-circus.com/de/walkthroughs/day-2",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/de/walkthroughs/day-2",
  },
};

export default function DeDay2Page() {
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
              TEILWEISE VERIFIZIERT
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              GUIDE
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Tag-2-Guide
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Tag 2 führt drei neue Charaktere ein — Doctor, Jester und eine erweiterte Rolle für den Ticket Taker. Inhalt in den Zelten, Szenen in der Mirror Hall und die Enthüllung von Columbinas Vergangenheit.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">KURZE ANTWORT</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Tag 2 fügt Doctor und Jester hinzu und erweitert den Ticket Taker.
            </p>
            <p className="text-on-surface-variant text-sm">
              Tag 2 ist das Content-Update, das Doctor (Zirkusarzt), Jester (Trickbetrüger/Beobachter) einführte und die Rolle des Ticket Takers erweiterte. Der Hauptinhalt umfasst Szenen in den Zelten, Auftritte in der Mirror Hall und die Puppenshow im lila Zelt, die Columbinas Vergangenheit enthüllt.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Quellen:</strong> Konsistent mit den Seiten /de/characters/doctor und /de/characters/jester · Mehrere unabhängige Spielerberichte · Abgleich mit Community-Playthroughs. Tag 2 wurde am {DAY2_RELEASE_DATE} veröffentlicht. Zuletzt geprüft: August 2026.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Dass Tag 2 Doctor, Jester und die Erweiterung des Ticket Takers einführt, ist auf mehreren Seiten dieser Website und in unabhängigen Quellen bestätigt. Die spezifischen Szenendetails stammen aus Community-Berichten und wurden nicht Zeile für Zeile mit den Spieldateien abgeglichen.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Evidenz-Legende: ✓ BESTÄTIGT · ◐ BASIEREND · ◐ COMMUNITY · △ NICHT VERIFIZIERT · 🧠 THEORIE
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ BESTÄTIGT — Neue Charaktere bestätigt
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              In Tag 2 hinzugefügte Charaktere
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Mehrere unabhängige Quellen bestätigen, dass Tag 2 drei Charaktere einführte:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Doctor</strong> — Zirkusarzt; erscheint im Zelt-Content</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Jester</strong> — Trickbetrüger/Beobachter; erscheint in Rand-Szenen</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Ticket Taker</strong> — erweiterte Rolle gegenüber dem Wächter aus Tag 1</span>
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Konsistenz zwischen den Seiten
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Diese Information ist konsistent auf:
            </p>
            <ul className="space-y-1 text-on-surface-variant text-sm mt-2">
              <li>• /de/characters/doctor — «Doctor ist einer der drei Charaktere, die im Tag-2-Update hinzugefügt wurden»</li>
              <li>• /de/characters/jester — «Tag-2-Sichtungen &amp; bekannte Szenen»</li>
              <li>• /de/characters/ticket-taker — Ticket Taker erscheint im Content von Tag 2</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Doctor Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Doctor — Tag-2-Content
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Status: △ NICHT VERIFIZIERT — spezifische Szenendetails noch unbestätigt
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Doctor erscheint in Horror-Szenen in den Zelten im Content von Tag 2. Ob Doctor eine eigene spielbare Route mit spezifischen Enden hat, ist nicht verifiziert. Community-Mitglieder spekulieren über versteckte Mechaniken, aber es gibt keine unabhängige Verifizierung.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Für die vollständige Charakteranalyse siehe die <Link href="/de/characters/doctor" className="text-primary hover:underline">Doctor-Seite</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Jester Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Jester — Tag-2-Sichtungen
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Status: ◐ COMMUNITY — mehrere unabhängige Spielerberichte
          </p>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              <strong>✓ BESTÄTIGT</strong> — Offizieller Devlog &quot;Almost there!&quot; (Nov. 2025): Das Tag-2-Update führt formal den Ticket Taker, Jester und Doctor ein, wobei Jester als neuer interaktiver Charakter gelistet ist. Tag 2 wurde am {DAY2_RELEASE_DATE} veröffentlicht. Geprüft am 18.09.2026.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Auftritt in der Mirror Hall",
                status: "◐ COMMUNITY",
                desc: "Jesters Spiegelbild erscheint in der Mirror Hall, unabhängig davon, ob Jester physisch anwesend ist. Das Spiegelbild bewegt sich mit einer leichten Verzögerung gegenüber dem Spielercharakter.",
              },
              {
                title: "Korruption des Interface-Textes",
                status: "◐ COMMUNITY",
                desc: "Während Jester auf dem Bildschirm ist, zeigt der Dialogtext gelegentlich vertauschte Zeichen oder verliert Frames. Dies tritt bei keinem anderen Charakter auf.",
              },
              {
                title: "Lila Zelt — Puppenshow",
                status: "◐ COMMUNITY",
                desc: "Eine Puppenshow im lila Zelt enthüllt Elemente der Vergangenheit, die mit Columbina verbunden sind. Jester scheint der Puppenspieler zu sein. Kann verpasst werden, wenn der Eintritt zu einer bestimmten Uhrzeit erfolgt.",
              },
            ].map((scene) => (
              <div key={scene.title} className="archive-card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-sm font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {scene.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">{scene.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              ⚠️ Der obige Inhalt stammt aus mehreren unabhängigen Spielerberichten und wurde nicht in der aktuellen Spielversion verifiziert. Für die vollständige Charakteranalyse siehe die <Link href="/de/characters/jester" className="text-primary hover:underline">Jester-Seite</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Columbina Backstory */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Columbinas Vergangenheit — Enthüllt in Tag 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Status: ◐ BASIEREND — in mehreren unabhängigen Quellen bestätigt
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Die Puppenshow im lila Zelt in Tag 2 enthüllt zentrale Elemente von Columbinas Vergangenheit:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• Columbina war Pierrots frühere Partnerin</li>
              <li>• Harlequin vergiftete und tötete Columbina</li>
              <li>• Ihre letzten Worte waren &quot;save me&quot;, die Harlequin falsch interpretierte</li>
              <li>• Der MC sieht Columbina ähnlich, und deshalb überträgt Pierrot seine Besessenheit</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              Quellen: Mehrere unabhängige Spielerberichte, Community-Playthroughs, konsistent mit der Seite /de/characters/columbina
            </p>
          </div>
        </div>
      </section>

      {/* Ticket Taker */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Ticket Taker — Tag-2-Erweiterung
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Status: △ NICHT VERIFIZIERT — spezifische Mechaniken noch unbestätigt
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Die Rolle des Ticket Takers wird im Content von Tag 2 erweitert. Spezifische Mechaniken und Szenen sind noch unbestätigt. Community-Mitglieder spekulieren über spiegelbezogene Interaktionen, aber die genauen Details sind nicht verifiziert.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Für die vollständige Charakteranalyse siehe die <Link href="/de/characters/ticket-taker" className="text-primary hover:underline">Ticket-Taker-Seite</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Häufige Fragen
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Was passiert in Tag 2?",
                a: "Tag 2 führt Doctor und Jester ein und erweitert die Rolle des Ticket Takers. Bekannter Inhalt umfasst Szenen rund um Jester (Spiegelbild in der Mirror Hall, Korruption des Interface-Textes, Puppenshow im lila Zelt) und die Enthüllung von Columbinas Vergangenheit. Die genaue Szenenreihenfolge wird noch verifiziert.",
              },
              {
                q: "Wie lange dauert Tag 2?",
                a: `Community-Berichte schätzen ${PLAYTIME_LABEL} für Tag 1 + Tag 2 kombiniert. Es gibt keine separat verifizierte Zeit nur für Tag 2.`,
              },
              {
                q: "Hat Doctor eine Route in Tag 2?",
                a: "Ob Doctor eine eigene spielbare Route mit spezifischen Enden hat, ist nicht verifiziert. Community-Mitglieder spekulieren über versteckte Mechaniken, aber es gibt keine unabhängige Verifizierung. Dies ist konsistent mit der Doctor-Charakterseite.",
              },
              {
                q: "Ist Jester derselbe wie der Ticket Taker?",
                a: "Die Community-Debatte läuft weiter. Einige Theoretiker glauben, dass es dieselbe Entität ist. Andere argumentieren, dass es getrennte Entitäten sind. Es gibt keine offizielle Bestätigung in beide Richtungen. Siehe die Jester- und Ticket-Taker-Seiten für die vollständige Diskussion.",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">
                    expand_more
                  </span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Verwandte Guides
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/de/characters/doctor" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Doctor →</Link>
            <Link href="/de/characters/jester" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jester →</Link>
            <Link href="/de/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/de/characters/columbina" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Columbina →</Link>
            <Link href="/de/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Alle Charaktere →</Link>
            <Link href="/de/walkthroughs/day-1" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Tag 1  →</Link>
            <Link href="/de/day-3/" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Tag 3 →</Link>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Überarbeitet am 12. Oktober 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/de/" className="text-primary hover:opacity-80">
              ← ZURÜCK ZU /DE/
            </Link>
            <Link href="/walkthroughs/day-2" className="text-on-surface-variant hover:text-foreground">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
