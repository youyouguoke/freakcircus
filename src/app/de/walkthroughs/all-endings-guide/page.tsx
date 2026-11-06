import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { ENDINGS_BAD, ENDINGS_PLANNED, ENDINGS_TOTAL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guide zu allen Enden — Infos zu den Enden von The Freak Circus (2026) | Deutsch",
  description: `Was wir über die Enden von The Freak Circus wissen. ${ENDINGS_TOTAL} gemeldetes Ende: ${ENDINGS_BAD} bestätigtes schlechtes Ende („Missing“) und ${ENDINGS_PLANNED} geplante Enden. Nur „Missing“ wurde namentlich bestätigt.`,
  keywords: [
    "The Freak Circus alle Enden",
    "The Freak Circus Enden-Guide",
    "The Freak Circus Ende Missing",
    "The Freak Circus Enden-Walkthrough",
  ],
  openGraph: {
    title: "Guide zu allen Enden — Infos zu den Enden von The Freak Circus",
    description: "Was wir über die Enden von The Freak Circus wissen. Nur „Missing“ wurde namentlich bestätigt.",
    type: "article",
    url: "https://freak-circus.com/de/walkthroughs/all-endings-guide",
  },
  alternates: {
    canonical: "https://freak-circus.com/de/walkthroughs/all-endings-guide",
  },
};

export default function DeAllEndingsGuidePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-endings.webp" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-4 block">
            Enden-Guide
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Guide zu allen Enden
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-6 leading-relaxed">
            Der aktuelle Build hat {ENDINGS_TOTAL} bestätigtes Ende («Missing»). Die Entwicklerin hat{" "}
            {ENDINGS_PLANNED} geplante Enden auf itch.io gelistet, aber keines ist bisher implementiert.{" "}
            Es gibt keine Freischaltschritte für die geplanten Enden.
          </p>
        </div>
      </section>

      {/* Unverified Banner */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="high" />
      </div>

      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Summary */}
          <section>
            <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
              Zusammenfassung der Enden
            </h2>
            <div className="glass-card p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-display text-3xl text-primary">{ENDINGS_TOTAL}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Enden im aktuellen Build</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-green-500">{ENDINGS_BAD}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Schlechtes Ende (mit Namen)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-yellow-500">{ENDINGS_PLANNED}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Geplante Enden (nicht implementiert)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-on-surface/30">—</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Wahres/geheimes Ende</div>
                </div>
              </div>
              <p className="text-on-surface/50 text-xs mt-4 text-center">
                Quelle: offizielle Aussagen der Entwicklerin — {ENDINGS_BAD} schlechtes Ende (aktuell) und {ENDINGS_PLANNED} geplante Enden
              </p>
            </div>
          </section>

          {/* Confirmed Ending */}
          <section>
            <h2 className="font-display text-2xl text-green-500 uppercase tracking-widest mb-4">
              ✓ Bestätigtes Ende
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <h3 className="font-display text-xl text-on-surface mb-2">&quot;Missing&quot; — Schlechtes Ende</h3>
              <div className="space-y-3 text-on-surface/70 text-sm">
                <p>
                  Auf YouTube gibt es mehrere Videos der Szene des „schlechten Endes“.
                </p>
                <p>
                  <strong>Wie man es erreicht:</strong> Laut dem Enden-Register ist «Missing» ein
                  schlechtes Ende von Tag 1, ausgelöst durch die Option «Do nothing» (nichts tun) in der
                  Eröffnungs-Konfrontation von Tag 1.
                </p>
                <p>
                  <strong>Zugehörige Route:</strong> Harlequin-Route — das Ende, das die meisten
                  Spieler im ersten Durchlauf erreichen.
                </p>
                <p>
                  <strong>Was passiert:</strong> Die konkreten inhaltlichen Details dieses Endes wurden
                  von unserem Team nicht unabhängig verifiziert. Berichte der Community beschreiben es
                  als einen düsteren Abschluss von Harlequins Geschichte.
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href="/de/endings" className="font-mono text-xs text-primary uppercase hover:underline">
                  Zur Enden-Seite  →
                </Link>
              </div>
            </div>
          </section>

          {/* Planned Endings */}
          <section>
            <h2 className="font-display text-2xl text-yellow-500 uppercase tracking-widest mb-4">
              Geplante Enden (noch nicht implementiert)
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500">
              <p className="text-on-surface/70 text-sm mb-4">
                Die Entwicklerin hat auf itch.io <strong>{ENDINGS_PLANNED} geplante Enden</strong> aufgelistet (das von
                Pierrot, das von Harlequin, das des Protagonisten und &quot;All together&quot;), aber
                <strong>keines davon ist im aktuellen Build implementiert</strong>. Die Entwicklerin sagt:
                &quot;the script is still a work in progress, so no endings are fully planned yet&quot;
                (das Skript ist noch in Arbeit, daher ist noch kein Ende vollständig geplant).
                Jeder spezifische Endenname, den du anderswo siehst, ist unverifiziert und kann
                Spekulation oder Erfindung der Community sein.
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Pierrot's ending (Ende von Pierrot)",
                    status: "Geplant (nicht im Spiel)",
                    note: "Aufgeführt unter „What is planned?“ auf itch.io.",
                  },
                  {
                    label: "Harlequin's ending (Ende von Harlequin)",
                    status: "Geplant (nicht im Spiel)",
                    note: "Aufgeführt unter „What is planned?“ auf itch.io.",
                  },
                  {
                    label: "Protagonist's ending (Ende des Protagonisten)",
                    status: "Geplant (nicht im Spiel)",
                    note: "Aufgeführt unter „What is planned?“ auf itch.io.",
                  },
                  {
                    label: "All together",
                    status: "Geplant (nicht im Spiel)",
                    note: "MC mit Pierrot und Harlequin zusammen. Auf itch.io aufgeführt.",
                  },
                ].map((ending) => (
                  <div key={ending.label} className="bg-surface/50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-on-surface">{ending.label}</span>
                      <span className="font-mono text-[9px] text-yellow-500 uppercase">{ending.status}</span>
                    </div>
                    <p className="text-on-surface/50 text-xs">{ending.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What We Don't Know */}
          <section>
            <h2 className="font-display text-2xl text-on-surface/60 uppercase tracking-widest mb-4">
              Was wir noch nicht wissen
            </h2>
            <div className="glass-card p-6">
              <ul className="space-y-3 text-on-surface/60 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Die konkreten Details der {ENDINGS_PLANNED} geplanten Enden (keines ist implementiert, daher gibt es keine Freischaltschritte)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Die genauen Entscheidungskombinationen, die für jedes geplante Ende nötig sind (sobald implementiert)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Ob es ein „wahres“ Ende gibt, das 100 % Vollendung erfordert</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Wie viele Enden mit Tag 3 hinzukommen, wenn es veröffentlicht wird</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Ob aus den Spieldateien ausgelesener Inhalt (datamined) im normalen Spielverlauf wirklich erreichbar ist</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Sources */}
          <section>
            <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
              Quellen
            </h2>
            <div className="text-on-surface/40 text-xs space-y-1">
              <p>• itch.io (garula) — Download und offizielle Spielinfos</p>
              <p>• YouTube — Gameplays der Community und Verifizierung der Enden</p>
              <p>• YouTube — Mehrere Videos mit Szenen des „schlechten Endes“ und des „guten Endes“ bestätigen, dass die Enden existieren</p>
              <p>• Zuletzt geprüft: August 2026</p>
            </div>
          </section>
        </div>
      </article>

      {/* ═══ FUSSZEILE ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Geprüft am 14. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← ZURÜCK ZUR STARTSEITE AUF DEUTSCH /DE/
            </Link>
            <Link href="/walkthroughs/all-endings-guide" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring
        title="Weiter erkunden"
        items={[
          { label: "Charaktere", href: "/de/characters", icon: "🎭", description: "Lerne alle Künstler des Zirkus kennen" },
          { label: "Walkthroughs", href: "/de/walkthroughs", icon: "🎮", description: "Tages-Guides für jede Route" },
          { label: "Enden", href: "/de/endings", icon: "🎪", description: "Alle Enden erklärt, mit Freischaltbedingungen" },
          { label: "Lore-Archiv", href: "/de/lore", icon: "📖", description: "Zeitstrahl, Symbole und versteckte Bedeutungen" },
          { label: "Theorien", href: "/de/theories", icon: "🧩", description: "Community-Recherchen und Fan-Theorien" },
          { label: "Download", href: "/de/download", icon: "⬇️", description: "Hole dir die offizielle Demo auf itch.io" },
          { label: "Mitwirken", href: "/de/contribute", icon: "✏️", description: "Sende Theorien, Korrekturen und Entdeckungen" },
          { label: "Ressourcen", href: "/de/resources", icon: "🔗", description: "Einbettbare Grafiken, Social-Media-Posts und Link-Assets" },
          { label: "Tag-3-Status", href: "/de/day-3", icon: "📅", description: "Offizieller Status, Skript und Zeitplan für Tag 3" },
        ]}
      />

      <Footer />
    </main>
  );
}
