import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  HARLEQUIN_HEIGHT,
  HARLEQUIN_EYES,
  HARLEQUIN_GENDER,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  BIRTHDAY_STATUS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--harlequin)";

export const metadata: Metadata = {
  title: "Harlequin in The Freak Circus — Ende «Missing» & Charakterguide | Deutsch",
  description:
    "Harlequin ist einer der Hauptcharaktere von The Freak Circus und die Route, die mit dem bestätigten Ende «Missing» verbunden ist. Siehe verifizierte Fakten, Auftritte am Tag 1–2 und Routeninformationen.",
  keywords: [
    "The Freak Circus Harlequin",
    "Harlequin",
    "Harlequin-Routen-Guide",
    "Charakter Harlequin",
    "Freak Circus Charaktere",
    "Ende Missing",
  ],
  alternates: { canonical: "https://freak-circus.com/de/characters/harlequin" },
};

const profile = {
  role: "DER KÜNSTLER",
  status: "AKTIV",
  route: "VERFÜGBAR",
  firstEncounter: "Tag 1",
  endings: "1 bestätigt (Missing) + 1 geplant",
};

const stats = [
  { label: "GRÖSSE", value: HARLEQUIN_HEIGHT },
  { label: "AUGEN", value: HARLEQUIN_EYES },
  { label: "ENDEN", value: profile.endings },
  { label: "GESCHLECHT", value: HARLEQUIN_GENDER },
  { label: "ARCHETYP", value: HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "Verführerischer Rivale" : HARLEQUIN_ARCHETYPE },
  { label: "GEBURTSTAG", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "Nicht offiziell bekanntgegeben" : BIRTHDAY_STATUS_LABEL },
];

const endings = [
  {
    name: "Missing (schlechtes Ende)",
    type: "BESTÄTIGT",
    desc: "Das einzige namentlich bestätigte Ende. Mit Harlequins Route verbunden. Die meisten Spieler erreichen dieses Ende im ersten Durchlauf.",
  },
  {
    name: "Harlequins Ende (geplant)",
    type: "GEPLANT",
    desc: "Von der Entwicklerin auf itch.io unter «What is planned?» gelistet. Im aktuellen Build noch nicht implementiert.",
  },
];

const verifiedFacts = [
  {
    title: "Harlequin ist einer der beiden Hauptcharaktere",
    desc: "Am Tag 1 neben Pierrot eingeführt. Eine der beiden Hauptcharakter-Routen des Spiels.",
  },
  {
    title: "Das Ende «Missing» ist mit Harlequin verbunden",
    desc: "Das einzige in einer offiziellen Quelle oder im Wiki namentlich bestätigte Ende. Community-Berichte und YouTube-Let's-Plays bestätigen das.",
  },
  {
    title: "Harlequin hat Columbina getötet",
    desc: "Harlequin hat Columbina (Pierrots früheren Partner) vergiftet und verschlungen. Dies ist das zentrale Ereignis, das die Rivalität zwischen Pierrot und Harlequin antreibt.",
  },
  {
    title: "Es gibt Zelt-Inhalte am Tag 2",
    desc: "Harlequin hat am Tag 2 Szenen im Zelt. Die genauen Auslöser und Dialogzweige sind nicht verifiziert.",
  },
];

const unverifiedReports = [
  {
    title: "Dialog «You again» bei Wiederholungen",
    desc: "Einige Spieler berichten, dass Harlequin bei wiederholten Durchläufen «You again» sagt. Nicht verifiziert, ob es ein echtes Spielzitat oder eine Erfindung der Community ist.",
  },
  {
    title: "Aggressives vs. spielerisches Wahlsystem",
    desc: "Community-Mitglieder beschreiben Dialogoptionen, die zwischen neckischem und aggressivem Ton schwanken. Nicht verifiziert, ob sie zu unterschiedlichen Ergebnissen führen.",
  },
  {
    title: "Mehrere Endrouten",
    desc: "Unbekannt, ob Harlequins Route im aktuellen Build mehrere Enden hat (neben dem bestätigten «Missing»).",
  },
];

const evidenceRows = [
  {
    fact: "Einer der beiden Hauptcharaktere, seit Tag 1 im Prototyp v0.2",
    status: "✓ BESTÄTIGT",
    detail:
      "Die offizielle itch.io-Seite listet den Prototyp v0.2 mit Inhalt vom Tag 1; Harlequin erscheint seit Tag 1 neben Pierrot. Quelle: itch-page. Überprüft am 18.09.2026.",
  },
  {
    fact: "Hat am Tag 2 Szenen im Zelt",
    status: "✓ BESTÄTIGT",
    detail:
      "Tag 2 wurde am 03.12.2025 offiziell veröffentlicht, und diese Seite dokumentiert Harlequins Zelt-Inhalte am Tag 2. Überprüft am 18.09.2026.",
  },
  {
    fact: "Hat Columbina getötet (vergiftet und verschlungen), Ursprung der Rivalität mit Pierrot",
    status: "◐ BELEGT",
    detail:
      "Im Spiel durch die Columbina-Legende am Tag 2 dargestellt (veröffentlicht am 03.12.2025); keine Entwickleraussage über das Spiel hinaus. Überprüft am 18.09.2026.",
  },
  {
    fact: "Ein geplantes Harlequin-Ende ist auf itch.io gelistet",
    status: "✓ BESTÄTIGT",
    detail:
      "Der Abschnitt «What is planned?» auf itch.io listet ein Harlequin-Ende; im aktuellen Build noch nicht implementiert. Quelle: itch-page. Überprüft am 18.09.2026.",
  },
  {
    fact: "Mann, 187cm, giftgrüne Augen",
    status: "◐ BELEGT",
    detail:
      "Körperliche Details, wie auf dieser Seite angegeben (Geschlecht laut VNDB-Eintrag, keine offizielle Quelle der Entwicklerin). Community-Berichte; nicht unabhängig gegen offizielles Material verifiziert.",
  },
  {
    fact: "Das Ende «Missing» ist mit Harlequins Route verbunden",
    status: "△ COMMUNITY",
    detail:
      "Die Guide-Seiten dieser Website beschreiben die Verbindung als Community-Beobachtung; keine offizielle Quelle bestätigt den Zusammenhang. Quelle: Guides/Community-Berichte auf dieser Website.",
  },
  {
    fact: "Wiederholungsbewusstsein — die Zeile «You again» und variable Dialoge bei wiederholten Durchläufen",
    status: "△ UNVERIFIZIERT",
    detail:
      "Nur Spielerberichte; nicht verifiziert, ob die Zeile echter Spielinhalt oder eine Erfindung der Community ist. Community-Berichte.",
  },
];

const personalityTraits = [
  {
    title: "Chaotische Energie",
    text: "Harlequins Dialog wechselt unvorhersehbar zwischen alberner Komödie und echter Drohung. Spieler können nie sicher sein, mit welcher Version sie sprechen.",
  },
  {
    title: "Verführerischer Rivale",
    text: "Beschrieben als «charismatischer Rivale, der jede Interaktion in einen gefährlichen Test verwandelt». Er konkurriert mit Pierrot um die Aufmerksamkeit des Spielers.",
  },
  {
    title: "Getrieben von der Columbina-Legende",
    text: "Die Columbina-Legende am Tag 2 offenbart, dass Harlequin Columbina getötet hat (vergiftet und verschlungen). Dieses Ereignis ist der Ursprung der Rivalität zwischen Pierrot und Harlequin.",
  },
  {
    title: "Männlicher Charakter",
    text: "Harlequin ist ein Mann (laut VNDB bestätigt). Einige Community-Mitglieder gingen wegen der Beschreibung «verführerischer Rivale» zunächst vom Gegenteil aus.",
  },
];

const theories = [
  {
    title: "Harlequin erinnert sich an frühere Durchläufe",
    status: "UNVERIFIZIERT",
    desc: "Einige Spieler berichten von Dialogänderungen bei wiederholten Durchläufen. Nicht verifiziert, ob Harlequin einen «Wiederholungsbewusstsein» hat, wie er für Pierrot berichtet wird.",
  },
  {
    title: "Columbinas Tod treibt alles an",
    status: "TEILWEISE BESTÄTIGT",
    desc: "Es ist bestätigt, dass die Columbina-Legende am Tag 2 erscheint. Harlequin hat Columbina getötet, was die zentrale Rivalität mit Pierrot erklärt. Dies ist die am stärksten gestützte Theorie über die Erzählstruktur des Spiels.",
  },
];

const faqData = [
  {
    question: "Wer ist Harlequin in The Freak Circus?",
    answer:
      "Harlequin ist einer der beiden Hauptcharaktere von The Freak Circus, am Tag 1 als Pierrots verführerischer Rivale eingeführt. Er wird als manipulativ und besessen beschrieben und bildet mit dem Spielercharakter ein Begehrensdreieck.",
  },
  {
    question: "Welche Enden sind mit Harlequin verbunden?",
    answer:
      "Das bestätigte schlechte Ende «Missing» ist mit Harlequins Route verbunden. Es ist das einzige in einer offiziellen Quelle namentlich bestätigte Ende. Community-Berichte deuten darauf hin, dass mindestens ein offenes Ende ebenfalls mit seiner Route verbunden ist.",
  },
  {
    question: "Kann man Harlequin romantisch erobern?",
    answer:
      "Harlequin ist eine der Hauptcharakter-Routen in The Freak Circus. Das Spiel verzweigte Pfade basierend auf den Entscheidungen des Spielers, und Harlequins Route ist neben Pierrots einer der beiden Haupterzählstränge.",
  },
  {
    question: "Was ist die Spiegelszene?",
    answer:
      "Die Spiegelszene ist ein zentraler Story-Moment am Tag 2, der durch mehrere YouTube-Let's-Plays bestätigt ist. Sie scheint ein Wendepunkt in der Erzählung zu sein, der die Rivalität zwischen Pierrot und Harlequin betrifft.",
  },
  {
    question: "Wie ist Harlequins Beziehung zu Pierrot?",
    answer:
      "Harlequin und Pierrot sind Rivalen. Die Columbina-Legende am Tag 2 offenbart die Vorgeschichte ihrer Feindseligkeit. Diese Rivalität ist ein zentrales Plotelement des Spiels.",
  },
];

const relatedLinks = [
  { l: "Charakter Pierrot", h: "/de/characters/pierrot" },
  { l: "Columbina (Verstorben)", h: "/de/characters/columbina" },
  { l: "Alle Enden", h: "/de/endings" },
  { l: "Theorien", h: "/de/theories" },
  { l: "Harlequin-Routen-Guide", h: "/de/walkthroughs/harlequin-true-route" },
];

const decisionLinks = [
  { label: "Routeninformationen ansehen", href: "/de/walkthroughs/harlequin-true-route", note: "Community-Walkthrough zu Harlequins Route und dem Kontext des Endes «Missing»" },
  { label: "Status der Enden ansehen", href: "/de/guides/endings", note: "Bestätigte vs. geplante Enden im gesamten Spiel" },
  { label: "Verwandter Walkthrough", href: "/de/walkthroughs/day-1", note: "Wahlen am Tag 1, die zum schlechten Ende «Missing» führen" },
  { label: "Evidenz einreichen", href: "/de/contribute", note: "Helfen Sie uns, Aussagen über diesen Charakter zu verifizieren" },
];

export default function DeHarlequinPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/harlequin-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} /> DOSSIER 02
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              HARLEQUIN
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                STATUS: {profile.status}
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ROUTE: {profile.route}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
              {stats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                  <div className="text-paper text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                SUBJEKTANALYSE
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Wer ist Harlequin?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  KURZE ANTWORT
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Harlequin</strong> ist {HARLEQUIN_HEIGHT} gross und
                  hat giftgrüne Augen. Er ist Pierrots verführerischer Rivale und der Charakter, der
                  mit dem bestätigten schlechten Ende «Missing» verbunden ist. Harlequin hat Columbina
                  getötet (vergiftet und verschlungen), das zentrale Ereignis, das die Rivalität
                  zwischen Pierrot und Harlequin antreibt.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Harlequin ist einer der beiden Hauptcharaktere von The Freak Circus, am Tag 1
                eingeführt. {HARLEQUIN_DESCRIPTION} Die Columbina-Legende am Tag 2 offenbart die
                Vorgeschichte seines Konflikts mit Pierrot.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Das bestätigte Ende «Missing» ist mit Harlequins Route verbunden. Die Entwicklerin
                hat zudem ein geplantes Ende für Harlequin auf itch.io gelistet, das aber noch nicht
                implementiert ist.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/harlequin-hero-new.webp"
                  alt="Porträt von Harlequin"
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

        {/* ═══ VERIFIED FACTS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              VERIFIZIERTE FAKTEN
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Was wir wissen
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {verifiedFacts.map((fact, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="font-label text-[0.55rem] mb-2 text-status-confirmed">
                    ✓ BESTÄTIGT
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{fact.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{fact.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ UNVERIFIED ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              UNVERIFIZIERTE BERICHTE
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Community-Berichte
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500 mb-6">
              <p className="text-on-surface/60 text-sm">
                Die folgenden Details werden von Community-Mitgliedern berichtet, aber NICHT
                unabhängig verifiziert.
              </p>
            </div>
            <div className="space-y-4">
              {unverifiedReports.map((r, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{ borderLeft: "3px solid var(--status-unverified)" }}
                >
                  <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                    △ UNVERIFIZIERT
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              EVIDENZMATRIX
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Was wissen wir wirklich?
            </h2>
            <div className="space-y-4">
              {evidenceRows.map((row, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div
                    className={`font-label text-[0.55rem] mb-2 ${
                      row.status.startsWith("✓")
                        ? "text-status-confirmed"
                        : row.status.startsWith("◐")
                          ? "text-status-likely"
                          : "text-status-unverified"
                    }`}
                  >
                    {row.status}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{row.fact}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ENDINGS ═══ */}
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
              Enden von Harlequins Route
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {endings.map((e, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{
                    borderLeft: `3px solid ${
                      e.type === "BESTÄTIGT" ? "var(--status-confirmed)" : "var(--status-likely)"
                    }`,
                  }}
                >
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{
                      color:
                        e.type === "BESTÄTIGT" ? "var(--status-confirmed)" : "var(--status-likely)",
                      border: `1px solid ${
                        e.type === "BESTÄTIGT"
                          ? "rgba(76,175,110,0.3)"
                          : "rgba(196,154,60,0.3)"
                      }`,
                      background:
                        e.type === "BESTÄTIGT"
                          ? "rgba(76,175,110,0.08)"
                          : "rgba(196,154,60,0.08)",
                    }}
                  >
                    {e.type}
                  </span>
                  <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-dim-paper text-xs mt-6">
              Quelle: itch.io (garula.itch.io/the-freak-circus) — «Current Features» und «What is
              planned?»
            </p>
          </div>
        </section>

        {/* ═══ PERSONALITY ═══ */}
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

        {/* ═══ THEORIES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              COMMUNITY-THEORIEN
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Verwandte Theorien
            </h2>
            <div className="space-y-4">
              {theories.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.status === "TEILWEISE BESTÄTIGT"
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      🧠 THEORIE
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/theories"
                className="font-label text-[0.55rem] text-primary hover:underline"
              >
                ALLE THEORIEN ANSEHEN (EN) →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ RELATED ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              VERWANDTE AKTEN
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

        {/* ═══ DECISION LINKS ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 items-center gap-3 flex" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              WAS KANN ICH HIER TUN?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Setzen Sie Ihre Untersuchung fort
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

        {/* ═══ FAQ ═══ */}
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
              Fragen und Antworten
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

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            Diese Seite verwendet dasselbe Register verifizierter Fakten wie die englische Version.
            Überprüft am 28. September 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← ZURÜCK /DE/
            </Link>
            <Link href="/characters/harlequin" className="text-faint-paper hover:text-paper">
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
