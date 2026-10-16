import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--columbina)";

export const metadata: Metadata = {
  title: "Columbina — Verstorbene Lore-Figur (nicht spielbar) | Deutsch",
  description:
    "Columbina ist in The Freak Circus VERSTORBEN: Harlequin hat sie getötet. Sie hat KEINE spielbare Route und KEINE Enden. Diese Seite behandelt ihre Rolle in der Geschichte und korrigiert frühere Fehlinformationen.",
  keywords: [
    "Columbina The Freak Circus",
    "Columbina verstorben",
    "Columbina nicht spielbar",
    "Columbina Lore",
  ],
  openGraph: {
    title: "Columbina — Verstorbene Figur & Lore-Analyse",
    description:
      "Columbina ist verstorben (von Harlequin getötet). Community-Theorien und Lore-Analyse.",
    type: "article",
    url: "https://freak-circus.com/de/characters/columbina",
  },
  alternates: { canonical: "https://freak-circus.com/de/characters/columbina" },
};

const stats = [
  { label: "ROLLE", value: "Ballerina (Lore)" },
  { label: "STATUS", value: "Verstorben" },
  { label: "ROUTE", value: "Keine" },
  { label: "ENDEN", value: "0" },
];

const legend = [
  "Columbina war Pierrots frühere Partnerin",
  "Harlequin vergiftete und verschlang Columbina",
  "Ihre letzten Worte waren «save me», die Harlequin fälschlicherweise als Erlaubnis zum Verzehr interpretierte",
  "Der MC sieht Columbina ähnlich; daher übertrug Pierrot seine Obsession auf den MC",
  "Diese Hintergrundgeschichte wird im Inhalt von Tag 2 erwähnt",
];

const corrections = [
  "«Drei-Schleifen-Ausrichtungsroute» — Columbina hat keine spielbare Route",
  "«Ende «Columbinas Wahrheit»» — Dieses Ende existiert nicht",
  "«Die vierte Tür erscheint nach drei Schleifen» — Erfundene Mechanik",
  "«Bewusstsein zwischen Routen» — Kein verifiziertes Feature des Spiels",
  "Status angezeigt als «ACTIVE» mit Route «AVAILABLE» — Columbina ist verstorben",
];

const faqData = [
  {
    question: "Wer ist Columbina in The Freak Circus?",
    answer:
      "Columbina ist eine VERSTORBENE Figur in The Freak Circus. Sie war Pierrots frühere Partnerin und wurde von Harlequin getötet (vergiftet und verschlungen). Sie ist KEINE spielbare Figur — sie erscheint nur in der Hintergrundgeschichte und in Erinnerungen.",
  },
  {
    question: "Ist Columbina eine spielbare Figur?",
    answer:
      "Nein. Columbina ist verstorben. Harlequin tötete sie vor den Ereignissen des Spiels. Sie erscheint nur in der Hintergrundgeschichte, in Erinnerungen und in der «Legende von Columbina», die in Tag 2 erwähnt wird.",
  },
  {
    question: "Was ist mit Columbina passiert?",
    answer:
      "Laut AMA der Entwicklerin und mehreren Quellen: Harlequin vergiftete und verschlang Columbina. Ihre letzten Worte waren «save me», die Harlequin fälschlicherweise als Erlaubnis zum Verzehr interpretierte.",
  },
  {
    question: "Warum kümmert sich Pierrot um den MC?",
    answer:
      "Weil der MC Columbina ähnelt. Pierrot übertrug seine Obsession von Columbina auf den MC.",
  },
];

export default function DeColumbina() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/columbina-hero-new.png"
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
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              DOSSIER 04
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              COLUMBINA
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              DIE BALLERINA
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-corrupted border border-status-corrupted/30 bg-status-corrupted/8">
                STATUS: VERSTORBEN
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                ROUTE: KEINE
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
            {stats.map((i) => (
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
              SUBJEKTANALYSE
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              Wer ist Columbina?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ⚠️ VERSTORBENE FIGUR — NICHT SPIELBAR
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Columbina</strong> ist eine verstorbene Figur von
                The Freak Circus. Sie war Pierrots frühere Partnerin und wurde von Harlequin
                getötet (vergiftet und verschlungen). Sie hat KEINE spielbare Route, erscheint
                NICHT als interaktive Figur und hat KEINE zugehörigen Enden. Sie existiert nur in
                der Hintergrundgeschichte und in der «Legende von Columbina», die in Tag 2 erwähnt
                wird.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Früher zeigte diese Seite Columbina fälschlicherweise als spielbare Figur mit einer
              «Drei-Schleifen-Route» und Enden an. Das wurde korrigiert. Columbina ist eine reine
              Lore-Figur, die den Hintergrund von Pierrots Geschichte und die Rivalität mit
              Harlequin kontextualisiert.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/columbina-hero-new.png"
                alt="Porträt von Columbina"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">
                  PORTRÄT DES SUBJEKTS (nur Lore)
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
            WAS MIT COLUMBINA PASSIERTE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Die Legende von Columbina
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Nach Community-Quellen und YouTube-Gameplays:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {legend.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Quellen: YouTube-Gameplays, Community-Berichte
            </p>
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
            KORREKTURHINWEIS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Frühere Fehler dieser Seite
          </h2>
          <div className="archive-card border border-red-500/30">
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Diese Seite enthielt zuvor erfundene Inhalte, darunter:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {corrections.map((item) => (
                <li key={item}>❌ {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Diese Fehler wurden korrigiert. Columbina ist eine verstorbene, reine Lore-Figur
              ohne spielbare Route und ohne Enden.
            </p>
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
                    [-]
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
            {DE_FOOTER_NOTE} Überarbeitet am 28. September 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/characters" className="text-circus-red hover:opacity-80">
              ← ZURÜCK (DE)
            </Link>
            <Link href="/characters/columbina" className="text-faint-paper hover:text-paper">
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
