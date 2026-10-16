import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE, DE_LEGEND } from "@/i18n/de";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  PLAYTIME_VALUE,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Enzyklopädie des Lore von The Freak Circus — Geschichte, Symbole, Zeitlinie und verborgene Bedeutungen | Deutsch",
  description:
    "Was wir über die Geschichte von The Freak Circus von Neko Bueno wissen. Verifizierter Lore, Verbindungen zwischen den Charakteren, das Schauplatz-Setting des Circus of Horrors, Story-Elemente von Tag 1 und 2 und die Columbina-Legende. Offizielle Informationen und Spekulationen der Community sind klar getrennt.",
  keywords: [
    "The Freak Circus Lore",
    "The Freak Circus Geschichte",
    "The Freak Circus Welt",
    "The Freak Circus Zeitlinie",
    "The Freak Circus Symbole",
    "The Freak Circus Bedeutung",
    "Columbina-Legende",
    "Rivalität Pierrot Harlequin",
    "Spiegelszene",
    "Wann kommt Tag 3",
    "Worum geht es in The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/de/lore" },
  openGraph: {
    title: "Enzyklopädie des Lore von The Freak Circus — Geschichte, Symbole, Zeitlinie und verborgene Bedeutungen",
    description:
      "Was wir über die Geschichte von The Freak Circus wissen. Verifizierter Lore und Verbindungen zwischen den Charakteren.",
    type: "website",
    url: "https://freak-circus.com/de/lore",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enzyklopädie des Lore von The Freak Circus — Geschichte, Symbole, Zeitlinie und verborgene Bedeutungen",
    description: "Der definitive Guide zur Geschichte und Welt von The Freak Circus.",
  },
};

const timeline = [
  {
    label: "Tag 1 — Straßen und erste Begegnung",
    desc: "Die Spielerfigur trifft zuerst auf Pierrot und dann auf Harlequin. Die Geschichte beginnt in einem Café: Hier erhält der Spieler ein rosa Ticket. Ticket Taker und The Doctor debütieren ebenfalls an diesem Tag.",
    verified: true,
  },
  {
    label: "Tag 2 — Zelte und Routen",
    desc: "Die Geschichte wechselt in eine nach Zelten organisierte Routenstruktur. Die Columbina-Legende wird hier enthüllt und erklärt, warum Pierrot und Harlequin Rivalen sind. Die Rollen von Jester, The Doctor und Ticket Taker wachsen stark. Die Spiegelszene ist ein zentraler Story-Moment dieses Kapitels.",
    verified: true,
  },
  {
    label: "Die Columbina-Legende",
    desc: "Columbina ist eine verstorbene Figur, ermordet von Harlequin. Ihr Tod ist das zentrale Ereignis, das die Rivalität zwischen Pierrot und Harlequin antreibt, und die wichtigste bestätigte Lore-Information bis heute.",
    verified: true,
  },
  {
    label: "Tag 3 — Geplant (nicht veröffentlicht)",
    desc: "Tag 3 ist in den Entwicklungsplänen bestätigt. Die Entwicklerin sagte, das Drehbuch sei fertig und die Programmierung schreite voran, aber veröffentlicht ist er noch nicht.",
    verified: false,
  },
];

const symbols = [
  {
    name: "Das rosa Ticket",
    desc: "Taucht zuerst in der Cafészene von Tag 1 auf. Das Ticket ist der Katalysator, über den der Spieler in den Zirkus gelangt. Über seine Farbe und tiefere Bedeutung ist nichts bekannt.",
    verified: true,
  },
  {
    name: "Die Spiegel",
    desc: "Die Spiegelszene von Tag 2 wurde durch mehrere Gameplays auf YouTube bestätigt und ist ein zentraler Story-Moment. Die Community interpretiert sie üblicherweise als Symbol für Selbstreflexion oder Dualität — das ist Spekulation.",
    verified: true,
  },
  {
    name: "Die Zelte",
    desc: "Tag 2 führt eine Routenstruktur nach Zelten ein, in der jedes Zelt die Geschichte einer anderen Figur birgt. Die Zelte sind das Gerüst der verzweigten Erzählung.",
    verified: true,
  },
  {
    name: "Die Masken (Community-Spekulation)",
    desc: "Mitglieder der Community bemerkten, dass die Figuren Gesichtsschminke oder Masken tragen. Ob das eine symbolische Bedeutung jenseits des Charakterdesigns hat, ist nicht bestätigt.",
    verified: false,
  },
];

const storyElements = [
  { title: "Das Café (Tag 1)", desc: "Der Ausgangspunkt: Der Spieler erhält hier das rosa Ticket und berührt zum ersten Mal die Welt des Zirkus." },
  { title: "Der Zirkuseingang", desc: "Ticket Taker heißt den Spieler hier willkommen. Dieser Übergang markiert den Abstieg aus dem Alltag in den Zirkus." },
  { title: "Zelt-Routen (Tag 2)", desc: "Die verzweigten Inhalte von Tag 2 sind auf verschiedene Zelte verteilt, jedes mit der Geschichte einer Figur." },
  { title: "Die Spiegelszene (Tag 2)", desc: "Zentraler Story-Moment, bestätigt durch mehrere Gameplays auf YouTube; seine narrative Bedeutung wird in der Community weiterhin diskutiert." },
  { title: "Die Columbina-Legende (Tag 2)", desc: "Das Herzstück des bestätigten Lore: erklärt, warum Pierrot und Harlequin Rivalen sind." },
];

const characterLore = [
  {
    name: "Pierrot",
    role: "Hauptfigur (Tag 1)",
    desc: "Der melancholische Clown. Ein klassischer Yandere: besitzergreifend und obsessiv. Seine Rivalität mit Harlequin wird durch die Columbina-Legende angetrieben.",
    points: ["Debütiert in der Café-/Straßenszene von Tag 1", "Zentrale Figur der Rivalität Pierrot–Harlequin", "Tag 2 vertieft seine Geschichte in den Zelt-Routen"],
    href: "/de/characters/pierrot",
  },
  {
    name: "Harlequin",
    role: "Hauptfigur (Tag 1)",
    desc: "Der gefährliche Rivale. Manipulativ und obsessiv. Tötete Columbina und ist die Quelle des zentralen Konflikts der Geschichte.",
    points: ["Debütiert an Tag 1 als Pierrots Gegenspieler", "Das schlechte Ende „Missing“ ist seiner Route zugeordnet", "Die Columbina-Legende enthüllt seine Verbindung zu ihrem Tod"],
    href: "/de/characters/harlequin",
  },
  {
    name: "The Doctor",
    role: "Figur aus Tag 2",
    desc: "Der Zirkusarzt, der an Tag 2 erscheint. Tritt zusammen mit Ticket Taker in den Horrorszenen der Zelt-Routen auf.",
    points: ["Erscheint in den Zelt-Routen von Tag 2", "Eine der drei Figuren, die mit dem Tag-2-Update hinzukamen", "Die Community vermutet, dass er verborgene Informationen kennt — unbestätigt"],
    href: "/de/characters/doctor",
  },
  {
    name: "Jester",
    role: "Figur aus Tag 2",
    desc: "Eine erzählende Figur, die an Tag 2 erscheint und Teil der Zelt-Routen ist.",
    points: ["Debütiert an Tag 2 zusammen mit The Doctor und Ticket Taker", "Wird als Erzähler in den Zelt-Routen beschrieben"],
    href: "/de/characters/jester",
  },
  {
    name: "Ticket Taker",
    role: "Figur aus Tag 1–2",
    desc: "Die erste Figur in der Cafészene von Tag 1; seine Rolle wächst in den Zelt-Routen von Tag 2.",
    points: ["Die erste Figur, die der Spieler an Tag 1 trifft", "Erscheint sowohl in den Inhalten von Tag 1 als auch von Tag 2"],
    href: "/de/characters/ticket-taker",
  },
];

const verifiedFacts = [
  { fact: `Spielversion: ${CURRENT_VERSION}`, source: "itch.io" },
  { fact: "Tag 1 und Tag 2 veröffentlicht, Tag 3 geplant", source: "itch.io" },
  { fact: `${CHARACTERS_COUNT} Hauptfiguren: ${MAIN_CHARACTERS.join(", ")}`, source: "VNDB" },
  { fact: "Columbina ist tot — von Harlequin ermordet", source: "Gameplays auf YouTube" },
  { fact: `${ENDINGS_CONFIRMED} bestätigtes Ende: „Missing“ (schlechtes Ende)`, source: "Gameplays auf YouTube" },
  { fact: `Die Entwicklerin nennt ${ENDINGS_PLANNED} geplante Enden (noch nicht implementiert)`, source: "itch.io" },
  { fact: "Die Columbina-Legende erklärt die Rivalität Pierrot–Harlequin", source: "YouTube, Wiki" },
  { fact: "Die Spiegelszene existiert in Tag 2", source: "YouTube (240K+ Aufrufe, Community-Angaben)" },
];

const questions = [
  {
    q: "Was ist die Columbina-Legende?",
    a: "Columbina ist eine verstorbene Figur, ermordet von Harlequin. Ihr Tod erklärt die Rivalität zwischen Pierrot und Harlequin und ist die wichtigste bestätigte Lore-Information bis heute.",
    verified: true,
  },
  {
    q: "Ist der Zirkus ein realer Ort?",
    a: "Das Spiel zeigt den Zirkus als realen Ort innerhalb der Geschichte. Ob er eine tiefere metaphysische Bedeutung hat, ist nur unbestätigte Community-Spekulation.",
    verified: false,
  },
  {
    q: "Was sind die 4 geplanten Enden?",
    a: "Die Entwicklerin nannte auf itch.io 4 geplante Enden: Pierrots Ende, Harlequins Ende, das Ende des Protagonisten und „All together“ (der MC zusammen mit Pierrot und Harlequin). Keines ist in der aktuellen Version implementiert.",
    verified: true,
  },
  {
    q: "Wird Tag 3 mehr Geschichte enthüllen?",
    a: "Tag 3 ist geplant, aber nicht veröffentlicht. Die Entwicklerin sagte, das Drehbuch sei fertig und die Programmierung schreite voran. Konkrete Details wurden offiziell noch nicht enthüllt.",
    verified: true,
  },
  {
    q: "Erinnern sich die Figuren an frühere Spieldurchläufe?",
    a: "Das ist unbestätigte Community-Spekulation. Einige Spieler berichten von Dialogänderungen nach wiederholten Durchläufen, aber ein versteckter Erinnerungs-Mechanismus wurde nicht bestätigt.",
    verified: false,
  },
  {
    q: "Was bedeutet die Spiegelszene?",
    a: "Die Spiegelszene von Tag 2 ist als existent bestätigt. Ihre tiefere narrative Bedeutung wird in der Community weiterhin diskutiert.",
    verified: false,
  },
];

const exploreLinks = [
  { label: "Charaktere", desc: "Lerne jedes Mitglied des Zirkus kennen", href: "/de/characters" },
  { label: "Enden", desc: "Was über die Enden bekannt ist", href: "/de/endings" },
  { label: "Guides", desc: "Guides für Tag 1 und Tag 2", href: "/de/walkthroughs" },
  { label: "Download", desc: "Hol dir das Spiel", href: "/de/download" },
  { label: "Häufige Fragen", desc: "FAQ und kurze Antworten", href: "/de/faq" },
  { label: "Spiegelsaal", desc: "Analyse des Lore des Spiegelsaals", href: "/de/lore/mirror-hall" },
];

const archiveIndex = [
  {
    title: "Charaktere",
    items: [
      { name: "Pierrot", href: "/de/characters/pierrot" },
      { name: "Harlequin", href: "/de/characters/harlequin" },
      { name: "The Doctor", href: "/de/characters/doctor" },
      { name: "Jester", href: "/de/characters/jester" },
      { name: "Ticket Taker", href: "/de/characters/ticket-taker" },
    ],
  },
  {
    title: "Enden",
    items: [
      { name: "Missing (bestätigt)", href: "/de/endings" },
      { name: "Übersicht über alle Enden", href: "/de/endings" },
    ],
  },
  {
    title: "Lore",
    items: [
      { name: "Spiegelsaal", href: "/de/lore/mirror-hall" },
      { name: "Gesamte Lore", href: "/de/lore" },
    ],
  },
  {
    title: "Theorien",
    items: [
      { name: "Pierrot erinnert sich", href: "/de/theories/pierrot-remembers-routes" },
      { name: "Alle Theorien", href: "/de/theories" },
    ],
  },
];

const continueExploring = [
  { icon: "🎭", label: "Charaktere", desc: "Lerne jeden Künstler des Zirkus kennen", href: "/de/characters" },
  { icon: "🎮", label: "Guides", desc: "Tages-Guides für jede Route", href: "/de/walkthroughs" },
  { icon: "🎪", label: "Enden", desc: "Alle Enden mit Bedingungen erklärt", href: "/de/endings" },
  { icon: "📖", label: "Lore-Archiv", desc: "Zeitlinie, Symbole und verborgene Bedeutungen", href: "/de/lore" },
  { icon: "🧩", label: "Theorien", desc: "Untersuchungen und Theorien der Community", href: "/de/theories" },
  { icon: "⬇️", label: "Download", desc: "Hole dir die offizielle Demo auf itch.io", href: "/de/download" },
  { icon: "✏️", label: "Mitmachen", desc: "Schick uns Theorien, Korrekturen und Funde", href: "/de/contribute" },
  { icon: "🔗", label: "Ressourcen", desc: "Einbettbare Grafiken, Posts und Links", href: "/de/resources" },
  { icon: "📅", label: "Status von Tag 3", desc: "Offizieller Status, Drehbuch und Zeitplan von Tag 3", href: "/de/day-3" },
];

export default function DeLore() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE ARCHIVE · LORE-ARCHIV
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">Enzyklopädie des Lore</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Was wir über die Geschichte von The Freak Circus wissen — die 18+ Visual Novel
            mit psychologischem Horrorsetting von Neko Bueno. Du spielst einen Café-Mitarbeiter,
            der in den Circus of Horrors hineingezogen wird.
          </p>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">2</div>
              <div className="font-label text-xs text-faint-paper uppercase">Veröffentlichte Tage</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{CHARACTERS_COUNT}</div>
              <div className="font-label text-xs text-faint-paper uppercase">Hauptfiguren</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">◐</div>
              <div className="font-label text-xs text-faint-paper uppercase">Spielzeit ca. {PLAYTIME_VALUE}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Story-Struktur: Was wir wissen</h2>
        <p className="text-faint-paper text-sm mb-8">
          The Freak Circus hat keine offiziell veröffentlichte Zeitlinie im Spiel. Was folgt, ist
          die anhand von Community-Quellen verifizierte Erzählstruktur.
        </p>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.label}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ BESTÄTIGT" : "◐ GEPLANT"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Symbole und Motive</h2>
        <p className="text-faint-paper text-sm mb-8">
          Wiederkehrende visuelle und narrative Elemente, die die Community in The Freak
          Circus identifiziert hat. Sofern nicht anders angegeben, sind die Deutungen Spekulation.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {symbols.map((s) => (
            <div key={s.name} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{s.name}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    s.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {s.verified ? "✓ BESTÄTIGT" : "🧠 THEORIE"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Zentrale Story-Elemente</h2>
        <p className="text-faint-paper text-sm mb-8">Zentrale Story-Elemente, bestätigt durch Community-Quellen.</p>
        <div className="space-y-4">
          {storyElements.map((doc, i) => (
            <div key={doc.title} className="border border-dark-border p-5 flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-archive text-base mb-1">{doc.title}</h3>
                <p className="text-faint-paper text-xs leading-relaxed">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Charaktere und Lore</h2>
        <p className="text-faint-paper text-sm mb-8">
          Die Rolle jeder Figur in der Geschichte, laut verifizierter Community-Quellen. Die
          vollständigen Charaktersteckbriefe findest du unter{" "}
          <Link href="/de/characters/" className="text-circus-red hover:opacity-80">
            /de/characters/
          </Link>
          .
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {characterLore.map((c) => (
            <Link key={c.name} href={c.href} className="border border-dark-border p-6 hover:border-circus-red transition-colors flex flex-col">
              <h3 className="font-archive text-lg mb-1">{c.name}</h3>
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red uppercase mb-3">{c.role}</div>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1 mt-auto">
                {c.points.map((item) => (
                  <li key={item} className="text-faint-paper text-xs flex items-start gap-2 leading-relaxed">
                    <span className="text-circus-red mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <h3 className="font-archive text-lg text-faint-paper mb-1">Columbina</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper uppercase mb-3">Verstorben · Vorgeschichte</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Zentrale Figur der Vergangenheit des Zirkus. Bestätigt: Sie wurde vor den
              Ereignissen des Spiels von Harlequin ermordet. Ihr Tod ist der Ursprung der
              gesamten Rivalität Pierrot–Harlequin und die wichtigste bestätigte
              Lore-Information.
            </p>
            <p className="text-circus-red text-xs mt-4">✓ BESTÄTIGT</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Verifizierte Fakten</h2>
        <p className="text-faint-paper text-sm mb-8">Fakten zu The Freak Circus, abgeglichen über mehrere Quellen.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {verifiedFacts.map((item) => (
            <div key={item.fact} className="border border-dark-border p-4 flex items-start gap-3">
              <span className="text-circus-red mt-0.5">✓</span>
              <div>
                <span className="text-faint-paper text-sm">{item.fact}</span>
                <div className="font-label text-[0.55rem] tracking-widest text-faint-paper/60 mt-1 uppercase">
                  Quelle: {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Fragen zum Lore</h2>
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.q}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ BESTÄTIGT" : "🧠 THEORIE"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Mehr entdecken</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <h3 className="font-archive text-base mb-1">{link.label}</h3>
              <p className="text-faint-paper text-xs">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            VOLLSTÄNDIGER INDEX
          </p>
          <h2 className="font-archive text-2xl md:text-3xl">Archiv-Index</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {archiveIndex.map((section) => (
            <div key={section.title}>
              <h3 className="font-archive text-sm mb-4 pb-2 border-b border-dark-border">
                {section.title.toUpperCase()}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-faint-paper text-sm hover:text-paper transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Weiter erkunden</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {continueExploring.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors flex items-start gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <h3 className="font-archive text-base mb-1">{item.label}</h3>
                <p className="text-faint-paper text-xs">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5">
          <p className="text-faint-paper text-xs leading-relaxed mb-4">
            Evidenz-Legende:
            {DE_LEGEND.map((l) => (
              <span key={l.label} className="inline-block mr-3">
                {l.icon} {l.label}
              </span>
            ))}
          </p>
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Geprüft am 12. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest mt-4">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← ZURÜCK ZU /DE/
            </Link>
            <Link href="/lore" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
