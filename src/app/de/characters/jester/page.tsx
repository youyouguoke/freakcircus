import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ENDINGS_CONFIRMED, ENDINGS_TOTAL } from "@/lib/site-facts";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--jester)";

export const metadata: Metadata = {
  title: "Jester in The Freak Circus — Charakter-Guide & Routen-Status | Deutsch",
  description:
    "Jester ist ein Charakter aus Tag 2 in The Freak Circus, ohne bestätigte spielbare Route oder bestätigtes Ende. Siehe bekannte Auftritte, verifizierten Status und Community-Berichte.",
  keywords: [
    "The Freak Circus Jester",
    "Jester Charakter",
    "Jester Guide",
    "Freak Circus Charaktere",
  ],
  openGraph: {
    title: "Jester in The Freak Circus — Charakter-Guide & Routen-Status",
    description:
      "Jester ist ein Charakter aus Tag 2 in The Freak Circus, ohne bestätigte spielbare Route oder bestätigtes Ende. Siehe bekannte Auftritte, verifizierten Status und Community-Berichte.",
    type: "article",
    url: "https://freak-circus.com/de/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/de/characters/jester" },
};

/* ─── Konfidenz-Level (Labels auf DE, Klassen wie im EN) ─── */
const CONFIDENCE: Record<string, { label: string; cls: string }> = {
  verified: { label: "VERIFIZIERT", cls: "text-status-verified border-status-verified/30 bg-status-verified/8" },
  "multi-source": { label: "MEHRERE QUELLEN", cls: "text-gold-accent border-gold-accent/30 bg-gold-accent/8" },
  unverified: { label: "UNBESTÄTIGT", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
  "single-source": { label: "EINZELQUELLE", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
};

function ConfidenceBadge({ level }: { level: string }) {
  const info = CONFIDENCE[level] || CONFIDENCE.unverified;
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border ${info.cls}`}>
      {info.label}
    </span>
  );
}

/* ─── Tags der Beweis-Matrix (Klassen wie im EN) ─── */
const EVIDENCE_STYLES: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNVERIFIED: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  THEORY: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const EVIDENCE_LABELS: Record<string, string> = {
  VERIFIED: "VERIFIZIERT",
  SUPPORTED: "BELEGT",
  COMMUNITY: "COMMUNITY",
  UNVERIFIED: "UNBESTÄTIGT",
  THEORY: "THEORIE",
  UNKNOWN: "UNBEKANNT",
};

/* ─── Tag-2-Auftritte ─── */
const day2Sightings = [
  {
    scene: "Von der Community gemeldete Auftritte",
    detail:
      "Spieler berichteten, Jester in mehreren Szenen des Tages 2 anzutreffen — darunter Spiegelungen im Mirror Hall und Auftritte am Rand des Geschehens. Konkrete Szenen- und Mechanikdetails wurden in der aktuellen Spielversion noch nicht verifiziert.",
    confidence: "unverified",
  },
  {
    scene: "Narrative Präsenz",
    detail:
      "Jester scheint am Rand der Geschichten anderer Charaktere zu existieren und liefert Kommentare statt direkter Handlung. Ob das eine eigene Route darstellt oder Teil der größeren Narrativstruktur ist, wurde nicht bestätigt.",
    confidence: "unverified",
  },
];

/* ─── Charakter-Verbindungen ─── */
const connections = [
  {
    name: "Ticket Taker",
    href: "/characters/ticket-taker",
    relation: "Spekulierte Verbindung",
    detail:
      "Community-Mitglieder spekulieren über eine mögliche Verbindung zwischen Jester und Ticket Taker, da beide am Rand der Routen anderer Charaktere erscheinen. Ob sie dieselbe Entität sind, verwandt oder völlig getrennt, ist nicht verifiziert.",
    confidence: "unverified",
  },
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "Nicht verifizierte Interaktion",
    detail:
      "Einige Community-Berichte deuten darauf hin, dass Jester und The Doctor im Inhalt von Tag 2 interagieren könnten. Art und Bedeutung einer solchen Verbindung sind nicht verifiziert.",
    confidence: "unverified",
  },
  {
    name: "Columbina",
    href: "/characters/columbina",
    relation: "Backstory-Referenz",
    detail:
      "Jester könnte die Backstory von Columbina referenzieren oder damit verbunden sein. Ob das eine bedeutende narrative Verbindung darstellt oder nebensächlich ist, wurde nicht verifiziert.",
    confidence: "unverified",
  },
  {
    name: "Harlequin",
    href: "/characters/harlequin",
    relation: "Nicht verifizierte Dynamik",
    detail:
      "Community-Mitglieder spekulieren über Jesters Verhältnis zu Harlequin. Ob Furcht, Deferenz, Rivalität oder gar keine besondere Dynamik vorliegt, ist nicht verifiziert.",
    confidence: "unverified",
  },
];

/* ─── Beweis-Matrix ─── */
const evidenceRows = [
  {
    fact: "Jester wurde in der Tag-2-Aktualisierung als neuer interaktiver Charakter eingeführt",
    status: "VERIFIED",
    detail:
      'Offizieller Devlog "Almost there!" (Nov. 2025): Die Tag-2-Aktualisierung führt formell Ticket Taker, Jester und The Doctor ein — Jester ist als neuer interaktiver Charakter gelistet. Tag 2 erschien am 03.12.2025. Geprüft am 18.09.2026.',
  },
  {
    fact: 'Jester erscheint in der Tag-1-Bad-Ending-Szene "Missing"',
    status: "SUPPORTED",
    detail:
      'Der Devlog sagt, Spieler könnten sich an alle drei "aus dem Bad Ending Missing" am Tag 1 erinnern; das Missing-Ende liegt laut zwei unabhängigen Tag-1-Guides vor Tag 2. Geprüft am 18.09.2026.',
  },
  {
    fact: "Jester hat kein bestätigtes Ende aus einer dedizierten Route",
    status: "VERIFIED",
    detail:
      'Der "Current Features"-Abschnitt auf itch.io listet genau 1 Bad Ending in v0.2 (das Missing-Ende von Tag 1), mit 4 geplanten Enden; kein Jester-Routen-Ending ist implementiert. Geprüft am 18.09.2026.',
  },
  {
    fact: "Von der Community gemeldete Tag-2-Auftritte (Spiegelungen im Mirror Hall, Auftritte am Rand)",
    status: "COMMUNITY",
    detail:
      "Mehrere unabhängige Spielerberichte, aber nicht gegen die aktuelle Spielversion verifiziert. Community-Berichte.",
  },
  {
    fact: "Dialog-Placeholder-Dateien mit der Kennzeichnung 'JESTER_ROUTE' existieren in den Spieldaten, sind aber leer",
    status: "COMMUNITY",
    detail:
      'Wie in diesem Fall dargelegt, basierend auf Community-Datamining; die Entwicklerin listete die Route nur als "geplant", ohne Zieldatum. Community-Berichte.',
  },
  {
    fact: "Jester könnte der zentrale Orchestrator des Zirkus sein / sich wiederholender Zyklen bewusst sein",
    status: "THEORY",
    detail:
      "Interpretative Spekulation über kryptische Dialoge; es gibt keine offizielle Stellungnahme in irgendeine Richtung.",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Wer ist Jester in The Freak Circus?",
    answer:
      "Jester agiert am Rand der Erzählung — beobachtet, kommentiert und liefert Zeilen voller Doppeldeutigkeiten, die Theorien nähern. Anders als die anderen Charaktere hat Jester keine bestätigte Route und erscheint im peripheren Blickfeld der Geschichten der anderen. Einige Community-Mitglieder spekulieren, Jester könne der zentrale Orchestrator des Zirkus sein — das bleibt jedoch unbestätigt.",
  },
  {
    question: "Hat Jester eine Route?",
    answer:
      "In der aktuellen Version existiert keine bestätigte Route für Jester. Community-Dataminer fanden Dialog-Placeholder-Dateien mit der Kennzeichnung 'JESTER_ROUTE' — diese sind jedoch leer. Die Entwicklerin listete Jester als derzeit nicht romanzenbar, neben Ticket Taker, The Doctor und Boss.",
  },
  {
    question: "Ist Jester dasselbe wie Ticket Taker?",
    answer:
      "Die Community-Debatte geht weiter. Manche Theoretiker glauben, Jester und Ticket Taker seien dieselbe Entität in unterschiedlichen Formen — sie verweisen auf überlappende Dialogmuster und die Tatsache, dass beide am Rand der Routen anderer Charaktere erscheinen. Andere argumentieren, es handele sich um getrennte Entitäten mit eigenen Rollen. Eine offizielle Bestätigung gibt es in keine Richtung. Siehe das vollständige Ticket-Taker-Profil (EN) zum Vergleich.",
  },
  {
    question: "Was passiert mit Jester in Tag 2?",
    answer:
      "Mehrere Szenen von Tag 2 zeigen Jester in peripherer, aber bemerkenswerter Rolle. Community-Berichte beschreiben Jesters Erscheinen in Spiegelungen des Mirror Hall, Textkorruptionen der UI, während Jester auf dem Bildschirm ist, und eine Marionettenshow im lila Zelt, die Elemente von Columbinas Backstory enthüllt. ⚠️ Diese Details stammen aus mehreren Community-Berichten und wurden nicht unabhängig gegen die aktuelle Spielversion verifiziert.",
  },
  {
    question: "Ist Jester ein Bösewicht oder Antagonist?",
    answer:
      "Die Beweise reichen nicht aus, Jester als geradlinigen Antagonisten einzuordnen. Zwar beschreiben manche Community-Quellen Jester als den 'Anführer' oder 'Hauptbösewicht' des Zirkus — diese Behauptungen stammen jedoch aus unverifizierten Dritt-Wikis, die sich in grundlegenden Details wie Geschlecht und Aussehen widersprechen. Jesters Dialoge enthalten manipulative Untertöne, aber das gilt für jeden Charakter in The Freak Circus. Das Etikett 'Antagonist' ist eine Community-Interpretation, kein bestätigter narrativer Fakt.",
  },
  {
    question: "Wie sieht Jester aus?",
    answer:
      "Von der Entwicklerin wurde keine offiziell bestätigte visuelle Beschreibung veröffentlicht. Community-Quellen liefern widersprüchliche Angaben — manche beschreiben violette Augen und langes dunkles Haar, andere eine völlig andere Erscheinung. Der Sprite im Spiel zeigt eine maskierte Figur; Details darüber hinaus sind unzuverlässig, bis sie anhand offizieller Charakterkunst oder Entwickler-Statements verifiziert sind.",
  },
  {
    question: "Wie ist Jesters Beziehung zu den anderen Charakteren?",
    answer:
      "Jesters bestätigte Interaktionen sind begrenzt. Jester erscheint peripher in den Szenen anderer Charaktere und liefert Kommentare statt direkter Handlung. Community-Theorien vermuten spezifische Verbindungen zu The Doctor (strategische Ausrichtung), Harlequin (Harlequin könnte Angst vor Jester haben oder sich ihm beugen) und Ticket Taker (mögliche geteilte Identität). ⚠️ Die meisten Beziehungsdetails sind spekulativ und stammen aus 1–2 Community-Berichten.",
  },
  {
    question: "Durchbricht Jester die vierte Wand?",
    answer:
      "Manche Spieler interpretieren Jesters Dialoge als Meta-Bewusstsein — Zeilen wie 'der Beobachter' und 'du hast gewählt, hierher zu kommen' könnten sich auf den Spieler statt auf den Protagonisten beziehen. Ob das einen echten Bruch der vierten Wand darstellt oder einfach Jesters Trickser-Persönlichkeit ist, die in Rätseln spricht, ist umstritten und unverifiziert.",
  },
  {
    question: "Ist Jester sich der Zeitschleife bewusst?",
    answer:
      "Community-Mitglieder bemerkten, dass Jesters Dialoge Zeilen wie 'schon wieder?' und 'du beginnst immer hier' enthalten, die auf Bewusstsein wiederholter Zyklen hindeuten könnten. Ob das echtes Loop-Bewusstsein darstellt oder Teil von Jesters Trickser-Persönlichkeit ist, wurde jedoch nicht verifiziert. Anders als Pierrot sagt Jester nie explizit, dass er sich an frühere Spieldurchgänge erinnert.",
  },
  {
    question: "Wann wird Jesters Route zum Spiel hinzugefügt?",
    answer:
      "Es wurde kein offizieller Zeitplan angekündigt. Die Tag-3-Statusseite listet Jesters Route als 'geplant', ohne Zieldatum. Placeholder-Dateien deuten darauf hin, dass die Entwicklerin Vorarbeit begonnen hat — leere Dialogbäume zeigen jedoch, dass sich die Route nicht in aktiver Entwicklung befindet. Wir aktualisieren diese Seite, sobald offizielle Informationen veröffentlicht werden.",
  },
  {
    question: "Was symbolisiert Jesters Maske?",
    answer:
      "Masken sind ein wiederkehrendes Symbol in The Freak Circus, verbunden mit der Theorie 'Masks Hide The Same Face' — der Idee, dass alle Charaktere Fragmente derselben Entität sein könnten. Jesters Maske ist die verhüllendste aller Charaktere, was Theoretiker so deuten, dass sie entweder die wichtigste Identität verbirgt oder am wenigsten zu verbergen hat. Siehe die Symbolanalyse des Lore-Archivs (EN) für die vollständige Aufschlüsselung.",
  },
  {
    question: "Wie viele Enden hat The Freak Circus?",
    answer: `The Freak Circus hat ${ENDINGS_TOTAL} dokumentierte Enden — ${ENDINGS_CONFIRMED} bestätigt und ${ENDINGS_TOTAL - ENDINGS_CONFIRMED} unverifiziert. Jester hat keine bestätigten Enden, die einer dedizierten Route zugeordnet sind. Für die vollständige Enden-Liste siehe das Enden-Archiv (EN).`,
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: "https://freak-circus.com/de" },
        { "@type": "ListItem", position: 2, name: "Charaktere", item: "https://freak-circus.com/de/characters" },
        { "@type": "ListItem", position: 3, name: "Jester", item: "https://freak-circus.com/de/characters/jester" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function DeJesterPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/jester-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="transition-all duration-1000 opacity-100 translate-y-0">
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                CASE FILE 05
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                JESTER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                DER TRICKSER
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-unverified border border-status-unverified/30 bg-status-unverified/8">
                  STATUS: UNBEKANNT
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  ROUTE: NICHT BESTÄTIGT
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
              {[
                { label: "ROLLE", value: "Trickser" },
                { label: "PRÄSENZ", value: "Peripher" },
                { label: "ROUTE", value: "Nicht bestätigt" },
                { label: "BEWUSSTSEIN", value: "★★★★☆" },
              ].map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {i.label}
                  </div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WER IST JESTER ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span
                  className="inline-block w-6 h-px"
                  style={{ background: accent }}
                />
                SUBJEKT-ANALYSE
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Wer ist Jester?
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  KURZE ANTWORT
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Jester</strong> agiert am Rand
                  der Erzählung — beobachtet, kommentiert und liefert Zeilen
                  voller Doppeldeutigkeiten, die Theorien nähern. Anders als die
                  anderen Charaktere hat Jester keine bestätigte Route und
                  erscheint im peripheren Blickfeld der Geschichten der anderen.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester ist die rätselhafteste Figur in The Freak Circus. Während
                die anderen Charaktere feste Routen und Enden haben, existiert
                Jester am Rand — taucht kurz in den Szenen anderer Charaktere
                auf, liefert kryptische Kommentare und verschwindet, bevor der
                Spieler wirklich in Kontakt treten kann. Einige
                Community-Mitglieder spekulieren, Jester könne der zentrale
                Orchestrator des Zirkus sein — das bleibt jedoch unbestätigt.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/jester-hero-new.webp"
                  alt="Porträt von Jester"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    SUBJEKT-PORTRÄT
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ TAG-2-AUFTRITTE ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              FELDBERICHTE
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Tag-2-Auftritte &amp; bekannte Szenen
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Von der Community gemeldete Szenen mit Jester in Tag 2. Sie
              stammen aus mehreren unabhängigen Spielerberichten, wurden aber
              nicht unabhängig gegen die aktuelle Spielversion verifiziert.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {day2Sightings.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <ConfidenceBadge level={s.confidence} />
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ CHARAKTER-PROFIL ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              SUBJEKT-PROFIL
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Charakter-Profil
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  COMMUNITY-EINSCHÄTZUNG
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">LOOP-BEWUSSTSEIN</div>
                    <p className="text-faint-paper text-sm">
                      Community-Mitglieder berichten, Jester könne Bewusstsein für wiederholte Zyklen zeigen — verifiziert ist das nicht.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">BEDROHUNGSSTUFE</div>
                    <p className="text-faint-paper text-sm">
                      Jesters Bedrohungsstufe ist ungewiss — manche halten ihn für harmlos, andere für potenziell gefährlich.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">BEWUSSTSEIN DER 4. WAND</div>
                    <p className="text-faint-paper text-sm">
                      Manche Spieler interpretieren Jesters Dialoge als Meta-Bewusstsein — das bleibt jedoch unbestätigte Spekulation.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  KLASSIFIZIERUNGSDATEN
                </div>
                <div className="space-y-4">
                  {[
                    { l: "BEZEICHNUNG", v: "Jester" },
                    { l: "KLASSIFIZIERUNG", v: "Unbekannt" },
                    { l: "ROLLE", v: "Trickser / Beobachter" },
                    { l: "ROUTEN-STATUS", v: "Nicht bestätigt" },
                    {
                      l: "BEKANNTE VERBINDUNGEN",
                      v: "Alle Charaktere (peripher)",
                    },
                  ].map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CHARAKTER-VERBINDUNGEN ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              NETZWERK-KARTE
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Charakter-Verbindungen
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Bekannte und theoretisierte Beziehungen zwischen Jester und den
              anderen Charakteren. Die Konfidenz-Stufen spiegeln wider, wie
              viele unabhängige Quellen die Verbindung stützen.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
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
                    <ConfidenceBadge level={c.confidence} />
                  </div>
                  <div className="font-label text-[0.55rem] text-faint-paper">
                    {c.relation}
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {c.detail}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    PROFIL ANSEHEN (EN) →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ BEWEIS-MATRIX ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              BEWEIS-MATRIX
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Was wissen wir wirklich?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                FAKT / STATUS — KLICKE AUF EINE ZEILE FÜR DIE BEGRÜNDUNG
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${EVIDENCE_STYLES[r.status]}`}
                          data-evidence-status={r.status}
                        >
                          {EVIDENCE_LABELS[r.status]}
                        </span>
                        <span className="text-faint-paper text-xs group-open:hidden">+</span>
                        <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ VERWANDTE THEORIEN ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              THEORIE-VERBINDUNGEN
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Verwandte Theorien
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Community-Theorien, die sich auf Jesters Verhalten und Präsenz
              beziehen oder davon abhängen. Die Theorien werden auf der
              Theorien-Seite gepflegt.
            </p>
            <div className="grid md:grid-cols-3 gap-4" />
          </div>
        </section>

        {/* ═══ ALLE ENDEN ═══ */}
        <section className="bg-archive-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              ENDEN-STATUS
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              Alle Enden
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  KEINE BESTÄTIGTEN ENDEN
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester hat keine bestätigten Enden, die einer dedizierten Route
                zugeordnet sind. Dialog-Placeholder-Dateien mit der
                Kennzeichnung &apos;JESTER_ROUTE&apos; existieren in den
                Spieldaten, sind aber leer. Die Entwicklerin listete Jesters
                Route als &quot;geplant&quot;, ohne Zieldatum.
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circus hat {ENDINGS_TOTAL} dokumentierte Enden über
                alle Charaktere hinweg ({ENDINGS_CONFIRMED} bestätigt). Siehe
                das{" "}
                <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                  Enden-Archiv (EN)
                </Link>{" "}
                für die vollständige Liste.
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
                { l: "Alle Charaktere (DE)", h: "/de/characters" },
                { l: "Ticket Taker", h: "/de/characters/ticket-taker" },
                { l: "Alle Theorien", h: "/de/theories" },
                { l: "Enden-Archiv", h: "/de/endings" },
                { l: "Lore-Archiv", h: "/de/lore" },
                { l: "Guides", h: "/de/walkthroughs" },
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

        {/* ═══ WAS KANNST DU HIER TUN? ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              WAS KANNST DU HIER TUN?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Setze deine Ermittlung fort
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Alle Charaktere (DE)", href: "/de/characters", note: "Verifizierter Überblick über die fünf Hauptcharaktere" },
                { label: "Tag-2-Guide", href: "/de/walkthroughs/day-2", note: "Der Tag-2-Inhalt, in dem Jester als interaktiv eingeführt wurde" },
                { label: "Enden-Status", href: "/de/guides/endings", note: "Bestätigte vs. geplante Enden im gesamten Spiel" },
                { label: "Tag-1-Guide", href: "/de/walkthroughs/day-1", note: 'Der Kontext des Bad Endings "Missing", in dem Jester zuerst erschien' },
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
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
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
      </article>

      {/* ═══ DE-FUßLEISTE ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {DE_FOOTER_NOTE} Zuletzt überprüft am 16. Oktober 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/de/" className="text-circus-red hover:opacity-80">
                ← ZURÜCK (DE)
              </Link>
              <Link href="/characters/jester" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="de" />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }} />
    </main>
  );
}
