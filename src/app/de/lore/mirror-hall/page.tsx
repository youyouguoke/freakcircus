import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Die Spiegelszene — Schlüsselmoment von Tag 2 | The Freak Circus auf Deutsch",
  description:
    "Die Spiegelszene in The Freak Circus Tag 2 — was wir über diesen bestätigten Story-Moment wissen und wie die Community ihn interpretiert.",
  keywords: [
    "The Freak Circus Spiegelszene",
    "Spiegel Tag 2 The Freak Circus",
    "lore The Freak Circus",
    "Mirror Scene The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/de/lore/mirror-hall" },
  openGraph: {
    title: "Die Spiegelszene — Schlüsselmoment von Tag 2 | The Freak Circus auf Deutsch",
    description:
      "Die Spiegelszene in The Freak Circus Tag 2 — was wir über diesen bestätigten Story-Moment wissen und wie die Community ihn interpretiert.",
    type: "article",
    url: "https://freak-circus.com/de/lore/mirror-hall",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Die Spiegelszene — Schlüsselmoment von Tag 2 | The Freak Circus auf Deutsch",
    description:
      "Die Spiegelszene in The Freak Circus Tag 2 — was wir über diesen bestätigten Story-Moment wissen und wie die Community ihn interpretiert.",
  },
};

const confirmedFacts = [
  <>Die Spiegelszene existiert in Tag 2 — bestätigt durch mehrere Gameplays auf YouTube (über 240.000 Aufrufe)</>,
  <>Sie scheint ein zentraler Wendepunkt der Erzählung zu sein</>,
  <>Sie gehört zum Inhalt der Zelt-Route von Tag 2</>,
];

const communityReads = [
  <>Einige Community-Mitglieder interpretieren den Spiegel als Darstellung von Selbstreflexion oder Dualität</>,
  <>Andere verbinden ihn mit der Rivalität zwischen Pierrot und Harlekin und dem Thema Identität</>,
  <>Ob der Spiegel versteckte Mechaniken hat (z. B. unterschiedliche Reflexionen je nach Entscheidungen), ist nicht verifiziert</>,
  <>Konkrete Szenennummern und technische Details, die von Community-Mitgliedern berichtet wurden, wurden nicht unabhängig bestätigt</>,
];

export default function DeMirrorHallPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE // SPIEGELSZENE
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            Die Spiegelszene
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Mirror Scene — Schlüsselmoment von Tag 2
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Ein Schlüsselmoment der Geschichte in Tag 2 von The Freak Circus.
          </p>
        </div>
      </section>

      {/* Verifizierungshinweis */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            △ Diese Seite enthält bestätigte Fakten und Community-Interpretationen, klar voneinander getrennt. Die Einordnung folgt der englischen Version, ohne Änderungen der Kategorien.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-12">
          {/* Bestätigt */}
          <div>
            <h2 className="font-archive text-2xl mb-4">Was wir wissen (verifiziert)</h2>
            <ul className="space-y-3">
              {confirmedFacts.map((fact, i) => (
                <li key={i} className="flex items-start gap-2 text-faint-paper text-sm leading-relaxed">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Community-Interpretationen */}
          <div>
            <h2 className="font-archive text-2xl mb-4">Community-Interpretationen (nicht verifiziert)</h2>
            <div className="border border-dark-border border-l-4 border-l-yellow-500 p-6">
              <ul className="space-y-3 text-faint-paper text-sm leading-relaxed">
                {communityReads.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-0.5">△</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quellen */}
          <div>
            <h2 className="font-label text-faint-paper text-xs tracking-widest uppercase mb-4">
              Quellen
            </h2>
            <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
              <p>• YouTube — Tiffany L. &quot;The Freak Circus (Day 1 &amp; 2) Full Walkthrough&quot; (240 Tsd. Aufrufe)</p>
              <p>• YouTube — MrClockWorks &quot;The Freak Circus Day 2 All Routes&quot; (170 Tsd. Aufrufe)</p>
              <p>• Zuletzt verifiziert: August 2026</p>
            </div>
          </div>
        </div>

        {/* Fußzeilenleiste */}
        <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Überprüft am 13. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/lore" className="text-circus-red hover:opacity-80">
              ← ZURÜCK ZU LORE
            </Link>
            <Link href="/de/theories" className="text-faint-paper hover:text-paper">
              COMMUNITY-THEORIEN →
            </Link>
            <Link href="/lore/mirror-hall" className="text-faint-paper hover:text-paper">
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
