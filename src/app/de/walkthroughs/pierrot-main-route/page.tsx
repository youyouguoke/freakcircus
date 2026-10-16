import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot-Routen-Guide — Community-Walkthrough | The Freak Circus Deutsch",
  description:
    "Community-Guide zu Pierrots Route in The Freak Circus. Deckt die Vorstellung am Tag 1, die Entwicklung am Tag 2 ab und was die Community über Pierrots Geschichte herausgefunden hat.",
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
      "Community-Guide zu Pierrots Route in The Freak Circus. Deckt die Vorstellung am Tag 1, die Entwicklung am Tag 2 ab und was die Community über Pierrots Geschichte herausgefunden hat.",
    type: "website",
    url: "https://freak-circus.com/de/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot-Routen-Guide — Community-Walkthrough | The Freak Circus Deutsch",
    description:
      "Community-Guide zu Pierrots Route in The Freak Circus. Deckt die Vorstellung am Tag 1, die Entwicklung am Tag 2 und die Entdeckungen der Community ab.",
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
          <p className="text-on-surface-variant text-lg mb-8">
            Der melancholische Clown — eine der beiden Hauptrouten von Charakteren in The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Übersicht</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot wird am Tag 1 als stille, melancholische Figur vorgestellt. Seine Route
                ist eine der beiden Haupthandlungsstränge des Spiels (der andere ist Harlequins).
                Tag 2 vertieft seinen Charakter über die Zeltrouten und die Legende von
                Columbina, die die Geschichte hinter der Rivalität zwischen Pierrot und Harlequin offenbart.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Was wir wissen (verifiziert)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot ist einer der zwei Hauptcharaktere, die am Tag 1 vorgestellt werden</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Er wird als &quot;yandere&quot;-Charakter beschrieben — obsessiv und besitzergreifend</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Tag 2 enthüllt die Legende von Columbina, die die Rivalität zwischen Pierrot und Harlequin erklärt</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Mehrere Enden sind mit seiner Route verknüpft (die genauen Namen sind nicht bestätigt)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Er erscheint zusammen mit Harlequin in der Geschichte des Tages 1</span>
                </li>
              </ul>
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
                  <li>• Community-Mitglieder beschreiben Dialogoptionen, die die Ergebnisse der Beziehung beeinflussen</li>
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
                  <li>• Speichere vor wichtigen Dialogoptionen — manche können andere Routen blockieren</li>
                  <li>• Spiele zuerst Tag 1 durch, um den Zeltinhalt von Tag 2 freizuschalten</li>
                  <li>• Achte auf die Legende von Columbina in Tag 2 — sie liefert Kontext für Pierrots Verhalten</li>
                  <li>• Möglicherweise sind mehrere Durchläufe nötig, um den gesamten Pierrot-bezogenen Inhalt zu sehen</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Quellen</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube-Let&apos;s-Plays (Tiffany L., MrClockWorks) — Bestätigung der Inhalte von Tag 1 und 2</p>
                <p>• Zuletzt geprüft: August 2026</p>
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
