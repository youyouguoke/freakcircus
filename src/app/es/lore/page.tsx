import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE, ES_LEGEND } from "@/i18n/es";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  PLAYTIME_VALUE,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Enciclopedia del lore de The Freak Circus — Historia, símbolos, cronología y significados ocultos | Español",
  description:
    "Lo que sabemos de la historia de The Freak Circus de Neko Bueno. Lore verificado, conexiones entre personajes, el escenario del Circus of Horrors, elementos narrativos del Día 1 y 2, y la leyenda de Columbina. Información oficial y especulación de la comunidad claramente separadas.",
  keywords: [
    "The Freak Circus lore",
    "The Freak Circus historia",
    "The Freak Circus mundo",
    "The Freak Circus cronología",
    "The Freak Circus símbolos",
    "The Freak Circus significado",
    "leyenda de Columbina",
    "rivalidad Pierrot Harlequin",
    "escena de los espejos",
    "cuándo sale el Día 3",
    "de qué trata The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/es/lore" },
  openGraph: {
    title: "Enciclopedia del lore de The Freak Circus — Historia, símbolos, cronología y significados ocultos",
    description:
      "Lo que sabemos de la historia de The Freak Circus. Lore verificado y conexiones entre personajes.",
    type: "website",
    url: "https://freak-circus.com/es/lore",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enciclopedia del lore de The Freak Circus — Historia, símbolos, cronología y significados ocultos",
    description: "La guía definitiva de historia y mundo de The Freak Circus.",
  },
};

const timeline = [
  {
    label: "Día 1 — Calles y primer encuentro",
    desc: "El personaje jugador se encuentra primero con Pierrot y luego con Harlequin. La historia empieza en una cafetería: aquí el jugador recibe una entrada rosa. Ticket Taker y The Doctor también debutan este día.",
    verified: true,
  },
  {
    label: "Día 2 — Tiendas y rutas",
    desc: "La historia pasa a una estructura de rutas organizadas por tiendas de campaña. La leyenda de Columbina se revela aquí y explica por qué Pierrot y Harlequin son rivales. El papel de Jester, The Doctor y Ticket Taker crece mucho. La escena de los espejos es un momento narrativo clave de este capítulo.",
    verified: true,
  },
  {
    label: "La leyenda de Columbina",
    desc: "Columbina es un personaje fallecido, asesinado por Harlequin. Su muerte es el evento central que impulsa la rivalidad entre Pierrot y Harlequin, y es el dato de lore confirmado más importante hasta la fecha.",
    verified: true,
  },
  {
    label: "Día 3 — Planificado (sin publicar)",
    desc: "El Día 3 está confirmado en los planes de desarrollo. La desarrolladora ha dicho que el guion está terminado y la programación avanza, pero aún no se ha publicado.",
    verified: false,
  },
];

const symbols = [
  {
    name: "La entrada rosa",
    desc: "Aparece por primera vez en la escena de la cafetería del Día 1. La entrada es el catalizador para que el jugador entre al circo. Más allá de su función narrativa, su color y su significado más profundo se desconocen.",
    verified: true,
  },
  {
    name: "Los espejos",
    desc: "La escena de los espejos del Día 2 ha sido confirmada por múltiples gameplays de YouTube y es un momento narrativo clave. La comunidad suele interpretarla como un símbolo de introspección o dualidad — eso es especulación.",
    verified: true,
  },
  {
    name: "Las tiendas de campaña",
    desc: "El Día 2 introduce una estructura de rutas por tiendas, donde cada tienda alberga la historia de un personaje diferente. Las tiendas son el esqueleto de la narrativa ramificada.",
    verified: true,
  },
  {
    name: "Las máscaras (especulación de la comunidad)",
    desc: "Miembros de la comunidad han notado que los personajes llevan maquillaje facial o máscaras. Si esto tiene un significado simbólico más allá del diseño de personajes no está confirmado.",
    verified: false,
  },
];

const storyElements = [
  { title: "La cafetería (Día 1)", desc: "El punto de partida: el jugador recibe la entrada rosa aquí y entra en contacto por primera vez con el mundo del circo." },
  { title: "La entrada del circo", desc: "Ticket Taker da la bienvenida al jugador aquí. Esta transición marca la caída de la vida cotidiana al circo." },
  { title: "Rutas de tiendas (Día 2)", desc: "El contenido ramificado del Día 2 se organiza en tiendas diferentes, cada una con la historia de un personaje." },
  { title: "La escena de los espejos (Día 2)", desc: "Momento narrativo clave confirmado por múltiples gameplays de YouTube; su significado narrativo sigue en debate en la comunidad." },
  { title: "La leyenda de Columbina (Día 2)", desc: "La pieza central del lore confirmado: explica por qué Pierrot y Harlequin son rivales." },
];

const characterLore = [
  {
    name: "Pierrot",
    role: "Personaje principal (Día 1)",
    desc: "El payaso melancólico. Un yandere clásico: posesivo y obsesivo. Su rivalidad con Harlequin está impulsada por la leyenda de Columbina.",
    points: ["Debuta en la escena de la cafetería/calle del Día 1", "Figura central de la rivalidad Pierrot-Harlequin", "El Día 2 profundiza su historia en las rutas de tiendas"],
    href: "/es/characters/pierrot",
  },
  {
    name: "Harlequin",
    role: "Personaje principal (Día 1)",
    desc: "El rival peligroso. Manipulador y obsesivo. Mató a Columbina y es la fuente del conflicto central de la historia.",
    points: ["Debuta en el Día 1 como el némesis de Pierrot", "El final malo \"Missing\" está asociado a su ruta", "La leyenda de Columbina revela su relación con su muerte"],
    href: "/es/characters/harlequin",
  },
  {
    name: "The Doctor",
    role: "Personaje del Día 2",
    desc: "El médico del circo, que aparece en el Día 2. Aparece junto a Ticket Taker en las escenas de horror de las rutas de tiendas.",
    points: ["Aparece en las rutas de tiendas del Día 2", "Uno de los tres personajes añadidos en la actualización del Día 2", "La comunidad sospecha que conoce información oculta — sin confirmar"],
    href: "/es/characters/doctor",
  },
  {
    name: "Jester",
    role: "Personaje del Día 2",
    desc: "Un personaje narrador que aparece en el Día 2, parte del contenido de las rutas de tiendas.",
    points: ["Debuta en el Día 2 junto a The Doctor y Ticket Taker", "Descrito como un narrador en las rutas de tiendas"],
    href: "/es/characters/jester",
  },
  {
    name: "Ticket Taker",
    role: "Personaje del Día 1-2",
    desc: "El primer personaje en aparecer en la escena de la cafetería del Día 1; su papel crece en las rutas de tiendas del Día 2.",
    points: ["El primer personaje que encuentra el jugador en el Día 1", "Aparece tanto en el contenido del Día 1 como del Día 2"],
    href: "/es/characters/ticket-taker",
  },
];

const verifiedFacts = [
  { fact: `Versión del juego: ${CURRENT_VERSION}`, source: "itch.io" },
  { fact: "Día 1 y Día 2 publicados, Día 3 planificado", source: "itch.io" },
  { fact: `${CHARACTERS_COUNT} personajes principales: ${MAIN_CHARACTERS.join(", ")}`, source: "VNDB" },
  { fact: "Columbina está muerta — asesinada por Harlequin", source: "Gameplays de YouTube" },
  { fact: `${ENDINGS_CONFIRMED} final confirmado: \"Missing\" (final malo)`, source: "Gameplays de YouTube" },
  { fact: `La desarrolladora lista ${ENDINGS_PLANNED} finales planificados (aún no implementados)`, source: "itch.io" },
  { fact: "La leyenda de Columbina explica la rivalidad Pierrot-Harlequin", source: "YouTube, wiki" },
  { fact: "La escena de los espejos existe en el Día 2", source: "YouTube (240K+ vistas)" },
];

const questions = [
  {
    q: "¿Qué es la leyenda de Columbina?",
    a: "Columbina es un personaje fallecido, asesinado por Harlequin. Su muerte explica la rivalidad entre Pierrot y Harlequin, y es el dato de lore confirmado más importante hasta la fecha.",
    verified: true,
  },
  {
    q: "¿El circo es un lugar real?",
    a: "El juego presenta el circo como un escenario real dentro de la historia. Si tiene un significado metafísico más profundo es solo especulación sin confirmar de la comunidad.",
    verified: false,
  },
  {
    q: "¿Cuáles son los 4 finales planificados?",
    a: "La desarrolladora ha listado 4 finales planificados en itch.io: el final de Pierrot, el final de Harlequin, el final del Protagonist y \"All together\" (el MC con Pierrot y Harlequin juntos). Ninguno está implementado en la versión actual.",
    verified: true,
  },
  {
    q: "¿El Día 3 revelará más historia?",
    a: "El Día 3 está planificado pero sin publicar. La desarrolladora ha dicho que el guion está terminado y la programación avanza. Los detalles concretos aún no han sido revelados oficialmente.",
    verified: true,
  },
  {
    q: "¿Los personajes recuerdan partidas anteriores?",
    a: "Es especulación sin confirmar de la comunidad. Algunos jugadores reportan cambios de diálogo tras partidas repetidas, pero no se ha confirmado la existencia de ninguna mecánica de memoria oculta.",
    verified: false,
  },
  {
    q: "¿Qué significa la escena de los espejos?",
    a: "La escena de los espejos del Día 2 está confirmada como existente. Su significado narrativo más profundo sigue en debate en la comunidad.",
    verified: false,
  },
];

const exploreLinks = [
  { label: "Personajes", desc: "Conoce a cada miembro del circo", href: "/es/characters" },
  { label: "Finales", desc: "Lo que se sabe sobre los finales", href: "/es/endings" },
  { label: "Guías", desc: "Guías del Día 1 y Día 2", href: "/es/walkthroughs" },
  { label: "Descargar", desc: "Consigue el juego", href: "/es/download" },
  { label: "Preguntas frecuentes", desc: "FAQ y respuestas rápidas", href: "/es/faq" },
  { label: "Sala de los espejos", desc: "Análisis del lore de la sala de los espejos", href: "/es/lore/mirror-hall" },
];

export default function EsLore() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE ARCHIVE · ARCHIVO DEL LORE
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">Enciclopedia del lore</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Lo que sabemos de la historia de The Freak Circus — la novela visual de terror
            psicológico 18+ de Neko Bueno. Juegas como un trabajador de cafetería arrastrado al
            Circus of Horrors.
          </p>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">2</div>
              <div className="font-label text-xs text-faint-paper uppercase">Días publicados</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{CHARACTERS_COUNT}</div>
              <div className="font-label text-xs text-faint-paper uppercase">Personajes principales</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">◐</div>
              <div className="font-label text-xs text-faint-paper uppercase">Duración aprox. {PLAYTIME_VALUE}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Estructura de la historia: lo que se sabe</h2>
        <p className="text-faint-paper text-sm mb-8">
          The Freak Circus no tiene una cronología oficial publicada dentro del juego. Lo siguiente
          es la estructura narrativa verificada a partir de fuentes de la comunidad.
        </p>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.label}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ CONFIRMADO" : "◐ PLANIFICADO"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Símbolos y motivos</h2>
        <p className="text-faint-paper text-sm mb-8">
          Elementos visuales y narrativos recurrentes que la comunidad ha identificado en The Freak
          Circus. Salvo indicación contraria, las interpretaciones son especulación.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {symbols.map((s) => (
            <div key={s.name} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{s.name}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    s.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {s.verified ? "✓ CONFIRMADO" : "🧠 TEORÍA"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Elementos narrativos clave</h2>
        <p className="text-faint-paper text-sm mb-8">Elementos narrativos clave confirmados por fuentes de la comunidad.</p>
        <div className="space-y-4">
          {storyElements.map((doc, i) => (
            <div key={doc.title} className="border border-dark-border p-5 flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-archive text-base mb-1">{doc.title}</h3>
                <p className="text-faint-paper text-xs leading-relaxed">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Personajes y lore</h2>
        <p className="text-faint-paper text-sm mb-8">
          El papel de cada personaje en la historia, según fuentes de la comunidad verificadas. Las
          fichas completas de personajes están en{" "}
          <Link href="/es/characters/" className="text-circus-red hover:opacity-80">
            /es/characters/
          </Link>
          .
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {characterLore.map((c) => (
            <Link key={c.name} href={c.href} className="border border-dark-border p-6 hover:border-circus-red transition-colors flex flex-col">
              <h3 className="font-archive text-lg mb-1">{c.name}</h3>
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red uppercase mb-3">{c.role}</div>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1 mt-auto">
                {c.points.map((item) => (
                  <li key={item} className="text-faint-paper text-xs flex items-start gap-2 leading-relaxed">
                    <span className="text-circus-red mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <h3 className="font-archive text-lg text-faint-paper mb-1">Columbina</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper uppercase mb-3">Fallecida · Trasfondo</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Figura clave del pasado del circo. Confirmado: fue asesinada por Harlequin antes de
              los eventos del juego. Su muerte es el origen de toda la rivalidad Pierrot-Harlequin
              y el dato de lore confirmado más importante.
            </p>
            <p className="text-circus-red text-xs mt-4">✓ CONFIRMADO</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Hechos verificados</h2>
        <p className="text-faint-paper text-sm mb-8">Hechos de The Freak Circus verificados cruzando múltiples fuentes.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {verifiedFacts.map((item) => (
            <div key={item.fact} className="border border-dark-border p-4 flex items-start gap-3">
              <span className="text-circus-red mt-0.5">✓</span>
              <div>
                <span className="text-faint-paper text-sm">{item.fact}</span>
                <div className="font-label text-[0.55rem] tracking-widest text-faint-paper/60 mt-1 uppercase">
                  Fuente: {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Preguntas sobre el lore</h2>
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.q}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ CONFIRMADO" : "🧠 TEORÍA"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Seguir explorando</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <h3 className="font-archive text-base mb-1">{link.label}</h3>
              <p className="text-faint-paper text-xs">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5">
          <p className="text-faint-paper text-xs leading-relaxed mb-4">
            Leyenda de evidencia:
            {ES_LEGEND.map((l) => (
              <span key={l.label} className="inline-block mr-3">
                {l.icon} {l.label}
              </span>
            ))}
          </p>
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 30 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest mt-4">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← VOLVER A /ES/
            </Link>
            <Link href="/lore" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
