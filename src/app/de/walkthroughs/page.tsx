import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import {
  CURRENT_VERSION,
  RELEASED_DAYS_LABEL,
  PLAYTIME_VALUE,
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "The Freak Circus Walkthrough-Zentrale — Guides nach Tag, Routen & Enden | Deutsch",
  description:
    "Walkthrough-Guides für The Freak Circus von Neko Bueno auf Deutsch: Guides für Tag 1 und Tag 2, Informationen zu Charakter-Routen, bestätigte Details zum Ende \"Missing\" und Community-Tipps.",
  keywords: [
    "The Freak Circus walkthrough",
    "The Freak Circus Guide",
    "Tag 1 Guide",
    "Tag 2 Guide",
    "Routen-Guide",
    "Enden-Guide",
  ],
  alternates: {
    canonical: "https://freak-circus.com/de/walkthroughs",
  },
  openGraph: {
    title:
      "The Freak Circus Walkthrough-Zentrale — Guides nach Tag, Routen & Enden",
    description:
      "Guides für The Freak Circus — Walkthroughs für Tag 1 und Tag 2, Informationen zu Charakter-Routen und bestätigte Details zu den Enden.",
    type: "website",
    url: "https://freak-circus.com/de/walkthroughs",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "The Freak Circus Walkthrough-Zentrale — Guides nach Tag, Routen & Enden",
    description:
      "Guides für The Freak Circus — Walkthroughs für Tag 1 und Tag 2, Informationen zu Charakter-Routen und bestätigte Details zu den Enden.",
  },
};

export default function DeWalkthroughsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero-walkthroughs.webp" alt="" className="w-full h-full object-cover opacity-40" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-surface/30 to-surface" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-6">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
              Walkthrough-Zentrale
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            The Freak Circus Walkthrough-Zentrale
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            Community-Guides für The Freak Circus — einen 18+ Psycho-Horror-
            Visual-Novel von Neko Bueno. Aktuelle Version{" "}
            {CURRENT_VERSION} — {RELEASED_DAYS_LABEL} verfügbar. Tag 3
            in Planung.
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Version
              </span>
              <span className="font-display text-primary">{CURRENT_VERSION}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Veröffentlichte Tage
              </span>
              <span className="font-display text-primary">{RELEASED_DAYS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Geschätzte Spieldauer
              </span>
              <span className="font-display text-primary">
                {PLAYTIME_VALUE} (Community-Bericht)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Unverified Content Banner */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="medium" />
      </div>

      {/* Quick Navigation */}
      <section className="py-12 px-4 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Guides nach Tag",
              desc: "Community-Guides für Tag 1 und Tag 2 (veröffentlicht)",
              href: "#day-guides",
              icon: "calendar_today",
            },
            {
              title: "Routen-Guides",
              desc: "Pierrot- & Harlequin-Routen — Doctor-Route in Entwicklung",
              href: "#route-guides",
              icon: "route",
            },
            {
              title: "Infos zu Enden",
              desc: "Das bestätigte Ende \"Missing\" und was wir über die geplanten Enden wissen",
              href: "#ending-guides",
              icon: "flag",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass-card p-8 hover:border-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </span>
              <h3 className="font-display text-xl text-on-surface mb-2">
                {card.title}
              </h3>
              <p className="text-on-surface/60 text-sm">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Day Guides — Only Day 1 & 2 */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="day-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Guides nach Tag
            </h2>
            <span className="text-primary">★★★★★</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                day: "DAY 1",
                title: "Straße & erste Begegnung",
                image: "/ticket-taker-cafe.png",
                chars: ["Ticket Taker", "Doctor", "Pierrot"],
                events: ["Café-Szene", "Rosa Ticket", "Erste Begegnung mit Pierrot und Harlequin", "Vorstellung von Ticket Taker"],
                href: "/de/walkthroughs/day-1",
                cta: "Guide starten →",
                verified: true,
              },
              {
                day: "DAY 2",
                title: "Zelte & Routen",
                image: "/ticket-taker-mirror-scene.png",
                chars: ["Pierrot", "Harlequin", "Jester", "Doctor", "Ticket Taker"],
                events: ["Zelt-Routen", "Legende von Columbina", "Spiegel-Szene", "Geschichten von Jester / Doctor / Ticket Taker"],
                href: "/de/walkthroughs/day-2",
                cta: "Weiter →",
                verified: true,
              },
              {
                day: "DAY 3",
                title: "Geplant — noch nicht veröffentlicht",
                image: "/ticket-taker-entrance.png",
                chars: ["Noch offen"],
                events: ["Höhere Einsätze", "Routen-Sperren", "Auflösung der Enden"],
                href: "/de/day-3",
                cta: "Erscheint nach Veröffentlichung",
                verified: false,
              },
            ].map((d) => (
              <Link
                key={d.day}
                href={d.href}
                className={`glass-card overflow-hidden hover:border-primary transition-colors group ${!d.verified ? 'opacity-60' : ''}`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.day} — ${d.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-surface/90 px-3 py-1">
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                      {d.day}
                    </span>
                  </div>
                  {!d.verified && (
                    <div className="absolute top-3 right-3 bg-red-900/80 px-2 py-1">
                      <span className="font-mono text-[9px] text-red-300 uppercase">
                        Nicht veröffentlicht
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-on-surface mb-2">
                    {d.title}
                  </h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Charaktere
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.chars.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Wichtige Ereignisse
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.events.join(", ")}
                      </span>
                    </div>
                  </div>
                  <span className="text-primary font-mono text-xs uppercase hover:underline">
                    {d.cta}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Route Guides — Only confirmed routes */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="route-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Routen-Guides
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            The Freak Circus hat charakterbasierte Routen, die sich nach Ihren
            Entscheidungen verzweigen. Pierrot und Harlequin sind die zwei
            Haupt-Routen. Doctor und Jester erscheinen im Inhalt von Tag 2. Die
            unten genannten spezifischen Routen-Mechaniken stammen aus
            Community-Berichten und sind möglicherweise nicht vollständig
            korrekt.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Pierrot-Route",
                desc: "Der melancholische Clown. Tag 1 zeigt seine Verletzlichkeit; Tag 2 vertieft die Beziehung. Community-Berichte deuten auf mehrere Enden-Pfade hin.",
                href: "/de/walkthroughs/pierrot-main-route",
                verified: true,
              },
              {
                name: "Harlequin-Route",
                desc: "Der verführerische Rivale. Mit aggressiven und komödiantischen Dialog-Verzweigungen. Das schlechte Ende \"Missing\" ist dieser Route zugeordnet.",
                href: "/de/walkthroughs/harlequin-true-route",
                verified: true,
              },
            ].map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="glass-card p-6 hover:border-primary transition-colors"
              >
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {route.name}
                </h3>
                <p className="text-on-surface/60 text-sm mb-3">{route.desc}</p>
                <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                  ◐ GEMEINDE · Guide verfügbar
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Info */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="ending-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Infos zu Enden
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/de/endings"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                &quot;Missing&quot; — Bestätigtes schlechtes Ende (EN)
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                Das einzige namentlich bestätigte Ende. Der Harlequin-Route
                zugeordnet. Das Ende, das die meisten Spieler im ersten
                Durchlauf erreichen.
              </p>
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                ✓ BESTÄTIGT
              </span>
            </Link>
            <Link
              href="/de/walkthroughs/all-endings-guide"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                Guide zu allen Enden
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                {ENDINGS_BAD} bestätigt · {ENDINGS_PLANNED} geplant (noch
                nicht im Spiel) — Was wir über jedes Ende wissen und wie man
                es findet.
              </p>
              <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                Guide ansehen
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Tips — Only verified tips */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-on-surface uppercase tracking-widest">
              Community-Tipps
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Oft speichern",
                desc: "Speichern Sie vor wichtigen Dialog-Entscheidungen. Manche Verzweigungen schließen andere Pfade aus.",
              },
              {
                title: "Mit allen reden",
                desc: "Tag 2 führt Jester, Doctor und Ticket Taker ein — sprechen Sie mit allen, um deren Inhalte zu sehen.",
              },
              {
                title: "Mehrere Durchläufe",
                desc: `Der aktuelle Build hat ${ENDINGS_CONFIRMED} bestätigtes Ende ("Missing"). Die Entwicklerin hat ${ENDINGS_PLANNED} geplante Enden auf itch.io gelistet, aber noch keines ist implementiert. Sie möchten vielleicht mehrere Durchläufe spielen, um verschiedene Routen zu erkunden.`,
              },
            ].map((tip) => (
              <div key={tip.title} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {tip.title}
                </h3>
                <p className="text-on-surface/60 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            Verwandte Guides
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "Charaktere", href: "/de/characters" },
              { label: "Enden", href: "/de/endings" },
              { label: "Theorien", href: "/de/theories" },
              { label: "Lore-Archiv", href: "/de/lore" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Fußzeilen-Leiste */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Geprüft am 16. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← ZURÜCK ZUR DEUTSCHEN STARTSEITE /DE/
            </Link>
            <Link href="/walkthroughs" className="text-faint-paper hover:text-paper">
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
