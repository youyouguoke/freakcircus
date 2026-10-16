import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Enden und Routen — The Freak Circus: bestätigt vs. geplant | Deutsch",
  description:
    "Alle Enden von The Freak Circus mit ihrem Status: 1 bestätigtes Ende («Missing», Tag 1) und 4 geplante Enden aus der offiziellen Liste der Entwicklerin. Jede Karte zeigt den zugehörigen Charakter, den Beleg für den Auslöser und die Quelle.",
  keywords: [
    "The Freak Circus Enden",
    "The Freak Circus Enden-Guide",
    "The Freak Circus Routen",
    "The Freak Circus Ende Missing",
    "wie viele Enden hat The Freak Circus",
  ],
  openGraph: {
    title: "Enden und Routen — The Freak Circus: bestätigt vs. geplant",
    description:
      "1 bestätigtes Ende («Missing», Tag 1) + 4 geplante Enden. Jede Karte zeigt Status, Charakter, Beleg für den Auslöser und Quelle.",
    type: "website",
    url: "https://freak-circus.com/de/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enden und Routen — The Freak Circus: bestätigt vs. geplant",
    description:
      "1 bestätigtes Ende («Missing», Tag 1) + 4 geplante Enden, jedes mit Status, Charakter, Beleg für den Auslöser und Quelle.",
  },
  alternates: { canonical: "https://freak-circus.com/de/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusLabel: Record<string, string> = {
  CONFIRMED: "✓ BESTÄTIGT",
  PLANNED: "GEPLANT",
  UNVERIFIED: "△ UNBESTÄTIGT",
  UNKNOWN: "UNBEKANNT",
};

const characterLinks: Record<string, string> = {
  pierrot: "/de/characters/pierrot",
  harlequin: "/de/characters/harlequin",
  mc: "/de/characters",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

const endingsStatusSentence = `Der aktuelle Build hat ${ENDINGS_CONFIRMED} bestätigtes Ende («Missing»). Die Entwicklerin hat ${ENDINGS_PLANNED} geplante Enden auf itch.io gelistet, aber noch keines davon ist implementiert.`;

export default function DeGuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          SPIELER-GUIDE / ENDEN UND ROUTEN
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Welche Enden gibt es — und welche sind echt?
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">KURZE ANTWORT</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{endingsStatusSentence}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "Ende ohne Namen"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {statusLabel[e.status] ?? e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">ZUGEHÖRIGER CHARAKTER</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {e.characterId}
                      </Link>
                    ) : (
                      (e.characterId ?? "Keine Zuordnung")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">AUSLÖSER</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Community-Walkthroughs berichten, dass es ausgelöst wird, wenn man in der ersten Konfrontation am Tag 1 «Do nothing» (nichts tun) wählt."
                      : "Keine unabhängige Verifizierung."}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">BELEG</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Offizieller Devlog (vor Tag 2) + zwei unabhängige Tag-1-Walkthroughs. Inhalts-Tag: Tag 1."
                      : "Von der Entwicklerin im offiziellen itch.io-Abschnitt «What is planned?» gelistet. Im aktuellen Build noch nicht implementiert."}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/de/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  KOMPLETTES ENDEN-ARCHIV  →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          Unser{" "}
          <Link href="/endings" className="text-circus-red hover:underline">Enden-Register</Link>{" "}
          verfolgt {ENDING_REGISTRY.length} Enden. Für die geplanten Enden gibt es keine
          Daten zu Auslöser oder Route, weil sie noch nicht existieren — wir erfinden sie nicht.
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            WIE DIE ENDEN ZUSAMMENHÄNGEN
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            Ende → Charakter → Route → Beleg
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "ENDE", desc: "Welche Enden es gibt und ihr Status", href: "/de/guides/endings", current: true },
              { step: "CHARAKTER", desc: "Wer mit welchem Ende verbunden ist", href: "/de/characters" },
              { step: "ROUTE", desc: "Wie man sie am Tag 1 und Tag 2 erreicht", href: "/de/walkthroughs" },
              { step: "BELEG", desc: "Welche Quelle jede Aussage stützt", href: "/de/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-10">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Zuletzt geprüft am 12. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/guides" className="text-circus-red hover:opacity-80">
              ← ZURÜCK ZU DEN GUIDES (DE)
            </Link>
            <Link href="/guides/endings" className="text-faint-paper hover:text-paper">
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
