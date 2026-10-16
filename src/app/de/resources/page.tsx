import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Ressourcen — Einbettbare Grafiken, teilbare Guides & Links | Deutsch",
  description:
    "Kostenlos einbettbare Ressourcen für The Freak Circus Content-Ersteller: Enden-Grafiken, Charakter-Guides, Tierlisten und Social-Media-Karten. Link zum Archiv.",
  keywords: [
    "The Freak Circus Ressourcen",
    "The Freak Circus embed",
    "The Freak Circus Grafik",
    "The Freak Circus Tierliste",
    "The Freak Circus Infografik",
    "Visual Novel Ressourcen",
    "einbettbarer Guide",
  ],
  openGraph: {
    title: "The Freak Circus Ressourcen — Kostenlos einbettbare Inhalte",
    description:
      "Kostenlos einbettbare Ressourcen für Content-Ersteller: Enden-Grafiken, Charakter-Guides und Social-Media-Karten.",
    type: "website",
    url: "https://freak-circus.com/de/resources",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/de/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Ressourcen — Kostenlos einbettbare Inhalte | Freak Circus Hub",
    description:
      "Enden-Grafiken, Charakter-Guides und Social-Media-Karten. Link zum Archiv.",
  },
};

const endingsStatusDe = `Der aktuelle Build hat ${ENDINGS_CONFIRMED} bestätigtes Ende («Missing»). Die Entwicklerin hat ${ENDINGS_PLANNED} geplante Enden auf itch.io gelistet, aber noch keines ist implementiert.`;

const embeddableCharts = [
  {
    title: "Übersicht über alle Enden",
    description: `Verifizierte Enden-Informationen zu The Freak Circus. ${ENDINGS_CONFIRMED} bestätigtes Ende (Missing) plus ${ENDINGS_PLANNED} von der Entwicklerin gelistete geplante Enden.`,
    url: "https://freak-circus.com/endings",
    pageHref: "/de/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Endings Guide\">Freak Circus Endings Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["Enden", "Guide", "✓ BESTÄTIGT"],
  },
  {
    title: "Charakter-Routen-Karte",
    description: "Interaktive Karte der Charakterbeziehungen mit allen Routen, Abhängigkeiten und versteckten Verbindungen.",
    url: "https://freak-circus.com/characters",
    pageHref: "/de/characters",
    embedCode: `<a href=\"https://freak-circus.com/characters\" title=\"Freak Circus Character Guide\">Freak Circus Characters</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["Charaktere", "Routen", "Karte"],
  },
  {
    title: "Tierliste der Enden-Schwierigkeit",
    description: "Enden-Informationen mit Verifizierungsstatus. Nur 'Missing' ist bestätigt — geplante Enden sind klar gekennzeichnet.",
    url: "https://freak-circus.com/endings",
    pageHref: "/de/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Ending Guide\">Ending Verification Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["Enden", "Verifizierung", "Guide"],
  },
  {
    title: "Speicherpunkte-Guide",
    description: "Wichtige Speicherorte für alle Routen, mit Erklärungen zu versteckten Zählern.",
    url: "https://freak-circus.com/walkthroughs/save-guide",
    pageHref: "/de/guides/save-resume",
    embedCode: `<a href=\"https://freak-circus.com/walkthroughs/save-guide\" title=\"Freak Circus Save Guide\">Save Points Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["Speichern", "Guide", "✓ BESTÄTIGT"],
  },
];

const socialCards = [
  {
    platform: "Reddit",
    title: "Die Enden von The Freak Circus — was wirklich bestätigt ist vs. geplant",
    body: `Ich verfolge die Enden-Situation in The Freak Circus. ${endingsStatusDe}\n\nVerifizierter Guide: https://freak-circus.com/endings\n\nDies ist ein von Fans gepflegtes Archiv, nicht mit der Entwicklerin verbunden. Korrekturen willkommen!`,
    subreddit: "r/visualnovels",
  },
  {
    platform: "Reddit",
    title: "Beobachtet The Freak Circus deine Durchläufe? Beobachtungen der Community",
    body: "Einige Spieler berichten, dass sich Dialoge nach wiederholten Durchläufen in The Freak Circus zu ändern scheinen. Ob das beabsichtigtes Design oder die Wahrnehmung der Spieler ist, wird diskutiert.\n\nBeobachtungen der Community: https://freak-circus.com/theories/pierrot-remembers-routes\n\nHat das noch jemand bemerkt? Das Spiel ist kostenlos auf itch.io.",
    subreddit: "r/horrorgaming",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus — Community-Analyse von Pierrots Verhalten über Durchläufe hinweg",
    body: "Ich dokumentiere Pierrots Dialoge über mehrere Durchläufe hinweg. Einige Spieler berichten von Änderungen, die auf frühere Durchläufe verweisen, aber das wurde nicht unabhängig verifiziert.\n\nCommunity-Analyse: https://freak-circus.com/theories/pierrot-remembers-routes\n\nDas Spiel ist kostenlos auf itch.io, wenn du es selbst prüfen willst.",
    subreddit: "r/visualnovels",
  },
  {
    platform: "Tumblr",
    title: "Die Enden von The Freak Circus — verifizierter Guide mit Bestätigtem und Geplantem",
    body: `Für alle, die neugierig auf die Enden von The Freak Circus sind:\n\n✅ 1 bestätigtes Ende ('Missing' — schlechtes Ende)\n📋 4 von der Entwicklerin gelistete geplante Enden (noch nicht im Spiel)\n⚠️ Das Spiel ist noch in ${CURRENT_VERSION}\n\nVerifizierter Guide: https://freak-circus.com/endings\nCharakter-Guides: https://freak-circus.com/characters\n\n#freakcircus #the-freak-circus #visualnovel #horrorgame #indiegame`,
    tags: ["freakcircus", "visualnovel", "horrorgame"],
  },
  {
    platform: "Tumblr",
    title: "Charakteranalyse: Pierrot — warum er der komplexeste Horror-VN-Protagonist ist",
    body: "Pierrot in The Freak Circus ist nicht nur ein trauriger Clown — er ist ein Charakter, der deine Entscheidungen über Durchläufe hinweg zu ERINNERN scheint. Die Community hat dokumentiert, dass sich Dialoge ändern, die auf frühere Durchläufe verweisen.\n\nVollständige Analyse: https://freak-circus.com/characters/pierrot\n\nDie Metanarrative dieses Spiels ist wirklich beunruhigend. Es ist kostenlos auf itch.io spielbar.\n\n#freakcircus #pierrot #visualnovel #horrorgame #characteranalysis",
    tags: ["freakcircus", "pierrot", "characteranalysis"],
  },
];

const quickLinks = [
  { label: "Enden-Guide", href: "/de/endings", description: `${ENDINGS_CONFIRMED} bestätigt + ${ENDINGS_PLANNED} geplant` },
  { label: "Charakter-Guides", href: "/de/characters", description: "Routen-Walkthroughs für jeden Charakter" },
  { label: "Walkthroughs", href: "/de/walkthroughs", description: "Tag-für-Tag-Guides für alle Routen" },
  { label: "Lore-Archiv", href: "/de/lore", description: "Chronologie, Symbole und versteckte Bedeutungen" },
  { label: "Community-Theorien", href: "/de/theories", description: "Ermittlungen und Analysen von Fans" },
  { label: "Speicher-Guide", href: "/de/guides/save-resume", description: "Wichtige Speicherorte und versteckte Zähler" },
];

export default function DeResourcesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            EINBETTEN · TEILEN · LINKEN
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            RESSOURCEN ZUM VERLINKEN UND TEILEN
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Kostenlos einbettbare Inhalte für Content-Ersteller, Wiki-Editoren und
            Community-Mitglieder. Verlinke zurück zum Archiv und hilf Spielern, die
            Informationen zu finden, die sie brauchen.
          </p>
        </div>
      </section>

      {/* Einbettbare Grafiken und Guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12 border-t border-dark-border">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Einbettbare Grafiken und Guides</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl leading-relaxed">
          Kopiere das HTML-Snippet, um diese Ressourcen in dein Wiki, deinen Blog oder deinen
          Foren-Post einzubetten. Die Snippets unten haben englischen Ankertext, damit die Links
          auf Drittseiten funktionieren; wir bitten nur um einen Rücklink zu Freak Circus Hub.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {embeddableCharts.map((chart) => (
            <div key={chart.title} className="border border-dark-border bg-void-black p-6">
              <h3 className="font-archive text-lg mb-2">{chart.title}</h3>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{chart.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {chart.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-label text-[0.55rem] tracking-widest px-2 py-1 border border-dark-border text-faint-paper"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="border border-dark-border p-3 mb-4">
                <code className="font-label text-[0.6rem] text-faint-paper break-all">{chart.embedCode}</code>
              </div>
              <Link href={chart.pageHref} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
                SEITE ANSEHEN →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Fertige Posts */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12 border-t border-dark-border">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Fertige Posts</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl leading-relaxed">
          Fertig geschriebene Posts für Reddit, Tumblr und andere Plattformen. Kopieren,
          anpassen und veröffentlichen — füge einfach deine eigene Erfahrung hinzu.
        </p>
        <div className="space-y-6">
          {socialCards.map((card) => (
            <div key={card.title} className="border border-dark-border bg-void-black p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-label text-[0.55rem] tracking-widest px-3 py-1 bg-circus-red text-void-black">
                  {card.platform}
                </span>
                {card.subreddit && (
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper">{card.subreddit}</span>
                )}
              </div>
              <h3 className="font-archive text-lg mb-3">{card.title}</h3>
              <div className="border border-dark-border p-4 mb-4">
                <pre className="text-sm text-faint-paper whitespace-pre-wrap font-sans">{card.body}</pre>
              </div>
              {card.tags && (
                <div className="flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-circus-red">#{tag}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Verzeichnis mit Schnell-Links */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12 border-t border-dark-border">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Verzeichnis mit Schnell-Links</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border border-dark-border bg-void-black p-4 hover:border-circus-red/60 transition-colors group"
            >
              <div className="font-label text-[0.55rem] tracking-widest text-circus-red mb-1">DIREKTLINK</div>
              <div className="font-archive text-base group-hover:text-circus-red transition-colors">
                {link.label}
              </div>
              <div className="text-faint-paper text-sm mt-1">{link.description}</div>
              <div className="font-label text-[0.55rem] tracking-widest text-faint-paper mt-2 break-all">
                freak-circus.com{link.href}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Geprüft am 13. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← ZURÜCK ZU /DE/
            </Link>
            <Link href="/resources" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
