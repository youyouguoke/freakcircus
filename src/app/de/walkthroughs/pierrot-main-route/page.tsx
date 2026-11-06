import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { DE_FOOTER_NOTE } from "@/i18n/de";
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
import ContinueExploring from "@/components/ContinueExploring";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot-Routen-Guide — Community-Walkthrough | The Freak Circus Deutsch",
  description: `Community-Guide zu Pierrots Route in The Freak Circus (${CURRENT_VERSION}). Pierrots eigenes Ende ist vom Entwickler als geplant gelistet, aber noch NICHT implementiert — der aktuelle Build hat nur ${ENDINGS_CONFIRMED} bestätigtes Ende («Missing»).`,
  keywords: [
    "Pierrot Route Guide",
    "Pierrot Walkthrough",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/de/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Pierrot-Routen-Guide — Community-Walkthrough | The Freak Circus Deutsch",
    description:
      `Community-Guide zu Pierrots Route in The Freak Circus. Pierrots Ende ist geplant, aber in ${CURRENT_VERSION} noch nicht implementiert — nur «Missing» ist bestätigt.`,
    type: "website",
    url: "https://freak-circus.com/de/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot-Routen-Guide — Community-Walkthrough | The Freak Circus Deutsch",
    description:
      "Community-Guide zu Pierrots Route. Pierrots Ende ist geplant, noch nicht implementiert — nur «Missing» ist bestätigt.",
  },
};

export default function DePierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrots Route
          </h1>
          <p className="text-on-surface-variant text-lg mb-4">
            Der melancholische Clown — einer der {CHARACTERS_COUNT} Hauptcharaktere von The Freak Circus.
          </p>

          {/* Aktueller Build-Status — laut ENDING_REGISTRY */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">Aktueller Build ({CURRENT_VERSION}):</strong> Es existiert nur{" "}
              {ENDINGS_CONFIRMED} Ende im Spiel — «{missingEnding?.name}» (Tag 1,
              schlechtes Ende). Pierrots eigenes Ende ist vom Entwickler als{" "}
              <strong>geplant, aber noch nicht implementiert</strong> gelistet. Details siehe{" "}
              <Link href="/de/endings" className="text-primary hover:underline">
                Enden-Seite
              </Link>{" "}
              oder{" "}
              <Link href="/de/day-3" className="text-primary hover:underline">
                was als Nächstes kommt
              </Link>
              .
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Übersicht</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot ist einer der {CHARACTERS_COUNT} Hauptcharaktere von The Freak Circus (
                {MAIN_CHARACTERS.join(", ")}). Sein Archetyp ist «{PIERROT_ARCHETYPE}» —{" "}
                {PIERROT_DESCRIPTION} Die Entwicklerin hat «{pierrotEnding?.name}» auf der offiziellen
                itch.io-Seite unter {ENDINGS_PLANNED} geplanten Enden gelistet — deshalb behandeln
                Community-Guides Pierrot als einen der zwei primären Charakterpfade (der andere ist
                Harlequin). Hinweis: Die tagbasierte Routenstruktur mit Charakterverzweigungen ist
                offiziell, aber das exakte Verzweigungslayout wurde von der Entwicklerin nicht formal
                detailliert.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Was wir wissen (verifiziert)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Pierrot ist einer der {CHARACTERS_COUNT} Hauptcharaktere im Spiel (Quelle:
                    offizielle Website/itch.io)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Sein offizieller Archetyp ist «{PIERROT_ARCHETYPE}» — „quiet, watchful, and deeply
                    possessive“ (Quelle: thefreakcircus.my)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Die Entwicklerin hat «{pierrotEnding?.name}» auf der offiziellen itch.io-Seite als
                    GEPLANT gelistet — es ist im aktuellen Build NICHT implementiert
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Das einzige in {CURRENT_VERSION} bestätigte Ende ist «{missingEnding?.name}
                    » ({missingEnding?.day}, schlechtes Ende) — und das Enden-Register ordnet es
                    Harlequin zu, nicht Pierrot
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Er erscheint zusammen mit Harlequin in der Geschichte des Tages 1 (Quelle:
                    offizieller Devlog «Almost there!», Nov. 2025)
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Geplante Enden (noch nicht implementiert)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Die offizielle itch.io-Seite listet {ENDINGS_PLANNED} geplante Enden unter „What is
                  planned?“. Keines davon ist im aktuellen Build {CURRENT_VERSION} enthalten — die
                  Entwicklerin weist darauf hin, dass das Drehbuch noch in Arbeit ist.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} — GEPLANT</li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Berichte der Community (nicht verifiziert)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Die folgenden Details wurden von Community-Mitgliedern gemeldet, aber nicht
                  unabhängig verifiziert. Die spezifischen Dialogoptionen, die Namen der
                  Szenen und die Mechaniken können ungenau sein.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Community-Mitglieder beschreiben Tag-2-Szenen mit einer Columbina-Legende, die Hintergrund für die Dynamik zwischen Pierrot und Harlequin liefert — nicht offiziell bestätigt</li>
                  <li>• Einige Spieler melden Optionen wie &quot;comfort&quot; (trösten) vs. &quot;confess&quot; (gestehen) am Tag 1</li>
                  <li>• Berichten zufolge enthält Tag 2 Szenen in den Zelten mit Pierrot</li>
                  <li>• Die genaue Anzahl der Entscheidungspunkte und verzweigten Pfade ist unbekannt</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Tipps</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Bewahre deine Spielstände auf — die Entwicklerin hat Pierrots Ende als geplant gelistet; künftige Builds könnten anders verzweigen</li>
                  <li>• Der aktuelle Build enthält nur Tag 1 und Tag 2; alles darüber hinaus ist geplant, nicht spielbar</li>
                  <li>• Wenn du das eine bestätigte Ende («Missing», Tag 1) sehen willst, findest du den Community-basierten Auslöser auf der Enden-Seite</li>
                  <li>• Behandle detaillierte Schritt-für-Schritt-Walkthroughs mit Vorsicht — Routen-Mechaniken über die Tagesstruktur hinaus sind Community-Berichten zu verdanken</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Quellen</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Offizielle itch.io-Seite (Garula) — Build-Status {CURRENT_VERSION}, 1 bestätigtes Ende, {ENDINGS_PLANNED} geplante Enden</p>
                <p>• Offizieller Devlog «Almost there!» (Nov. 2025) — Pierrots &amp; Harlequins Präsenz in der Tag-1-Geschichte</p>
                <p>• Community-Spielerberichte — unverifizierte Routendetails (Dialogoptionen, Zelt-Szenen)</p>
                <p>• Zuletzt geprüft: {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/de/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Walkthrough-Zentrale
            </Link>
            <Link href="/de/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Pierrot-Charakterseite →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {DE_FOOTER_NOTE} Überarbeitet am 12. Oktober 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/de/" className="text-circus-red hover:opacity-80">
                ← ZURÜCK ZUR STARTSEITE (DE)
              </Link>
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
