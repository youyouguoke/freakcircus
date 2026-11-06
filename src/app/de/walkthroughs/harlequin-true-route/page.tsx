import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";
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
          <p className="text-on-surface-variant text-lg mb-4">
            Der {HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "verführerische Rivale" : HARLEQUIN_ARCHETYPE} — Pierrots
            Bühnenrivale, eingeführt am Tag 1. Heimat des bestätigten schlechten Endes „Missing“.
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            Aktueller Build: {CURRENT_VERSION} — Tag 1 und Tag 2 verfügbar. Tag 3 ist geplant. Der
            aktuelle Build hat {ENDINGS_CONFIRMED} bestätigtes Ende («Missing»). Die Entwicklerin hat
            {ENDINGS_PLANNED} geplante Enden auf itch.io gelistet, aber keines ist bisher
            implementiert. Es gibt in {CURRENT_VERSION} keine
            „wahre Route“ und kein wahres Ende: Harlequins eigenes Ende ist vom Entwickler als
            GEPLANT gelistet (eines von {ENDINGS_PLANNED} geplanten Enden:
            {" "}{PLANNED_ENDINGS_LIST.join(", ")}), und keines davon ist im aktuellen
            Build implementiert. Das einzige existierende Ende ist «Missing», ein schlechtes Ende von Tag 1.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Übersicht</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin wird am Tag 1 als Pierrots Rivale vorgestellt. {HARLEQUIN_DESCRIPTION}
                {" "}Die Columbina-Legende des Tages 2 wirft Licht auf den Hintergrund seines Konflikts mit
                Pierrot. Hinweis: «Missing» ist ein Ende von Tag 1 — es ist im Enden-Register mit
                Harlequins Route verknüpft, wird aber bereits an der Eröffnungs-Konfrontation von Tag 1
                ausgelöst, noch vor jeder Routen-Aufteilung.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Was wir wissen (verifiziert)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin ist einer der beiden Hauptcharaktere, eingeführt am Tag 1 ({HARLEQUIN_ARCHETYPE})</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>«Missing» ist das {ENDINGS_CONFIRMED} bestätigte Ende — ein schlechtes Ende von Tag 1, das im Enden-Register mit Harlequins Route verknüpft ist</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>«Missing» wird durch die Option «Do nothing» (nichts tun) an der Eröffnungs-Konfrontation von Tag 1 ausgelöst (offizieller Devlog + zwei unabhängige Walkthroughs)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Die offizielle itch.io-Seite listet {ENDINGS_PLANNED} geplante Enden — darunter Harlequins Ende —; keines ist in {CURRENT_VERSION} implementiert</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Die Columbina-Legende des Tages 2 offenbart den Hintergrund seines Konflikts mit Pierrot</span>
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
                    Ende, das im aktuellen Build implementiert ist ({ENDINGS_CONFIRMED} von{" "}
                    {ENDINGS_CONFIRMED + ENDINGS_PLANNED} insgesamt geplanten).
                  </p>
                  <p>
                    <strong>Typ:</strong> Schlechtes Ende, Tag 1.
                  </p>
                  <p>
                    <strong>So erhält man es:</strong> Wähle «Do nothing» (nichts tun) an der
                    Eröffnungs-Konfrontation von Tag 1. Das Ende spielt im Zirkus; Doctor, Jester
                    und Ticket Taker erscheinen darin — bestätigt durch den Devlog der Entwicklerin
                    vor Tag 2, «Almost there!», bestätigt durch zwei unabhängige Fan-Walkthroughs.
                  </p>
                  <p>
                    <strong>Quellen:</strong> Offizielle itch.io-Seite („1 bad ending“) ·
                    Devlog «Almost there!» (Nov. 2025) · unabhängige Tag-1-Walkthroughs.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Community-Berichte (unverifiziert)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Die folgenden Details stammen von Community-Mitgliedern (◐ COMMUNITY-BERICHT),
                  wurden aber nicht gegen offizielle Quellen oder den aktuellen Build verifiziert.
                  Betrachte sie als Hinweise, nicht als Fakten:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ Spieler berichten von aggressiven und komödiantischen Dialogoptionen in Harlequins Szenen</li>
                  <li>◐ Einige Spieler beschreiben ein Wahlsystem „Komödie vs. Aggression“ — keine offizielle Quelle bestätigt diese Mechanik</li>
                  <li>◐ Tag-2-Zelt-Szenen mit Harlequin werden in Community-Playthroughs beschrieben</li>
                  <li>◐ Ob Harlequins GEPLANTES Ende im aktuellen Build bereits Auslöser-Daten enthält, ist unbekannt</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Tipps</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Speichere vor der Eröffnungs-Konfrontation von Tag 1 — «Do nothing» dort führt zum schlechten Ende «Missing»</li>
                  <li>• Tag 1 und Tag 2 sind veröffentlicht; Tag 3 (und alle geplanten Enden, darunter Harlequins) sind noch nicht erschienen — kein Guide kann sie in {CURRENT_VERSION} freischalten</li>
                  <li>• Um «Missing» im ersten Durchlauf zu vermeiden, reagiere auf die Konfrontation, statt nichts zu tun</li>
                  <li>• Community-Bericht: Speichere vor wichtigen Harlequin-Dialogwahlen, falls Szenen-Varianten später relevant sind — unbestätigt</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Quellen</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Offizielle itch.io-Seite (Garula) — „1 bad ending“, 4 geplante Enden</p>
                <p>• Devlog «Almost there!» (Nov. 2025) — «Missing» existierte vor Tag 2; Doctor/Jester/Ticket Taker erscheinen darin</p>
                <p>• Zwei unabhängige Fan-Walkthroughs — Bestätigung des Auslösers «Do nothing»</p>
                <p>• Zuletzt geprüft: {LAST_VERIFIED_LABEL}</p>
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
