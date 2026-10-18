import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_DESCRIPTION,
  ITCH_IO_URL,
  PIERROT_DESCRIPTION,
  PLAYTIME_VALUE,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Häufige Fragen zu The Freak Circus | Deutsch",
  description:
    "FAQ auf Deutsch: Es ist ein Spiel (kein Film), wo man es kostenlos herunterlädt, Plattformen, Spielzeit, Enden, Speicherstände, Übersetzungen und wann Tag 3 erscheint.",
  keywords: [
    "The Freak Circus Fragen",
    "The Freak Circus FAQ",
    "The Freak Circus kostenlos",
    "The Freak Circus Film oder Spiel",
  ],
  alternates: { canonical: "https://freak-circus.com/de/faq" },
};

const faqs = [
  {
    q: "Ist The Freak Circus ein Film?",
    a: "Nein. Es ist ein Spiel: ein 18+ Psycho-Horror-Visual-Novel von Neko Bueno. Wenn Sie «den Film» suchen, meinen Sie das offizielle Spiel auf itch.io.",
  },
  {
    q: "Ist das Spiel kostenlos?",
    a: "Ja. Es kann kostenlos auf der offiziellen itch.io-Seite heruntergeladen werden, mit einer freiwilligen Option, die Entwicklerin zu unterstützen. Jede Website, die dafür Geld verlangt oder eine Anmeldung erfordert, ist unnötig — und verdächtig.",
  },
  {
    q: "Auf welchen Plattformen ist es verfügbar?",
    a: "Windows, macOS, Linux und Android (offizielles APK), alle über itch.io. Es gibt außerdem eine Version, die direkt im Browser auf der itch.io-Seite spielbar ist. Anleitung: /de/download/.",
  },
  {
    q: "Wie lautet die aktuelle Version des Spiels?",
    a: `✓ Die aktuelle öffentliche Build ist ${CURRENT_VERSION} mit ${RELEASED_DAYS_LABEL} verfügbar; Tag 3 ist geplant (noch ohne Datum).`,
  },
  {
    q: "Ist The Freak Circus 18+?",
    a: "✓ Ja. Es ist als 18+ eingestuft wegen Psycho-Horror, reifer Themen, verstörender Bilder und damit verbundener Inhalte.",
  },
  {
    q: "Wie lange dauert das Spiel?",
    a: `◐ Etwa ${PLAYTIME_VALUE} für Tag 1 + Tag 2 zusammen, nach Community-Berichten. Das ist eine Schätzung, keine offizielle Angabe.`,
  },
  {
    q: "Gibt es ein Kapitel 2 (Tag 2)?",
    a: "Ja. Der aktuelle öffentliche Build enthält Tag 1 und Tag 2 vollständig; Tag 3 ist in Entwicklung. Wenn du Tag 2 durchspielen willst, findest du die Schritt-für-Schritt-Lösung auf Deutsch unter /de/walkthroughs/day-2/.",
  },
  {
    q: "Wie funktionieren die Entscheidungen?",
    a: "◐ Das Spiel bietet Dialog- und Routen-Entscheidungen. Community-Berichte deuten darauf hin, dass einige Entscheidungen Szenen und Routen-Ausgänge beeinflussen, aber die genauen Mechaniken und versteckten Auslöser wurden in der aktuellen Build nicht vollständig verifiziert.",
  },
  {
    q: "Beeinflussen die Entscheidungen die Enden?",
    a: `◐ Die aktuelle Build hat ${ENDINGS_CONFIRMED} bestätigtes Ende («Missing»). Community-Berichte deuten darauf hin, dass Entscheidungen Routen-Ausgänge beeinflussen können, aber die genauen Auslösebedingungen der Enden bleiben unbestätigt.`,
  },
  {
    q: "Wie viele Enden gibt es?",
    a: `In der aktuellen Version ist ${ENDINGS_CONFIRMED} Ende implementiert («Missing», ein schlechtes Ende von Tag 1, das man erhält, wenn man zu Beginn «Do nothing» wählt). Die Entwicklerin hat ${ENDINGS_PLANNED} weitere angekündigt, aber keines davon ist bisher im Spiel.`,
  },
  {
    q: "Welche Enden sind geplant?",
    a: `✓ ${ENDINGS_PLANNED} Enden sind von der Entwicklerin als geplant gelistet: das Ende von Pierrot; das Ende von Harlequin; das Ende des Protagonisten; und «alle zusammen» (MC mit Pierrot und Harlequin). Keines davon ist in der aktuellen Build implementiert.`,
  },
  {
    q: "Wer ist Pierrot?",
    a: `✓ ${PIERROT_DESCRIPTION} Er ist einer der Hauptcharaktere des Spiels.`,
  },
  {
    q: "Wer ist Harlequin?",
    a: `✓ ${HARLEQUIN_DESCRIPTION} Er ist der Bühnenrivale von Pierrot. Der Inhalt seiner Route ist in der aktuellen Build vorhanden, obwohl einige von der Community berichtete Szenendetails (◐) noch nicht verifiziert wurden.`,
  },
  {
    q: "Wer ist Jester?",
    a: "△ Jester ist ein hinterhältiger/beobachtender Charakter, der mit Nebenszenen von Tag 2 in Verbindung gebracht wird. Spezifische Mechaniken, Routen-Status und meta-narrative Bedeutung bleiben unbestätigt.",
  },
  {
    q: "Wer ist Ticket Taker?",
    a: "✓ Ticket Taker ist der Wächter des Eingangstors des Zirkus, am Tag 1 eingeführt und am Tag 2 ausgebaut. Ob er eine eigene Route oder eigene Enden hat, wurde noch nicht verifiziert (△).",
  },
  {
    q: "Wie funktioniert das Speichern?",
    a: "◐ Community-Bericht: Im Browser wird lokaler Speicher verwendet; auf dem PC Speicherdateien im Spielordner (Ren'Py-Engine). Exakte Details (Anzahl der Slots, Kompatibilität zwischen Versionen) sind nicht bestätigt. Detaillierte Anleitung: /de/guides/save-resume/.",
  },
  {
    q: "Gibt es eine deutsche Übersetzung?",
    a: "✓ Eine offizielle deutsche Version gibt es derzeit nicht: Das Spiel ist offiziell auf Englisch, Portugiesisch (BR) und Chinesisch erhältlich. Bestätigte Fan-Übersetzungen existieren für Spanisch, Russisch und Indonesisch; eine deutsche Fan-Übersetzung ist uns nicht bestätigt (△).",
  },
  {
    q: "Wann erscheint Tag 3?",
    a: "Ohne offizielles Datum. AMA vom 28.08.2026: Die Entwicklerin hofft, das Update «noch in diesem Jahr» zu veröffentlichen — als Aspiration. Wochen-Update vom 18.09.2026: eine nahezu funktionsfähige Route. Vollständiger Status: /de/day-3/.",
  },
  {
    q: "Ist es sicher, das APK von anderen Seiten herunterzuladen?",
    a: `Nein. Die einzige offizielle Quelle ist ${ITCH_IO_URL}. APK-Spiegel können veraltete oder manipulierte Versionen enthalten. Wenn Sie das Spiel bereits woanders heruntergeladen haben, vergleichen Sie den Dateinamen mit dem auf der offiziellen Seite.`,
  },
  {
    q: "Enthält diese Website Spoiler?",
    a: "✓ Ja. Dieses Archiv richtet sich an Spieler, die bereits angefangen haben oder ausdrücklich Spoiler und Theorie-Analysen wünschen.",
  },
];

export default function DeFaq() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            HÄUFIGE FRAGEN · STAND 2026-09-28
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">FAQ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Direkte Antworten, mit Evidenz-Markierungen: <span className="text-circus-red">✓ bestätigt</span>,{" "}
            <span className="text-circus-red">◐ Community-Bericht</span>.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-4 mb-12">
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

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">{DE_FOOTER_NOTE} Stand: 28. September 2026.</p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← STARTSEITE (DE)
            </Link>
            <Link href="/faq" className="text-faint-paper hover:text-paper">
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
