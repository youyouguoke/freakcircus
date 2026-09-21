import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";

export const metadata: Metadata = {
  title: "Save & Resume — The Freak Circus Save Files, Backup & Transfer | Freak Circus Hub",
  description:
    "How saving works in The Freak Circus: browser saves and Export Saves backup, standard Ren'Py save folders on desktop, Android save location. Every claim labeled verified, community-reported, or unknown.",
  keywords: [
    "The Freak Circus save",
    "The Freak Circus save file location",
    "The Freak Circus backup saves",
    "The Freak Circus export saves",
    "The Freak Circus resume",
  ],
  openGraph: {
    title: "Save & Resume — The Freak Circus Save Files, Backup & Transfer",
    description:
      "Browser saves, desktop save folders, and Android save location — with evidence labels on every claim and unknowns stated plainly.",
    type: "website",
    url: "https://freak-circus.com/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Save & Resume — The Freak Circus Save Files, Backup & Transfer",
    description:
      "Browser saves, desktop save folders, and Android save location — with evidence labels on every claim.",
  },
  alternates: { canonical: "https://freak-circus.com/guides/save-resume" },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

function StatusTag({ label }: { label: string }) {
  const key = label.includes("COMMUNITY") ? "COMMUNITY" : label;
  return (
    <span className={`font-label text-[0.55rem] px-2 py-0.5 border ${statusBadge[key] ?? statusBadge.UNKNOWN}`}>
      {label}
    </span>
  );
}

const confirmed = [
  {
    claim: "The game is distributed as a browser (HTML5) build plus standalone downloads for Windows, macOS, Linux, and Android on the official itch.io page.",
    status: "VERIFIED",
    source: "itch.io official page",
  },
  {
    claim: "The game uses the Ren'Py engine, so its save behavior follows Ren'Py conventions (in-game save/load menus, a persistent data file alongside saves).",
    status: "SUPPORTED",
    source: "Consistent across multiple community sources; not stated on the official page",
  },
];

const browser = [
  "Your progress lives in your browser's storage — there is no account or cloud sync. Clearing site data or switching browsers loses your saves unless you export them.",
  "Use the in-game Save menu to write save slots at any point.",
  "To back up: open the top-left drawer menu in the browser build and choose Export Saves. This downloads a savegames.zip containing your .save files plus the persistent file (seen-text and unlock state).",
  "To restore or move browsers: use Import Saves with your savegames.zip.",
];

const desktop = [
  "Standalone builds store saves in the standard Ren'Py folder for your OS: Windows — %APPDATA%/RenPy/<game folder>/; macOS — ~/Library/Application Support/RenPy/<game folder>/; Linux — ~/.local/share/RenPy/<game folder>/.",
  "The exact subfolder name varies by build — look for the most recently modified folder under RenPy/.",
  "Back up by copying the whole folder (including the persistent file) somewhere safe. Restore by copying it back and using the in-game Load menu.",
  "Transferring browser saves to a desktop build: export savegames.zip from the browser, place the .save and persistent files into the desktop RenPy save folder, then load from the Load menu.",
];

const android = [
  "Android saves are reported at /Android/data/garula.thefreakcircus/files/saves/ (the package name matches the official itch.io APK).",
  "Note: on Android 11+ this path is hard to reach without workarounds due to scoped storage. Exporting/backing up on Android is unverified.",
];

const unknowns = [
  "The official number of manual and auto-save slots (not documented by the developer).",
  "Whether browser saves transfer reliably to desktop builds across game versions.",
  "Whether a future Day 3 build will read saves from the current v0.2 build.",
];

export default function SaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          PLAYER GUIDE / SAVE &amp; RESUME
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          How do I keep my progress safe?
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">QUICK ANSWER</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            In the browser build, your saves live in browser storage — use{" "}
            <strong>Export Saves</strong> (top-left drawer menu) to download a backup copy. In
            desktop builds, saves live in the standard Ren&rsquo;Py folder for your OS. Android
            paths and slot counts are community-reported, not officially documented.
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          Correction note: an earlier version of a fan save guide (including a previous version of
          our own) described a &ldquo;hidden counter at file offset 0x4A20&rdquo; and specific save
          slot counts. We could not verify these against any source, so they have been removed
          under our evidence policy.
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            What is confirmed
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">Source: {f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Browser (HTML5)</h2>
            <StatusTag label="COMMUNITY REPORTED" />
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
            <StatusTag label="COMMUNITY REPORTED" />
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
              Basis: standard Ren&rsquo;Py engine behaviour, community-observed for this game
              (checked 2026-06). The developer has not published official documentation.
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="COMMUNITY REPORTED" />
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
            <h2 className="font-heading text-2xl text-paper font-bold">What we don&rsquo;t know</h2>
            <StatusTag label="UNKNOWN" />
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
              We don&rsquo;t fill these in with guesses. If you have verifiable evidence,{" "}
              <Link href="/contribute" className="text-circus-red hover:underline">submit it →</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">SOURCES &amp; REVIEW</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• Official itch.io page (builds &amp; platforms) — verified</p>
            <p>• thefreakcircus.my save &amp; backup guide (community, 2026-05) — browser export/import steps</p>
            <p>• freakcircusguide.click save-location reference (community-observed, checked 2026-06) — Ren&rsquo;Py standard paths</p>
            <p>• freakcircus.online download guide (community) — Android path</p>
            <p>• Last reviewed: 2026-09-21</p>
          </div>
        </section>
      </article>

      <ContinueExploring />
      <Footer />
    </main>
  );
}
