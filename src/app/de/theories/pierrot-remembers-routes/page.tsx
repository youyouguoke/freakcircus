import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Charakteranalyse von Pierrot — Community-Diskussion | Freak Circus Hub",
  description:
    "Community-Analyse zum Charakter Pierrot in The Freak Circus. Wir untersuchen seine Yandere-Natur, seine Rivalität mit Harlequin und die Legende von Columbina.",
  keywords: [
    "Pierrot-Theorie",
    "Charakteranalyse Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/de/theories/pierrot-remembers-routes",
  },
  openGraph: {
    title: "Charakteranalyse von Pierrot — Community-Diskussion | Freak Circus Hub",
    description:
      "Community-Analyse zum Charakter Pierrot in The Freak Circus. Wir untersuchen seine Yandere-Natur, seine Rivalität mit Harlequin und die Legende von Columbina.",
    type: "article",
    url: "https://freak-circus.com/de/theories/pierrot-remembers-routes",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Charakteranalyse von Pierrot — Community-Diskussion | Freak Circus Hub",
    description:
      "Community-Analyse zum Charakter Pierrot in The Freak Circus. Wir untersuchen seine Yandere-Natur, seine Rivalität mit Harlequin und die Legende von Columbina.",
  },
};

export default function DePierrotAnalysisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            COMMUNITY_ANALYSIS // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot — Community-Analyse
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Diskussion und Analyse der Community zum Charakter Pierrot in The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Wer ist Pierrot?
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot ist einer der zwei Hauptcharaktere von The Freak Circus, der am Tag 1 als
                stille und melancholische Figur eingeführt wird. Er wird als &quot;Yandere&quot;-Charakter
                beschrieben — obsessiv und besitzergreifend gegenüber dem Spielercharakter. Sein Rivale
                ist Harlequin, und sein Konflikt wird am Tag 2 durch die Legende von Columbina erklärt.
              </p>
              <p className="text-on-surface-variant text-sm">
                Dies sind verifizierte Fakten aus offiziellen Quellen und YouTube-Gameplays.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Verifizierte Charakterzüge
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Yandere-Persönlichkeit — obsessiv, besitzergreifend, anfangs sanft</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Rivalität mit Harlequin, angetrieben durch die Legende von Columbina</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Am Tag 1 eingeführt; die Geschichte vertieft sich in den Zelt-Routen des Tages 2</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Eine der zwei Hauptcharakter-Routen (zusammen mit Harlequin)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Community-Theorien (nicht verifiziert)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Es folgen Spekulationen der Community, die NICHT verifiziert wurden:
                </p>
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Einige Spieler berichten, dass sich Pierrots Dialog nach mehreren Wiederholungsdurchläufen ändert — was auf ein mögliches &quot;Replay-Bewusstsein&quot; hindeutet. Doch weder ein versteckter Zähler noch ein Gedächtnis-Mechanik wurde unabhängig verifiziert</li>
                  <li>• Community-Mitglieder spekulieren über &quot;Loop&quot;-Mechaniken, in denen das Spiel das Verhalten des Spielers über Speicherstände hinweg verfolgt — dies bleibt unverifiziert</li>
                  <li>• Behauptungen über bestimmte Save-Datei-Offsets (z. B. &quot;0x4A20&quot;) und buildspezifisches Verhalten sind unbestätigte Community-Berichte</li>
                  <li>• Es ist unbekannt, ob Pierrot ein &quot;wahres&quot; Ende oder eine geheime Route hat</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Quellen
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• YouTube-Gameplays — Inhalt von Tag 1 und 2</p>
                <p>• Letzte Prüfung: August 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/theories" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Zurück zu Theorien (EN)
            </Link>
            <Link href="/de/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Charakter Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {DE_FOOTER_NOTE} Geprüft am 13. Oktober 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/de/" className="text-circus-red hover:opacity-80">
                ← ZURÜCK ZUR DEUTSCHEN STARTSEITE /DE/
              </Link>
              <Link href="/theories/pierrot-remembers-routes" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION →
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
