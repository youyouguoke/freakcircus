import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { CURRENT_VERSION, DAY2_RELEASE_DATE, LAST_VERIFIED_LABEL, PLAYTIME_LABEL } from "@/lib/site-facts";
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
            Tag 2 führt drei neue Charaktere ein — Doctor, Jester und eine erweiterte Rolle für den Ticket Taker. Community-basierte Inhalte umfassen Szenen in den Zelten, Auftritte in der Mirror Hall und Elemente von Columbinas Vergangenheit.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">KURZE ANTWORT</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Tag 2 fügt Doctor und Jester hinzu und erweitert den Ticket Taker.
            </p>
            <p className="text-on-surface-variant text-sm">
              Tag 2 ist das Content-Update, das Doctor (Zirkusarzt) und Jester (Trickbetrüger/Beobachter) einführte und die Rolle des Ticket Takers erweiterte. Community-Berichte beschreiben Szenen in den Zelten, Auftritte in der Mirror Hall und eine Puppenshow im lila Zelt, die Elemente von Columbinas Vergangenheit enthüllen soll.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Quellen:</strong> Offizieller Devlog «Almost there!» (Garula, Nov. 2025) · Konsistent mit den Seiten /de/characters/doctor und /de/characters/jester · Berichte aus Community-Playthroughs. Zuletzt geprüft: {LAST_VERIFIED_LABEL}. Aktueller Build: {CURRENT_VERSION} — Tag 1 und Tag 2 verfügbar. Tag 3 ist geplant.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Dass Tag 2 Doctor, Jester und die Erweiterung des Ticket Takers einführt, wird durch den offiziellen Entwickler-Devlog bestätigt und ist auf mehreren Seiten dieser Website konsistent. Spezifische Szenendetails stammen aus Community-Berichten und wurden nicht Zeile für Zeile mit den Spieldateien abgeglichen.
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
              Der offizielle Entwickler-Devlog (Garula, Nov. 2025 — «Almost there!») bestätigt, dass das Tag-2-Update drei Charaktere formal einführt; das ist konsistent mit den Charakterseiten dieser Website:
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
                <span><strong>Ticket Taker</strong> — im Tag-2-Update formal vorgestellt, nachdem er bereits in der Endszene «Missing» von Tag 1 erschien</span>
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
              <li>• Offizieller Devlog «Almost there!» (Nov. 2025) — „this update will properly introduce you to Ticket Taker, Jester, and the Doctor“</li>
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
            Status: ◐ COMMUNITY-BERICHT — mehrere unabhängige Spielerberichte, nicht gegen den aktuellen Build verifiziert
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
                status: "◐ COMMUNITY-BERICHT",
                desc: "Spieler berichten, dass Jesters Spiegelbild in der Mirror Hall erscheint, auch wenn er nicht physisch anwesend ist. Berichte beschreiben, dass sich das Spiegelbild unabhängig vom Spielercharakter bewegt — das exakte Verhalten ist jedoch unbestätigt.",
              },
              {
                title: "Korruption des Interface-Textes",
                status: "◐ COMMUNITY-BERICHT",
                desc: "Spieler haben berichtet, dass der Dialogtext während Jesters Auftritten gelegentlich vertauschte Zeichen oder ausgelassene Frames zeigt. Ob das beabsichtigtes Design oder ein Darstellungsfehler ist, ist unbestätigt.",
              },
              {
                title: "Lila Zelt — Puppenshow",
                status: "◐ COMMUNITY-BERICHT",
                desc: "Community-Berichte beschreiben eine Puppenshow im lila Zelt, die Elemente der Vergangenheit enthüllt, die mit Columbina verbunden sind, wobei Jester als Puppenspieler erscheint. Einige Spieler berichten, dass man sie je nach Eintrittszeit verpassen kann. Nicht gegen den aktuellen Build verifiziert.",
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
            Columbinas Vergangenheit — In Tag 2 referenziert
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Status: ◐ COMMUNITY-BERICHT — YouTube-Playthroughs und Community-Berichte; konsistent mit /de/characters/columbina
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Der Content von Tag 2 referenziert Berichten zufolge Columbinas Vergangenheit. Community-Berichte und YouTube-Playthroughs beschreiben die folgenden Elemente:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• Columbina war Pierrots frühere Partnerin</li>
              <li>• Harlequin vergiftete und verschlang Columbina</li>
              <li>• Ihre letzten Worte waren &quot;save me&quot;, die Harlequin als Erlaubnis zum Verzehr falsch interpretierte</li>
              <li>• Der MC sieht Columbina ähnlich, und deshalb überträgt Pierrot seine Besessenheit auf den MC</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              Quellen: YouTube-Playthroughs, Community-Berichte — konsistent mit der Seite /de/characters/columbina. Nicht Zeile für Zeile mit den Spieldateien abgeglichen.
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
              Der offizielle Devlog (Garula, Nov. 2025) bestätigt, dass das Tag-2-Update den Ticket Taker neben Jester und Doctor formal einführt — eine Figur, die Spieler bereits aus der Endszene «Missing» von Tag 1 kannten. Spezifische Mechaniken und Szenen des Ticket Takers in Tag 2 sind noch unbestätigt. Community-Mitglieder berichten von spiegelbezogenen Interaktionen, aber die genauen Details sind unverifiziert.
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
                a: "Tag 2 führt Doctor und Jester ein und erweitert die Rolle des Ticket Takers. Community-basierte Inhalte umfassen Jester-Szenen (Spiegelbild in der Mirror Hall, berichtete Korruption des Interface-Textes, eine Puppenshow im lila Zelt) und Elemente von Columbinas Vergangenheit. Die genaue Szenenreihenfolge wird noch verifiziert.",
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
