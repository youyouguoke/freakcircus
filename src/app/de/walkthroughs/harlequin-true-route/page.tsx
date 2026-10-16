import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Harlequin-Routen-Guide — Community-Walkthrough | The Freak Circus Deutsch",
  description:
    "Community-Guide für Harlequins Route in The Freak Circus. Deckt die Vorstellung am Tag 1, das schlechte Ende „Missing“ und das ab, was die Community über Harlequins Handlungsstrang entdeckt hat.",
  keywords: [
    "Harlequin Routen-Guide",
    "Harlequin Walkthrough",
    "The Freak Circus Harlequin",
    "Missing Ende",
  ],
  alternates: {
    canonical: "https://freak-circus.com/de/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "Harlequin-Routen-Guide — Community-Walkthrough | The Freak Circus Deutsch",
    description:
      "Community-Guide für Harlequins Route in The Freak Circus. Deckt die Vorstellung am Tag 1, das schlechte Ende „Missing“ und das ab, was die Community über Harlequins Handlungsstrang entdeckt hat.",
    type: "website",
    url: "https://freak-circus.com/de/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harlequin-Routen-Guide — Community-Walkthrough | The Freak Circus Deutsch",
    description:
      "Community-Guide für Harlequins Route in The Freak Circus. Deckt Tag 1, das schlechte Ende „Missing“ und die Entdeckungen der Community ab.",
  },
};

export default function DeHarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // HARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Harlequins Route
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Der verführerische Rivale — eine der zwei Hauptcharakter-Routen in The Freak Circus.
            Heimat des bestätigten schlechten Endes „Missing“.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Übersicht</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin wird am Tag 1 als Pierrots verführerischer Rivale vorgestellt. Er tritt
                als konkurrierende Kraft in die Geschichte ein und bildet ein Dreieck aus Begehren,
                Manipulation und psychologischer Spannung. Seine Route ist einer der zwei
                primären Handlungsstränge (der andere ist Pierrots). Das bestätigte schlechte
                Ende „Missing“ ist mit Harlequins Route verknüpft.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Was wir wissen (verifiziert)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin ist einer der zwei Hauptcharaktere, die am Tag 1 vorgestellt werden</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Er wird als verführerisch, manipulativ und obsessiv beschrieben</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Das schlechte Ende „Missing“ ist bestätigt mit seiner Route verknüpft</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>YouTube enthält Videos der „Bad End“-Szene, die bestätigen, dass das Ende existiert</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Seine Rivalität mit Pierrot ist ein zentrales Plot-Element, getrieben von der Columbina-Legende</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">„Missing“ — das bestätigte schlechte Ende</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Ende: „Missing“</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Status:</strong> <span className="text-green-500">BESTÄTIGT</span> — das einzige
                    Ende, das in offiziellen Quellen oder Wikis namentlich bestätigt ist.
                  </p>
                  <p>
                    <strong>So erhält man es:</strong> Community-Berichte deuten darauf hin, dass dies
                    das Standard-Ende ist, das die meisten Spieler beim ersten Durchspielen von
                    Harlequins Route erleben. Die genauen Auswahlanforderungen wurden nicht
                    unabhängig verifiziert.
                  </p>
                  <p>
                    <strong>Quelle:</strong> YouTube-Let&apos;s-Plays bestätigen „Missing“ als das einzige
                    namentlich bekannte Ende.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Community-Berichte (unverifiziert)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Die folgenden Details stammen von Community-Mitgliedern, wurden aber nicht
                  unabhängig verifiziert:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Spieler berichten von Dialogoptionen aggressive (aggressiv) und comedic (komödiantisch) in Harlequins Szenen</li>
                  <li>• Berichten zufolge enthält Tag 2 zeltszenen mit Harlequin</li>
                  <li>• Einige Spieler beschreiben ein Wahlsystem „Komödie vs. Aggression“</li>
                  <li>• Die genaue Anzahl der mit Harlequin verknüpften Enden ist über „Missing“ hinaus unbekannt</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Tipps</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Speichere vor wichtigen Dialogwahlen — die Optionen aggressive (aggressiv) und comedic (komödiantisch) können zu unterschiedlichen Ergebnissen führen</li>
                  <li>• Das Ende „Missing“ scheint der Standard zu sein — probiere andere Entscheidungen, um Alternativen zu finden</li>
                  <li>• Schließe zuerst Tag 1 ab, um die Zeltinhalte von Tag 2 freizuschalten</li>
                  <li>• Die Columbina-Legende aus Tag 2 zu verstehen, gibt Kontext für Harlequins Motivationen</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Quellen</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube-Let&apos;s-Plays — Bestätigung der „Bad End“-Szene</p>
                <p>• Zuletzt geprüft: August 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Walkthrough-Zentrale (EN)
            </Link>
            <Link href="/de/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              Harlequin-Charakterseite →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {DE_FOOTER_NOTE} Zuletzt überarbeitet am 12. Oktober 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/de/" className="text-circus-red hover:opacity-80">
                ← ZURÜCK ZUM START (DE)
              </Link>
              <Link href="/walkthroughs/harlequin-true-route" className="text-faint-paper hover:text-paper">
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
