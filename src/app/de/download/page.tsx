import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import QuickPeek from "@/components/QuickPeek";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus herunterladen — Windows, macOS, Linux und Android | Deutschsprachiger Guide",
  description:
    "Wie man The Freak Circus sicher herunterlädt: offizielle itch.io-Seite, Versionen für Windows, macOS, Linux und Android (APK), Schritt-für-Schritt-Installation und Warnungen vor inoffiziellen Spiegeln.",
  keywords: [
    "The Freak Circus Download",
    "The Freak Circus APK",
    "The Freak Circus Android",
    "The Freak Circus itch.io",
    "The Freak Circus kostenlos",
    "The Freak Circus Deutsch",
  ],
  alternates: { canonical: "https://freak-circus.com/de/download" },
};

const platforms = [
  {
    name: "Windows",
    note: "Lade den Windows-Build auf der offiziellen itch.io-Seite herunter. Wenn Windows Defender einen SmartScreen-Hinweis anzeigt, prüfe, ob die Datei von garula.itch.io stammt.",
  },
  {
    name: "macOS",
    note: "macOS-Build auf itch.io verfügbar. Wenn macOS vor einem nicht verifizierten Entwickler warnt, prüfe die Quelle, bevor du die Datei öffnest.",
  },
  {
    name: "Linux",
    note: "Linux-Build auf itch.io verfügbar. Prüfe die Ausführungsrechte nach dem Download.",
  },
  {
    name: "Android (APK)",
    note: "Offizielles APK auf itch.io. Zur Installation: aktiviere «Apps aus unbekannten Quellen installieren» nur für diese Datei, installiere und deaktiviere die Option danach wieder. Nutze niemals APKs von Drittanbietern.",
  },
];

const steps = [
  "Öffne die offizielle Spielseite auf itch.io (Link unten). Sie ist die einzige offizielle Quelle.",
  "Klicke auf «Download» und wähle deine Plattform: Windows, macOS, Linux oder Android.",
  "Das Spiel ist kostenlos (mit optionaler Unterstützung der Entwicklerin). Für den Download ist kein Konto nötig.",
  "Führe die heruntergeladene Datei aus. Unter Windows/macOS kann eine Sicherheitswarnung erscheinen — üblich bei Indie-Spielen, aber prüfe immer, ob die Quelle itch.io ist.",
  "Auf Android aktiviere zum Installieren des offiziellen APKs vorübergehend «unbekannte Quellen» und deaktiviere die Option danach wieder.",
];

const warnings = [
  "Es gibt keine offiziellen Spiegel. Jede Seite, die «The Freak Circus APK» oder Installationsprogramme anbietet, kann veraltete, veränderte Versionen oder Malware enthalten.",
  "Das Spiel ist 18+ wegen psychologischem Horror.",
  "Die aktuelle Version ist v0.2 (Prototype): Tag 1 und Tag 2. Tag 3 ist noch nicht erschienen — sei misstrauisch gegenüber jeder Seite, die «kompletten Tag 3» verspricht.",
];

const faqs = [
  {
    question: "Ist das die offizielle Download-Quelle?",
    answer: `Nein. Diese Seite verlinkt nur auf die offizielle itch.io-Seite (${ITCH_IO_URL}). Wir hosten, spiegeln oder verteilen das Spiel nicht.`,
  },
  {
    question: "Kostet der Download etwas?",
    answer:
      "Nein. Der offizielle öffentliche Build ist auf itch.io kostenlos. Wenn die Option «Name your price» erscheint, kannst du $0 eingeben.",
  },
  {
    question: "Wie prüfe ich, ob ich das echte Spiel heruntergeladen habe?",
    answer:
      "Lade nur von der offiziellen itch.io-Seite herunter, prüfe den Namen der Entwicklerin und meide APKs, Spiegel, republizierte Builds oder Seiten, die geleakten Inhalt aus Tag 3 versprechen.",
  },
  {
    question: "Welchen Inhalt umfasst der aktuelle Build?",
    answer: `Der aktuelle Build ist ${CURRENT_VERSION} mit ${RELEASED_DAYS_LABEL}. Es gibt ${ENDINGS_CONFIRMED} bestätigtes Ende und ${ENDINGS_PLANNED} geplante Enden, die noch nicht implementiert sind.`,
  },
];

export default function DeDownload() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            EINZIGE OFFIZIELLE QUELLE · ITCH.IO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">THE FREAK CIRCUS HERUNTERLADEN</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            Windows, macOS, Linux und Android (offizielles APK). Kostenlos. Nur über{" "}
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-circus-red hover:opacity-80">
              garula.itch.io
            </a>{" "}
            — die offizielle Seite der Entwicklerin Neko Bueno.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="btn-archive btn-archive--filled">
              OFFIZIELLE ITCH.IO-SEITE ÖFFNEN
            </a>
            <Link href="/de/faq/" className="btn-archive btn-archive--ghost">
              HÄUFIGE FRAGEN
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red mb-8">PLATTFORMEN</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {platforms.map((p) => (
            <div key={p.name} className="border border-dark-border p-6">
              <h2 className="font-archive text-xl mb-3">{p.name}</h2>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">{p.note}</p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
              >
                AUF ITCH.IO HERUNTERLADEN ↗
              </a>
            </div>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">INSTALLATION SCHRITT FÜR SCHRITT</p>
        <ol className="max-w-3xl space-y-4 mb-12">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4 border border-dark-border p-5">
              <span className="font-archive text-circus-red text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-faint-paper text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <p className="font-label text-circus-red mb-8">VOR DEM DOWNLOAD — BITTE LESEN</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {warnings.map((w) => (
            <p key={w} className="border border-circus-red/40 bg-circus-red/5 p-4 text-sm text-faint-paper leading-relaxed">
              ⚠ {w}
            </p>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">HÄUFIGE FRAGEN</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {faqs.map((faq, i) => (
            <details key={i} className="group border border-dark-border p-5">
              <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                <span className="pr-4">{faq.question}</span>
                <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span>
                <span className="font-label text-[0.55rem] text-circus-red hidden group-open:inline shrink-0">[−]</span>
              </summary>
              <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">VOR DEM SPIELEN</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--pierrot)" }}>
            <h2 className="font-archive text-lg mb-3">Empfohlene Route für das erste Spiel</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              Beginne mit Pierrots Route: Sie führt in die Grundmechaniken ein und ist in der Community am besten dokumentiert.
            </p>
            <Link href="/de/characters/pierrot" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              PIERROT-GUIDE →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--harlequin)" }}>
            <h2 className="font-archive text-lg mb-3">Speichertipps</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              Speichere vor jeder wichtigen Entscheidung. Einige Dialogoptionen erscheinen nur einmal und beeinflussen mehrere Enden.
            </p>
            <Link href="/de/walkthroughs" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              SCHRITT-FÜR-SCHRITT-GUIDE →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--blood-red)" }}>
            <h2 className="font-archive text-lg mb-3">Inhaltshinweis</h2>
            <p className="text-faint-paper text-sm leading-relaxed">
              The Freak Circus enthält Themen psychologischen Horrors, verstörende Bilder und Inhalte für Erwachsene. FSK/USK 18+.
            </p>
          </div>
        </div>

        <p className="font-label text-circus-red mb-8">NÄCHSTE SCHRITTE</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <Link href="/de/characters" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">📋</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Charakter-Guides</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Schritt-für-Schritt-Routen, Persönlichkeitsanalysen, versteckte Trigger und Enden jedes Charakters.
              </p>
            </div>
          </Link>
          <Link href="/de/endings" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🎭</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Vervollständige die Geschichte</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Alle Enden, geheime Routen und versteckte Inhalte mit ihren Freischaltbedingungen erklärt.
              </p>
            </div>
          </Link>
          <Link href="/de/theories" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🧩</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Community-Theorien</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Fan-Untersuchungen, Theorien und die tiefste Lore-Analyse der Community.
              </p>
            </div>
          </Link>
        </div>

        <div className="border border-dark-border p-8 text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Offizielle Demo herunterladen</h2>
          <p className="text-faint-paper text-sm mb-8 leading-relaxed">
            Lade die neueste Version sicher auf der offiziellen itch.io-Seite herunter. Kostenlos, ohne Konto.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive btn-archive--filled text-base py-3 px-8"
          >
            ZUR OFFIZIELLEN ITCH.IO-SEITE →
          </a>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Zuletzt geprüft am 28. September 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← STARTSEITE (DE)
            </Link>
            <Link href="/download" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
