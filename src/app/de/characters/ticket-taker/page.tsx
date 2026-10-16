import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL, DAY2_RELEASE_DATE } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Ticket Taker in The Freak Circus — Charakter-Guide & Routen-Status | Deutsch",
  description:
    "Ticket Taker ist der mysteriöse Torwächter, den man zuerst am Eingang von The Freak Circus trifft. Siehe bestätigte Auftritte, Infos zu Tag 1–2 und den aktuellen Routen-Status.",
  keywords: [
    "The Freak Circus Ticket Taker",
    "Ticket Taker Guide",
    "Freak Circus Charaktere",
    "Torwächter",
    "Charakteranalyse",
  ],
  openGraph: {
    title: "Ticket Taker in The Freak Circus — Charakter-Guide & Routen-Status",
    description:
      "Ticket Taker ist der mysteriöse Torwächter, den man zuerst am Eingang von The Freak Circus trifft. Siehe bestätigte Auftritte, Infos zu Tag 1–2 und den aktuellen Routen-Status.",
    type: "article",
    url: "https://freak-circus.com/de/characters/ticket-taker",
  },
  alternates: { canonical: "https://freak-circus.com/de/characters/ticket-taker" },
};

const accent = "var(--ticket-taker)";

/* ─── Field Reports ─── */
const fieldReports = [
  {
    scene: "Von der Community gemeldete Sichtungen",
    detail:
      "Spieler berichteten, Ticket Taker am Eingang des Zirkus und in spiegelbezogenen Szenen getroffen zu haben. Ob dies eine eigene Route darstellt oder Teil der größeren Erzählstruktur ist, ist nicht verifiziert.",
    confidence: "NICHT VERIFIZIERT",
  },
  {
    scene: "Spiegelszene",
    detail:
      "Community-Mitglieder beschrieben eine Szene, in der der Spieler sich selbst mit der Maske von Ticket Taker sieht. Ob dies eine bestätigte Spielmechanik oder eine Interpretation der Spieler ist, ist in der aktuellen Version nicht verifiziert.",
    confidence: "NICHT VERIFIZIERT",
  },
];

/* ─── Character connections ─── */
const connections = [
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "Unverifizierte Verbindung",
    detail:
      "Beide Charaktere erscheinen in den Inhalten von Tag 2. Ob sie eine tiefere narrative Verbindung haben, ist unverifizierte Community-Spekulation.",
    confidence: "NICHT VERIFIZIERT",
  },
  {
    name: "Jester",
    href: "/characters/jester",
    relation: "Spekulierte Verbindung",
    detail:
      "Community-Mitglieder spekulierten über eine mögliche Verbindung zwischen Ticket Taker und Jester, da beide am Rand der Routen anderer Charaktere auftauchen. Ob sie dieselbe Entität sind, verwandt oder völlig getrennt, ist nicht verifiziert.",
    confidence: "NICHT VERIFIZIERT",
  },
  {
    name: "Alle Charaktere",
    href: "/characters",
    relation: "Narrative Präsenz",
    detail:
      "Ticket Taker scheint an der Grenze der Zirkus-Erzählung zu existieren. Ob dies eine Verbindung zu allen Charakteren darstellt oder eine separate narrative Funktion, ist nicht verifiziert.",
    confidence: "NICHT VERIFIZIERT",
  },
];

/* ─── Evidence matrix rows ─── */
const evidenceRows = [
  {
    fact: `In der Tag-2-Aktualisierung (veröffentlicht am ${DAY2_RELEASE_DATE}) offiziell eingeführt`,
    status: "VERIFIZIERT",
    detail:
      'Offizieller Devlog „Almost there!" (Nov. 2025): Die Tag-2-Aktualisierung führt Ticket Taker zusammen mit Jester und The Doctor offiziell ein. Veröffentlichungsdatum von Tag 2 gemäß den Site-Fakten. Quellen: devlog-almost-there, site-facts. Verifiziert am 2026-09-18.',
  },
  {
    fact: "Erscheint in der Szene des schlechten Endings «Missing» von Tag 1",
    status: "GESTÜTZT",
    detail:
      'Derselbe Devlog erwähnt Spieler, die sich an Ticket Taker im schlechten Ending Missing „wahrscheinlich erinnern"; das Ending Missing ist das einzige bestätigte Tag-1-Ending, bestätigt von zwei unabhängigen Guides. Quellen: devlog-almost-there, guide-day1-missing. Verifiziert am 2026-09-18.',
  },
  {
    fact: "Kein bestätigtes Ende ist einer eigenen Ticket-Taker-Route zugeordnet",
    status: "VERIFIZIERT",
    detail:
      'Die itch.io-Seite („Current Features") listet in v0.2 genau 1 schlechtes Ending; der Enden-Status der Site ist 1 bestätigt („Missing", Tag 1) + 4 geplant. Kein Ende einer Ticket-Taker-Route ist implementiert. Quelle: itch-page. Verifiziert am 2026-09-18.',
  },
  {
    fact: "Am Zirkuseingang und in spiegelbezogenen Szenen gefunden",
    status: "COMMUNITY",
    detail:
      "Spielerberichte auf dieser Seite (Abschnitt Feldbefunde). In der aktuellen Spielversion nicht unabhängig verifiziert; von der Entwicklerin nicht kommentiert. Community-Berichte.",
  },
  {
    fact: "Geteilte Identität oder tiefere Verbindung mit Jester oder The Doctor",
    status: "THEORIE",
    detail:
      "Dokumentierte Community-Spekulation im Abschnitt Verbindungen dieser Seite. Es gibt keine offizielle Stellungnahme in beide Richtungen.",
  },
  {
    fact: "Meta-Bewusstsein des Spielers oder der Spielstruktur",
    status: "THEORIE",
    detail:
      "Interpretative Spekulation basierend auf der Grenzpositionierung der Figur. Es gibt keine offizielle Stellungnahme in beide Richtungen.",
  },
  {
    fact: "Ob Ticket Taker eine eigene Route hat",
    status: "UNBEKANNT",
    detail:
      "Das Profil listet ROUTE: NICHT BESTÄTIGT; keine offizielle Quelle bestätigt oder verneint eine eigene Route in v0.2. Verifiziert am 2026-09-18.",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Wer ist Ticket Taker in The Freak Circus?",
    answer:
      "Ticket Taker ist ein Charakter, der an der Grenze der Erzählung von The Freak Circus erscheint. Community-Mitglieder berichteten, Ticket Taker am Eingang des Zirkus und in spiegelbezogenen Szenen getroffen zu haben. Ob Ticket Taker eine eigene Route, bestimmte Enden oder eine tiefere narrative Bedeutung hat, ist nicht verifiziert.",
  },
  {
    question: "Hat Ticket Taker eine Route?",
    answer:
      "Ob Ticket Taker eine eigene spielbare Route mit bestimmten Enden hat, ist nicht verifiziert. Community-Mitglieder spekulieren über versteckte Mechaniken, aber es gibt keine unabhängige Verifizierung. Die Entwicklerin hat keine Ticket-Taker-Route bestätigt.",
  },
  {
    question: "Ist Ticket Taker mit The Doctor verbunden?",
    answer:
      "Beide Charaktere erscheinen in den Inhalten von Tag 2. Ob sie eine tiefere Verbindung haben, ist unverifizierte Community-Spekulation. Behauptungen über geteilte physische Merkmale oder Stimmmuster sind nicht verifiziert.",
  },
  {
    question: "Ist Ticket Taker dasselbe wie Jester?",
    answer:
      "Die Community-Debatte dauert an. Manche Theoretiker glauben, dass Ticket Taker und Jester dieselbe Entität in verschiedenen Formen sind. Andere argumentieren, dass es sich um getrennte Entitäten mit eigenen Rollen handelt. Es gibt in beide Richtungen keine offizielle Bestätigung.",
  },
  {
    question: "Was ist die Spiegelszene?",
    answer:
      "Community-Mitglieder beschrieben eine Szene, in der der Spieler sich selbst mit der Maske von Ticket Taker sieht. Ob dies eine bestätigte Spielmechanik oder eine Interpretation der Spieler ist, ist in der aktuellen Version nicht verifiziert. Manche Spieler brachten dies mit Theorien über Zeitschleifen in Verbindung, aber diese Verbindung ist spekulativ.",
  },
  {
    question: "Hat Ticket Taker Enden?",
    answer: `Der aktuelle Build hat ${ENDINGS_CONFIRMED} bestätigtes Ende («Missing»). Die Entwicklerin listet ${ENDINGS_PLANNED} geplante Enden auf itch.io, aber noch keines ist implementiert. Ob eines davon speziell mit Ticket Taker verbunden ist, ist nicht verifiziert. Für die vollständige Liste der Enden siehe das Enden-Archiv.`,
  },
  {
    question: "Wie sieht Ticket Taker aus?",
    answer:
      "Von der Entwicklerin wurde keine offiziell bestätigte visuelle Beschreibung veröffentlicht. Der Sprite im Spiel zeigt eine Figur, die mit dem Zirkuseingang assoziiert ist, aber spezifische Details darüber hinaus sind nicht verifiziert.",
  },
  {
    question: "Welche Rolle spielt Ticket Taker in der Geschichte?",
    answer:
      "Ticket Taker scheint als Grenz- oder Schwellenfigur in der Erzählung zu fungieren. Ob diese Rolle eine tiefere Bedeutung, meta-narrative Aussage oder Verbindungen zu anderen Charakteren hat, ist unverifizierte Community-Spekulation.",
  },
];

export default function DeTicketTakerPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tickettaker-hero-new.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px" style={{ background: accent }} />
            DOSSIER 06
          </div>
          <h1
            className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
            style={{ color: accent }}
          >
            TICKET TAKER
          </h1>
          <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
            DER WÄCHTER
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
              STATUS: AKTIV
            </span>
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
              ROUTE: NICHT BESTÄTIGT
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
            {[
              { label: "ROLLE", value: "Kartenabreißer" },
              { label: "PRÄSENZ", value: "Grenze" },
              { label: "ROUTE", value: "Nicht bestätigt" },
              { label: "BEWUSSTSEIN", value: "★★★★☆" },
            ].map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WER IST TICKET TAKER ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              SUBJEKTANALYSE
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              Wer ist Ticket Taker?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                KURZE ANTWORT
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Ticket Taker</strong> ist ein Charakter, der an der
                Grenze der Erzählung von The Freak Circus erscheint. Community-Mitglieder berichteten,
                Ticket Taker am Eingang des Zirkus und in spiegelbezogenen Szenen getroffen zu haben.
                Ob Ticket Taker eine eigene Route, bestimmte Enden oder eine tiefere narrative Bedeutung
                hat, ist nicht verifiziert.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Ticket Taker existiert an den Rändern der Erzählung — und erscheint in Schwellenmomenten
              statt in eigenen Erzählabschnitten. Manche Community-Mitglieder spekulieren über eine
              Verbindung mit Jester oder The Doctor, aber diese Verbindungen bleiben unverifizierte
              Spekulation.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/tickettaker-hero-new.webp"
                alt="Porträt von Ticket Taker"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">PORTRÄT DES SUBJEKTS</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FELDBEFUNDE ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            FELDBEFUNDE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            Von der Community beobachtete Szenen
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Von der Community gemeldete Szenen mit Ticket Taker. Sie stammen aus Spielerberichten,
            wurden aber in der aktuellen Spielversion nicht unabhängig verifiziert.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {fieldReports.map((s) => (
              <div key={s.scene} className="archive-card flex flex-col gap-3" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.6rem] text-paper">{s.scene}</div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {s.confidence}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CHARAKTERPROFIL ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            SUBJEKTPROFIL
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Charakterprofil
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                EINSCHÄTZUNG DER COMMUNITY
              </div>
              <div className="space-y-3">
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">NARRATIVE ROLLE</div>
                  <p className="text-faint-paper text-sm">
                    Ticket Taker scheint als Grenz- oder Schwellenfigur zu fungieren. Ob diese Rolle
                    eine tiefere Bedeutung hat, ist nicht verifiziert.
                  </p>
                </div>
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">BEWUSSTSEIN</div>
                  <p className="text-faint-paper text-sm">
                    Manche Spieler interpretieren die Positionierung von Ticket Taker als Meta-Bewusstsein
                    des Spielers, aber das bleibt unverifizierte Spekulation.
                  </p>
                </div>
              </div>
            </div>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                EINSTUFUNGSDATEN
              </div>
              <div className="space-y-4">
                {[
                  { l: "BEZEICHNUNG", v: "Ticket Taker" },
                  { l: "EINSTUFUNG", v: "Zirkus-Entität" },
                  { l: "ROLLE", v: "Kartenabreißer" },
                  { l: "BESTÄTIGTE ENDEN", v: "Keine" },
                  { l: "BEKANNTE AUFRITTE", v: "Tag-1-Eingang, Inhalte von Tag 2" },
                ].map((i) => (
                  <div key={i.l} className="flex items-baseline gap-4">
                    <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">{i.l}</span>
                    <span className="text-paper text-sm">{i.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ VERBINDUNGEN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            NETZWERKKARTE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            Verbindungen zwischen Charakteren
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Theorisierte Beziehungen zwischen Ticket Taker und anderen Charakteren. Alle Verbindungen
            sind unverifizierte Community-Spekulation.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {connections.map((c) => (
              <Link
                key={c.name}
                href={c.href}
                className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                    {c.name}
                  </div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {c.confidence}
                  </span>
                </div>
                <div className="font-label text-[0.55rem] text-faint-paper">{c.relation}</div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.detail}</p>
                <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                  PROFIL ANSEHEN (EN) →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EVIDENZMATRIX ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            EVIDENZMATRIX
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Was wissen wir tatsächlich?
          </h2>
          <div className="space-y-3">
            {evidenceRows.map((r) => (
              <details key={r.fact} className="group archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none gap-4">
                  <span className="pr-4">{r.fact}</span>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8 shrink-0">
                    {r.status}
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {r.detail}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ALLE ENDEN ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            STATUS DER ENDEN
          </div>
          <h2 className="font-heading text-2xl font-bold text-paper mb-4">Alle Enden</h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                KEIN ENDE BESTÄTIGT
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Ticket Taker hat keine bestätigten Enden, die einer eigenen Route zugeordnet sind. Ob ein
              Ende speziell mit Ticket Taker verbunden ist, ist nicht verifiziert.
            </p>
            <p className="text-muted-paper text-xs mt-3">
              The Freak Circus hat {ENDINGS_TOTAL} dokumentierte Enden über alle Charaktere ({ENDINGS_CONFIRMED}{" "}
              bestätigt). Siehe das{" "}
              <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                Enden-Archiv
              </Link>{" "}
              für die vollständige Liste.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ THEORIEN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            THEORIE-VERBINDUNGEN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Fan-Theorien
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Community-Mitglieder spekulierten über die Rolle von Ticket Taker in der Erzählung,
              einschließlich Theorien über Zeitschleifen, geteilte Identitäten mit anderen Charakteren
              und meta-narrative Bedeutung. Ob eine dieser Theorien zutrifft, ist nicht verifiziert.
            </p>
            <p className="text-faint-paper text-sm leading-relaxed">
              Für die vollständige Liste der Community-Theorien siehe den{" "}
              <Link href="/theories" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                Theorien-Hub
              </Link>
              .
            </p>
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
            {[
              { l: "Alle Charaktere", h: "/de/characters" },
              { l: "The Doctor", h: "/de/characters/doctor" },
              { l: "Jester", h: "/de/characters/jester" },
              { l: "Alle Theorien", h: "/de/theories" },
              { l: "Alle Enden", h: "/de/endings" },
            ].map((lnk) => (
              <Link
                key={lnk.h}
                href={lnk.h}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {lnk.l}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WAS KANN ICH ALS NÄCHSTES TUN? ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            WAS KANN ICH ALS NÄCHSTES TUN?
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            Setze deine Ermittlung fort
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Routen-Infos ansehen",
                href: "/de/walkthroughs/day-2",
                note: "Inhalte von Tag 2, in denen Ticket Taker offiziell eingeführt wird",
              },
              {
                label: "Tag-1-Guide",
                href: "/de/walkthroughs/day-1",
                note: "Der Kontext des schlechten Endings «Missing»",
              },
              {
                label: "Status der Enden ansehen",
                href: "/de/guides/endings",
                note: "Bestätigte vs. geplante Enden im gesamten Spiel",
              },
              {
                label: "Evidenz einreichen",
                href: "/de/contribute",
                note: "Hilf uns, Aussagen über diesen Charakter zu verifizieren",
              },
            ].map((l) => (
              <Link key={l.href + l.label} href={l.href} className="group block">
                <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                      {l.label}
                    </span>
                    <span className="text-circus-red text-sm">→</span>
                  </div>
                  {l.note && (
                    <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                  )}
                </div>
              </Link>
            ))}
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
            Fragen &amp; Antworten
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
        </div>
      </section>

      {/* ═══ FOOTER BAR ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Zuletzt überprüft am 28. September 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/characters" className="text-circus-red hover:opacity-80">
              ← CHARAKTERE (DE)
            </Link>
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ZURÜCK ZU /DE/
            </Link>
            <Link href="/characters/ticket-taker" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
