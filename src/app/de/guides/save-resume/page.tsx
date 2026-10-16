import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { CURRENT_VERSION } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Speichern & Weiterspielen — Save-Dateien, Backup und Transfer bei The Freak Circus | Deutsch",
  description:
    "So funktioniert das Speichern bei The Freak Circus: Speichern im Browser und Backup über Export Saves, Ren'Py-Standardordner auf dem Desktop und Speicherort unter Android. Jede Aussage ist als bestätigt, community-gemeldet oder unbekannt gekennzeichnet.",
  keywords: [
    "The Freak Circus speichern",
    "The Freak Circus Save-Datei Ort",
    "The Freak Circus Save-Backup",
    "The Freak Circus Saves exportieren",
    "The Freak Circus weiterspielen",
  ],
  alternates: { canonical: "https://freak-circus.com/de/guides/save-resume" },
  openGraph: {
    title: "Speichern & Weiterspielen — Save-Dateien, Backup und Transfer bei The Freak Circus",
    description:
      "Saves im Browser, Speicherordner auf dem Desktop und Speicherort unter Android — mit Evidenz-Label bei jeder Aussage und unverblümt deklarierten Unbekannten.",
    type: "website",
    url: "https://freak-circus.com/de/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Speichern & Weiterspielen — Save-Dateien, Backup und Transfer bei The Freak Circus",
    description:
      "Saves im Browser, Speicherordner auf dem Desktop und Speicherort unter Android — mit Evidenz-Label bei jeder Aussage.",
  },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusKeyByLabel: Record<string, string> = {
  Bestätigt: "VERIFIED",
  Belegt: "SUPPORTED",
  "Community-gemeldet": "COMMUNITY",
  "Nicht verifiziert": "UNKNOWN",
};

function StatusTag({ label }: { label: string }) {
  const key = statusKeyByLabel[label] ?? "UNKNOWN";
  return (
    <span className={`font-label text-[0.55rem] px-2 py-0.5 border ${statusBadge[key] ?? statusBadge.UNKNOWN}`}>
      {label}
    </span>
  );
}

const confirmed = [
  {
    claim: "Das Spiel wird als Browser-Version (HTML5) plus eigenständige Downloads für Windows, macOS, Linux und Android auf der offiziellen itch.io-Seite verteilt.",
    status: "Bestätigt",
    source: "Offizielle itch.io-Seite",
  },
  {
    claim: "Das Spiel nutzt die Ren'Py-Engine, daher folgt das Speicherverhalten den Ren'Py-Konventionen (Save-/Load-Menüs im Spiel und eine persistente Datendatei neben den Saves).",
    status: "Belegt",
    source: "Über mehrere Community-Quellen hinweg konsistent; nicht auf der offiziellen Seite deklariert",
  },
];

const browser = [
  "Dein Fortschritt liegt im Speicher des Browsers — es gibt keinen Account und keine Cloud-Synchronisierung. Wenn du die Website-Daten löschst oder den Browser wechselst, verlierst du die Saves, es sei denn, du exportierst sie.",
  "Nutze das Save-Menü des Spiels, um jederzeit Save-Slots zu schreiben.",
  "Für ein Backup: Öffne in der Browser-Version das Seitenmenü oben links und wähle Export Saves. Damit lädst du ein savegames.zip herunter, das deine .save-Dateien plus die persistent-Datei enthält (bereits gesehener Text und Freischalt-Status).",
  "Zum Wiederherstellen oder Wechseln des Browsers: Nutze Import Saves mit deinem savegames.zip.",
];

const desktop = [
  "Die eigenständigen Versionen speichern die Saves im Ren'Py-Standardordner deines Betriebssystems: Windows — %APPDATA%/RenPy/<Spielordner>/; macOS — ~/Library/Application Support/RenPy/<Spielordner>/; Linux — ~/.local/share/RenPy/<Spielordner>/.",
  "Der exakte Name des Unterordners variiert je nach Build — suche den Ordner mit dem neuesten Änderungsdatum innerhalb von RenPy/.",
  "Mache ein Backup, indem du den gesamten Ordner (inklusive der persistent-Datei) an einen sicheren Ort kopierst. Stelle ihn wieder her, indem du ihn zurückkopierst und im Load-Menü des Spiels lädst.",
  "Um Saves vom Browser auf die Desktop-Version zu übertragen: Exportiere das savegames.zip aus dem Browser, lege die .save- und persistent-Dateien in den Ren'Py-Save-Ordner auf dem Desktop und lade sie anschließend über das Load-Menü.",
];

const android = [
  "Android-Saves werden gemeldet unter /Android/data/garula.thefreakcircus/files/saves/ (der Paketname entspricht dem offiziellen itch.io-APK).",
  "Hinweis: Unter Android 11 oder höher ist dieser Pfad aufgrund des Scoped Storage ohne Workarounds schwer erreichbar. Export/Backup unter Android ist nicht verifiziert.",
];

const unknowns = [
  "Die offizielle Anzahl der manuellen und automatischen Save-Slots (von der Entwicklerin nicht dokumentiert).",
  "Ob Browser-Saves zuverlässig zwischen Desktop-Versionen und Spielversionen übertragen werden.",
  `Ob ein zukünftiger Build des 3. Tages die Saves des aktuellen Builds (${CURRENT_VERSION}) lesen wird.`,
];

export default function DeSaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          SPIELERLEITFADEN / SPEICHERN & WEITERSPIELEN
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Wie bleibt mein Fortschritt sicher?
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">KURZE ANTWORT</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            In der Browser-Version liegen deine Saves im Speicher des Browsers — nutze{" "}
            <strong>Export Saves</strong> (Seitenmenü oben links), um eine Backup-Kopie
            herunterzuladen. In den Desktop-Versionen liegen die Saves im Ren'Py-Standardordner
            deines Betriebssystems. Die Android-Pfade und die Slot-Anzahl werden von der Community
            gemeldet, nicht offiziell dokumentiert.
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          Korrekturhinweis: Eine frühere Version eines fanmade Save-Guides (einschließlich einer
          früheren Version unseres eigenen) beschrieb einen «versteckten Zähler am Offset 0x4A20
          der Datei» und konkrete Save-Slot-Zahlen. Wir konnten diese Aussagen in keiner Quelle
          verifizieren, daher wurden sie gemäß unserer Evidenz-Richtlinie entfernt.
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            Was bestätigt ist
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">Quelle: {f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Browser (HTML5)</h2>
            <StatusTag label="Community-gemeldet" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {browser.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Desktop */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Desktop (Windows / macOS / Linux)</h2>
            <StatusTag label="Community-gemeldet" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {desktop.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
            <p className="text-faint-paper text-xs mt-5 leading-relaxed">
              Grundlage: Standardverhalten der Ren&rsquo;Py-Engine, von der Community für dieses Spiel
              beobachtet (verifiziert am 2026-06). Die Entwicklerin hat keine offizielle Dokumentation veröffentlicht.
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="Community-gemeldet" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {android.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Unknowns */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Was wir nicht wissen</h2>
            <StatusTag label="Nicht verifiziert" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {unknowns.map((u) => (
                <li key={u} className="flex items-start gap-2 text-paper/70 text-sm leading-relaxed">
                  <span className="text-faint-paper mt-0.5">—</span>
                  <span>{u}</span>
                </li>
              ))}
            </ul>
            <p className="text-faint-paper text-xs mt-5">
              Wir füllen diese Lücken nicht mit Vermutungen. Wenn du verifizierbare Evidenz hast,{" "}
              <Link href="/contribute" className="text-circus-red hover:underline">schick sie uns (EN) →</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">QUELLEN UND PRÜFUNG</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• Offizielle itch.io-Seite (Builds und Plattformen) — verifiziert</p>
            <p>• thefreakcircus.my Save- und Backup-Guide (Community, 2026-05) — Export-/Import-Schritte im Browser</p>
            <p>• freakcircusguide.click Referenz zum Speicherort (von der Community beobachtet, verifiziert am 2026-06) — Ren'Py-Standardpfade</p>
            <p>• freakcircus.online Download-Guide (Community) — Android-Pfad</p>
            <p>• Letzte Prüfung: 2026-09-21</p>
          </div>
        </section>

        {/* DE footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Geprüft am 21. September 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/guides/" className="text-circus-red hover:opacity-80">
              ← ZURÜCK ZU DEN GUIDES (DE)
            </Link>
            <Link href="/guides/save-resume" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </article>

      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
