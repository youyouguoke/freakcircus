import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  PIERROT_HEIGHT,
  PIERROT_EYES,
  PIERROT_ARCHETYPE,
  PLAYTIME_LABEL,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  BIRTHDAY_STATUS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--pierrot)";

export const metadata: Metadata = {
  title: "Pierrot in The Freak Circus — Charakter- & Routenführer | Deutsch",
  description:
    "Pierrot ist einer der zwei Hauptcharaktere in The Freak Circus. Die Route vom Tag 1–2, bestätigte Fakten, der Status der Enden und die Geschichte hinter seiner Rivalität mit Harlequin.",
  keywords: [
    "The Freak Circus Pierrot",
    "Pierrot",
    "Pierrot Charakter",
    "Pierrot-Routenführer",
    "stiller Yandere",
    "198cm",
  ],
  alternates: { canonical: "https://freak-circus.com/de/characters/pierrot" },
  openGraph: {
    title: "Pierrot in The Freak Circus — Charakter- & Routenführer",
    description:
      "Pierrot ist einer der zwei Hauptcharaktere in The Freak Circus. Die Route vom Tag 1–2, bestätigte Fakten, der Status der Enden und die Geschichte hinter seiner Rivalität mit Harlequin.",
    type: "website",
    url: "https://freak-circus.com/de/characters/pierrot",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot — Charakterprofil & Routenführer | Freak Circus Hub",
    description:
      "Pierrots Charakterprofil in The Freak Circus. 198cm, goldene Augen, stiller Yandere. Eine der zwei Hauptcharakter-Routen.",
  },
};

const charNavItems = [
  { label: "Profil", href: "#profile" },
  { label: "Route", href: "#route" },
  { label: "Enden", href: "#endings" },
  { label: "Persönlichkeit", href: "#personality" },
  { label: "Theorien", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const heroStats = [
  { label: "GRÖSSE", value: PIERROT_HEIGHT },
  { label: "AUGEN", value: PIERROT_EYES === "Golden" ? "Gold" : PIERROT_EYES },
  { label: "ENDEN", value: "0 bestätigt (1 geplant)" },
  { label: "ARCHETYP", value: PIERROT_ARCHETYPE === "Silent Yandere" ? "Stiller Yandere" : PIERROT_ARCHETYPE },
  { label: "GEBURTSTAG", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "Nicht offiziell bekanntgegeben" : BIRTHDAY_STATUS_LABEL },
];

const personalityTraits = [
  {
    title: "Still & beobachtend",
    text: 'Pierrots Grundzustand ist stille Beobachtung. Er beobachtet, statt teilzunehmen, spricht in Fragmenten und reagiert auf die Entscheidungen des Spielers mit verzögerten emotionalen Reaktionen. Beschrieben als "quiet, watchful, and deeply possessive" (still, wachsam und tief besitzergreifend).',
  },
  {
    title: "Besitzergreifende Bindung",
    text: "Wenn der Spieler mit anderen Charakteren interagiert, verändert sich Pierrots Dialog. Er erwähnt die Abwesenheit des Spielers, hinterfragt dessen Loyalität und kann in späteren Szenen den Spieler wegen anderer Beziehungen direkt konfrontieren.",
  },
  {
    title: "Yandere-Tendenzen",
    text: "Community-Analysen identifizieren klassische Yandere-Muster: anfängliche Güte, die obsessives Verhalten maskiert, und emotionale Abhängigkeit, die kontrollierend wird. Es ist eine Interpretation der Community, kein offizielles Label.",
  },
  {
    title: "Getrieben von der Columbina-Legende",
    text: "Die Columbina-Legende am Tag 2 liefert Kontext für Pierrots Verhalten. Da der MC Columbina ähnelt (die von Harlequin getötet wurde), übertrug Pierrot seine Obsession auf den MC.",
  },
];

const evidenceRows: { fact: string; status: string; statusClass: string; detail: string }[] = [
  {
    fact: "Pierrot ist eine der zwei Hauptcharakter-Routen (neben Harlequin), eingeführt am Tag 1",
    status: "✓ BESTÄTIGT",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "Zwei unabhängige Tag-1-Walkthroughs führen durch den Tag-1-Pierrot/Harlequin-Inhalt. Quelle: guide-day1-missing. Geprüft am 18. September 2026.",
  },
  {
    fact: "Die Columbina-Legende am Tag 2 erklärt seine Rivalität mit Harlequin (Columbina wurde von Harlequin getötet)",
    status: "◐ TEILWEISE BESTÄTIGT",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "Der Tag-2-Zeltinhalt wurde vom offiziellen Devlog bestätigt (Tag-2-Update vom 03.12.2025, Quelle: devlog-almost-there); die Legenden-Erzählung selbst ist auf dieser Seite und in Community-Walkthroughs dokumentiert, nicht direkt aus einer offiziellen Quelle zitiert. Geprüft am 18. September 2026.",
  },
  {
    fact: `Der aktuelle Build hat ${ENDINGS_CONFIRMED} bestätigtes Ende ("Missing") plus ${ENDINGS_PLANNED} geplante; Pierrots eigenes Ende ist geplant, aber nicht implementiert`,
    status: "✓ BESTÄTIGT",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail: `Offizielle itch.io-Seite: ${CURRENT_VERSION} listet 1 schlechtes Ende unter den aktuellen Features und 4 geplante Enden; Pierrots Ende erscheint unter "What is planned?". Quelle: itch-page. Stimmt mit ENDINGS_STATUS_SENTENCE in site-facts überein. Geprüft am 18. September 2026.`,
  },
  {
    fact: `Das einzige bestätigte Ende, "Missing" (Tag 1), ist mit Harlequins Route verbunden, nicht mit Pierrots`,
    status: "◐ TEILWEISE BESTÄTIGT",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      'Zwei unabhängige Tag-1-Walkthroughs bestätigen, dass das Ende "Missing" durch Tag-1-Entscheidungen ausgelöst wird und dass Tag 2 keine Enden hat. Quelle: guide-day1-missing. Geprüft am 18. September 2026.',
  },
  {
    fact: "Pierrots Dialog kann sich zwischen wiederholten Durchläufen ändern (wiederholungsbewusstes Verhalten)",
    status: "◐ GEMEINDE",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "Nur Berichte aus der Community — nicht unabhängig verifiziert und von der Entwicklerin nicht bestätigt.",
  },
  {
    fact: "Versteckte Zähler oder Savegame-Mechaniken steuern Pierrots Verhalten",
    status: "🧠 THEORIE",
    statusClass: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail: "Interpretive Spekulation (z. B. konkrete Speicher-Offsets) ohne reproduzierbare Beweise und ohne offizielle Stellungnahme in beide Richtungen.",
  },
];

const communityTips = [
  "Speichere vor wichtigen Dialogentscheidungen — manche können dich in konkrete Routen sperren",
  "Achte auf die Columbina-Legende am Tag 2, um den Kontext zu verstehen",
  "Tag 1 etabliert die Dynamik Pierrot vs. Harlequin — wähle mit Bedacht",
  "Mehrere Durchläufe können unterschiedliche Dialogvariationen enthüllen (unbestätigt)",
];

const theories = [
  {
    title: "Pierrot erinnert sich an frühere Durchläufe",
    status: "△ UNBESTÄTIGT",
    statusClass: "text-status-unverified border border-status-unverified/30 bg-status-unverified/8",
    desc: "Manche Spieler berichten, dass sich Pierrots Dialog nach wiederholten Durchläufen ändert. Behauptungen über konkrete Savegame-Mechaniken (z. B. versteckte Zähler bei Offset 0x4A20) sind unbestätigte Community-Spekulation. Siehe /theories (EN) für die vollständige Diskussion.",
  },
  {
    title: "Columbinas Tod treibt alles an",
    status: "◐ TEILWEISE BESTÄTIGT",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "Es ist bestätigt, dass die Columbina-Legende am Tag 2 erscheint. Sie erklärt die Rivalität zwischen Pierrot und Harlequin: Harlequin tötete Columbina, Pierrots frühere Partnerin. Es ist das zentrale Ereignis, das die Geschichte vorantreibt.",
  },
];

const relatedFiles = [
  { label: "Harlequin-Charakter", href: "/de/characters/harlequin" },
  { label: "Columbina (Verstorben)", href: "/de/characters/columbina" },
  { label: "Alle Enden", href: "/de/endings" },
  { label: "Theorien", href: "/de/theories" },
  { label: "Pierrot-Routen-Walkthrough", href: "/de/walkthroughs/pierrot-main-route" },
];

const decisionLinks = [
  { label: "Routeninformationen ansehen", href: "/de/walkthroughs/pierrot-main-route", note: "Schritt-für-Schritt-Walkthrough der Pierrot-Route" },
  { label: "Endstatus ansehen", href: "/de/guides/endings", note: "Bestätigte vs. geplante Enden im gesamten Spiel" },
  { label: "Verwandter Walkthrough", href: "/de/walkthroughs/day-2", note: "Tag-2-Zeltrouten, in denen die Columbina-Legende erscheint" },
  { label: "Charakterführer", href: "/de/characters", note: "Die 5 Hauptcharaktere auf Deutsch" },
];

const faqData = [
  {
    question: "Wer ist Pierrot in The Freak Circus?",
    answer:
      `Pierrot ist ein ${PIERROT_HEIGHT} großer Darsteller mit goldenen Augen, beschrieben als stiller Yandere. Er wird vom MC besessen, nachdem der Spieler ihn vor einem Angreifer verteidigt, während er Circus-Flyer verteilte.`,
  },
  {
    question: "Was ist zwischen Pierrot und Harlequin passiert?",
    answer:
      "Pierrot stach Harlequin 5 Mal nieder. Harlequin tötete und fraß Columbina (Pierrots frühere Partnerin). Weil der MC Columbina ähnelt, wurde Pierrot von ihm/ihr besessen.",
  },
  {
    question: "Erinnert sich Pierrot an frühere Durchläufe?",
    answer:
      "Manche Spieler berichten, dass sich Pierrots Dialog nach wiederholten Durchläufen zu ändern scheint und möglicherweise frühere Entscheidungen referenziert. Dies wurde jedoch nicht unabhängig verifiziert, und Behauptungen über konkrete Savegame-Mechaniken (wie versteckte Zähler) sind unbestätigte Community-Spekulation.",
  },
  {
    question: "Hat Pierrot ein bestätigtes Ende?",
    answer:
      'Nein. Das einzige im aktuellen Build bestätigte Ende ist "Missing" (mit Harlequins Route verbunden). Die Entwicklerin hat auf itch.io ein geplantes Ende für Pierrot gelistet, aber es ist noch nicht implementiert.',
  },
  {
    question: "Ist Pierrot yandere?",
    answer:
      "Community-Analysen deuten darauf hin, dass Pierrot Yandere-Tendenzen zeigt — besitzergreifendes, beschützendes und emotional abhängiges Verhalten, das eskaliert, wenn der Spieler mit anderen Charakteren interagiert. Es ist eine Interpretation der Community, kein offizielles Label.",
  },
];

export default function DePierrotPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Anker-Navigation (statisch) */}
      <nav className="max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-32">
        <div className="flex flex-wrap gap-2 border-b border-dark-border pb-4">
          {charNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[0.55rem] tracking-widest px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pierrot-hero.webp"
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
              FALLAKTE 01
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              PIERROT
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">DER CLOWN</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                STATUS: AKTIV
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ROUTE: VERFÜGBAR
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
            {heroStats.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WER IST PIERROT? ═══ */}
      <section id="profile" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                SUBJEKTANALYSE
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Wer ist Pierrot?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  KURZE ANTWORT
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Pierrot</strong> ist ein {PIERROT_HEIGHT} großer
                  Darsteller mit goldenen Augen, beschrieben als stiller Yandere. Er wird vom MC
                  besessen, nachdem der Spieler ihn vor einem Angreifer verteidigt. Seine frühere
                  Partnerin, Columbina, wurde von Harlequin getötet (vergiftet und gefressen). Die
                  Entwicklerin hat ein eigenes Ende für Pierrot geplant, aber es ist noch nicht
                  implementiert.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Pierrot ist einer der zwei Hauptcharaktere von The Freak Circus, eingeführt am Tag 1.
                Er wird als still, wachsam und tief besitzergreifend beschrieben. Die
                Columbina-Legende am Tag 2 enthüllt die Vorgeschichte hinter seiner Rivalität mit
                Harlequin.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Einige Community-Mitglieder berichten, dass sich Pierrots Dialog zwischen Durchläufen
                ändern kann, was auf mögliches wiederholungsbewusstes Verhalten hindeutet. Konkrete
                Mechaniken wie versteckte Zähler bleiben jedoch unbestätigte Community-Spekulation.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pierrot-hero.webp" alt="Porträt von Pierrot" className="w-full object-cover img-cinematic" />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">PORTRÄT DES SUBJEKTS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ROUTEN-ÜBERSICHT ═══ */}
      <section id="route" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ROUTENDATEN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            Pierrots Route
          </h2>
          <div className="space-y-4 max-w-3xl">
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ✓ VERIFIZIERT
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Pierrot ist eine der zwei Hauptcharakter-Routen (neben Harlequin)</li>
                <li>• Eingeführt am Tag 1; die Geschichte vertieft sich in den Tag-2-Zeltrouten</li>
                <li>• Die Columbina-Legende am Tag 2 erklärt seine Rivalität mit Harlequin</li>
                <li>• Community-Spieler melden etwa {PLAYTIME_LABEL} für beide Tage zusammen</li>
              </ul>
            </div>
            <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                ? UNBESTÄTIGT
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Ob Pierrot im aktuellen Build mehrere Endpfade hat, ist unbekannt</li>
                <li>• Konkrete Dialogauslöser und Szenen-Nummern wurden nicht unabhängig bestätigt</li>
                <li>• Ob es einen «wiederholungsbewussten Dialog» gibt, ist in der Community umstritten</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ENDEN ═══ */}
      <section id="endings" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            STATUS DER ENDEN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Pierrots Enden
          </h2>

          <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-3">
              GEPLANT — NICHT IM SPIEL
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">Pierrots Ende</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              Die Entwicklerin hat auf der offiziellen itch.io-Seite unter «What is planned?» ein
              geplantes Ende für Pierrot gelistet. Dieses Ende ist im aktuellen Build
              ({CURRENT_VERSION}) <strong>noch nicht implementiert</strong>. Die Entwicklerin erklärt
              außerdem: «the script is still a work in progress, so no endings are fully planned
              yet» (das Skript ist noch in Arbeit, daher ist noch kein Ende vollständig geplant).
            </p>
            <p className="text-dim-paper text-xs mt-3">Quelle: itch.io ({ITCH_IO_URL})</p>
          </div>

          <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
            <div className="font-label text-[0.55rem] mb-2 text-status-unverified">HINWEIS</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Das einzige im aktuellen Build bestätigte Ende ist &quot;Missing&quot; (schlechtes
              Ende), das mit der Route von <strong>Harlequin</strong> verbunden ist, nicht mit der von
              Pierrot. Ob Pierrots Route im aktuellen Build irgendein Ende hat, ist unbestätigt.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ PERSÖNLICHKEIT ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            VERHALTENSANALYSE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Persönlichkeitsanalyse
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((trait, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{trait.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{trait.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BEWEISMATRIX ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            BEWEISMATRIX
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Was wissen wir wirklich?
          </h2>
          <div className="archive-card">
            <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
              FAKT / STATUS — KLICKE AUF EINE ZEILE, UM ZU SEHEN, WARUM
            </div>
            <div className="divide-y divide-dark-border/50">
              {evidenceRows.map((row) => (
                <details key={row.fact} className="group">
                  <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none group">
                    <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                      {row.fact}
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${row.statusClass}`}>
                        {row.status}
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
                      {row.detail}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ COMMUNITY-TIPPS ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TIPPS DER COMMUNITY
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            Pierrots Route spielen
          </h2>
          <div className="grid md:grid-cols-2 gap-3 max-w-3xl">
            {communityTips.map((step, i) => (
              <div key={i} className="archive-card flex items-start gap-3 py-3 px-4">
                <span className="font-label text-[0.5rem] shrink-0 mt-0.5" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-faint-paper text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ THEORIEN ═══ */}
      <section id="theories" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            THEORIEN DER COMMUNITY
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Verwandte Theorien
          </h2>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between mb-3 gap-4">
                  <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">
              ALLE THEORIEN ANSEHEN (EN) →
            </Link>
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

      {/* ═══ ENTSCHEIDUNGSLINKS ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            WAS KANNST DU AB HIER TUN?
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            Setz deine Ermittlungen fort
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
      <section id="faq" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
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

      {/* ═══ FUSSZEILEN-LEISTE ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            Diese Seite verwendet dasselbe Register verifizierter Fakten wie die englische Version.
            Geprüft am 14. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← ZURÜCK ZUR DEUTSCHEN STARTSEITE /DE/
            </Link>
            <Link href="/characters/pierrot" className="text-faint-paper hover:text-paper">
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
