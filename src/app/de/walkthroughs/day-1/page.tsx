import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { ITCH_IO_URL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Walkthrough Tag 1 | Freak Circus — Begegnung mit Pierrot, Café und Zirkus",
  description:
    "Walkthrough für Tag 1 von The Freak Circus: Begegnung mit Pierrot auf der Straße, Café-Szene, Zirkuseingang und Ende von Tag 1. Basierend auf offiziellen Quellen und Community-Berichten.",
  keywords: [
    "The Freak Circus Tag 1",
    "Walkthrough Tag 1",
    "Begegnung mit Pierrot",
    "Café-Szene",
    "Zirkuseingang",
    "Guide für den ersten Tag",
  ],
  openGraph: {
    title: "Walkthrough Tag 1 | Freak Circus — Begegnung mit Pierrot, Café und Zirkus",
    description:
      "Walkthrough für Tag 1 von The Freak Circus: Begegnung mit Pierrot auf der Straße, Café-Szene, Zirkuseingang.",
    type: "article",
    url: "https://freak-circus.com/de/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/de/walkthroughs/day-1",
  },
};

export default function DeDay1Page() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              TEILWEISE VERIFIZIERT
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              WALKTHROUGH
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Walkthrough Tag 1
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Tag 1 von The Freak Circus — die erste Begegnung des Spielers mit Pierrot, die Café-Szene und der Beginn seiner Obsession. Basierend auf der offiziellen itch.io-Beschreibung und Community-Berichten.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">SCHNELLE ANTWORT</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Tag 1 dreht sich um die Begegnung mit Pierrot.
            </p>
            <p className="text-on-surface-variant text-sm">
              Der Kern von Tag 1 ist die erste Begegnung des Spielers mit Pierrot — er wird Zeuge, wie Pierrot von Passanten belästigt wird, entscheidet sich, ihm zu helfen, und wird zum Ziel seiner Obsession. Tag 1 endet, wenn der Spieler von Pierrot entführt wird oder den Zirkus zum ersten Mal verlässt.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Quellen:</strong> {ITCH_IO_URL} (offiziell) · Mehrere unabhängige Spielerberichte · Gegenseitig abgeglichen mit Community-Playthroughs. Zuletzt verifiziert: August 2026.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Der Gesamtablauf von Tag 1 wird durch die offizielle itch.io-Beschreibung bestätigt. Spezifische Szenendetails und Dialogoptionen stammen aus mehreren unabhängigen Spielerberichten und wurden nicht Zeile für Zeile mit den Spieldateien abgeglichen.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ BESTÄTIGT — Offizieller Kern
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Offizielle itch.io-Beschreibung
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Übersetzung: „Du arbeitest in einem Café, und eines Tages führt dich das Schicksal auf dem Weg zur Arbeit Pierrot über den Weg. Da beginnt seine Obsession. Aber er ist nicht allein — seine Bühnenrivalin beschließt, mitzuspielen …“
            </p>
            <p className="text-on-surface-variant text-xs">
              Quelle: {ITCH_IO_URL}
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Offizieller Kommentar — Ende von Tag 1
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Day 1 ends when you are kidnapped by Pierrot or leave the circus for the first time.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Übersetzung: „Tag 1 endet, wenn du von Pierrot entführt wirst oder den Zirkus zum ersten Mal verlässt.“
            </p>
            <p className="text-on-surface-variant text-xs">
              Quelle: offizielle Kommentare auf itch.io
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Bestätigte Fakten:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Kern von Tag 1 = der Spieler lernt Pierrot kennen, seine Obsession beginnt</li>
              <li>Harlequin tritt als „Bühnenrivalin“ von Pierrot auf</li>
              <li>Ende von Tag 1: von Pierrot entführt ODER den Zirkus verlassen</li>
              <li>Der Doctor erscheint NICHT an Tag 1 (bestätigte Ergänzung aus Tag 2)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Zeitleiste
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Die Szenenreihenfolge basiert auf mehreren unabhängigen Spielerberichten. Spezifische Dialoge und exakte Szenengrenzen können variieren.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "Morgen",
                title: "Straße — Begegnung mit Pierrot",
                desc: "Der Spieler ist auf dem Weg zur Arbeit. Er wird Zeuge, wie Pierrot von Passanten belästigt wird. Wahl: ihm helfen oder weitergehen.",
                status: "◐ MEHRERE QUELLEN",
              },
              {
                time: "↓",
                title: "Café",
                desc: "Wenn der Spieler Pierrot geholfen hat, folgt dieser ihm bis ins Café. Kurze Interaktion — Pierrot deutet an, dass er während der Vorstellungen nicht sprechen kann. Er dankt dem Spieler.",
                status: "◐ MEHRERE QUELLEN",
              },
              {
                time: "↓",
                title: "Zuhause",
                desc: "Der Spieler schließt das Café und geht nach Hause. Eine Gestalt (möglicherweise Pierrot) wird vor dem Fenster gesehen. Es folgt eine Traumsequenz — Pierrot drückt seine Obsession aus.",
                status: "◐ COMMUNITY",
              },
              {
                time: "↓",
                title: "Zirkuseingang",
                desc: "Der Spieler kommt mit einer Eintrittskarte am Zirkus an. Der Ticket Taker steht am Eingang, kontrolliert Karten und fungiert als Torwächter.",
                status: "◐ MEHRERE QUELLEN",
              },
              {
                time: "↓",
                title: "Zelte",
                desc: "Der Spieler kann Zelte in verschiedenen Farben erkunden. Verschiedene Zelte enthalten verschiedene Charaktere und Handlungsstränge.",
                status: "◐ COMMUNITY",
              },
              {
                time: "↓",
                title: "Pierrots Vorstellung",
                desc: "Der Spieler sieht Pierrots Vorstellung in einem der Zelte.",
                status: "◐ COMMUNITY",
              },
              {
                time: "↓",
                title: "Verzweigungspunkt",
                desc: "Ob der Spieler Essen vom Zirkus annimmt, beeinflusst den Ausgang. Ein Pfad führt zu einer Betäubung/Entführung und knüpft an Tag 2 an.",
                status: "◐ COMMUNITY",
              },
              {
                time: "Nacht",
                title: "Ende von Tag 1",
                desc: "Der Spieler wird von Pierrot entführt ODER verlässt den Zirkus freiwillig. Dies knüpft an den Inhalt von Tag 2 an.",
                status: "✓ OFFIZIELL",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  Status: {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Charaktere, die an Tag 1 erscheinen
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                role: "Zentraler Charakter — Protagonist von Tag 1",
                desc: "Die erste Begegnung des Spielers mit Pierrot ist das zentrale Ereignis von Tag 1. Seine Obsession beginnt hier.",
                href: "/de/characters/pierrot",
                status: "✓ BESTÄTIGT",
              },
              {
                name: "Harlequin",
                role: "Bühnenrivalin von Pierrot",
                desc: "Tritt als Konkurrentin von Pierrot auf. Die offizielle Beschreibung erwähnt, dass „seine Bühnenrivalin beschließt, mitzuspielen“.",
                href: "/de/characters/harlequin",
                status: "✓ BESTÄTIGT",
              },
              {
                name: "Ticket Taker",
                role: "Torwächter am Zirkuseingang",
                desc: "Erscheint am Zirkuseingang, um Karten zu kontrollieren. Nicht in der Café-Szene.",
                href: "/de/characters/ticket-taker",
                status: "◐ MEHRERE QUELLEN",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>Hinweis:</strong> Der Doctor erscheint NICHT an Tag 1. Der Doctor ist einer der drei Charaktere, die mit dem Tag-2-Update hinzugefügt wurden, und erscheint in Zelt-Inhalten neben Jester und Ticket Taker. Dies ist auf der <Link href="/de/characters/doctor" className="text-primary hover:underline">Doctor-Charakterseite</Link> bestätigt.
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            △ NICHT VERIFIZIERT — Ausstehende Bestätigung
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Spezifische Dialogoptionen
              </h3>
              <p className="text-on-surface-variant text-sm">
                Die genauen Dialogwahlen (z.&nbsp;B. &quot;Ask / Ignore / Stay Silent&quot; — fragen / ignorieren / schweigen) und ihre spezifischen Flag-Mechaniken wurden nicht mit den Spieldateien verifiziert. Community-Berichte beschreiben allgemeine Wahlmöglichkeiten, aber der exakte Text und die Ausgänge sind unbestätigt. Community-Mitglieder beschreiben außerdem Optionen wie &quot;comfort&quot; (trösten) vs. &quot;confess&quot; (gestehen), Details bleiben jedoch unverifiziert.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Inhalt der Traumsequenz
              </h3>
              <p className="text-on-surface-variant text-sm">
                Mehrere Spieler berichten von einer Traumsequenz nach der Szene zu Hause, aber der genaue Inhalt und ob er je nach Wahl variiert, ist nicht verifiziert.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Details zum Essens-Verzweigungspunkt
              </h3>
              <p className="text-on-surface-variant text-sm">
                Community-Berichte erwähnen das Annehmen von Essen vom Zirkus als Verzweigungspunkt, aber die genauen Mechaniken und alle möglichen Ausgänge sind nicht verifiziert.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Verwandte Guides
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/de/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Pierrot-Charakter →</Link>
            <Link href="/de/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Harlequin-Charakter →</Link>
            <Link href="/de/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/de/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Walkthrough Tag 2 →</Link>
            <Link href="/de/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Alle Enden →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Überarbeitet am 12. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-primary hover:underline">
              ← ZURÜCK ZUR STARTSEITE (DE)
            </Link>
            <Link href="/walkthroughs/day-1" className="text-on-surface-variant hover:underline">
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
