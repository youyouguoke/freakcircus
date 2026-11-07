import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import DeCharacterFactsTable from "@/components/characters/DeCharacterFactsTable";
import {
  CHARACTERS_COUNT,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_HEIGHT,
  MAIN_CHARACTERS,
  PIERROT_HEIGHT,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Charaktere von The Freak Circus — Pierrot, Harlequin, der Doktor und mehr | Deutsch",
  description:
    "Die 5 Hauptcharaktere von The Freak Circus: Pierrot, Harlequin, der Doktor, Jester und Ticket Taker, plus Columbina. Was offizielle Quellen bestätigen — getrennt von Community-Theorien.",
  keywords: [
    "The Freak Circus Charaktere",
    "Pierrot The Freak Circus",
    "Harlequin The Freak Circus",
    "Der Doktor The Freak Circus",
    "Jester The Freak Circus",
    "Ticket Taker",
    "freak circus charakter größen",
    "freak circus charaktere geburtstage",
    "freak circus charaktere namen",
  ],
  alternates: { canonical: "https://freak-circus.com/de/characters" },
};

const characters = [
  {
    name: "Pierrot",
    archetype: "Stiller Yandere",
    status: "✓ BESTÄTIGT",
    desc: `Still, beobachtend und zutiefst besitzergreifend. Sagt selten mehr als nötig, doch seine Präsenz ist unmöglich zu ignorieren. Größe: ${PIERROT_HEIGHT}. Goldene Augen.`,
    enHref: "/de/characters/pierrot",
  },
  {
    name: "Harlequin",
    archetype: "Verführerischer Rivale",
    status: "✓ BESTÄTIGT",
    desc: `Ein charmanter Rivale, der jede Interaktion in einen gefährlichen Test verwandelt. Giftgrüne Augen. Größe: ${HARLEQUIN_HEIGHT}. Mit dem Tag-1-Böseende «Missing» verknüpft.`,
    enHref: "/de/characters/harlequin",
  },
  {
    name: "Der Doktor",
    archetype: "Zirkusarzt",
    status: "✓ BESTÄTIGT",
    desc: "Erscheint in der Endenszene «Missing» (Tag 1) und in den Routen des Arztzelts am Tag 2. Seine genaue Rolle ist noch in Entwicklung.",
    enHref: "/de/characters/doctor",
  },
  {
    name: "Jester",
    archetype: "Narr",
    status: "✓ BESTÄTIGT",
    desc: "Einer der fünf Hauptcharaktere. Erscheint zusammen mit dem Doktor und Ticket Taker in der Szene «Missing». Details seiner Route: noch nicht bestätigt.",
    enHref: "/de/characters/jester",
  },
  {
    name: "Ticket Taker",
    archetype: "Kartenabreißer",
    status: "✓ BESTÄTIGT",
    desc: "Der fünfte Hauptcharakter. Seine eigene Route ist eine der am wenigsten von der Community dokumentierten — ein Großteil dessen, was kursiert, ist Spekulation.",
    enHref: "/de/characters/ticket-taker",
  },
];

const relationships = [
  {
    pair: "Pierrot ↔ Harlequin",
    tag: "✓ BESTÄTIGT",
    desc: "Die zentrale Rivalität des Spiels. Die am Tag 2 enthüllte Columbina-Legende erklärt, warum sie Rivalen sind — Harlequin tötete Columbina, und dieser Konflikt treibt die Geschichte an.",
  },
  {
    pair: "Pierrot ↔ Columbina",
    tag: "✓ BESTÄTIGT",
    desc: "Columbinas Tod berührt Pierrot zutiefst. Die Art ihrer Beziehung vor ihrem Tod ist noch nicht vollständig verifiziert.",
  },
  {
    pair: "Harlequin ↔ Columbina",
    tag: "✓ BESTÄTIGT",
    desc: "Harlequin tötete Columbina. Der bedeutendste bestätigte Handlungspunkt des Spiels.",
  },
  {
    pair: "Der Doktor ↔ Ticket Taker",
    tag: "△ UNBESTÄTIGT",
    desc: "Beide erscheinen in den Zeltrouten des Tag 2. Ob eine tiefere Verbindung zwischen ihnen besteht, ist Community-Spekulation ohne Bestätigung.",
  },
  {
    pair: "Jester ↔ Alle Charaktere",
    tag: "△ UNBESTÄTIGT",
    desc: "Jester erscheint am Tag 2 zusammen mit anderen Charakteren in den Zeltrouten. Seine spezifischen Beziehungen sind noch kaum dokumentiert.",
  },
];

const communityInterest = [
  { char: "Pierrot", interest: "Der meistdiskutierte — zentral in der Columbina-Legende und in der Rivalität Pierrot–Harlequin." },
  { char: "Harlequin", interest: "Zweitmeistdiskutiert — Schauplatz des bestätigten Böseends «Missing»." },
  { char: "Columbina", interest: "Hohes Interesse trotz ihres Todes — ihre Legende treibt die Geschichte voran." },
  { char: "Der Doktor", interest: "Mäßiges Interesse — die Horror-Szenen am Tag 2 sorgen für Diskussionen." },
  { char: "Jester", interest: "Wachsendes Interesse — Erzählerrolle am Tag 2, weniger dokumentiert als die anderen." },
  { char: "Ticket Taker", interest: "Mäßiges Interesse — erste Figur, der man begegnet; die Bedeutung des rosa Tickets wird diskutiert." },
];

const routes = [
  {
    name: "Pierrot",
    status: "✓ BESTÄTIGTE ROUTE",
    desc: "Der melancholische Clown. Am Tag 1 vorgestellt, wird seine Geschichte am Tag 2 durch die Zeltrouten und die Columbina-Legende vertieft.",
    href: "/de/characters/pierrot",
  },
  {
    name: "Harlequin",
    status: "✓ BESTÄTIGTE ROUTE",
    desc: "Der verführerische Rivale. Hat das bestätigte Böseende «Missing» sowie aggressive und komische Dialog-Verzweigungen.",
    href: "/de/characters/harlequin",
  },
  {
    name: "Der Doktor",
    status: "TAG-2-CHARAKTER",
    desc: "Der Zirkusarzt, am Tag 2 vorgestellt. Erscheint in den Horror-Szenen des Zeltes zusammen mit Ticket Taker.",
    href: "/de/characters/doctor",
  },
  {
    name: "Jester",
    status: "TAG-2-CHARAKTER",
    desc: "Erzählende Figur, am Tag 2 vorgestellt. Teil des Inhalts der Zeltrouten.",
    href: "/de/characters/jester",
  },
];

const endingsByChar = [
  {
    name: "Pierrot",
    tag: "◐ TEILWEISE",
    desc: `Die Entwicklerin hat ${ENDINGS_PLANNED} Enden geplant, aber keines ist in der aktuellen Version implementiert. Die genauen Bedingungen sind unbekannt.`,
  },
  {
    name: "Harlequin",
    tag: "✓ BESTÄTIGT",
    desc: "Das Böseende «Missing» ist bestätigt. «Harlequin's ending» ist als geplantes Ende gelistet, ohne Details.",
  },
  {
    name: "Der Doktor",
    tag: "△ UNBESTÄTIGT",
    desc: "Kein bestätigtes Ende bekannt. Details sind unbekannt.",
  },
  {
    name: "Jester",
    tag: "△ UNBESTÄTIGT",
    desc: "Kein bestätigtes Ende. Tag 3 könnte Jester-spezifischen Inhalt hinzufügen.",
  },
];

const theories = [
  {
    char: "Pierrot",
    theory: "Einige Spieler berichten von Dialogänderungen nach mehreren Durchläufen — was auf «Replay-Bewusstsein» hindeutet. Eine versteckte Mechanik wurde jedoch nicht verifiziert.",
  },
  {
    char: "Harlequin",
    theory: "Community-Mitglieder beschreiben ein Wahlsystem «aggressiv vs. komisch». Ob das zu unterschiedlichen Enden führt, ist unbestätigt.",
  },
  {
    char: "Der Doktor",
    theory: "Manche spekulieren, der Doktor habe Meta-Wissen über das Spiel. Basiert auf seiner Beobachterrolle am Tag 2, aber kein spezifischer Dialog wurde verifiziert.",
  },
  {
    char: "Columbina",
    theory: "Ihr Tod ist bestätigt. Ob ihre Geschichte weitere Ebenen hat (z. B. dass sie von jenseits zusieht), ist unbestätigte Spekulation.",
  },
];

const searchedQuestions = [
  {
    q: "Wie viele Charaktere hat The Freak Circus?",
    a: `${CHARACTERS_COUNT} Hauptcharaktere: ${MAIN_CHARACTERS.join(", ")}. Columbina ist eine verstorbene Figur, die in der Lore erwähnt wird.`,
  },
  {
    q: "Ist Pierrot böse?",
    a: "Pierrot wird als Yandere-Figur beschrieben — obsessiv und besitzergreifend. Ob er «böse» ist, bleibt Interpretation. Sein Verhalten wird durch die Columbina-Legende getrieben.",
  },
  {
    q: "Ist Harlequin männlich oder weiblich?",
    a: "Harlequin ist männlich. Bestätigt durch VNDB.",
  },
  {
    q: "Was ist mit Columbina passiert?",
    a: "Columbina wurde von Harlequin getötet. Von mehreren Quellen bestätigt — das zentrale Ereignis, das die Rivalität Pierrot–Harlequin antreibt.",
  },
  {
    q: "Hat der Doktor eine Route?",
    a: "Der Doktor erscheint in den Zeltrouten des Tag 2. Ob er eine eigene spielbare Route mit spezifischen Enden hat, ist unbestätigt.",
  },
  {
    q: "Kommen im Tag 3 weitere Charaktere?",
    a: "Tag 3 ist geplant, aber nicht veröffentlicht. Ob neue Charaktere hinzukommen, ist unbekannt.",
  },
];

const faqs = [
  {
    q: "Wer sind die Hauptcharaktere?",
    a: "Pierrot und Harlequin sind die beiden am Tag 1 vorgestellten Hauptcharaktere. Der Doktor, Jester und Ticket Taker wurden im Tag-2-Update hinzugefügt. Columbina ist eine verstorbene Figur (nicht spielbar).",
  },
  {
    q: "Ist Columbina spielbar?",
    a: "Nein. Columbina ist eine verstorbene Figur, getötet von Harlequin. Ihre Geschichte wird am Tag 2 durch die Columbina-Legende erzählt.",
  },
  {
    q: "Wie viele Enden hat jeder Charakter?",
    a: `Nur «Missing» (mit Harlequin verknüpft) wurde namentlich bestätigt. Das Spiel hat ${ENDINGS_CONFIRMED} bestätigtes Ende in der aktuellen Version, und die Entwicklerin hat ${ENDINGS_PLANNED} geplante Enden aufgelistet, die noch nicht implementiert sind. Welcher Charakter mit welchem geplanten Ende verknüpft ist, ist unbestätigt.`,
  },
  {
    q: "Mit welchem Charakter sollte ich anfangen?",
    a: "Pierrot und Harlequin sind seit Tag 1 verfügbar. Die Community hat keine Einigung, mit wem man beginnen sollte — beide Routen wurden als Einstiegspunkte konzipiert.",
  },
  {
    q: "Fügt Tag 3 neue Charaktere hinzu?",
    a: "Tag 3 ist geplant, aber nicht veröffentlicht. Ob neue Charaktere hinzukommen oder bestehende erweitert werden, ist unbekannt.",
  },
];

const recommendations = [
  {
    from: "Pierrot",
    text: "Wenn dir Pierrot gefällt, lies:",
    links: [
      { name: "Harlequin-Guide", href: "/de/characters/harlequin" },
      { name: "Doktor-Guide", href: "/de/characters/doctor" },
    ],
  },
  {
    from: "Harlequin",
    text: "Wenn dir Harlequin gefällt, lies:",
    links: [
      { name: "Pierrot-Guide", href: "/de/characters/pierrot" },
      { name: "Doktor-Guide", href: "/de/characters/doctor" },
    ],
  },
  {
    from: "Der Doktor",
    text: "Wenn dir der Doktor gefällt, lies:",
    links: [
      { name: "Pierrot-Guide", href: "/de/characters/pierrot" },
      { name: "Harlequin-Guide", href: "/de/characters/harlequin" },
    ],
  },
];

export default function DeCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5 HAUPTCHARAKTERE + COLUMBINA
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">CHARAKTERE</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Das Spiel hat fünf Hauptcharaktere. Jeder hat bereits einen vollständigen deutschen Guide (mit
            Belegmatrix) —{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              oder siehe das vollständige englische Archiv
            </Link>.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((c) => (
            <div key={c.name} className="border border-dark-border p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-archive text-xl">{c.name}</h2>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 shrink-0">
                  {c.archetype}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.desc}</p>
              <p className="text-faint-paper text-xs mt-4">{c.status}</p>
              <Link
                href={c.enHref}
                className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
              >
                VOLLSTÄNDIGER GUIDE →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">Columbina</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                Verstorben
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              Schlüsselfigur aus der Vergangenheit des Zirkus. Bestätigt: Sie wurde von Harlequin vor den
              Ereignissen des Spiels ermordet. Kein spielbarer Hauptcharakter — Teil der Geschichte.
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ BESTÄTIGT</p>
            <Link
              href="/de/characters/columbina"
              className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
            >
              VOLLSTÄNDIGER GUIDE →
            </Link>
          </div>
        </div>

        {/* ═══ CHARAKTER-FAKTEN-TABELLE (Fakten-Register V4) ═══ */}
        <DeCharacterFactsTable />

        {/* ═══ BEZIEHUNGEN ZWISCHEN DEN CHARAKTEREN ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            BASIEREND AUF VERIFIZIERTEN QUELLEN
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">BEZIEHUNGEN ZWISCHEN DEN CHARAKTEREN</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((r) => (
              <div key={r.pair} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-archive text-sm">{r.pair}</h3>
                  <span
                    className={`font-label text-[0.55rem] tracking-widest ${
                      r.tag.startsWith("✓") ? "text-circus-red" : "text-faint-paper"
                    }`}
                  >
                    {r.tag}
                  </span>
                </div>
                <p className="text-faint-paper text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ INTERESSE DER COMMUNITY ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            BASIEREND AUF COMMUNITY-DISKUSSIONEN UND YOUTUBE-VIEWS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">INTERESSE DER COMMUNITY</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {communityInterest.map((item) => (
              <div key={item.char} className="border border-dark-border p-4 flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 mt-0.5">
                  {item.char}
                </span>
                <span className="font-label text-[0.55rem] tracking-widest text-faint-paper shrink-0 mt-0.5">
                  ◐ GEMEINDE
                </span>
                <span className="text-faint-paper text-xs leading-relaxed">{item.interest}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ CHARAKTER-ROUTEN ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            BESTÄTIGTE ROUTEN UND TAG-2-CHARAKTERE
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">CHARAKTER-ROUTEN</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {routes.map((r) => (
              <div key={r.name} className="border border-dark-border p-6 flex flex-col">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 mb-3 self-start">
                  {r.status}
                </span>
                <h3 className="font-archive text-xl mb-2">{r.name}</h3>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{r.desc}</p>
                <Link href={r.href} className="font-label text-[0.6rem] tracking-widest text-circus-red mt-4 hover:opacity-80">
                  CHARAKTER ANSEHEN →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ENDEN DER CHARAKTERE ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            WAS WIR ÜBER DIE MIT JEDEM CHARAKTER VERKNÜPFTEN ENDEN WISSEN
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">ENDEN DER CHARAKTERE</h2>
          <div className="border border-dark-border p-6 space-y-4">
            {endingsByChar.map((e) => (
              <div key={e.name} className="flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 w-24 mt-0.5">
                  {e.name}
                </span>
                <span className="text-faint-paper text-sm leading-relaxed">{e.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ COMMUNITY-THEORIEN ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            KEINE VON DER ENTWICKLERIN BESTÄTIGT
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">COMMUNITY-THEORIEN</h2>
          <div className="space-y-4">
            {theories.map((t) => (
              <div key={t.char} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-label text-[0.6rem] tracking-widest text-circus-red">{t.char}</span>
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper">🧠 THEORIE</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.theory}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ENTDECKE WEITERE CHARAKTERE ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            VERBINDUNGEN, DIE DU VIELLEICHT ÜBERSEHEN HAST
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">ENTDECKE WEITERE CHARAKTERE</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.from} className="border border-dark-border p-6">
                <p className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
                  {rec.text.toUpperCase()}
                </p>
                <div className="flex flex-wrap gap-3">
                  {rec.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ MEISTGESUCHTE FRAGEN ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            DIREKTE ANTWORTEN
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">MEISTGESUCHTE FRAGEN</h2>
          <div className="space-y-4">
            {searchedQuestions.map((item) => (
              <div key={item.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{item.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ CHARAKTER-FAQ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            HÄUFIGE FRAGEN
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">CHARAKTER-FAQ</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{faq.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Geprüft am 14. Oktober 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← STARTSEITE (DE)
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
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
