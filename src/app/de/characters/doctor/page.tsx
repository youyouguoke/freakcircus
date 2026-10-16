import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--doctor)";

const deEndingsSentence = `Die aktuelle Version hat ${ENDINGS_CONFIRMED} bestätigtes Ende («Missing»). Die Entwicklerin hat ${ENDINGS_PLANNED} geplante Enden auf itch.io gelistet, aber noch keines ist implementiert.`;

export const metadata: Metadata = {
  title: "The Doctor in The Freak Circus — Charakter-Guide & Routen-Status",
  description:
    "The Doctor ist der Arzt des Zirkus in The Freak Circus und im Inhalt von Tag 2 zu sehen. Siehe seine bekannten Auftritte, Charakter-Infos und den aktuellen Status der Route und der Enden.",
  keywords: [
    "The Freak Circus Doctor",
    "The Doctor Charakter",
    "Freak Circus Charaktere",
    "Tag-2-Charakter",
    "The Doctor Guide",
  ],
  alternates: { canonical: "https://freak-circus.com/de/characters/doctor" },
};

const statGrid = [
  { label: "FUNKTION", value: "Zirkusarzt" },
  { label: "STATUS", value: "Aktiv" },
  { label: "ENDEN", value: "Keines bestätigt" },
  { label: "WAHRNEHMUNG", value: "★★★★★" },
];

const classificationRows = [
  { l: "BEZEICHNUNG", v: "The Doctor" },
  { l: "KLASSIFIKATION", v: "Entität des Zirkus" },
  { l: "FUNKTION", v: "Zirkusarzt" },
  { l: "BESTÄTIGTE ENDEN", v: "Keines" },
  { l: "BEKANNTE AUFRITTE", v: "Ende «Missing» von Tag 1; Routen im Zelt von Tag 2" },
];

const evidenceRows = [
  {
    fact: "Zirkusarzt; tatsächlich im Zelt-Inhalt von Tag 2 eingeführt",
    status: "VERIFIZIERT",
    detail:
      "Offizieller Devlog «Almost there!» (Nov 2025): Das Tag-2-Update «wird dich ... the Doctor vorstellen». Quelle: devlog-almost-there. Verifiziert am 18.09.2026.",
  },
  {
    fact: "Erscheint in der Szene des schlechten Endes «Missing» von Tag 1",
    status: "GESTÜTZT",
    detail:
      "Der Devlog erwähnt Spieler, die sich «vom schlechten Missing-Ende» an ihn erinnern; das Missing-Ende liegt vor Tag 2, laut zwei unabhängigen Tag-1-Guides. Verifiziert am 18.09.2026.",
  },
  {
    fact: "Kein bestätigtes Ende in Verbindung mit einer eigenen The-Doctor-Route",
    status: "VERIFIZIERT",
    detail:
      "Die «Current Features» auf itch.io listen genau 1 schlechtes Ende; kein Ende der The-Doctor-Route ist in v0.2 implementiert. Verifiziert am 18.09.2026.",
  },
  {
    fact: "Ungewöhnliche Dialogmuster / mögliche Voraussage",
    status: "COMMUNITY",
    detail:
      "Berichte von Spielern in Tag-2-Playthroughs. Nicht unabhängig verifiziert; von der Entwicklerin nicht kommentiert.",
  },
  {
    fact: "Meta-Bewusstsein des Spielers oder der Spielstruktur",
    status: "THEORIE",
    detail: "Interpretative Spekulation. Es gibt keine offizielle Stellungnahme in irgendeine Richtung.",
  },
  {
    fact: "Mit The Doctor verbundene versteckte Dateien oder Items",
    status: "NICHT VERIFIZIERT",
    detail:
      "Von Community-Mitgliedern spekuliert; keine reproduzierbare Evidenz für einen bestimmten Ort oder Inhalt.",
  },
];

const hiddenTriggers = [
  {
    title: "Von der Community beobachtetes Verhalten",
    desc: "Spieler berichteten von ungewöhnlichen Dialogmustern von The Doctor im Inhalt von Tag 2. Ob diese Beobachtungen beabsichtigtes Design oder Interpretation der Spieler darstellen, ist nicht verifiziert.",
  },
  {
    title: "Gemeldete versteckte Inhalte",
    desc: "Community-Mitglieder spekulieren über mit The Doctor verbundene versteckte Dateien oder Items. Es gibt keine unabhängige Verifizierung bestimmter Orte oder Inhalte.",
  },
];

const personalityTraits = [
  {
    title: "Klinische Haltung",
    text: "The Doctor gibt sich in Interaktionen distanziert und klinisch. Ob dahinter ein tieferes Bewusstsein steckt oder es nur das Charakter-Archétyp ist, ist nicht verifiziert.",
  },
  {
    title: "Rolle als Beobachter",
    text: "Community-Mitglieder bemerkten, dass The Doctor andere Charaktere und Ereignisse zu beobachten scheint. Ob das Meta-Bewusstsein darstellt oder Standard-Narrativfunktion, ist nicht verifiziert.",
  },
  {
    title: "Verbindung zu Ticket Taker",
    text: "Beide Charaktere erscheinen im Zelt-Inhalt von Tag 2. Ob eine tiefere narrative Verbindung besteht, ist unverifizierte Spekulation der Community.",
  },
];

const relatedLinks = [
  { l: "Alle Charaktere", h: "/de/characters" },
  { l: "Ticket Taker", h: "/de/characters/ticket-taker" },
  { l: "Alle Theorien", h: "/de/theories" },
  { l: "Alle Enden", h: "/de/endings" },
];

const decisionLinks = [
  {
    label: "Routen-Infos ansehen (EN)",
    href: "/walkthroughs/day-2",
    note: "Routen im Zelt von Tag 2, in denen The Doctor erscheint",
  },
  {
    label: "Status der Enden ansehen (EN)",
    href: "/guides/endings",
    note: "Bestätigte vs. geplante Enden im gesamten Spiel",
  },
  {
    label: "Tag-1-Guide (EN)",
    href: "/walkthroughs/day-1",
    note: "Der Kontext des schlechten Endes «Missing»",
  },
  {
    label: "Evidenz einreichen (EN)",
    href: "/contribute",
    note: "Hilf mit, Aussagen über diesen Charakter zu verifizieren",
  },
];

const faqData = [
  {
    question: "Wer ist The Doctor in The Freak Circus?",
    answer:
      "The Doctor ist der Zirkusarzt, der in Tag 2 eingeführt wird. Erscheint in Horror-Szenen im Zelt neben Ticket Taker. Sein Verhalten ist klinisch und distanziert.",
  },
  {
    question: "Hat The Doctor eine Route?",
    answer:
      "The Doctor erscheint in den Routen im Zelt von Tag 2. Ob er eine eigene spielbare Route mit spezifischen Enden hat, ist nicht verifiziert. Community-Mitglieder spekulieren über versteckte Mechaniken, aber es gibt keine unabhängige Verifizierung.",
  },
  {
    question: "Ist The Doctor mit Ticket Taker verbunden?",
    answer:
      "Beide erscheinen in den Routen im Zelt von Tag 2. Ob es eine tiefere Verbindung zwischen ihnen gibt, ist unverifizierte Spekulation der Community.",
  },
  {
    question: "Hat The Doctor Enden?",
    answer: `${deEndingsSentence} Ob eines mit The Doctor verbunden ist, ist nicht verifiziert.`,
  },
  {
    question: "Welche Rolle spielt The Doctor in der Geschichte?",
    answer:
      "The Doctor ist einer der drei Charaktere, die im Tag-2-Update hinzugefügt wurden. Erscheint im Zelt-Inhalt neben Jester und Ticket Taker.",
  },
];

export default function DeDoctorPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article>
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/doctor-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div>
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span className="inline-block w-8 h-px" style={{ background: accent }} />
                AKTE 03
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                THE DOCTOR
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                DER ARZT
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  STATUS: AKTIV
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  ERSTE BEGEGNUNG: Tag 1 (Szene des Endes «Missing»); Tag 2 (Zelt-Routen)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {statGrid.map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                SUBJEKT-ANALYSE
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Wer ist The Doctor?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  KURZE ANTWORT
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">The Doctor</strong> ist der Arzt des Zirkus, der
                  im Zelt-Inhalt von Tag 2 erscheint. Gibt sich klinisch und distanziert. Ob eine
                  tiefere narrative Bedeutung oder Meta-Bewusstsein dahintersteckt, ist
                  unverifizierte Spekulation der Community.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Berichte aus der Community deuten darauf hin, dass The Doctor Ereignisse
                referenzieren könnte, bevor sie eintreten. Ob das beabsichtigtes Design oder
                Interpretation der Spieler ist, bleibt unverifiziert.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/doctor-hero-new.webp"
                  alt="Porträt von The Doctor"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    PORTRÄT DES SUBJEKTS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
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
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      BEDROHUNGSSTUFE
                    </div>
                    <p className="text-faint-paper text-sm">
                      Die Bedrohungsstufe von The Doctor ist unklar — seine klinische Haltung
                      irritiert einige Spieler, aber ob das auf Gefahr hinweist, ist nicht
                      verifiziert.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">WAHRNEHMUNG</div>
                    <p className="text-faint-paper text-sm">
                      Einige Spieler interpretieren die Dialoge von The Doctor als Meta-Bewusstsein,
                      aber das bleibt unverifizierte Spekulation.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  KLASSIFIZIERUNGSDATEN
                </div>
                <div className="space-y-4">
                  {classificationRows.map((i) => (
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

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              EVIDENZ-MATRIX
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Was wissen wir tatsächlich?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                FAKT / STATUS — KLICKE AUF EINE ZEILE, UM DAS WARUM ZU SEHEN
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r, i) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${evidenceStatusStyle(r.status)}`}
                        >
                          {r.status}
                        </span>
                        <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                          [+]
                        </span>
                        <span
                          className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                          style={{ color: accent }}
                        >
                          [−]
                        </span>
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

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              VERBORGENE MECHANIKEN
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Versteckte Dialog-Auslöser
            </h2>
            <div className="space-y-4">
              {hiddenTriggers.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{ color: accent, border: `1px solid ${accent}33`, background: `${accent}0D` }}
                  >
                    EVIDENZ {String(i + 1).padStart(3, "0")}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ENDEN-KATALOG
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Enden der The-Doctor-Route
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  KEIN ENDE BESTÄTIGT
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                The Doctor hat keine bestätigten Enden, die mit einer eigenen Route verbunden
                wären. Ob ein Ende spezifisch mit The Doctor verknüpft ist, ist nicht verifiziert.
              </p>
              <p className="text-muted-paper text-xs mt-3">{deEndingsSentence}</p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              VERHALTENSANALYSE
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Persönlichkeitsanalyse
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              THEORIE-VERBINDUNGEN
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Fan-Theorien
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Community-Mitglieder spekulieren über die Rolle von The Doctor in der Erzählung,
                einschließlich Theorien über Meta-Bewusstsein und Verbindungen zur Natur des
                Zirkus. Ob eine dieser Theorien stimmt, ist nicht verifiziert.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Für die vollständige Liste der Community-Theorien siehe die{" "}
                <Link
                  href="/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Theorien-Zentrale (EN)
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              VERWANDTE DATEIEN
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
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

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              WAS KANN ICH AB HIER TUN?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Setze deine Ermittlung fort
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {decisionLinks.map((l) => (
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

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              HÄUFIGE FRAGEN
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Fragen & Antworten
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

        <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {DE_FOOTER_NOTE} Überprüft am 28. September 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/de/characters" className="text-circus-red hover:opacity-80">
                ← ZURÜCK ZU /DE/CHARACTERS
              </Link>
              <Link href="/characters/doctor" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </section>
      </article>
      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}

function evidenceStatusStyle(status: string): string {
  switch (status) {
    case "VERIFIZIERT":
      return "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8";
    case "GESTÜTZT":
      return "text-status-likely border-status-likely/30 bg-status-likely/8";
    case "COMMUNITY":
    case "NICHT VERIFIZIERT":
      return "text-status-unverified border-status-unverified/30 bg-status-unverified/8";
    case "THEORIE":
      return "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8";
    default:
      return "text-faint-paper border-dark-border bg-dark-border/20";
  }
}
