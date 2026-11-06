import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { CURRENT_VERSION, ENDING_REGISTRY, ITCH_IO_URL, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

const MISSING_ENDING = ENDING_REGISTRY.find((e) => e.id === "missing");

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
              Tag 1 dreht sich um die Begegnung mit Pierrot — und hat ein bestätigtes Ende: «Missing».
            </p>
            <p className="text-on-surface-variant text-sm mb-2">
              Der Kern von Tag 1 ist die erste Begegnung des Spielers mit Pierrot auf dem Weg zur Arbeit — die offizielle itch.io-Beschreibung bestätigt, dass hier seine Obsession beginnt. Laut dem Enden-Register dieser Website ist das einzige bestätigte Ende von Tag 1 das schlechte Ende «Missing», ausgelöst durch die Option «Do nothing» (nichts tun) in der Eröffnungs-Konfrontation.
            </p>
            <p className="text-on-surface-variant text-xs">
              Aktueller Build: {CURRENT_VERSION} — Tag 1 und Tag 2 verfügbar. Tag 3 ist geplant. Den Status von Tag 3 findest du im{" "}
              <Link href="/de/day-3" className="text-primary hover:underline">
                Tag-3-Veröffentlichungs-Tracker
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Quellen:</strong> {ITCH_IO_URL} (offizielle itch.io-Seite) · Offizieller Devlog «Almost there!» (Nov. 2025) · Zwei unabhängige Community-Walkthroughs, die den Auslöser von «Missing» beschreiben · Mehrere unabhängige Spielerberichte. Zuletzt verifiziert: {LAST_VERIFIED_LABEL}.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Der Kernablauf von Tag 1 (Begegnung mit Pierrot auf dem Weg zur Arbeit, Beginn seiner Obsession, Harlequin als Bühnenrivalin) wird durch die offizielle itch.io-Beschreibung bestätigt. Das Ende «Missing» und sein Auslöser «Do nothing» werden durch den offiziellen Devlog plus zwei unabhängige Community-Walkthroughs bestätigt. Alle anderen Szenendetails und Dialogoptionen stammen aus Community-Berichten und wurden nicht mit den Spieldateien abgeglichen.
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
              Offizieller Devlog — das Ende «Missing»
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Alongside Pierrot and Harlequin, this update will properly introduce you to Ticket Taker, Jester, and the Doctor — you probably remember them from the &apos;Missing&apos; bad end.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Übersetzung: „Neben Pierrot und Harlequin wird dich dieses Update formal mit Ticket Taker, Jester und Doctor bekannt machen — du erinnerst dich wahrscheinlich noch an sie aus dem schlechten Ende ‚Missing‘.“
            </p>
            <p className="text-on-surface-variant text-xs mb-3">
              Quelle: offizieller Devlog «Almost there!» (Garula, Nov. 2025). Daraus folgt: Das schlechte Ende «Missing» existierte bereits vor dem Tag-2-Update — es ist also ein Ende von Tag 1 — und Ticket Taker, Jester und Doctor erscheinen darin.
            </p>
            <p className="text-on-surface-variant text-sm">
              Auslöser: Zwei unabhängige Community-Walkthroughs beschreiben die Eröffnungs-Konfrontation von Tag 1 — wer hier «Do nothing» (nichts tun) wählt, erreicht das Ende «Missing» (Status laut Enden-Register: {MISSING_ENDING?.status}).
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Bestätigte Fakten:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Kern von Tag 1 = der Spieler lernt Pierrot auf dem Weg zur Arbeit kennen, seine Obsession beginnt (offizielle itch.io-Beschreibung)</li>
              <li>Harlequin tritt als „Bühnenrivalin“ von Pierrot auf (offizielle itch.io-Beschreibung)</li>
              <li>Das einzige bestätigte Ende von Tag 1 ist das schlechte Ende «Missing», ausgelöst durch «Do nothing» in der Eröffnungs-Konfrontation (offizieller Devlog + zwei Community-Walkthroughs)</li>
              <li>Ticket Taker, Jester und Doctor erscheinen in der Endszene «Missing» (offizieller Devlog); als Charaktere werden sie erst im Tag-2-Update formal vorgestellt</li>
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
                desc: "Der Spieler ist auf dem Weg zur Arbeit und kreuzt Pierrots Weg — bestätigt durch die offizielle itch.io-Beschreibung. Community-Walkthroughs beschreiben eine Eröffnungs-Konfrontation mit einer Wahl: Wer hier «Do nothing» (nichts tun) wählt, löst das schlechte Ende «Missing» aus.",
                status: "✓ OFFIZIELL + ◐ COMMUNITY",
              },
              {
                time: "↓",
                title: "Café",
                desc: "Wenn der Spieler Pierrot geholfen hat, beschreiben Community-Berichte, dass er dem Spieler bis ins Café folgt für eine kurze Interaktion. Spezifische Dialogbehauptungen (z. B. dass er während der Vorstellungen nicht sprechen kann) sind unbestätigt.",
                status: "◐ COMMUNITY-BERICHT",
              },
              {
                time: "↓",
                title: "Zuhause",
                desc: "Community-Berichte beschreiben, dass der Spieler das Café schließt und nach Hause geht, eine Gestalt (möglicherweise Pierrot) vor dem Fenster zu sehen ist und eine Traumsequenz folgt. Der genaue Inhalt ist unbestätigt.",
                status: "◐ COMMUNITY",
              },
              {
                time: "↓",
                title: "Zirkuseingang",
                desc: "Der Spieler kommt mit einer Eintrittskarte am Zirkus an. Community-Berichte platzieren den Ticket Taker am Eingang, wo er Karten kontrolliert; der offizielle Devlog bestätigt, dass er in der Endszene «Missing» erscheint.",
                status: "◐ COMMUNITY-BERICHT",
              },
              {
                time: "↓",
                title: "Zelte",
                desc: "Community-Berichte beschreiben, dass der Spieler Zelte in verschiedenen Farben erkunden kann, mit verschiedenen Charakteren und Handlungssträngen.",
                status: "◐ COMMUNITY",
              },
              {
                time: "↓",
                title: "Pierrots Vorstellung",
                desc: "Community-Berichte beschreiben, dass der Spieler Pierrots Vorstellung in einem der Zelte sieht.",
                status: "◐ COMMUNITY",
              },
              {
                time: "↓",
                title: "Verzweigungspunkt",
                desc: "Community-Berichte beschreiben das Annehmen von Essen vom Zirkus als Verzweigungspunkt; die genauen Mechaniken und Ausgänge sind unbestätigt (siehe Abschnitt «Nicht verifiziert» unten).",
                status: "◐ COMMUNITY",
              },
              {
                time: "Nacht",
                title: "Ende von Tag 1",
                desc: "Das einzige bestätigte Ende von Tag 1 ist «Missing» (schlechtes Ende, ausgelöst durch «Do nothing» in der Eröffnungs-Konfrontation). Community-Berichte beschreiben weitere Ausgänge aus Tag 1, aber keiner außer «Missing» ist offiziell bestätigt.",
                status: "✓ OFFIZIELL (Missing) / ◐ COMMUNITY (andere Ausgänge)",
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
                role: "Erscheint in der Endszene «Missing»; laut Berichten am Zirkuseingang",
                desc: "Community-Berichte platzieren ihn am Zirkuseingang, wo er Karten kontrolliert. Der offizielle Devlog bestätigt, dass er in der Endszene «Missing» erscheint und im Tag-2-Update formal vorgestellt wird.",
                href: "/de/characters/ticket-taker",
                status: "◐ COMMUNITY-BERICHT",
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
              <strong>Hinweis:</strong> Laut dem offiziellen Devlog «Almost there!» erscheint der Doctor — neben Jester und Ticket Taker — bereits in der Endszene «Missing» von Tag 1, die vor dem Tag-2-Update existierte. Im Tag-2-Update werden alle drei formal als Charaktere vorgestellt. Siehe die <Link href="/de/characters/doctor" className="text-primary hover:underline">Doctor-Charakterseite</Link>.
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
