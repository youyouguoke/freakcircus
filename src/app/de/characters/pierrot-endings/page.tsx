import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot-Enden — Was wir wissen | The Freak Circus auf Deutsch",
  description:
    "Was wir über die mit Pierrot verbundenen Enden in The Freak Circus wissen. Nur «Missing» wurde namentlich bestätigt — der Rest sind unbenannte offene Enden.",
  keywords: [
    "Pierrot-Enden",
    "The Freak Circus Pierrot-Enden",
    "Enden der Pierrot-Route",
  ],
  alternates: {
    canonical: "https://freak-circus.com/de/characters/pierrot-endings",
  },
  openGraph: {
    title: "Pierrot-Enden — Was wir wissen | The Freak Circus auf Deutsch",
    description:
      "Was wir über die mit Pierrot verbundenen Enden in The Freak Circus wissen. Nur «Missing» wurde namentlich bestätigt — der Rest sind unbenannte offene Enden.",
    type: "website",
    url: "https://freak-circus.com/de/characters/pierrot-endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot-Enden — Was wir wissen | The Freak Circus auf Deutsch",
    description:
      "Was wir über die mit Pierrot verbundenen Enden in The Freak Circus wissen. Nur «Missing» wurde namentlich bestätigt — der Rest sind unbenannte offene Enden.",
  },
};

export default function DePierrotEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            CHARAKTER_ENDEN // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot-Enden
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Was wir über die mit Pierrot verbundenen Enden in The Freak Circus wissen.
          </p>

          <div className="bg-red-950/30 border-circus-red/40 border rounded-lg px-4 py-3 mb-6">
            <p className="font-[JetBrains_Mono] text-xs font-bold text-paper mb-1">
              🔴 Unbestätigte Inhalte
            </p>
            <p className="text-paper/70 text-xs leading-relaxed">
              Diese Seite enthält Spieldaten, die weder durch offizielle Quellen noch durch Datenbankabgleich bestätigt wurden. Die unten genannten Endnamen, Routendetails und Charakterinformationen können Spekulation, Community-Berichte oder Fehler enthalten. Bislang wurde nur das schlechte Ende «Missing» (Tag 1) unabhängig verifiziert.
            </p>
            <p className="text-paper/50 text-[10px] mt-2 font-[JetBrains_Mono]">
              Quellen: VNDB · itch.io · YouTube · Zuletzt geprüft: August 2026
            </p>
          </div>

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Was wir wissen</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      Die aktuelle Version enthält 0 bestätigte Enden für Pierrot. Der Entwickler hat auf itch.io 1 geplantes Ende für Pierrot gelistet, aber es ist noch nicht implementiert.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>Es wird vermutet, dass Pierrot mit mindestens einem offenen Ende verbunden ist, doch das ist unbestätigt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>Die konkreten Namen und Bedingungen der Pierrot-Enden sind unbekannt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">✗</span>
                    <span>Zuvor genannte Endnamen (&quot;Open Ending B&quot;, &quot;Open Ending C&quot;) waren unbestätigt und wurden entfernt</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Community-Berichte (unbestätigt)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Einige Spieler berichten, dass verschiedene Dialogoptionen in Pierrots Route zu unterschiedlichen Ergebnissen führen</li>
                  <li>• Community-Mitglieder beschreiben Entscheidungen vom Typ „trösten“ vs „gestehen“, doch die Details sind unbestätigt</li>
                  <li>• Ob es ein „geheimes“ Ende mit bestimmten Bedingungen gibt, ist unbekannt</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">Quellen</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Zuletzt geprüft: August 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/de/characters/pierrot" className="font-mono text-xs text-primary uppercase hover:underline">← Pierrot-Charakter</Link>
            <Link href="/endings" className="font-mono text-xs text-secondary uppercase hover:underline">Alle Enden (EN) →</Link>
          </div>

          <div className="mt-12 border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {DE_FOOTER_NOTE} Überarbeitet am 12. Oktober 2026.
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/de/" className="text-primary hover:underline">
                ← ZURÜCK /DE/
              </Link>
              <Link href="/characters/pierrot-endings" className="text-on-surface/40 hover:text-paper">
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
