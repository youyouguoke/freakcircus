import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_LEGEND, DE_FOOTER_NOTE } from "@/i18n/de";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_HEIGHT,
  ITCH_IO_URL,
  PLAYTIME_LABEL,
  PLAYTIME_VALUE,
  PIERROT_HEIGHT,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus auf Deutsch — Guide, Charaktere & Download",
  description:
    "Deutschsprachiger Guide zu The Freak Circus (ein Spiel, kein Film): was es ist, wo man es für Windows, macOS, Linux und Android herunterlädt, Charaktere, Enden und der echte Status von Tag 3. Von Fans gemacht, mit offiziellen Quellen.",
  keywords: [
    "The Freak Circus deutsch",
    "The Freak Circus Guide",
    "The Freak Circus Download",
    "The Freak Circus Tag 3",
    "The Freak Circus German",
    "Horror Visual Novel",
  ],
  openGraph: {
    title: "The Freak Circus auf Deutsch — Guide, Charaktere & Download",
    description:
      "Deutschsprachiger Guide zu The Freak Circus: offizieller Download, Charaktere, Enden und Status von Tag 3. Von Fans gemacht, mit offiziellen Quellen.",
    type: "website",
    url: "https://freak-circus.com/de",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — Guide auf Deutsch" }],
  },
  alternates: { canonical: "https://freak-circus.com/de" },
};

const taskCards = [
  {
    title: "HERUNTERLADEN & SPIELEN",
    desc: "Windows, macOS, Linux und Android (offizielles APK). Nur über itch.io — keine Drittanbieter-Mirror.",
    href: "/de/download/",
    cta: "Zum Download",
  },
  {
    title: "GUIDES",
    desc: "Walkthroughs für Tag 1 und Tag 2, Enden und wie das Speichern funktioniert.",
    href: "/de/guides/",
    cta: "Guides ansehen",
  },
  {
    title: "CHARAKTERE",
    desc: "Pierrot, Harlequin, The Doctor, Jester, Ticket Taker und Columbina — was bestätigt ist und was nur Theorie.",
    href: "/de/characters/",
    cta: "Charaktere ansehen",
  },
  {
    title: "TAG 3",
    desc: "Wann kommt er? Der echte Entwicklungsstatus, mit offiziellen Aussagen — ohne Gerüchte.",
    href: "/de/day-3/",
    cta: "Status von Tag 3",
  },
];

const spoilerQuestions = [
  "Was für ein Spiel ist es?",
  "Welche Route zuerst spielen?",
  "Wie lange dauert ein Durchlauf?",
  "Ist es kostenlos?",
  "Was dich erwartet (ohne Spoiler)",
];

const latestUpdates = [
  {
    date: "Sep 2026",
    tag: "MERCH",
    tagColor: "var(--status-info, #60a5fa)",
    title: "Offizielles Merch — Pierrot-Plüschtier und Partnerschaft",
    desc: "Garula kündigte offizielles The-Freak-Circus-Merchandise an, darunter ein zeitlich limitiertes Pierrot-Plüschtier. Erhältlich über die itch.io-Seite.",
    href: "https://garula.itch.io/the-freak-circus/devlog/1585532/official-merch-plush-and-partnership",
    source: "itch.io-Devlog",
  },
  {
    date: "Aug 2026",
    tag: "UPDATE",
    tagColor: "var(--status-confirmed)",
    title: "Inhaltsprüfung auf der gesamten Seite abgeschlossen",
    desc: "Charakter-, Theorie-, Lore- und Endseiten wurden gegen die offiziellen itch.io-Daten geprüft. Erfundene Inhalte wurden entfernt. Alle Seiten nutzen nun konsistente, verifizierte Informationen.",
    href: "/de/endings/",
    source: "Seiten-Update",
  },
];

const popularPages = [
  {
    num: "01",
    title: "Pierrot-Charakterguide",
    desc: "Vollständige Analyse von Pierrot — dem melancholischen Clown und einer der beiden Hauptrouten.",
    href: "/de/characters/pierrot/",
    tag: "CHARAKTER",
  },
  {
    num: "02",
    title: "Harlequin-Charakterguide",
    desc: "Pierrots verführerischer Rivale. Hier liegt das bestätigte schlechte Ende «Missing».",
    href: "/de/characters/harlequin/",
    tag: "CHARAKTER",
  },
  {
    num: "03",
    title: "Guide zum Ende «Missing»",
    desc: "Das einzige im aktuellen Build bestätigte Ende. Auslösebedingungen und Handlungsdetails.",
    href: "/de/endings/",
    tag: "ENDE",
  },
  {
    num: "04",
    title: "Walkthrough für Tag 1",
    desc: "Community-Guide für Tag 1 — Vorstellungen, die Kaffeeszene und die ersten Begegnungen.",
    href: "/de/walkthroughs/day-1/",
    tag: "WALKTHROUGH",
  },
  {
    num: "05",
    title: "Columbina — verstorbener Lore-Charakter",
    desc: "Nicht spielbar. Von Harlequin getötet. Ihre Geschichte wird durch die Columbina-Legende in Tag 2 erzählt.",
    href: "/de/characters/columbina/",
    tag: "LORE",
  },
  {
    num: "06",
    title: "Community-Theorien",
    desc: "Fan-Analysen zu Dialogen, die auf Replays reagieren, Schleifen-Theorien und Motivationen. Die meisten bleiben unbestätigt.",
    href: "/de/theories/",
    tag: "THEORIEN",
  },
];

const endingsList = [
  {
    name: "Missing",
    type: "SCHLECHTES ENDE",
    desc: "Das einzige im aktuellen Build bestätigte Ende. Die Spielerfigur verschwindet und wird nie gefunden. Mit Harlequins Route verknüpft.",
    href: "/de/endings/",
  },
];

const plannedEndings = [
  "Pierrots Ende",
  "Harlequins Ende",
  "Ende des Protagonisten",
  "Alle zusammen (MC mit Pierrot und Harlequin)",
];

const cast = [
  {
    name: "Pierrot",
    role: "DER CLOWN",
    caseFile: "01",
    image: "/Pierrot.jpg",
    accent: "var(--pierrot)",
    status: "AKTIV",
    desc: `${PIERROT_HEIGHT}, goldene Augen. Stiller Yandere, tief besitzergreifend. Meist die erste Route der Spieler. Ein geplantes Ende existiert, ist aber noch nicht implementiert.`,
    href: "/de/characters/pierrot/",
  },
  {
    name: "Harlequin",
    role: "DER KÜNSTLER",
    caseFile: "02",
    image: "/Harlequin.jpg",
    accent: "var(--harlequin)",
    status: "AKTIV",
    desc: `${HARLEQUIN_HEIGHT}, giftgrüne Augen. Pierrots verführerischer Rivale. Tötete Columbina. Hier liegt das bestätigte schlechte Ende «Missing».`,
    href: "/de/characters/harlequin/",
  },
  {
    name: "The Doctor",
    role: "DER ARZT",
    caseFile: "03",
    image: "/Doctor.jpg",
    accent: "var(--doctor)",
    status: "UNBEKANNT",
    desc: "Charakter aus Tag 2. Zirkusarzt, mit Patientenakten. Ob er eine eigene Route oder eigene Enden hat: △ unbestätigt.",
    href: "/de/characters/doctor/",
  },
  {
    name: "Jester",
    role: "DER NARR",
    caseFile: "04",
    image: "/Jester2.png",
    accent: "var(--jester)",
    status: "UNBEKANNT",
    desc: "Charakter aus Tag 2. Agiert am Rand der Erzählung — beobachtet, kommentiert und lässt zweideutige Sätze fallen.",
    href: "/de/characters/jester/",
  },
  {
    name: "Ticket Taker",
    role: "DER WÄCHTER",
    caseFile: "05",
    image: "/tickettaker.jpg",
    accent: "var(--ticket-taker)",
    status: "AKTIV",
    desc: "Die erste Figur, die der Spieler in Tag 1 trifft. Der rätselhafte Wächter an der Schwelle zum Zirkus.",
    href: "/de/characters/ticket-taker/",
  },
];

const relationships = [
  {
    from: "Pierrot",
    to: "Harlequin",
    label: "RIVALEN",
    desc: "Die Columbina-Legende enthüllt den Ursprung der Rivalität: Harlequin tötete Columbina, Pierrots frühere Partnerin. Das ist der zentrale Konflikt der Geschichte.",
    source: "Columbina-Legende aus Tag 2 (verifiziert)",
    href: "/de/characters/",
  },
];

const aboutCards = [
  {
    title: "Was ist The Freak Circus?",
    content:
      "The Freak Circus ist ein 18+ Psychologie-Horror-Visual-Novel von Neko Bueno. Ein Café-Mitarbeiter wird in einen reisenden Zirkus gezogen — den Circus of Horrors — wo Obsession, Rivalität und Überleben aufeinanderprallen. Das Spiel nutzt keine klassischen Jump Scares: Es baut den Horror durch Stille, Wiederholung und das wachsende Gefühl auf, dass die Charaktere mehr wissen, als sie sollten.",
    extra: "Dieses Fan-Archiv sammelt alles, was durch mehrere Quellen verifiziert wurde, und trennt bestätigte Fakten von Spekulation.",
  },
  {
    title: "Warum funktioniert dieses Spiel?",
    content:
      "Anders als die meisten Horror-Visual-Novels nutzt The Freak Circus Wiederholung und Stille, um psychologische Spannung aufzubauen. Die Community diskutiert, ob das Spiel das Verhalten der Spieler zwischen Durchläufen verfolgt — einige berichten von Dialogänderungen nach mehreren Runs, doch das bleibt △ unbestätigt.",
    extra: "🧠 THEORIE — Ob das Spiel deine früheren Entscheidungen wirklich «merkt» oder ob das die Wahrnehmung der Spieler ist, gehört zu den aktivsten Debatten der Community.",
  },
  {
    title: "Wie viele Enden?",
    content: `Der aktuelle Build (${CURRENT_VERSION}) hat ${ENDINGS_CONFIRMED} bestätigtes Ende: «Missing» (schlechtes Ende). Die Entwicklerin hat ${ENDINGS_PLANNED} geplante Enden auf itch.io gelistet, aber noch keines wurde implementiert.`,
    link: { label: "Alle Enden ansehen", href: "/de/endings/" },
  },
  {
    title: "Wo spielen",
    content: `Die offizielle Quelle ist itch.io (${ITCH_IO_URL}). Community-Spieler berichten ${PLAYTIME_LABEL} über ${RELEASED_DAYS_LABEL}. Einstufung 18+ wegen psychologischem Horror.`,
    link: { label: "Herunterladen / Spielen", href: "/de/download/" },
  },
];

const theories = [
  {
    id: "T_03",
    title: "Columbinas Tod bewegt alles",
    status: "◐ TEILWEISE VERIFIZIERT",
    desc: "Die Columbina-Legende ist in Tag 2 bestätigt und erklärt die Rivalität zwischen Pierrot und Harlequin. Columbina wurde von Harlequin getötet — das ist das zentrale Ereignis der Geschichte.",
    href: "/de/theories/",
  },
  {
    id: "T_05",
    title: "Pierrot erinnert sich an frühere Durchläufe",
    status: "△ UNBESTÄTIGT",
    desc: "Einige Spieler berichten von Änderungen in Pierrots Dialogen nach mehreren Durchläufen. Behauptungen über konkrete Save-Mechaniken (z. B. versteckte Zähler) sind unbestätigte Community-Spekulation.",
    href: "/de/theories/pierrot-remembers-routes/",
  },
  {
    id: "T_06",
    title: "Der Zirkus ist eine Schleife",
    status: "🧠 THEORIE",
    desc: "Die Theorie, dass der ganze Zirkus als wiederholende Schleife operiert, in der die Charaktere Fragmente von Erinnerungen zwischen Zyklen behalten. Keine offizielle Bestätigung.",
    href: "/de/theories/",
  },
];

const archiveIndex = [
  {
    title: "Charaktere",
    items: [
      { name: "Pierrot", href: "/de/characters/pierrot/" },
      { name: "Harlequin", href: "/de/characters/harlequin/" },
      { name: "The Doctor", href: "/de/characters/doctor/" },
      { name: "Jester", href: "/de/characters/jester/" },
      { name: "Ticket Taker", href: "/de/characters/ticket-taker/" },
    ],
  },
  {
    title: "Enden",
    items: [
      { name: "«Missing» (bestätigt)", href: "/de/endings/" },
      { name: "Enden-Übersicht", href: "/de/guides/endings/" },
    ],
  },
  {
    title: "Lore",
    items: [
      { name: "Lore-Archiv", href: "/de/lore/" },
      { name: "Mirror Hall", href: "/de/lore/mirror-hall/" },
    ],
  },
  {
    title: "Theorien",
    items: [
      { name: "Pierrot erinnert sich an Routen", href: "/de/theories/pierrot-remembers-routes/" },
      { name: "Alle Theorien", href: "/de/theories/" },
    ],
  },
];

const faqs = [
  {
    q: "Ist The Freak Circus ein Film?",
    a: "Nein. Es ist ein Spiel: ein 18+ Psychologie-Horror-Visual-Novel von Neko Bueno. Wenn du «den Film» suchst, meinst du das offizielle Spiel auf itch.io.",
  },
  {
    q: "Wo kann man es herunterladen?",
    a: `Nur auf der offiziellen itch.io-Seite (${ITCH_IO_URL}). Jede andere Seite, die APKs oder Installer anbietet, ist ein inoffizieller Mirror — möglicherweise mit veralteten oder veränderten Versionen.`,
  },
  {
    q: "Wann erscheint Tag 3?",
    a: "Es gibt kein offizielles Datum. Im AMA vom 28. August 2026 sagte die Entwicklerin, sie hoffe, das Update «noch dieses Jahr» zu veröffentlichen — stellte das aber als Erwartung dar, nicht als Zusage. Im wöchentlichen Update des offiziellen Blogs (18. September 2026) ist eine Route fast vollständig funktionsfähig.",
  },
];

export default function DeLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            INOFFIZIELLER GUIDE · VON FANS · OFFIZIELLE QUELLE: ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">GUIDE AUF DEUTSCH</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus ist ein 18+ Psychologie-Horror-Visual-Novel von{" "}
            <strong className="text-paper">Neko Bueno</strong>. Kein Film und keine Serie: Es ist ein Spiel, das über
            itch.io vertrieben wird. Die aktuelle Version ist <strong className="text-paper">{CURRENT_VERSION}</strong>{" "}
            und umfasst Tag 1 und Tag 2. Tag 3 ist noch nicht erschienen.
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ TAG 1 + TAG 2", `◐ ≈${PLAYTIME_VALUE} (Community)`, "18+ · KOSTENLOS"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/de/download/" className="btn-archive btn-archive--filled">
              SPIEL HERUNTERLADEN
            </Link>
            <Link href="/de/guides/" className="btn-archive btn-archive--ghost">
              GUIDES ANSEHEN
            </Link>
          </div>
        </div>
      </section>

      {/* SpoilerFreeGuide — EN ordem #2 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <div className="border border-dark-border bg-archive-black p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="font-label text-[0.6rem] text-circus-red mb-4">BRIEFING FÜR NEUE SPIELER</p>
              <h2 className="font-archive text-2xl md:text-3xl mb-4">Starte hier ohne Spoiler</h2>
              <p className="text-faint-paper text-sm mb-6 leading-relaxed">
                Neu bei The Freak Circus? Dieser Schnellstart-Guide erklärt, was das Spiel ist, welche Route man zuerst
                spielt, wie lange es dauert und was dich erwartet — ohne Handlungsdetails oder Endbedingungen zu
                verraten.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/de/characters/pierrot/" className="btn-archive btn-archive--filled">
                  MIT PIERROT STARTEN
                </Link>
                <Link href="/de/characters/" className="btn-archive btn-archive--ghost">
                  DIE TRUPPE KENNENLERNEN
                </Link>
              </div>
              <p className="text-dim-paper text-xs mt-4">
                Achtung: Der Rest dieses Archivs enthält vollständige Spoiler. Spiele mindestens eine Route, bevor du
                weiter stöberst.
              </p>
            </div>
            <div className="md:w-56 shrink-0">
              <div className="space-y-2.5">
                {spoilerQuestions.map((q) => (
                  <div key={q} className="flex items-center gap-2.5">
                    <span className="text-circus-red text-xs">▸</span>
                    <span className="text-faint-paper text-sm">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LatestDiscoveries — EN ordem #3 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">NEUESTE UPDATES</span>
          Letzte Updates
        </h2>
        <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
          {latestUpdates.map((d, i) => (
            <Link key={i} href={d.href} className="border border-dark-border bg-archive-black p-6 hover:border-circus-red/50 transition-colors block">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[9px] text-faint-paper/60">{d.date}</span>
                <span
                  className="font-mono text-[9px] px-2 py-0.5 uppercase"
                  style={{ color: d.tagColor, background: "var(--surface-container)" }}
                >
                  {d.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm leading-relaxed">{d.desc}</p>
              <p className="text-dim-paper text-[10px] mt-3 font-mono">Quelle: {d.source}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* PopularPages — EN ordem #4 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">AM MEISTEN BESUCHT</span>
          Beliebte Seiten
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPages.map((page) => (
            <Link
              key={page.num}
              href={page.href}
              className="group border border-dark-border bg-archive-black p-5 hover:border-circus-red/60 transition-colors block"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-faint-paper/50">{page.num}</span>
                <span className="font-mono text-[9px] px-2 py-0.5 border border-dark-border text-faint-paper">
                  {page.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2 group-hover:text-circus-red transition-colors">{page.title}</h3>
              <p className="text-faint-paper text-xs leading-relaxed">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* EndingHubPreview — EN ordem #5 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            ENDEN-KATALOG
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">Enden</h2>
          <p className="text-faint-paper text-sm max-w-lg mb-10">
            {ENDINGS_CONFIRMED} bestätigtes Ende. {ENDINGS_PLANNED} von der Entwicklerin gelistete geplante Enden (noch
            nicht implementiert).
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {endingsList.map((ending, i) => (
              <Link key={i} href={ending.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-blood-red/30 text-blood-red bg-blood-red/10">
                      {ending.type}
                    </span>
                    <span className="ml-auto font-label text-[0.5rem] px-1.5 py-0.5 border border-status-confirmed/30 text-status-confirmed bg-status-confirmed/5">
                      ✓ BESTÄTIGT
                    </span>
                  </div>
                  <h3 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors duration-300">
                    {ending.name}
                  </h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{ending.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    MEHR ERFAHREN{" "}
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </div>
              </Link>
            ))}

            <div className="border border-dark-border bg-void-black p-6">
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/10 inline-block mb-4">
                GEPLANT — NICHT IM SPIEL
              </div>
              <ul className="space-y-2">
                {plannedEndings.map((name) => (
                  <li key={name} className="text-faint-paper text-sm flex items-center gap-2">
                    <span className="text-amber-400">📋</span> {name}
                  </li>
                ))}
              </ul>
              <p className="text-dim-paper text-xs mt-4">Quelle: itch.io «Was ist geplant?»</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/de/endings/" className="btn-archive">
              ENDDETAILS ANSEHEN
            </Link>
          </div>
        </div>
      </section>

      {/* MainCharacters — EN ordem #6 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          CHARAKTERDOSSIERS
        </p>
        <h2 className="font-archive text-2xl md:text-3xl mb-3">Lerne die Truppe kennen</h2>
        <p className="text-faint-paper text-sm max-w-lg mb-10">
          Die 5 Hauptcharaktere von The Freak Circus. Columbina ist ein verstorbener Lore-Charakter, nicht spielbar.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cast.map((char) => (
            <Link key={char.name} href={char.href} className="group block">
              <div
                className="border border-dark-border bg-archive-black relative overflow-hidden transition-all duration-300 h-full"
                style={{ borderLeft: `3px solid ${char.accent}` }}
              >
                <div className="flex items-center justify-between mb-4 p-5 pb-0">
                  <span className="font-label text-[0.55rem] text-faint-paper">AKTE {char.caseFile}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5"
                    style={
                      char.status === "AKTIV"
                        ? {
                            color: "var(--status-confirmed)",
                            border: "1px solid rgba(76,175,110,0.3)",
                            background: "rgba(76,175,110,0.08)",
                          }
                        : {
                            color: "var(--status-unverified)",
                            border: "1px solid rgba(138,128,120,0.3)",
                            background: "rgba(138,128,120,0.08)",
                          }
                    }
                  >
                    {char.status}
                  </span>
                </div>
                <div className="relative mb-4 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={char.image} alt={char.name} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-archive-black via-transparent to-transparent" />
                </div>
                <div className="p-5 pt-0">
                  <h3 className="font-archive text-xl mb-0.5" style={{ color: char.accent }}>
                    {char.name}
                  </h3>
                  <p className="font-label text-[0.6rem] text-faint-paper mb-3">{char.role}</p>
                  <p className="text-faint-paper text-xs leading-relaxed mb-4">{char.desc}</p>
                  <div className="font-label text-[0.6rem] flex items-center gap-2" style={{ color: char.accent }}>
                    AKTE ANSEHEN
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CharacterRelationshipMap — EN ordem #7 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Beziehungen zwischen den Charakteren</h2>
          <p className="text-faint-paper text-sm mb-8">Verifizierte Verbindungen aus der Spielgeschichte</p>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((rel, i) => (
              <Link key={i} href={rel.href} className="group block">
                <div className="border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-xs text-circus-red">{rel.from}</span>
                    <span className="text-faint-paper">↔️</span>
                    <span className="font-mono text-xs text-circus-red">{rel.to}</span>
                    <span className="ml-auto font-mono text-[10px] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {rel.label}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm mb-2 leading-relaxed">{rel.desc}</p>
                  <span className="font-mono text-[10px] text-status-confirmed">✓ {rel.source}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-faint-paper/50 text-xs mt-6">
            Andere Beziehungen (The Doctor, Jester, Ticket Taker) wurden nicht unabhängig verifiziert und sind hier
            nicht aufgeführt.
          </p>
        </div>
      </section>

      {/* AboutTheGame — EN ordem #8 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">ÜBER DAS SPIEL</span>
          Was du wissen musst
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {aboutCards.map((card, i) => (
            <div key={i} className="border border-dark-border bg-archive-black p-6">
              <h3 className="font-archive text-lg mb-3">{card.title}</h3>
              <p className="text-faint-paper text-sm mb-3 leading-relaxed">{card.content}</p>
              {card.extra && <p className="text-faint-paper/60 text-xs leading-relaxed">{card.extra}</p>}
              {card.link && (
                <Link href={card.link.href} className="text-circus-red font-mono text-xs hover:underline mt-3 inline-block">
                  {card.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* QuickNav equivalente — taskCards existentes (EN ordem #9) */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">WAS BRAUCHST DU?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TrendingTheories — EN ordem #10 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            THEORIE-ARCHIV
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">Community-Theorien</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {theories.map((t) => (
              <Link key={t.id} href={t.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-label text-[0.55rem] text-faint-paper">{t.id}</span>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {t.status}
                    </span>
                  </div>
                  <h3 className="font-archive text-base mb-3 group-hover:text-circus-red transition-colors">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    THEORIE ANSEHEN <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/de/theories/" className="btn-archive">
              ALLE THEORIEN ANSEHEN
            </Link>
          </div>
        </div>
      </section>

      {/* TrustSection equivalente — STATUS ATUAL (EN ordem #11) */}
      <section className="border-b border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">AKTUELLER SPIELSTATUS</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">VERSION</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ Offizielle Quelle: itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">VERFÜGBARE TAGE</p>
              <p className="font-archive text-2xl">Tag 1 und Tag 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ Bestätigt (Tag 2 erschien am 3. Dezember 2025)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">SPIELDAUER</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ Community-Bericht (Tag 1 + Tag 2)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">ENDEN</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} bestätigt · {ENDINGS_PLANNED} geplant
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ «Missing» ist im Spiel; die anderen {ENDINGS_PLANNED} sind noch nicht implementiert
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">TAG 3</span>
              Kein offizielles Datum. AMA vom 28.08.2026: Die Entwicklerin hofft, das Update «noch dieses Jahr» zu
              veröffentlichen (Erwartung, kein Versprechen). Wöchentliches Update vom 18.09.2026: Eine Route ist fast
              vollständig funktionsfähig. Es gibt keinen öffentlichen Build und keine offene Beta.
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ Die offiziellen Sprachen des Spiels sind Englisch, Portugiesisch (BR) und Chinesisch. Fan-Übersetzungen
            existieren für Spanisch, Russisch und Indonesisch — eine deutsche Version ist derzeit nicht offiziell
            verfügbar.
          </p>
        </div>
      </section>

      {/* Legenda de evidências */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">WIE WIR BEWEISE BEWERTEN</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          Jede Aussage in diesem Guide trägt ein Label. Was nicht bestätigt ist, sagen wir — wir stellen es nicht als
          Fakt dar.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {DE_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQSection equivalente */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">HÄUFIGE FRAGEN</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ArchiveIndex — EN ordem #13 */}
      <section className="border-t border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            VOLLSTÄNDIGER INDEX
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">Archiv-Index</h2>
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
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Geprüft am 28. September 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/" className="text-circus-red hover:opacity-80">
              ENGLISCHE VERSION
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              OFFIZIELLES ITCH.IO
            </a>
            <Link href="/de/contribute/" className="text-faint-paper hover:text-paper">
              DIESE SEITE KORRIGIEREN
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
