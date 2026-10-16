import { Metadata } from "next";
import Link from "next/link";
import { CURRENT_VERSION, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Beteiligen Sie sich am Freak Circus Hub | Theorien, Guides und Korrekturen der Community",
  description:
    "Helfen Sie mit, das Archiv von The Freak Circus zu erweitern. Reichen Sie Theorien ein, korrigieren Sie Guides, teilen Sie versteckte Funde oder tragen Sie Walkthroughs bei. Die Community hält den Zirkus am Leben.",
  keywords: [
    "The Freak Circus mitwirken",
    "The Freak Circus Community",
    "Theorie einreichen",
    "Fan-Theorien",
    "The Freak Circus Wiki",
    "The Freak Circus Korrekturen",
    "Community-Guide",
  ],
  openGraph: {
    title: "Beteiligen Sie sich am Freak Circus Hub",
    description:
      "Reichen Sie Theorien ein, korrigieren Sie Guides, teilen Sie versteckte Funde. Die Community hält den Zirkus am Leben.",
    type: "website",
    url: "https://freak-circus.com/de/contribute",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/de/contribute",
  },
};

const contributionTypes = [
  {
    icon: "🧩",
    title: "Reichen Sie eine Theorie ein",
    description:
      "Haben Sie eine Theorie zum Lore des Zirkus, zu Verbindungen zwischen Charakteren oder versteckten Bedeutungen? Wir veröffentlichen gut recherchierte Fan-Theorien mit vollständigem Credit.",
    examples: [
      "Columbinas Verbindung zum Ersten Zirkusbrand",
      "Die Theorie zur wahren Identität von The Doctor",
      "Warum Pierrot sich zwischen den Zyklen erinnert",
    ],
    link: "/de/theories",
  },
  {
    icon: "📝",
    title: "Korrigieren Sie einen Guide",
    description:
      "Haben Sie einen Fehler in unseren Walkthroughs, Endbedingungen oder Charakteranalysen gefunden? Helfen Sie uns, das Archiv präzise zu halten.",
    examples: [
      "Falsche Dialogoption in der Liste",
      "Aktualisierte Freischaltbedingung für ein Ende",
      "Fehlender versteckter Auslöser",
    ],
    link: "/de/walkthroughs",
  },
  {
    icon: "🔍",
    title: "Teilen Sie eine Entdeckung",
    description:
      "Haben Sie etwas Verstecktes in den Spieldateien gefunden, ein neues Geheimnis oder eine undokumentierte Interaktion? Wir prüfen und fügen es mit Credit hinzu.",
    examples: [
      "Neuer versteckter Dialog in der aktuellen Version",
      "Unbenutzter Sprite in den Spieldateien gefunden",
      "Neue Endbedingung entdeckt",
    ],
    link: "/de/lore",
  },
  {
    icon: "📖",
    title: "Schreiben Sie einen Walkthrough",
    description:
      "Kennen Sie eine bestimmte Route im Detail? Tragen Sie einen tagesweisen Walkthrough für Charakterrouten bei, die wir noch nicht abdecken.",
    examples: [
      "Dokumentation der Legende von Columbina",
      "Guide zu The Doctors versteckten Archiven",
      "Spekulation zur Route von Ticket Taker",
    ],
    link: "/de/walkthroughs",
  },
];

const communityStats = [
  { label: "Community-Theorien", value: "25+" },
  { label: "End-Varianten", value: "14" },
  { label: "Charakter-Routen", value: "8+" },
  { label: "Versteckte Geheimnisse", value: "40+" },
];

export default function DeContributePage() {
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
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">EINREICHEN</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">PRÜFEN</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">CREDIT</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Der Zirkus braucht Sie
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Der Freak Circus Hub wird von der Community getragen. Jede Theorie, Korrektur und Entdeckung stammt aus der Community. Reichen Sie Ihre Funde ein und werden Sie im Archiv genannt.
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {communityStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[Creepster] text-2xl text-primary">{stat.value}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Types */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Mitwirken</h2>
          <p className="text-on-surface-variant text-sm mb-10 max-w-2xl">
            Wählen Sie Ihren Beitragstyp. Alle Einreichungen werden geprüft und mit Credit versehen.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contributionTypes.map((type) => (
              <div key={type.title} className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <div>
                    <h3 className="font-[Epilogue] text-xl font-bold text-foreground">{type.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{type.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">BEISPIELE</div>
                  <ul className="space-y-1">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-on-surface-variant text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">›</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={type.link} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  VERWANDTE SEITEN ANSEHEN →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Guidelines */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Einreichungsrichtlinien</h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Erforderliche Evidenz</h3>
              <p className="text-on-surface-variant text-sm">
                Alle Einreichungen müssen Evidenz enthalten: Screenshots, Spieldatei-Daten, Video-Zeitstempel oder reproduzierbare Schritte. Unbestätigte Behauptungen werden als &quot;Unter Ermittlung&quot; markiert, mit vollständigem Credit für die Entdecker.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Credit und Namensnennung</h3>
              <p className="text-on-surface-variant text-sm">
                Mitwirkende werden mit Namen (oder Spitznamen) auf der entsprechenden Seite genannt. Wichtige Entdeckungen werden in unserem Community-Fundbereich hervorgehoben. Sie behalten das volle Eigentum an Ihren Entdeckungen.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Keine Spoiler ohne Warnung</h3>
              <p className="text-on-surface-variant text-sm">
                Alle Details zu Enden, geheimen Bedingungen und Handlungsenthüllungen müssen mit einer Spoiler-Warnung versehen sein. Wir schützen Erstspieler, während wir alles für Completisten dokumentieren.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Spielversion</h3>
              <p className="text-on-surface-variant text-sm">
                Geben Sie bei Entdeckungsberichten immer die Spielversion an. Inhalte können sich zwischen Updates ändern. Bekannte aktuelle Version: {CURRENT_VERSION} (zuletzt geprüft am {LAST_VERIFIED_LABEL}).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Bereit einzureichen?</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">
            Reichen Sie Ihre Entdeckung, Theorie oder Korrektur an unser Team ein. Wir prüfen jede Einreichung innerhalb von 48 Stunden.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@freak-circus.com?subject=Community Submission: [Your Topic]"
              className="px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors border-2 border-primary shadow-[4px_4px_0px_#000]"
            >
              Senden Sie Ihren Vorschlag per E-Mail
            </a>
            <Link
              href="/de/faq"
              className="px-8 py-4 border border-outline/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-[JetBrains_Mono] text-sm uppercase"
            >
              FAQ lesen
            </Link>
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Werden Sie Teil der Community</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Reddit</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Diskutieren Sie in r/visualnovels und r/horrorgaming. Teilen Sie Ihre Theorien und Entdeckungen mit der Community.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">r/visualnovels · r/horrorgaming</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tumblr</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Folgen Sie #freakcircus und #the-freak-circus für Fan-Art, Theorien und Community-Inhalte.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">#freakcircus · #visualnovel</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">YouTube</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Sehen Sie sich Gameplays, Theorie-Videos und End-Compilations an. Erstellen Sie eigene und verlinken Sie zurück zum Archiv.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">Let&apos;s Plays · Theorie-Videos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {DE_FOOTER_NOTE} Geprüft am 13. Oktober 2026.
            </p>
            <div className="flex gap-5 font-[JetBrains_Mono] text-xs tracking-widest">
              <Link href="/de/" className="text-primary hover:underline">
                ← ZURÜCK ZU /DE/
              </Link>
              <Link href="/contribute" className="text-on-surface-variant hover:text-primary">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
