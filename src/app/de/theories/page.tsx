import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  DEVELOPER,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--circus-red)";

export const metadata: Metadata = {
  title: "Theorien zu The Freak Circus — Chronologie- & Hidden-Lore-Analyse | Deutsch",
  description:
    "Vollständiger Leitfaden zu Theorien über The Freak Circus. Entdecken Sie die Pierrot-Schleifen-Theorie, die Doctor-Bewusstseins-Theorie, Zeitlinien-Korruption, verstecktes Lore, Gedächtnis-Glitches und Community-Ermittlungen. Alle Fan-Theorien erklärt mit Evidenz und Analyse.",
  keywords: [
    "The Freak Circus Theorien",
    "The Freak Circus Lore",
    "The Freak Circus Chronologie",
    "The Freak Circus verborgene Bedeutung",
    "Pierrot-Theorie",
    "Doctor-Theorie",
    "Zeitlinien-Korruption",
    "Gedächtnis-Glitch",
    "verstecktes Lore",
    "Fan-Theorien",
    "Schleifen-Theorie",
    "Replay-Anomalie",
  ],
  alternates: { canonical: "https://freak-circus.com/de/theories" },
  openGraph: {
    title: "Theorien zu The Freak Circus — Chronologie- & Hidden-Lore-Analyse",
    description:
      "Vollständiger Leitfaden zu Theorien über The Freak Circus. Pierrot-Schleifen-Theorie, Doctor-Bewusstsein, Zeitlinien-Korruption, verstecktes Lore und Community-Ermittlungen.",
    type: "website",
    url: "https://freak-circus.com/de/theories",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Theorien zu The Freak Circus — Lore- & Fan-Theorien-Leitfaden | Freak Circus Hub",
    description:
      "Vollständiger Leitfaden zu Theorien über The Freak Circus. Alle Fan-Theorien erklärt mit Evidenz und Analyse.",
  },
};

const heroStats = [
  { label: "COMMUNITY-THEORIEN", value: "6" },
  { label: "TEILWEISE BESTÄTIGT", value: "1" },
  { label: "VOM ENTWICKLER BESTÄTIGT", value: "0" },
];

const evidenceWall = [
  { id: "T_04", title: "Pierrots Schleife", href: "#theorien" },
  { id: "T_11", title: "Weiß Doctor?", href: "#theorien" },
  { id: "T_07", title: "Gedächtnis-Glitch", href: "#theorien" },
  { id: "T_15", title: "Leitfaden für alle Enden", href: "/de/walkthroughs/all-endings-guide" },
  { id: "T_22", title: "Maskentheorie", href: "#theorien" },
  { id: "T_??", title: "Korrupt", href: "#theorien" },
];

const theories = [
  {
    id: "T_01",
    title: "Pierrot und Harlequin sind Spiegelbilder",
    status: "🧠 THEORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Pierrot / Harlequin",
    desc: "Einige Fans spekulieren, dass Pierrot und Harlequin zwei Seiten derselben Persönlichkeit repräsentieren: Eine verinnerlicht den Schmerz, die andere äußert ihn. Die Legende von Columbina in Tag 2 stützt das in gewissem Umfang, bleibt aber unverifizierte Spekulation.",
    tags: ["Charaktertheorie", "Unbestätigt"],
  },
  {
    id: "T_02",
    title: "Der Zirkus ist eine Schleife",
    status: "🧠 THEORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Alle",
    desc: "Einige Spieler glauben, dass die Struktur des Spiels (Tag 1 → Tag 2 → Enden → Neustart) eine narrative Schleife nahelegt. Unklar ist, ob es eine Spielmechanik oder ein Phänomen innerhalb des Universums ist. Keine offizielle Quelle hat das bestätigt oder dementiert.",
    tags: ["Meta-Theorie", "Unbestätigt"],
  },
  {
    id: "T_03",
    title: "Columbinas Tod treibt alles voran",
    status: "◐ TEILWEISE BESTÄTIGT",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    character: "Columbina",
    desc: "Es ist bestätigt, dass die Legende von Columbina in Tag 2 existiert und die Rivalität zwischen Pierrot und Harlequin erklärt. Die konkreten Details ihres Todes und ihre narrative Bedeutung über die Rivalität hinaus wurden jedoch nicht unabhängig verifiziert.",
    tags: ["Lore-Theorie", "Teilweise bestätigt"],
  },
  {
    id: "T_04",
    title: "Doctor weiß mehr, als er zeigt",
    status: "🧠 THEORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Doctor",
    desc: "Community-Mitglieder spekulieren, dass Doctor ein Meta-Bewusstsein der Spielereignisse hat. Das stützt sich auf seine Beobachterrolle im Tag-2-Inhalt. Kein konkreter Dialog und kein Spieldatum hat Fourth-Wall-Verhalten verifiziert.",
    tags: ["Charaktertheorie", "Unbestätigt"],
  },
  {
    id: "T_05",
    title: "Die 4 geplanten Enden bilden ein Muster (unbestätigte Spekulation)",
    status: "🧠 THEORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Alle",
    desc: `Mit ${ENDINGS_PLANNED} vom Entwickler gelisteten geplanten Enden (noch nicht im Spiel) spekulieren einige Fans, dass sie unterschiedliche thematische Antworten auf den Zirkus darstellen könnten (Akzeptanz, Ablehnung, Transzendenz). Reine Spekulation: Keine offizielle Quelle hat Enden benannt oder beschrieben.`,
    tags: ["Endentheorie", "Unbestätigt"],
  },
  {
    id: "T_06",
    title: "Tag 3 wird die Wahrheit offenbaren",
    status: "🧠 THEORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Alle",
    desc: "Tag 3 ist als geplant bestätigt, aber nicht veröffentlicht. Einige Fans erwarten, dass er die unbeantworteten Fragen aus Tag 1 und 2 auflöst. Die Entwicklerin hat erklärt, dass das Skript fertig ist und die Programmierung läuft. Konkrete Inhaltsdetails wurden nicht offiziell enthüllt.",
    tags: ["Zukünftiger Inhalt", "Unbestätigt"],
  },
];

const relatedEndings = [
  { name: "«Missing» (Böseende)", status: "BESTÄTIGT", statusClass: "text-status-confirmed" },
  { name: "Pierrot-Ende", status: "GEPLANT", statusClass: "text-amber-400" },
  { name: "Harlequin-Ende", status: "GEPLANT", statusClass: "text-amber-400" },
  { name: "Protagonisten-Ende", status: "GEPLANT", statusClass: "text-amber-400" },
  { name: "Alle zusammen", status: "GEPLANT", statusClass: "text-amber-400" },
];

const relatedFiles = [
  { label: "Columbina (DE)", href: "/de/characters/columbina" },
  { label: "Alle Charaktere (DE)", href: "/de/characters" },
  { label: "Alle Enden (DE)", href: "/de/endings" },
  { label: "Walkthroughs (DE)", href: "/de/walkthroughs" },
  { label: "Pierrot erinnert sich an Routen (EN)", href: "/theories/pierrot-remembers-routes" },
  { label: "Lore (EN)", href: "/lore" },
];

const faqData = [
  {
    question: "Hat die Entwicklerin eine Theorie bestätigt?",
    answer: `Nein. Die Entwicklerin hat keine Community-Theorie direkt bestätigt oder dementiert. Das Spiel befindet sich in aktiver Entwicklung (${CURRENT_VERSION}) mit Tag 3 als geplant, aber nicht veröffentlicht.`,
  },
  {
    question: "Erinnert sich Pierrot an frühere Spiele?",
    answer:
      "Das ist eine unverifizierte Community-Theorie. Einige Spieler berichten, dass Pierrots Dialog nach mehreren Durchläufen variiert, doch kein versteckter Zähler und keine Gedächtnismechanik wurde unabhängig verifiziert. Behauptungen über konkrete Save-Datei-Offsets sind nicht bestätigt.",
  },
  {
    question: "Was ist die Legende von Columbina?",
    answer:
      "Es ist bestätigt, dass die Legende von Columbina in Tag 2 erscheint. Sie erklärt die Geschichte hinter der Rivalität zwischen Pierrot und Harlequin. Columbina ist eine verstorbene Figur, von Harlequin ermordet. Verifiziert durch YouTube-Playthroughs.",
  },
  {
    question: "Wird Tag 3 die offenen Fragen beantworten?",
    answer:
      "Tag 3 ist als geplant bestätigt, aber noch nicht veröffentlicht. Die Entwicklerin erklärte, das Skript sei fertig und die Programmierung laufe. Konkrete Inhaltsdetails wurden nicht offiziell enthüllt. Unbekannt ist, ob er die offenen Fragen der Community auflösen wird.",
  },
  {
    question: "Wie viele Enden gibt es?",
    answer: `Der aktuelle Build hat ${ENDINGS_CONFIRMED} bestätigtes Ende: «Missing» (Böseende). Die Entwicklerin listete ${ENDINGS_PLANNED} geplante Enden auf itch.io (das Pierrot-Ende, das Harlequin-Ende, das Protagonisten-Ende und Alle zusammen), doch keines ist bisher implementiert. Die Entwicklerin erklärt: "the script is still a work in progress, so no endings are fully planned yet" (das Skript ist noch in Arbeit, daher ist noch kein Ende vollständig geplant).`,
  },
];

export default function DeTheoriesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-theories.webp"
            alt=""
            className="w-full h-full object-cover opacity-30 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void-black/60 via-void-black/70 to-void-black" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              COMMUNITY-THEORIEN
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              THEORIEN
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              SPEKULATION UND FAN-ANALYSE
            </p>
            <p className="text-faint-paper text-sm leading-relaxed max-w-2xl mb-8">
              Community-Theorien über The Freak Circus — einen 18+ Visual Novel für
              psychologischen Horror von {DEVELOPER}. Keine dieser Theorien wurde bestätigt.
              Tag 3 ist geplant, aber nicht veröffentlicht.
            </p>
            <div className="grid grid-cols-3 gap-px bg-dark-border max-w-2xl">
              {heroStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-display text-3xl mb-1" style={{ color: accent }}>
                    {item.value}
                  </div>
                  <div className="font-label text-[0.5rem] text-faint-paper">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ EVIDENZWAND ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            EVIDENZWAND // STRENG GEHEIM
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {evidenceWall.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="block bg-archive-black border border-dark-border p-6 hover:border-circus-red transition-colors group"
              >
                <div className="font-label text-xs text-faint-paper mb-2">search</div>
                <div className="font-label text-2xl mb-1" style={{ color: accent }}>
                  {t.id}
                </div>
                <div className="font-heading text-sm font-bold text-paper">{t.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ THEORIE IM FOKUS ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            THEORIE IM FOKUS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Columbinas Tod ist der Schlüssel
          </h2>
          <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-6">
            ◐ TEILWEISE BESTÄTIGT
          </div>
          <p className="text-faint-paper text-sm leading-relaxed mb-6">
            Die einzige Theorie mit verifizierter Stütze: Die Legende von Columbina in Tag 2 ist
            bestätigt als Erklärung der Rivalität zwischen Pierrot und Harlequin. Columbina wurde
            von Harlequin ermordet, und dieses Ereignis treibt den zentralen Konflikt des Spiels voran.
          </p>
          <div className="archive-card">
            <h3 className="font-heading text-lg font-bold text-paper mb-3">Was wir wissen</h3>
            <ul className="space-y-2 text-faint-paper text-sm">
              <li>• Columbina ist eine verstorbene Figur — vom Entwickler bestätigt</li>
              <li>• Die Legende von Columbina erscheint in Tag 2 — durch YouTube-Playthroughs bestätigt</li>
              <li>• Erklärt, warum Pierrot und Harlequin Rivalen sind — durch mehrere Quellen bestätigt</li>
              <li>• Die konkreten Details ihres Todes und seine weitere Bedeutung bleiben unverifiziert</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ THEORIEN-ARCHIV ═══ */}
      <section id="theorien" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            THEORIEN-ARCHIV
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Die 6 Community-Theorien
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Fan-Theorien über The Freak Circus. Keine wurde vom Entwickler bestätigt.
            Es sind Spekulationen der Community auf Basis von Gameplay-Beobachtungen. Die Markierungen{" "}
            <strong className="text-paper">🧠 THEORIE</strong> sind Interpretation der Community:
            <strong className="text-paper"> Sie dürfen niemals als Fakten behandelt werden</strong>.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {theories.map((t) => (
              <div key={t.id} className="archive-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-label text-xs" style={{ color: accent }}>
                    {t.id}
                  </span>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                <div className="font-label text-[0.55rem] text-faint-paper mb-3">
                  ZIEL: {t.character}
                </div>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[0.5rem] text-faint-paper border border-dark-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ VERBINDUNGEN ZWISCHEN THEORIEN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            VERBINDUNGSKARTE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Verbindungen zwischen Theorien
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Wie die wichtigsten Community-Theorien zueinander stehen. Alle Verbindungen sind
            spekulativ, außer wo als verifiziert markiert.
          </p>
          <div className="archive-card">
            <div className="space-y-4">
              {[
                { from: "Columbinas Tod", to: "Pierrot–Harlequin-Rivalität", relation: "erklärt", verified: true },
                { from: "Pierrot–Harlequin-Rivalität", to: "Mehr-Enden-Theorie", relation: "legt nahe", verified: false },
                { from: "Zelt-Routen in Tag 2", to: "Charakterspezifische Enden", relation: "stützt", verified: false },
                { from: `${ENDINGS_PLANNED} geplante Enden (noch nicht im Spiel)`, to: "Routen-Endentheorie", relation: "impliziert", verified: false },
                { from: "Tag 3 geplant", to: "Weitere Enden folgen", relation: "vom Entwickler bestätigt", verified: true },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-faint-paper flex-1 text-right">{c.from}</span>
                  <span
                    className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${
                      c.verified
                        ? "text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8"
                        : "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                    }`}
                  >
                    {c.verified ? "✓ BESTÄTIGT" : "◐ TEILWEISE"}
                  </span>
                  <span className="text-faint-paper flex-1">{c.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ WAS WIR TATSÄCHLICH WISSEN ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TAFEL VERIFIZIERTER FAKTEN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Was wir tatsächlich wissen
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Verifizierte Fakten über The Freak Circus, die als Grundlage der Community-Theorien dienen.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { category: "Charaktere", fact: "Pierrot und Harlequin sind die zwei Hauptfiguren (Tag 1)" },
              { category: "Charaktere", fact: "Jester, Doctor und Ticket Taker erscheinen in Tag 2" },
              { category: "Lore", fact: "Columbina ist tot — von Harlequin ermordet" },
              { category: "Lore", fact: "Die Legende von Columbina erklärt die Rivalität zwischen Pierrot und Harlequin" },
              { category: "Enden", fact: `${ENDINGS_CONFIRMED} bestätigtes Ende: «Missing» (Böseende)` },
              { category: "Enden", fact: `${ENDINGS_PLANNED} geplante Enden auf itch.io gelistet (das Pierrot-Ende, das Harlequin-Ende, das Protagonisten-Ende und Alle zusammen) — noch nicht implementiert` },
              { category: "Struktur", fact: `${RELEASED_DAYS_LABEL} veröffentlicht, Tag 3 geplant` },
              { category: "Struktur", fact: `Das Spiel ist in Version ${CURRENT_VERSION}, in aktiver Entwicklung` },
            ].map((item, i) => (
              <div key={i} className="archive-card flex items-start gap-3">
                <span className="font-label text-[0.5rem] text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8 px-2 py-0.5 uppercase shrink-0">
                  ✓ {item.category}
                </span>
                <span className="text-faint-paper text-sm">{item.fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ UNBESTÄTIGTE BEHAUPTUNGEN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            KORRUPTES ARCHIV
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Unbestätigte Behauptungen
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Behauptungen, die in der Community kursieren, aber NICHT unabhängig verifiziert wurden.
            Begegnen Sie ihnen mit Skepsis.
          </p>
          <div className="space-y-4">
            {[
              {
                claim: "Versteckte Save-Datei-Mechaniken",
                desc: "Einige Spieler behaupten, das Spiel verfolge Daten über Spiele hinweg mit versteckten Zählern in den Save-Dateien. Behauptungen über konkrete Offsets (z. B. ein Zähler am Offset 0x4A20) sind unbestätigte Community-Spekulation — es existiert keine unabhängige Verifizierung.",
              },
              {
                claim: "Fourth-Wall-Dialog",
                desc: "Berichte, dass Figuren sich auf den Spieler (nicht den Protagonisten) oder frühere Spiele beziehen. Könnten falsch erinnerte Dialoge oder Community-Mythos sein.",
              },
              {
                claim: "Aus Dateien extrahierter ungenutzter Inhalt",
                desc: "Behauptungen über ungenutzte Spieldateien mit geschnittenen Enden, versteckten Routen oder Nachrichten der Entwicklerin. Kein verifiziertes Data-Mining-Ergebnis wurde veröffentlicht.",
              },
              {
                claim: "Veränderte Architektur zwischen Spielen",
                desc: "Einige Spieler berichten, dass die Umgebungen des Spiels sich nach mehreren Durchläufen verändern. Könnte Bestätigungsfehler oder echte versteckte Mechanik sein — ohne unabhängige Verifizierung.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card border-l-4" style={{ borderLeftColor: "rgba(245,158,11,0.3)" }}>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-heading text-lg font-bold text-paper">{item.claim}</h3>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 text-faint-paper border border-dark-border">
                    △ UNBESTÄTIGT
                  </span>
                </div>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SYMBOLANALYSE ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            SYMBOLLEKTÜRE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Symbolanalyse
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Wiederkehrende Symbole in The Freak Circus, identifiziert von der Community. Die Deutungen
            sind spekulativ (△ UNBESTÄTIGT), außer wo der narrative Moment selbst bestätigt ist.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Der Spiegel",
                desc: "Die Spiegelszene in Tag 2 ist ein bestätigter Story-Moment. Community-Mitglieder deuten Spiegel als Selbstreflexion, Identitätsdualität und die Pierrot–Harlequin-Rivalität — Deutung △ UNBESTÄTIGT.",
              },
              {
                title: "Der rosa Zettel",
                desc: "Der rosa Zettel erscheint in Tag 1, in der Cafészene. Seine Bedeutung über das Plot-Element hinaus ist unbekannt. Die Farbsymbolik-Spekulation der Community wurde nicht verifiziert.",
              },
              {
                title: "Die Zirkuszelte",
                desc: "Tag 2 führt zeltbasierte Routen ein. Jedes Zelt scheint unterschiedlichen Charakterinhalt zu enthalten. Ob die Zelte eine Symbolik jenseits ihrer narrativen Funktion haben, ist unbekannt.",
              },
              {
                title: "Die Legende von Columbina",
                desc: "Columbinas Geschichte ist das symbolreichste bestätigte Element im Spiel. Ihr Tod durch Harlequin treibt den zentralen Konflikt voran und wurde als Allegorie verlorener Unschuld gelesen — Deutung △ UNBESTÄTIGT.",
              },
            ].map((s, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{s.title}</h3>
                <p className="text-faint-paper text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ OFFENE FRAGEN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            OFFENE FÄLLE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Offene Fragen
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Unbeantwortete Fragen über The Freak Circus, die die Community noch ermittelt.
          </p>
          <div className="space-y-4">
            {[
              `Was sind die ${ENDINGS_PLANNED} geplanten Enden?`,
              "Verfolgt das Spiel das Verhalten des Spielers über Spiele hinweg?",
              "Was wird Tag 3 zur Geschichte hinzufügen?",
              "Gibt es ein «wahres» Ende, das das Abschließen aller Routen erfordert?",
              "Was ist die Bedeutung der Spiegelszene in Tag 2?",
              "Gibt es unentdeckte versteckte Mechaniken?",
            ].map((q, i) => (
              <div key={i} className="archive-card p-4 flex items-center gap-3">
                <span className="font-label text-xs text-faint-paper shrink-0">Q{i + 1}</span>
                <span className="text-faint-paper text-sm">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BESTÄTIGTE CHRONOLOGIE ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ZEITLINIE // VERIFIZIERT
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Bestätigte Chronologie
          </h2>
          <div className="space-y-4">
            {[
              { year: "2024", event: "Erstveröffentlichung von The Freak Circus — Tag-1-Inhalt mit Pierrot und Harlequin verfügbar" },
              { year: "2024-25", event: "Tag-2-Update — fügt Zelt-Routen, die Legende von Columbina und die Charaktere Jester/Doctor/Ticket Taker hinzu" },
              { year: "2025", event: "Die Community bestätigt «Missing» als einziges genanntes Ende" },
              { year: "2025-26", event: `Die Entwicklerin listet ${ENDINGS_PLANNED} geplante Enden auf itch.io — noch keines implementiert` },
              { year: "2026", event: "Tag 3 geplant, aber noch nicht erschienen — die Entwicklerin erklärt, das Skript sei fertig und die Programmierung laufe" },
            ].map((e, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-label text-xs shrink-0 w-16" style={{ color: accent }}>
                  {e.year}
                </span>
                <span className="text-faint-paper text-sm">{e.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ COMMUNITY-DISKUSSION ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ERMITTLUNGSRAUM
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Community-Diskussion
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Die Community von The Freak Circus ist auf Reddit (r/TheFreakCircus), YouTube und
            Discord aktiv. Das sind die wichtigsten Diskussionsthemen:
          </p>
          <div className="space-y-4">
            {[
              {
                topic: `Was sind die ${ENDINGS_PLANNED} geplanten Enden?`,
                desc: `Die meistdiskutierte Frage. Die Entwicklerin listete ${ENDINGS_PLANNED} geplante Enden auf itch.io (das Pierrot-Ende, das Harlequin-Ende, das Protagonisten-Ende und Alle zusammen). Keines ist im aktuellen Build implementiert.`,
              },
              {
                topic: "Bedeutung der Spiegelszene",
                desc: "Die Spiegelszene in Tag 2 ist als existent bestätigt. Die Community debattiert ihre narrative Bedeutung und ob sie versteckte Mechaniken verbirgt.",
              },
              {
                topic: "Erwartungen an Tag 3",
                desc: "Mit Tag 3 als bestätigt geplant spekuliert die Community, welche Inhalte, Enden und Enthüllungen er bringen wird.",
              },
              {
                topic: "Columbinas ganze Geschichte",
                desc: "Obwohl Columbinas Tod bestätigt ist, bleiben die vollständigen Details ihrer Geschichte und ihre Wirkung auf die Narration Gegenstand von Community-Ermittlungen.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{item.topic}</h3>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ VERWANDTE ENDEN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            VERWANDTE ENDEN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Status der Enden
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {relatedEndings.map((e) => (
              <Link
                key={e.name}
                href="/de/endings"
                className="archive-card flex items-center justify-between hover:border-circus-red transition-colors"
              >
                <span className="font-heading text-sm font-bold text-paper">{e.name}</span>
                <span className={`font-label text-[0.55rem] ${e.statusClass}`}>{e.status}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ VERWANDTE DATEIEN ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            VERWANDTE DATEIEN
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedFiles.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NEUE UNTERSUCHUNG EINREICHEN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            NEUER ARCHIV-EINTRAG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Neue Untersuchung einreichen
          </h2>

          <div className="border border-dark-border bg-void-black p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  TITEL DER THEORIE
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Titel der Theorie eingeben..."
                />
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  ZENTRALE FIGUR
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Welche Figur?"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  KONFIDENZNIVEAU
                </label>
                <select className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none">
                  <option>Von der Community akzeptiert</option>
                  <option>Umstritten</option>
                  <option>Unbestätigt</option>
                  <option>Korrupt</option>
                </select>
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  WIEDERHOLUNGSBEDINGUNGEN (FALLS ZUTREFFEND)
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Anzahl der Schleifen, Routen-Anforderungen..."
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                EVIDENZZUSAMMENFASSUNG
              </label>
              <textarea
                className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none h-32 resize-none"
                placeholder="Beschreiben Sie Ihre Evidenz und Beobachtungen..."
              ></textarea>
            </div>

            <button className="px-6 py-3 border border-circus-red text-circus-red hover:bg-circus-red hover:text-void-black transition-colors font-label text-[0.6rem] tracking-widest">
              UNTERSUCHUNG EINREICHEN
            </button>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            HÄUFIGE FRAGEN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Theorien-FAQ
          </h2>
          <div className="space-y-3">
            {faqData.map((f, i) => (
              <details key={i} className="group archive-card">
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                  <span className="pr-4">{f.question}</span>
                  <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                    [+]
                  </span>
                  <span
                    className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                    style={{ color: accent }}
                  >
                    [−]
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
          <p className="text-dim-paper text-xs mt-6">
            Quelle für Enden- und Versionsdaten: itch.io ({ITCH_IO_URL}).
          </p>
        </div>
      </section>

      {/* ═══ ABSCHLUSS ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              BRANCH_09
            </span>
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              LOOP_FAILED
            </span>
          </div>
          <h2
            className="font-archive text-3xl md:text-5xl mb-4"
            style={{ color: accent }}
          >
            Manche Theorien erklären zu viel
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl mx-auto">
            Ermitteln Sie versteckte Routen, Replay-Anomalien und psychologische Muster, die im
            Archiv von The Freak Circus vergraben liegen.
          </p>
          <Link
            href="/lore"
            className="inline-block px-6 py-3 border border-circus-red font-label text-[0.6rem] tracking-widest hover:bg-circus-red hover:text-void-black transition-colors"
          >
            ERMITTLUNG FORTSETZEN →
          </Link>
        </div>
      </section>

      {/* ═══ FUßLEISTE ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Geprüft am 16. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← STARTSEITE (DE)
            </Link>
            <Link href="/theories" className="text-faint-paper hover:text-paper">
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
