import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

const DE_FOOTER_NOTE =
  "Diese Seite verwendet dasselbe Verzeichnis verifizierter Fakten wie die englische Version.";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot-Routen-Guide — Community-Walkthrough | The Freak Circus Deutsch",
  description:
    "Community-Guide zu Pierrots Route in The Freak Circus. Deckt die Vorstellung am Tag 1, die Entwicklung am Tag 2 ab und was die Community über Pierrots Geschichte herausgefunden hat.",
  keywords: [
    "Pierrot Route The Freak Circus",
    "Pierrot Walkthrough",
    "The Freak Circus Pierrot",
    "Pierrot Guide",
  ],
  alternates: {
    canonical: "https://freak-circus.com/de/characters/pierrot-route-guide",
  },
};

export default function DePierrotRouteGuidePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot-Routen-Guide
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Community-Guide zu Pierrots Route in The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Übersicht
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot ist einer der zwei Hauptcharaktere von The Freak Circus und
                wird am Tag 1 als stille, melancholische Figur vorgestellt. Seine
                Route ist eine der beiden Haupthandlungsstränge (der andere ist
                Harlequins). Tag 2 vertieft seinen Charakter über die Zeltrouten
                und die Legende von Columbina.
              </p>
              <p className="text-on-surface-variant text-sm">
                Das Spiel hat mehrere Enden — {ENDINGS_CONFIRMED} bestätigtes
                schlechtes Ende (&quot;Missing&quot;). Die Entwicklerin hat{" "}
                {ENDINGS_PLANNED} weitere Enden geplant (das von Pierrot, das von
                Harlequin, das des Protagonisten und ein Sammel-Set), aber keines
                wurde bisher implementiert. Es wird vermutet, dass Pierrots Route
                mit mindestens einem der ausstehenden Enden verknüpft ist, obwohl
                die genauen Bedingungen nicht unabhängig verifiziert wurden.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Was wir wissen (verifiziert)
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot wird am Tag 1 zusammen mit Harlequin vorgestellt</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Er wird als &quot;yandere&quot;-Charakter beschrieben — obsessiv und besitzergreifend</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Tag 2 enthüllt die Legende von Columbina, die seine Rivalität mit Harlequin erklärt</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Tag 2 enthält Szenen in den Zelten mit Pierrot</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Mehrere Enden sind mit seiner Route verknüpft (die genauen Namen sind nicht bestätigt)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Community-Tipps (nicht verifiziert)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Speichere vor wichtigen Dialogoptionen — manche können dich auf bestimmte Routen festlegen</li>
                  <li>• Community-Mitglieder beschreiben Optionen wie &quot;comfort&quot; (trösten) vs. &quot;confess&quot; (gestehen) am Tag 1</li>
                  <li>• Der Zeltinhalt am Tag 2 scheint der Schlüssel zur Entwicklung von Pierrots Geschichte zu sein</li>
                  <li>• Möglicherweise sind mehrere Durchläufe nötig, um den gesamten Pierrot-bezogenen Inhalt zu sehen</li>
                  <li>• Die Legende von Columbina liefert wichtigen Kontext, um Pierrot zu verstehen</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Quellen
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube-Let&apos;s-Plays (Tiffany L., MrClockWorks) — Bestätigung der Inhalte von Tag 1 und 2</p>
                <p>• Zuletzt geprüft: August 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Walkthrough-Zentrale (EN)
            </Link>
            <Link href="/characters/pierrot/" className="font-mono text-xs text-secondary uppercase hover:underline">
              Pierrot-Charakter (EN) →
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
              <Link href="/characters/pierrot-route-guide" className="text-faint-paper hover:text-paper">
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
