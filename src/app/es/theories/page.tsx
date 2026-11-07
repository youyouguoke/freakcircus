import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  DEVELOPER,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--circus-red)";

export const metadata: Metadata = {
  title: "Teorías de The Freak Circus — Análisis de cronología y lore oculto | Español",
  description:
    "Guía completa de teorías de The Freak Circus. Explora la teoría del bucle de Pierrot, la teoría de la conciencia de Doctor, la corrupción de la cronología, el lore oculto, los glitches de memoria y las investigaciones de la comunidad. Todas las teorías de fans explicadas con evidencia y análisis.",
  keywords: [
    "The Freak Circus teorías",
    "The Freak Circus lore",
    "The Freak Circus cronología",
    "The Freak Circus significado oculto",
    "teoría Pierrot",
    "teoría Doctor",
    "corrupción de cronología",
    "glitch de memoria",
    "lore oculto",
    "teorías de fans",
    "teoría del bucle",
    "anomalía de replay",
  ],
  alternates: { canonical: "https://freak-circus.com/es/theories" },
  openGraph: {
    title: "Teorías de The Freak Circus — Análisis de cronología y lore oculto",
    description:
      "Guía completa de teorías de The Freak Circus. Teoría del bucle de Pierrot, conciencia de Doctor, corrupción de la cronología, lore oculto e investigaciones de la comunidad.",
    type: "website",
    url: "https://freak-circus.com/es/theories",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teorías de The Freak Circus — Guía de lore y teorías de fans | Freak Circus Hub",
    description:
      "Guía completa de teorías de The Freak Circus. Todas las teorías de fans explicadas con evidencia y análisis.",
  },
};

const heroStats = [
  { label: "TEORÍAS DE LA COMUNIDAD", value: "6" },
  { label: "PARCIALMENTE CONFIRMADAS", value: "1" },
  { label: "CONFIRMADAS POR LA DESARROLLADORA", value: "0" },
];

const evidenceWall = [
  { id: "T_04", title: "El bucle de Pierrot", href: "#teorias" },
  { id: "T_11", title: "¿Doctor lo sabe?", href: "#teorias" },
  { id: "T_07", title: "Glitch de memoria", href: "#teorias" },
  { id: "T_15", title: "Guía de todos los finales", href: "/es/walkthroughs/all-endings-guide" },
  { id: "T_22", title: "Teoría de la máscara", href: "#teorias" },
  { id: "T_??", title: "Corrompido", href: "#teorias" },
];

const theories = [
  {
    id: "T_01",
    title: "Pierrot y Harlequin son espejos",
    status: "🧠 TEORÍA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Pierrot / Harlequin",
    desc: "Algunos fans teorizan que Pierrot y Harlequin representan dos caras de la misma personalidad: uno internaliza el dolor, el otro lo externaliza. La leyenda de Columbina en el Día 2 da cierto apoyo a esto, pero sigue siendo especulación sin verificar.",
    tags: ["Teoría de personaje", "Sin verificar"],
  },
  {
    id: "T_02",
    title: "El circo es un bucle",
    status: "🧠 TEORÍA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Todos",
    desc: "Algunos jugadores creen que la estructura del juego (Día 1 → Día 2 → finales → replay) sugiere un bucle narrativo. Se desconoce si es una mecánica de juego o un fenómeno dentro del universo. Ninguna fuente oficial lo ha confirmado ni desmentido.",
    tags: ["Teoría meta", "Sin verificar"],
  },
  {
    id: "T_03",
    title: "La muerte de Columbina lo impulsa todo",
    status: "◐ PARCIALMENTE CONFIRMADO",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    character: "Columbina",
    desc: "Está confirmado que la leyenda de Columbina existe en el Día 2 y explica la rivalidad entre Pierrot y Harlequin. Sin embargo, los detalles concretos de su muerte y su significado narrativo más allá de la rivalidad no han sido verificados de forma independiente.",
    tags: ["Teoría de lore", "Parcialmente confirmado"],
  },
  {
    id: "T_04",
    title: "Doctor sabe más de lo que muestra",
    status: "🧠 TEORÍA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Doctor",
    desc: "Miembros de la comunidad especulan que Doctor tiene conciencia meta de los eventos del juego. Se basa en su rol de observador en el contenido del Día 2. Ningún diálogo concreto ni dato del juego ha verificado un comportamiento de ruptura de la cuarta pared.",
    tags: ["Teoría de personaje", "Sin verificar"],
  },
  {
    id: "T_05",
    title: "Los 4 finales planeados formarán un patrón (especulación sin verificar)",
    status: "🧠 TEORÍA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Todos",
    desc: `Con ${ENDINGS_PLANNED} finales planeados listados por la desarrolladora (aún no en el juego), algunos fans teorizan que pueden representar distintas respuestas temáticas al circo (aceptación, rechazo, trascendencia). Es pura especulación: ninguna fuente oficial ha nombrado ni descrito los finales.`,
    tags: ["Teoría de finales", "Sin verificar"],
  },
  {
    id: "T_06",
    title: "El Día 3 revelará la verdad",
    status: "🧠 TEORÍA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Todos",
    desc: "El Día 3 está confirmado como planeado pero no publicado. Algunos fans esperan que resuelva las preguntas sin responder del Día 1 y 2. La desarrolladora ha declarado que el guion está terminado y la programación está en curso. Los detalles concretos del contenido no han sido revelados oficialmente.",
    tags: ["Contenido futuro", "Sin verificar"],
  },
];

const relatedEndings = [
  { name: 'Missing (final malo)', status: "CONFIRMADO", statusClass: "text-status-confirmed" },
  { name: "Final de Pierrot", status: "PLANEADO", statusClass: "text-amber-400" },
  { name: "Final de Harlequin", status: "PLANEADO", statusClass: "text-amber-400" },
  { name: "Final del Protagonista", status: "PLANEADO", statusClass: "text-amber-400" },
  { name: "Todos juntos", status: "PLANEADO", statusClass: "text-amber-400" },
];

const relatedFiles = [
  { label: "Columbina (EN)", href: "/es/characters/columbina" },
  { label: "Todos los personajes (ES)", href: "/es/characters" },
  { label: "Todos los finales (ES)", href: "/es/endings" },
  { label: "Walkthroughs (ES)", href: "/es/walkthroughs" },
  { label: "Pierrot recuerda las rutas (ES)", href: "/es/theories/pierrot-remembers-routes" },
  { label: "Lore", href: "/es/lore" },
];

const faqData = [
  {
    question: "¿Ha confirmado la desarrolladora alguna teoría?",
    answer: `No. La desarrolladora no ha confirmado ni desmentido directamente ninguna teoría de la comunidad. El juego sigue en desarrollo activo (${CURRENT_VERSION}) con el Día 3 planeado pero sin publicar.`,
  },
  {
    question: "¿Pierrot recuerda partidas anteriores?",
    answer:
      "Es una teoría de la comunidad sin verificar. Algunos jugadores reportan que el diálogo de Pierrot cambia tras varias partidas, pero ningún contador oculto ni mecánica de memoria ha sido verificado de forma independiente. Las afirmaciones sobre offsets concretos de archivos de guardado no están confirmadas.",
  },
  {
    question: "¿Qué es la leyenda de Columbina?",
    answer:
      "Está confirmado que la leyenda de Columbina aparece en el Día 2. Explica la historia detrás de la rivalidad entre Pierrot y Harlequin. Columbina es un personaje fallecido, asesinado por Harlequin. Está verificado por playthroughs de YouTube.",
  },
  {
    question: "¿El Día 3 responderá las preguntas sin respuesta?",
    answer:
      "El Día 3 está confirmado como planeado pero aún no publicado. La desarrolladora ha declarado que el guion está terminado y la programación está en curso. Los detalles concretos del contenido no han sido revelados oficialmente. Se desconoce si resolverá las preguntas abiertas de la comunidad.",
  },
  {
    question: "¿Cuántos finales hay?",
    answer: `El build actual tiene ${ENDINGS_CONFIRMED} final confirmado: "Missing" (final malo). La desarrolladora ha listado ${ENDINGS_PLANNED} finales planeados en itch.io (el de Pierrot, el de Harlequin, el del Protagonista y Todos juntos), pero ninguno está implementado todavía. La desarrolladora declara: "the script is still a work in progress, so no endings are fully planned yet" (el guion sigue en desarrollo, así que ningún final está completamente planeado todavía).`,
  },
];

export default function EsTheoriesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-theories.webp"
            alt=""
            className="w-full h-full object-cover opacity-30 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void-black/60 via-void-black/70 to-void-black" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              TEORÍAS DE LA COMUNIDAD
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              TEORÍAS
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              ESPECULACIÓN Y ANÁLISIS DE FANS
            </p>
            <p className="text-faint-paper text-sm leading-relaxed max-w-2xl mb-8">
              Teorías de la comunidad sobre The Freak Circus — una novela visual de terror
              psicológico 18+ de {DEVELOPER}. Ninguna de estas teorías ha sido confirmada. El Día 3
              está planeado pero sin publicar.
            </p>
            <div className="grid grid-cols-3 gap-px bg-dark-border max-w-2xl">
              {heroStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-display text-3xl mb-1" style={{ color: accent }}>
                    {item.value}
                  </div>
                  <div className="font-label text-[0.5rem] text-faint-paper">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MURO DE EVIDENCIA ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MURO DE EVIDENCIA // ULTRASECRETO
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {evidenceWall.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="block bg-archive-black border border-dark-border p-6 hover:border-circus-red transition-colors group"
              >
                <div className="font-label text-xs text-faint-paper mb-2">search</div>
                <div className="font-label text-2xl mb-1" style={{ color: accent }}>
                  {t.id}
                </div>
                <div className="font-heading text-sm font-bold text-paper">{t.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TEORÍA DESTACADA ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TEORÍA DESTACADA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            La muerte de Columbina es la clave
          </h2>
          <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-6">
            ◐ PARCIALMENTE CONFIRMADO
          </div>
          <p className="text-faint-paper text-sm leading-relaxed mb-6">
            La única teoría con algo de apoyo verificado: la leyenda de Columbina en el Día 2 está
            confirmada como la explicación de la rivalidad entre Pierrot y Harlequin. Columbina fue
            asesinada por Harlequin, y este evento impulsa el conflicto central del juego.
          </p>
          <div className="archive-card">
            <h3 className="font-heading text-lg font-bold text-paper mb-3">Lo que sabemos</h3>
            <ul className="space-y-2 text-faint-paper text-sm">
              <li>• Columbina es un personaje fallecido — confirmado por la desarrolladora</li>
              <li>• La leyenda de Columbina aparece en el Día 2 — confirmado por playthroughs de YouTube</li>
              <li>• Explica por qué Pierrot y Harlequin son rivales — confirmado por múltiples fuentes</li>
              <li>• Los detalles concretos de su muerte y su significado más amplio siguen sin verificar</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ ARCHIVO DE TEORÍAS ═══ */}
      <section id="teorias" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ARCHIVO DE TEORÍAS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Las 6 teorías de la comunidad
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Teorías de fans sobre The Freak Circus. Ninguna ha sido confirmada por la desarrolladora.
            Son especulación de la comunidad basada en observaciones de gameplay. Las etiquetas{" "}
            <strong className="text-paper">🧠 TEORÍA</strong> son interpretación de la comunidad:
            <strong className="text-paper"> nunca deben tratarse como hechos</strong>.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {theories.map((t) => (
              <div key={t.id} className="archive-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-label text-xs" style={{ color: accent }}>
                    {t.id}
                  </span>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                <div className="font-label text-[0.55rem] text-faint-paper mb-3">
                  SUJETO: {t.character}
                </div>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[0.5rem] text-faint-paper border border-dark-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONEXIONES ENTRE TEORÍAS ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CONEXIONES ENTRE TEORÍAS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Cómo se relacionan las teorías
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Cómo se relacionan las principales teorías de la comunidad entre sí. Todas las
            conexiones son especulativas.
          </p>
          <div className="archive-card p-6">
            <div className="space-y-4">
              {[
                { from: "La muerte de Columbina", to: "Rivalidad Pierrot-Harlequin", relation: "lo explica (verificado)" },
                { from: "Rivalidad Pierrot-Harlequin", to: "Teoría de múltiples finales", relation: "sugiere" },
                { from: "Rutas de las carpas del Día 2", to: "Finales por personaje", relation: "apoya" },
                { from: "4 finales planeados (aún no en el juego)", to: "Teoría de finales por ruta", relation: "implica" },
                { from: "Día 3 planeado", to: "Más finales por venir", relation: "confirmado por la desarrolladora" },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-faint-paper flex-1 text-right">{c.from}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 border border-circus-red/30 text-circus-red bg-circus-red/8 shrink-0"
                  >
                    {c.relation}
                  </span>
                  <span className="text-faint-paper flex-1">{c.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LO QUE SABEMOS REALMENTE ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            LO QUE SABEMOS REALMENTE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Hechos verificados
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Hechos verificados sobre The Freak Circus que forman la base de las teorías de la
            comunidad.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { category: "Personajes", fact: "Pierrot y Harlequin son los dos personajes principales (Día 1)" },
              { category: "Personajes", fact: "Jester, Doctor y Ticket Taker aparecen en el Día 2" },
              { category: "Lore", fact: "Columbina está muerta — asesinada por Harlequin" },
              { category: "Lore", fact: "La leyenda de Columbina explica la rivalidad entre Pierrot y Harlequin" },
              { category: "Finales", fact: `1 final confirmado: «Missing» (final malo)` },
              { category: "Finales", fact: `4 finales planeados listados en itch.io (el de Pierrot, el de Harlequin, el del Protagonista y Todos juntos) — aún no implementados` },
              { category: "Estructura", fact: `${RELEASED_DAYS_LABEL} publicados, Día 3 planeado` },
              { category: "Estructura", fact: `El juego está en ${CURRENT_VERSION}, en desarrollo activo` },
            ].map((item, i) => (
              <div key={i} className="archive-card p-4 flex items-start gap-3">
                <span className="font-label text-[0.5rem] text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8 px-2 py-0.5 uppercase shrink-0">
                  {item.category}
                </span>
                <span className="text-faint-paper text-sm">{item.fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ AFIRMACIONES SIN VERIFICAR ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            AFIRMACIONES SIN VERIFICAR
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Afirmaciones no verificadas
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Afirmaciones que circulan en la comunidad pero que NO han sido verificadas de forma
            independiente. Trátalas con escepticismo.
          </p>
          <div className="space-y-4">
            {[
              {
                claim: "Mecánicas ocultas de archivos de guardado",
                desc: `Algunos jugadores afirman que el juego rastrea datos entre partidas mediante contadores ocultos en los archivos de guardado (p. ej., un supuesto contador en el offset 0x4A20). No existe verificación independiente: es especulación sin confirmar de la comunidad.`,
              },
              {
                claim: "Diálogo que rompe la cuarta pared",
                desc: "Reportes de personajes que hacen referencia al jugador (no al protagonista) o a partidas anteriores. Podrían ser diálogos mal recordados o un mito de la comunidad.",
              },
              {
                claim: "Contenido sin usar extraído de los datos del juego",
                desc: "Afirmaciones sobre archivos sin usar que contienen finales eliminados, rutas ocultas o mensajes de la desarrolladora. No se han publicado resultados de extracción (datamining) verificados.",
              },
              {
                claim: "Cambios de escenario entre partidas",
                desc: "Algunos jugadores reportan que los escenarios cambian tras varias partidas. Podría ser sesgo de confirmación o mecánicas ocultas genuinas.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card p-6 border-l-4 border-l-amber-500/40">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="font-heading text-lg font-bold text-paper">{item.claim}</h3>
                  <span className="font-label text-[0.5rem] text-amber-400 uppercase">
                    SIN VERIFICAR
                  </span>
                </div>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ANÁLISIS DE SÍMBOLOS ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ANÁLISIS DE SÍMBOLOS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Símbolos recurrentes
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Símbolos recurrentes en The Freak Circus que la comunidad ha identificado. Las
            interpretaciones son especulativas.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "El espejo",
                desc: "La escena del espejo en el Día 2 es un momento narrativo confirmado. Miembros de la comunidad interpretan los espejos como autorreflexión, dualidad de identidad y la rivalidad entre Pierrot y Harlequin.",
              },
              {
                title: "El ticket rosa",
                desc: "El ticket rosa aparece en el Día 1 en la escena de la cafetería. Su significado más allá de ser un elemento de la trama se desconoce. La especulación de la comunidad sobre el simbolismo del color no está verificada.",
              },
              {
                title: "Las carpas del circo",
                desc: "El Día 2 introduce rutas basadas en carpas. Cada carpa parece contener contenido de distintos personajes. Se desconoce si las carpas tienen un significado simbólico más allá de su función narrativa.",
              },
              {
                title: "La leyenda de Columbina",
                desc: "La historia de Columbina es el elemento simbólicamente más rico confirmado en el juego. Su muerte a manos de Harlequin impulsa el conflicto central y ha sido interpretada como una representación de la inocencia perdida.",
              },
            ].map((s, i) => (
              <div key={i} className="archive-card p-6">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{s.title}</h3>
                <p className="text-faint-paper text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PREGUNTAS ABIERTAS ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            PREGUNTAS ABIERTAS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Preguntas sin respuesta
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Preguntas sin respuesta sobre The Freak Circus que la comunidad sigue investigando.
          </p>
          <div className="space-y-3">
            {[
              "¿Cuáles son los 4 finales planeados?",
              "¿El juego rastrea el comportamiento del jugador entre partidas?",
              "¿Qué añadirá el Día 3 a la historia?",
              "¿Existe un final «verdadero» que requiera completar todas las rutas?",
              "¿Cuál es el significado de la escena del espejo en el Día 2?",
              "¿Hay mecánicas ocultas que aún no se han descubierto?",
            ].map((q, i) => (
              <div key={i} className="archive-card p-4 flex items-center gap-3">
                <span className="font-label text-xs text-faint-paper shrink-0">Q{i + 1}</span>
                <span className="text-faint-paper text-sm">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CRONOLOGÍA VERIFICADA ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CRONOLOGÍA VERIFICADA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Línea temporal del juego y la comunidad
          </h2>
          <div className="space-y-4">
            {[
              { year: "2024", event: "Lanzamiento inicial de The Freak Circus — contenido del Día 1 disponible con Pierrot y Harlequin" },
              { year: "2024-25", event: "Actualización del Día 2 — añade rutas de carpas, la leyenda de Columbina y los personajes Jester, Doctor y Ticket Taker" },
              { year: "2025", event: `La comunidad confirma «Missing» como el único final con nombre` },
              { year: "2025-26", event: `La desarrolladora lista ${ENDINGS_PLANNED} finales planeados en itch.io — ninguno implementado aún` },
              { year: "2026", event: "Día 3 planeado pero aún no publicado — la desarrolladora declara que el guion está terminado y la programación está en curso" },
            ].map((e, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-label text-xs shrink-0 w-16 pt-0.5" style={{ color: accent }}>
                  {e.year}
                </span>
                <span className="text-faint-paper text-sm">{e.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DISCUSIÓN DE LA COMUNIDAD ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            DISCUSIÓN DE LA COMUNIDAD
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Qué debate la comunidad
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            La comunidad de The Freak Circus está activa en Reddit (r/TheFreakCircus), YouTube y
            Discord. Estos son los principales temas de discusión:
          </p>
          <div className="space-y-4">
            {[
              {
                topic: "¿Cuáles son los 4 finales planeados?",
                desc: `La pregunta más debatida. La desarrolladora listó ${ENDINGS_PLANNED} finales planeados en itch.io (el de Pierrot, el de Harlequin, el del Protagonista y Todos juntos). Ninguno está implementado en el build actual.`,
              },
              {
                topic: "El significado de la escena del espejo",
                desc: "La escena del espejo en el Día 2 está confirmada como existente. La comunidad debate su significado narrativo y si esconde mecánicas ocultas.",
              },
              {
                topic: "Expectativas del Día 3",
                desc: "Con el Día 3 confirmado como planeado, la comunidad especula sobre qué contenido, finales y revelaciones traerá.",
              },
              {
                topic: "La historia completa de Columbina",
                desc: "Aunque la muerte de Columbina está confirmada, los detalles completos de su historia y su impacto en la narrativa siguen siendo objeto de investigación por parte de la comunidad.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card p-6">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{item.topic}</h3>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINALES RELACIONADOS ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            FINALES RELACIONADOS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Estado de los finales
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {relatedEndings.map((e) => (
              <Link
                key={e.name}
                href="/es/endings"
                className="archive-card flex items-center justify-between hover:border-circus-red transition-colors"
              >
                <span className="font-heading text-sm font-bold text-paper">{e.name}</span>
                <span className={`font-label text-[0.55rem] ${e.statusClass}`}>{e.status}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ARCHIVOS RELACIONADOS ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            ARCHIVOS RELACIONADOS
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedFiles.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ENVIAR UNA NUEVA INVESTIGACIÓN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            NUEVA ENTRADA DEL ARCHIVO
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Enviar una nueva investigación
          </h2>

          <div className="border border-dark-border bg-void-black p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  TÍTULO DE LA TEORÍA
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Escribe el título de la teoría..."
                />
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  PERSONAJE CENTRAL
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="¿Qué personaje?"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  NIVEL DE CONFIANZA
                </label>
                <select className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none">
                  <option>Aceptada por la comunidad</option>
                  <option>Controversial</option>
                  <option>Sin verificar</option>
                  <option>Corrompida</option>
                </select>
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  CONDICIONES DE REPETICIÓN (SI APLICA)
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Número de bucles, requisitos de ruta..."
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                RESUMEN DE EVIDENCIA
              </label>
              <textarea
                className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none h-32 resize-none"
                placeholder="Describe tu evidencia y observaciones..."
              ></textarea>
            </div>

            <button className="px-6 py-3 border border-circus-red text-circus-red hover:bg-circus-red hover:text-void-black transition-colors font-label text-[0.6rem] tracking-widest">
              ENVIAR INVESTIGACIÓN
            </button>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            PREGUNTAS FRECUENTES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            FAQ de teorías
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
                    [−]
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
          <p className="text-dim-paper text-xs mt-6">
            Fuente de los datos de finales y versión: itch.io ({ITCH_IO_URL}).
          </p>
        </div>
      </section>

      {/* ═══ CIERRE ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              BRANCH_09
            </span>
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              LOOP_FAILED
            </span>
          </div>
          <h2
            className="font-archive text-3xl md:text-5xl mb-4"
            style={{ color: accent }}
          >
            Algunas teorías explican demasiado
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl mx-auto">
            Investiga rutas ocultas, anomalías de replay y patrones psicológicos enterrados en el
            archivo de The Freak Circus.
          </p>
          <Link
            href="/es/lore"
            className="inline-block px-6 py-3 border border-circus-red font-label text-[0.6rem] tracking-widest hover:bg-circus-red hover:text-void-black transition-colors"
          >
            CONTINUAR LA INVESTIGACIÓN →
          </Link>
        </div>
      </section>

      {/* ═══ BARRA DE PIE ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← VOLVER AL INICIO EN ESPAÑOL /ES/
            </Link>
            <Link href="/theories" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
