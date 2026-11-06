import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import {
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_TOTAL,
  PLANNED_ENDINGS_LIST,
  CURRENT_VERSION,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const endingsFaqData = [
  {
    question: "Wie viele Enden hat The Freak Circus?",
    answer: `Die aktuelle Version hat ${ENDINGS_TOTAL} bestätigtes Ende: ${ENDINGS_BAD} schlechtes Ende («Missing»). Die Entwicklerin hat ${ENDINGS_PLANNED} weitere Enden geplant (${PLANNED_ENDINGS_LIST.join(", ")}), aber sie wurden noch NICHT implementiert. Die Entwicklerin erklärt: "the script is still a work in progress, so no endings are fully planned yet." (das Drehbuch befindet sich noch in Arbeit, daher ist noch kein Ende vollständig geplant).`,
  },
  {
    question: "Was ist das wahre Ende von The Freak Circus?",
    answer:
      "Kein Ende wird allgemein als das wahre Ende akzeptiert. Die Entwicklerin hat kein kanonisches Ende bestätigt.",
  },
  {
    question: "Was ist das bestätigte schlechte Ende?",
    answer:
      "«Missing» ist das einzige Ende, das für die aktuelle Version als existent bestätigt wurde. Es ist ein schlechtes Ende (Bad Ending). Auslöser bestätigt: die Option «Do nothing» (nichts tun) in der Eröffnungs-Konfrontation von Tag 1.",
  },
  {
    question: "Gibt es die geplanten Ende in der Demo?",
    answer: `Nein. Die ${ENDINGS_PLANNED} geplanten Enden (Pierrot's, Harlequin's, Protagonist's und "All together") sind in "What is planned?" auf der offiziellen itch.io-Seite aufgelistet. Sie sind in der aktuellen Version ${CURRENT_VERSION} noch nicht implementiert.`,
  },
  {
    question: "Wird es in Zukunft mehr Enden geben?",
    answer:
      'Ja. Die Entwicklerin hat 4 konkrete geplante Enden und Inhalte für Tag 3 aufgelistet. Aber sie warnt auch: "the script is still a work in progress, so no endings are fully planned yet." (das Drehbuch befindet sich noch in Arbeit, daher ist noch kein Ende vollständig geplant).',
  },
];

const endingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: endingsFaqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "Enden von The Freak Circus — Guide zu allen Enden, Routen und Voraussetzungen | Deutsch",
  description:
    "Guide zu den Enden von The Freak Circus auf Deutsch: 1 bestätigtes Ende («Missing», schlechtes Ende) und 4 von der Entwicklerin geplante Enden, die noch nicht implementiert sind. Mit Routenanalyse, Community-Fundstücken und Zeitleiste.",
  keywords: [
    "The Freak Circus Enden",
    "The Freak Circus Enden-Guide",
    "The Freak Circus Ende Missing",
    "The Freak Circus Routen",
    "wahres Ende",
    "wie ende freischalten",
    "Ende von Pierrot",
    "Ende von Harlequin",
    "geheimes Ende",
  ],
  alternates: { canonical: "https://freak-circus.com/de/endings" },
};

const tocSections = [
  { name: "Bestätigte Enden", href: "#confirmed" },
  { name: "Geplante Enden (nicht implementiert)", href: "#planned" },
  { name: "Enden-Analyse", href: "#explained" },
];

const discoveries = [
  {
    title: "«Missing» als Ende bestätigt",
    desc: "Die Community hat verifiziert, dass «Missing» das einzige im Spiel benannte Ende ist.",
    tags: ["✓ BESTÄTIGT", "Schlechtes Ende"],
    source: "YouTube-Gameplays",
  },
  {
    title: "1 bestätigt + 4 geplant",
    desc: 'Die aktuelle Version hat 1 bestätigtes schlechtes Ende («Missing»). Die Entwicklerin plant 4 weitere Enden (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together), erklärt aber: "the script is still a work in progress, so no endings are fully planned yet."',
    tags: ["✓ BESTÄTIGT", "Aussage der Entwicklerin"],
    source: "itch.io",
  },
  {
    title: "Spiegelsaal-Szene (Tag 2)",
    desc: "Mehrere YouTube-Gameplays bestätigen, dass Tag 2 eine Spiegelsaal-Szene (Mirror Scene) enthält, die ein Schlüsselmoment der Handlung zu sein scheint.",
    tags: ["◐ COMMUNITY", "Tag 2"],
    source: "YouTube (240k+ Aufrufe)",
  },
  {
    title: "Columbina ist tot",
    desc: "Community-Quellen bestätigen, dass Columbina eine verstorbene Figur ist (von Harlequin getötet), keine verfügbare Route.",
    tags: ["◐ BELEGT", "Hintergrundgeschichte"],
    source: "YouTube-Gameplays",
  },
];

const timelineEvents = [
  { date: "2024", event: "Release von The Freak Circus — Inhalte von Tag 1 verfügbar" },
  { date: "2024–25", event: "Tag-2-Update — Zeltrouten, neue Charaktere (Jester, Der Doktor, Ticket Taker) und die Geschichte von Columbina" },
  { date: "2025", event: "Die Community bestätigt «Missing» als Namen des schlechten Endes" },
  { date: "2025–26", event: 'Die Entwicklerin listet 4 geplante Enden auf itch.io (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together)' },
  { date: "2026", event: "Tag 3 ist geplant, aber noch nicht veröffentlicht" },
];

const routeConfirmed = [
  <>«<strong>Missing</strong>» — schlechtes Ende, verbunden mit Harlequins Route</>,
  <>Die <strong>4 geplanten Enden</strong>, die die Entwicklerin aufgelistet hat (noch nicht implementiert)</>,
  <>Die Haupt-Routen sind die von <strong>Pierrot und Harlequin</strong></>,
  <>Der <strong>Tag 1</strong> vervollständigt die Vorstellungen der Hauptfiguren</>,
  <>Der <strong>Tag 2</strong> enthält Zeltrouten und die Geschichte von Columbina</>,
];

const routeUnverified = [
  <>Welches konkrete Ende zu welcher Route gehört</>,
  <>Ob es ein «wahres Ende» gibt, das 100% Vollständigkeit erfordert</>,
  <>Die exakte Kombination der Entscheidungen für jedes Ende</>,
  <>Ob Der Doktor und Jester eigene Enden haben</>,
  <>Was Tag 3 zur Enden-Struktur hinzufügen wird</>,
];

const guides = [
  { name: "Guide zum Freischalten aller Enden", href: "/de/walkthroughs/all-endings-guide" },
  { name: `Die ${ENDINGS_TOTAL} Enden auf einen Blick`, href: "/de/endings" },
  { name: "Walkthrough für Tag 1", href: "/de/walkthroughs/pierrot-main-route" },
  { name: "Walkthrough für Tag 2", href: "/de/walkthroughs/day-2" },
  { name: "Save- & Daten-Guide", href: "/de/guides/save-resume" },
];

const exploreItems = [
  { label: "Charaktere", href: "/de/characters/", icon: "🎭", description: "Lernen Sie jeden Künstler des Zirkus kennen" },
  { label: "Guides auf Deutsch", href: "/de/guides/", icon: "🧭", description: "Finden Sie den Guide, den Sie brauchen" },
  { label: "Download", href: "/de/download/", icon: "⬇️", description: "Laden Sie die offizielle Demo auf itch.io herunter" },
  { label: "Status von Tag 3", href: "/de/day-3", icon: "📅", description: "Offizieller Fortschritt und Drehbuch von Tag 3" },
  { label: "Walkthroughs", href: "/de/walkthroughs", icon: "🎮", description: "Tages-Guides, Option für Option" },
];

export default function DeEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(endingsJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            {ENDINGS_CONFIRMED} bestätigtes Ende + {ENDINGS_PLANNED} geplante
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            Enden-Guide
          </h1>
          <h2 className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Freak Circus Endings — What We Know So Far
          </h2>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            The Freak Circus von Neko Bueno hat aktuell {ENDINGS_CONFIRMED} bestätigtes Ende:
            «Missing» (schlechtes Ende). Die Entwicklerin hat {ENDINGS_PLANNED} weitere Enden
            geplant (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s und &quot;All together&quot;),
            aber keines ist bisher implementiert. Die Entwicklerin erklärt:
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            (das Drehbuch befindet sich noch in Arbeit, daher ist noch kein Ende vollständig geplant).
          </p>
        </div>
      </section>

      {/* Unverified banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <span className="text-circus-red font-label tracking-widest">⚠ Viel unbestätigter Inhalt · hohes Risiko</span>
            <span className="mx-2">—</span>
            Außer «Missing» sind die im Internet kursierenden Endnamen nicht offiziell bestätigt. Diese Seite trennt gewissenhaft Verifiziertes von Spekulation.
          </p>
        </div>
      </section>

      {/* Step-by-step guides banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/de/walkthroughs/all-endings-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">SCHRITT FÜR SCHRITT</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Guide zum Freischalten aller Enden</div>
            <p className="text-faint-paper text-sm mt-1">Detaillierter Walkthrough für jedes Ende, Schritt für Schritt</p>
          </Link>
          <Link href="/de/guides/save-resume" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">ESSENZIELL</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Save- & Daten-Guide</div>
            <p className="text-faint-paper text-sm mt-1">Wichtige Speicherpunkte, versteckte Zähler und Multi-Run-Strategie</p>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <h2 className="font-label text-xs tracking-widest text-faint-paper mb-4">Auf dieser Seite</h2>
        <div className="flex flex-wrap gap-3">
          {tocSections.map((s) => (
            <Link key={s.name} href={s.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 px-3 py-1 border border-dark-border transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Confirmed ending comparison table */}
      <section id="confirmed" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Bestätigte Enden</h2>
        <p className="text-faint-paper text-sm mb-8">
          Bisher wurde nur {ENDINGS_CONFIRMED} Ende von mehreren unabhängigen Quellen verifiziert.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left p-3 text-paper">Ende</th>
                <th className="text-left p-3 text-paper">Typ</th>
                <th className="text-left p-3 text-paper">Bedingungen</th>
                <th className="text-left p-3 text-paper">Quelle</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-border">
                <td className="p-3 text-paper font-bold">Missing</td>
                <td className="p-3">
                  <span className="font-label text-[0.6rem] tracking-widest px-2 py-1 border border-circus-red text-circus-red">Schlechtes Ende</span>
                </td>
                <td className="p-3 text-faint-paper text-xs">
                  Verbunden mit Harlequins Route. Der Spielercharakter verschwindet. Auslöser bestätigt: «Do nothing» (nichts tun) in der Eröffnungs-Konfrontation von Tag 1 (offizieller Devlog «Almost there!» plus zwei unabhängige Community-Walkthroughs).
                </td>
                <td className="p-3 text-faint-paper text-xs">YouTube</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 border border-dark-border p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <strong className="text-paper">Hinweis:</strong> Die Entwicklerin listet 4 geplante Enden auf itch.io
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s, All together), aber keines ist in der
            aktuellen Version implementiert. Die Entwicklerin erklärt
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            Jeder Endname im Internet, der nicht «Missing» ist, ist unbestätigte Spekulation.
          </p>
        </div>
      </section>

      {/* Ending archive grid */}
      <section id="archive" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-8">
          // ENDEN-ARCHIV — {ENDINGS_TOTAL} BESTÄTIGT
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">Bestätigtes Ende</div>
            <h3 className="font-archive text-lg text-paper mb-2">Missing</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">Schlechtes Ende</div>
            <p className="text-faint-paper text-sm mb-4">
              Der Spielercharakter verschwindet und wird nie wieder gefunden. Verbunden mit Harlequins Route. Auslöser bestätigt: «Do nothing» (nichts tun) in der Eröffnungs-Konfrontation von Tag 1.
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">Quelle</div>
              <p className="text-faint-paper text-xs">YouTube-Gameplays (verifiziert im Mai 2026)</p>
            </div>
          </div>
        </div>

        <div id="planned" className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">⚠ {ENDINGS_PLANNED} GEPLANTE ENDEN — NOCH NICHT IMPLEMENTIERT</div>
          <p className="text-faint-paper text-sm leading-relaxed">
            Die Entwicklerin listet 4 geplante Enden auf itch.io: <strong>Pierrot&apos;s ending</strong>, <strong>Harlequin&apos;s ending</strong>,
            <strong> Protagonist&apos;s ending</strong> und <strong>&quot;All together&quot;</strong> (Protagonist mit Pierrot und Harlequin gleichzeitig).
            Aber die Entwicklerin warnt auch: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            <strong>Keines dieser Enden existiert in der aktuellen Version {CURRENT_VERSION}.</strong>
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Status pro Figur: Pierrot — 0 bestätigt (1 geplant); Harlequin — 1 bestätigt («Missing») + 1 geplant; Protagonist — 0 bestätigt (1 geplant); «All together» — geplant.
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Quelle: itch.io (garula.itch.io/the-freak-circus) — Abschnitt &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Ending analysis */}
      <section id="explained" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Enden-Analyse</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl">
          Die aktuelle Version bestätigt nur ein Ende, «Missing», und es gibt 4 geplante Enden, die noch nicht implementiert sind.
        </p>

        <div className="space-y-6 mb-12">
          <div className="border border-dark-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-archive text-lg text-paper">Missing (schlechtes Ende)</h3>
              <span className="font-label text-[0.55rem] tracking-widest text-green-500">✓ BESTÄTIGT</span>
            </div>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
              Verbundene Figur: Harlequin
            </div>
            <p className="text-faint-paper text-sm mb-3">
              Es ist das einzige Ende, das für die aktuelle Version als existent bestätigt wurde. Der Auslöser ist bestätigt: «Do nothing» (nichts tun) in der Eröffnungs-Konfrontation von Tag 1. Community-Berichte beschreiben es als düsteren Abschluss von Harlequins Geschichte — die Handlungsdetails darüber hinaus sind Community-Berichten zu verdanken und nicht Zeile für Zeile verifiziert.
            </p>
            <p className="text-faint-paper text-xs italic">
              Es ist das Ende, das die meisten Spieler beim ersten Durchlauf auf Harlequins Route finden.
            </p>
          </div>
        </div>

        <div className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">⚠ GEPLANTE ENDEN — NOCH NICHT IM SPIEL</div>
          <p className="text-faint-paper text-sm mb-4">
            Die Entwicklerin listet 4 geplante Enden im Abschnitt &quot;What is planned?&quot; der offiziellen itch.io-Seite.
            Sie warnt auch: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
          </p>
          <ul className="space-y-2">
            {PLANNED_ENDINGS_LIST.map((name) => (
              <li key={name} className="flex items-center gap-3 text-faint-paper text-sm">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red">GEPLANT</span>
                {name}
              </li>
            ))}
          </ul>
          <p className="text-faint-paper text-xs mt-4">
            Quelle: itch.io (garula.itch.io/the-freak-circus) — Abschnitt &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Route graph */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Was wir über die Enden-Routen wissen</h2>
        <p className="text-faint-paper text-sm mb-8">
          Die exakte Zuordnung von Routen zu Enden ist noch nicht vollständig verifiziert. Das bestätigen Community-Quellen:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-green-500 mb-3">✓ BESTÄTIGT</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeConfirmed.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-yellow-500 mb-3">△ NICHT VERIFIZIERT</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeUnverified.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">?</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-dark-border border-l-circus-red p-6">
          <h3 className="font-archive text-lg text-paper mb-2">Warum es keine Routenkarte gibt</h3>
          <p className="text-faint-paper text-sm leading-relaxed">
            Anders als bei vielen Visual Novels wurde der vollständige Routenbaum von The Freak Circus nie
            öffentlich dokumentiert. Das Spiel befindet sich in aktiver Entwicklung (aktuelle Version {CURRENT_VERSION}) und
            Tag 3 ist noch nicht veröffentlicht. Community-Mitglieder haben Teilerkenntnisse geteilt, aber keine
            vollständige Tabelle «Route → Ende» wurde unabhängig verifiziert.
          </p>
        </div>
      </section>

      {/* Community discoveries */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Entdeckungen der Community</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {discoveries.map((d, i) => (
            <div key={i} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {d.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-green-500 border border-dark-border px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-label text-[0.55rem] text-faint-paper">{d.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Zeitleiste</h2>
        <div className="space-y-4">
          {timelineEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-20">{e.date}</span>
              <span className="text-faint-paper text-sm">{e.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Häufige Fragen zu den Enden</h2>
        <div className="space-y-4">
          {endingsFaqData.map((faq, i) => (
            <details key={i} className="border border-dark-border p-6 group">
              <summary className="font-archive text-lg text-paper cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <span className="text-circus-red text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-faint-paper text-sm leading-relaxed mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Popular guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Enden-Guides</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link key={i} href={guide.href} className="border border-dark-border p-4 hover:border-circus-red/60 transition-colors">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">GUIDE</div>
              <div className="text-paper text-sm font-medium">{guide.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Archive index */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            VOLLSTÄNDIGER INDEX
          </div>
          <h2 className="font-archive text-2xl md:text-3xl text-paper">Archiv-Index</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">CHARAKTERE</h3>
            <ul className="space-y-2">
              <li><Link href="/de/characters/pierrot" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot</Link></li>
              <li><Link href="/de/characters/harlequin" className="text-faint-paper text-sm hover:text-paper transition-colors">Harlequin</Link></li>
              <li><Link href="/de/characters/doctor" className="text-faint-paper text-sm hover:text-paper transition-colors">Der Doktor</Link></li>
              <li><Link href="/de/characters/jester" className="text-faint-paper text-sm hover:text-paper transition-colors">Jester</Link></li>
              <li><Link href="/de/characters/ticket-taker" className="text-faint-paper text-sm hover:text-paper transition-colors">Ticket Taker</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">ENDEN</h3>
            <ul className="space-y-2">
              <li><Link href="/de/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">«Missing» (bestätigt)</Link></li>
              <li><Link href="/de/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">Übersicht aller Enden</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">LORE</h3>
            <ul className="space-y-2">
              <li><Link href="/de/lore/mirror-hall" className="text-faint-paper text-sm hover:text-paper transition-colors">Spiegelsaal</Link></li>
              <li><Link href="/de/lore" className="text-faint-paper text-sm hover:text-paper transition-colors">Lore-Übersicht</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">THEORIEN</h3>
            <ul className="space-y-2">
              <li><Link href="/de/theories/pierrot-remembers-routes" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot erinnert sich</Link></li>
              <li><Link href="/de/theories" className="text-faint-paper text-sm hover:text-paper transition-colors">Alle Theorien</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Continue exploring */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-6">Weiter erkunden</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors group">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors">{item.label}</h3>
                  <p className="text-faint-paper text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Überarbeitet am 12. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← ZURÜCK ZUR DEUTSCHEN STARTSEITE /DE/
            </Link>
            <Link href="/endings" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
