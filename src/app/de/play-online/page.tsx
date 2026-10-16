import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import QuickPeek from "@/components/QuickPeek";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  LAST_VERIFIED_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Wo du The Freak Circus spielst — Offizielle Quelle auf itch.io | Freak Circus Hub",
  description:
    "Spiele The Freak Circus über die offizielle Quelle auf itch.io. Aktueller Build, Plattform, Inhaltsstatus, Sicherheitshinweise und Einstiegsleitfaden mit Spoiler-Vorsicht.",
  keywords: [
    "The Freak Circus",
    "online spielen",
    "offizielle Quelle",
    "itch.io",
    "Horror-Visual-Novel",
    "Browser-Spiel",
  ],
  openGraph: {
    title: "Wo du The Freak Circus spielst — Offizielle Quelle auf itch.io",
    description:
      "Aktueller Build, Plattform, Inhaltsstatus, Sicherheitshinweise und Einstiegsleitfaden für The Freak Circus.",
    type: "website",
    url: "https://freak-circus.com/de/play-online",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wo du The Freak Circus spielst — Offizielle Quelle auf itch.io",
    description: "Aktueller Build, Plattform, Inhaltsstatus und Sicherheitshinweise.",
  },
  alternates: {
    canonical: "https://freak-circus.com/de/play-online",
  },
};

export default function DePlayOnline() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[60vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Zuletzt geprüft: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            Spiele The Freak Circus Online
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Erlebe die offizielle Demo direkt in deinem Browser. Kein Download. Eingestuft als 18+ wegen psychologischem Horror und verstörendem erzählerischem Inhalt.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ITCH_IO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
            >
              Offizielle Demo spielen →
            </a>
            <Link
              href="/de/download"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Spiel herunterladen
            </Link>
            <Link
              href="/android-installation"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Android-Installation (EN)
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Über das Spiel
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            The Freak Circus ist eine Horror-Visual-Novel 18+, die mehr verbirgt, als sie zeigt. Der aktuell veröffentlichte Inhalt umfasst {RELEASED_DAYS.join(" und ")}; Tag 3 ist geplant. Das Spiel nutzt auswahlbasierte Szenen, und Berichte aus der Community deuten auf ein gewisses bewusstes Replay-Verhalten hin — die konkreten technischen Mechaniken wurden jedoch noch nicht verifiziert.
          </p>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            Der aktuelle Build ist mit 18+ eingestuft wegen reifer Themen, darunter psychologischer Horror und verstörender erzählerischer Inhalt. Die Routenstruktur wird noch dokumentiert; behandle konkrete Aussagen über abgeschlossene Routen als Community-Berichte, sofern sie nicht auf der entsprechenden Guide-Seite bestätigt sind.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Kostenlos</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Preis</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">{PLAYTIME_VALUE}</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Demo-Spielzeit (Community)</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Browser</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Plattform</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">18+</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Einstufung</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            So spielst du
          </h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                1. Wähle deine Route
              </h3>
              <p className="text-on-surface-variant text-sm">
                Beginne mit Pierrots Route — sie ist für neue Spieler am zugänglichsten und führt in die zentralen Mechaniken ein, darunter das Dialog-Auswahlsystem und die Comfort/Confess-Dynamik (Trost/Geständnis). Die Demo enthält außerdem eingeschränkten Zugang zu Harlequins Route.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                2. Triff Dialog-Entscheidungen
              </h3>
              <p className="text-on-surface-variant text-sm">
                Das Spiel bietet Dialog-Entscheidungen, die die Beziehungen zwischen Charakteren und die Routen-Ausgänge beeinflussen. Manche Optionen erscheinen erst nach mehreren Durchläufen. Das Spiel scheint den Spielfortschritt zu speichern, doch die konkreten technischen Details wurden nicht unabhängig verifiziert.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                3. Entdecke versteckte Inhalte
              </h3>
              <p className="text-on-surface-variant text-sm">
                The Freak Circus belohnt wiederholtes Spielen. Berichte aus der Community deuten darauf hin, dass Charaktere auf frühere Entscheidungen Bezug nehmen können. Die Demo enthält den Inhalt von Tag 1 und Tag 2 mit {ENDINGS_CONFIRMED} bestätigtem Ende.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Steuerung
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Tastatur
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Text vorwärts</span>
                  <span className="font-[JetBrains_Mono] text-primary">Space / Enter</span>
                </div>
                <div className="flex justify-between">
                  <span>Entscheidung treffen</span>
                  <span className="font-[JetBrains_Mono] text-primary">1 / 2 / 3 / 4</span>
                </div>
                <div className="flex justify-between">
                  <span>Auto-Modus</span>
                  <span className="font-[JetBrains_Mono] text-primary">A</span>
                </div>
                <div className="flex justify-between">
                  <span>Vorspul-Modus</span>
                  <span className="font-[JetBrains_Mono] text-primary">Strg</span>
                </div>
                <div className="flex justify-between">
                  <span>Speichern / Laden</span>
                  <span className="font-[JetBrains_Mono] text-primary">S / L</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Maus / Touch
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Text vorwärts</span>
                  <span className="font-[JetBrains_Mono] text-primary">Klick / Tippen</span>
                </div>
                <div className="flex justify-between">
                  <span>Entscheidung treffen</span>
                  <span className="font-[JetBrains_Mono] text-primary">Option anklicken</span>
                </div>
                <div className="flex justify-between">
                  <span>Menü öffnen</span>
                  <span className="font-[JetBrains_Mono] text-primary">Rechtsklick</span>
                </div>
                <div className="flex justify-between">
                  <span>Verlauf scrollen</span>
                  <span className="font-[JetBrains_Mono] text-primary">Mausrad</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Demo-Spielzeit
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            Spieler aus der Community berichten von etwa {PLAYTIME_VALUE} für {RELEASED_DAYS.join(" und ")} zusammen. Der aktuelle Build hat {ENDINGS_CONFIRMED} bestätigtes Ende (&quot;Missing&quot;). Die Entwicklerin hat {ENDINGS_PLANNED} geplante Enden gelistet, doch diese wurden noch nicht implementiert.
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">DEMO-INHALT</div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• Inhalt von Tag 1 und Tag 2</li>
              <li>• Routen von Pierrot und Harlequin</li>
              <li>• {ENDINGS_CONFIRMED} bestätigtes Ende (&quot;Missing&quot;)</li>
              <li>• Legende von Columbina (Hintergrundgeschichte, nicht spielbar)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Spielen oder herunterladen
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Wähle, wie du die Demo erleben möchtest. Die Browser-Version funktioniert sofort, während die Download-Version Offline-Spiel auf PC, Mac, Linux und Android erlaubt. Beide sind nur über den offiziellen itch.io-Kanal erhältlich: Es gibt keine Drittanbieter-Mirrors, und jede Seite, die eine „Vollversion" oder eine APK von Dritten anbietet, kann veraltete, modifizierte Builds oder Malware enthalten.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Im Browser spielen
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Kein Download. Dein Fortschritt wird automatisch im Browser gespeichert.
              </p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline"
              >
                Online spielen →
              </a>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Download
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Hol dir die Demo für Windows, macOS oder Linux auf der offiziellen itch.io-Seite.
              </p>
              <Link href="/de/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Download-Leitfaden →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Android
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Installiere die APK auf Android. Enthält Schritt-für-Schritt-Einrichtung und bekannte Probleme.
              </p>
              <Link href="/android-installation" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Auf Android installieren (EN) →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Verwandte Guides
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Nachdem du die Demo gespielt hast, erkunde diese Guides, um versteckte Inhalte zu entdecken und dich auf die vollständige Erfahrung vorzubereiten.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Enden
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Alle bestätigten Enden mit Freischaltbedingungen. Die Demo enthält Vorschauen von Enden, die in der Vollversion vollständig freigeschaltet werden.
              </p>
              <Link href="/de/endings" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Enden ansehen →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Charaktere
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Lerne die 5 Hauptfiguren kennen: Pierrot, Harlequin, The Doctor, Jester und Ticket Taker. Columbina ist eine verstorbene Figur in der Hintergrundgeschichte.
              </p>
              <Link href="/de/characters" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Charaktere erkunden →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Walkthroughs
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Schritt-für-Schritt-Routenleitfäden für jeden Charakter. Perfekte-Ausrichtung-Guides, Fundorte versteckter Trigger und Auswahl-Mapping.
              </p>
              <Link href="/de/walkthroughs" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Walkthroughs ansehen →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Bereit, in den Zirkus einzutreten?
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Die Demo ist kostenlos und läuft direkt in deinem Browser. Kein Konto erforderlich. Dein Fortschritt wird automatisch gespeichert. Spiele nur über den offiziellen itch.io-Kanal.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Offizielle Demo spielen →
          </a>
        </div>
      </section>

      <section className="bg-surface py-10 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 bg-surface-container p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Überarbeitet am 13. Oktober 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/de/" className="text-primary hover:opacity-80">
              ← ZURÜCK ZUR STARTSEITE AUF DEUTSCH /DE/
            </Link>
            <Link href="/play-online" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <QuickPeek theme="surface" />

      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
