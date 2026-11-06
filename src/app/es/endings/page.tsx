import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import {
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_TOTAL,
  PLANNED_ENDINGS_LIST,
  CURRENT_VERSION,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const endingsFaqData = [
  {
    question: "¿Cuántos finales tiene The Freak Circus?",
    answer: `La versión actual tiene ${ENDINGS_TOTAL} final confirmado: ${ENDINGS_BAD} final malo («Missing»). La desarrolladora ha planeado ${ENDINGS_PLANNED} finales adicionales (${PLANNED_ENDINGS_LIST.join(", ")}), pero aún NO están implementados. La desarrolladora declara: "the script is still a work in progress, so no endings are fully planned yet." (el guion aún está en desarrollo, así que ningún final está completamente planeado).`,
  },
  {
    question: "¿Cuál es el final verdadero de The Freak Circus?",
    answer:
      "Ningún final está universalmente aceptado como el final verdadero. La desarrolladora no ha confirmado un final canónico.",
  },
  {
    question: "¿Cuál es el final malo confirmado?",
    answer:
      "«Missing» es el único final confirmado como existente en la versión actual. Es un final malo (Bad Ending). Activador confirmado: elegir «do nothing» (no hacer nada) en la confrontación inicial del Día 1 (devlog oficial «Almost there!» + walkthroughs comunitarios).",
  },
  {
    question: "¿Los finales planeados existen en la demo?",
    answer: `No. Los ${ENDINGS_PLANNED} finales planeados (Pierrot's, Harlequin's, Protagonist's y "All together") aparecen listados bajo "What is planned?" en la página oficial de itch.io. Aún no están implementados en la versión ${CURRENT_VERSION} actual.`,
  },
  {
    question: "¿Habrá más finales en el futuro?",
    answer:
      'Sí. La desarrolladora ha listado 4 finales planeados concretos y contenido del Día 3. Pero también advierte: "the script is still a work in progress, so no endings are fully planned yet." (el guion aún está en desarrollo, así que ningún final está completamente planeado).',
  },
];

const endingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: endingsFaqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "Finales de The Freak Circus — Guía de todos los finales, rutas y requisitos | Español",
  description:
    "Guía de finales de The Freak Circus en español: 1 final confirmado («Missing», final malo) y 4 finales planeados por la desarrolladora que aún no están implementados. Con análisis de rutas, descubrimientos de la comunidad y línea temporal.",
  keywords: [
    "The Freak Circus finales",
    "The Freak Circus guía de finales",
    "The Freak Circus final Missing",
    "finales The Freak Circus",
    "rutas The Freak Circus",
    "final verdadero",
    "cómo desbloquear final",
    "Pierrot final",
    "Harlequin final",
    "final secreto",
  ],
  alternates: { canonical: "https://freak-circus.com/es/endings" },
};

const tocSections = [
  { name: "Finales confirmados", href: "#confirmed" },
  { name: "Finales planeados (no implementados)", href: "#planned" },
  { name: "Análisis de finales", href: "#explained" },
];

const discoveries = [
  {
    title: "«Missing» confirmado como final",
    desc: "La comunidad verificó que «Missing» es el único final con nombre en el juego.",
    tags: ["Verificado", "Final malo"],
    source: "Gameplays de YouTube",
  },
  {
    title: "1 confirmado + 4 planeados",
    desc: 'La versión actual tiene 1 final malo confirmado («Missing»). La desarrolladora planea 4 finales más (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together), pero señala "the script is still a work in progress, so no endings are fully planned yet."',
    tags: ["Verificado", "Declaración de la desarrolladora"],
    source: "itch.io",
  },
  {
    title: "Escena del Salón de los Espejos (Día 2)",
    desc: "Varios gameplays de YouTube confirman que el Día 2 incluye una escena en el Salón de los Espejos (Mirror Scene), que parece ser un momento clave de la trama.",
    tags: ["Verificado", "Día 2"],
    source: "YouTube (240k+ reproducciones)",
  },
  {
    title: "Columbina está muerta",
    desc: "Fuentes de la comunidad confirman que Columbina es un personaje fallecido (asesinada por Harlequin), no una ruta disponible.",
    tags: ["Verificado", "Trasfondo"],
    source: "Gameplays de YouTube",
  },
];

const timelineEvents = [
  { date: "2024", event: "Lanzamiento de The Freak Circus — contenido del Día 1 disponible" },
  { date: "2024-25", event: "Actualización del Día 2 — rutas de la carpa, nuevos personajes (Jester, El Doctor, Ticket Taker) y el trasfondo de Columbina" },
  { date: "2025", event: "La comunidad confirma «Missing» como nombre del final malo" },
  { date: "2025-26", event: 'La desarrolladora lista 4 finales planeados en itch.io (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together)' },
  { date: "2026", event: "El Día 3 está planeado pero aún no se ha publicado" },
];

const routeConfirmed = [
  <>«<strong>Missing</strong>» — final malo, relacionado con la ruta de Harlequin</>,
  <>Los <strong>4 finales planeados</strong> listados por la desarrolladora (aún no implementados)</>,
  <>Las rutas principales son las de <strong>Pierrot y Harlequin</strong></>,
  <>El <strong>Día 1</strong> completa las presentaciones de los personajes principales</>,
  <>El <strong>Día 2</strong> incluye rutas de la carpa y el trasfondo de Columbina</>,
];

const routeUnverified = [
  <>Qué final concreto corresponde a cada ruta</>,
  <>Si existe un «final verdadero» que requiera 100% de completitud</>,
  <>La combinación exacta de opciones para cada final</>,
  <>Si El Doctor y Jester tienen finales propios</>,
  <>Qué añadirá el Día 3 a la estructura de finales</>,
];

const guides = [
  { name: "Final «Missing» — cómo activarlo", href: "/es/walkthroughs/all-endings-guide" },
  { name: `Los ${ENDINGS_TOTAL} finales de un vistazo`, href: "/es/endings" },
  { name: "Walkthrough del Día 1", href: "/es/walkthroughs/pierrot-main-route" },
  { name: "Walkthrough del Día 2", href: "/es/walkthroughs/day-2" },
  { name: "Guía de guardado y datos (EN)", href: "/guides/save-resume" },
];

const exploreItems = [
  { label: "Personajes", href: "/es/characters/", icon: "🎭", description: "Conoce a cada artista del circo" },
  { label: "Guías en español", href: "/es/guides/", icon: "🧭", description: "Encuentra la guía que necesitas" },
  { label: "Descargar", href: "/es/download/", icon: "⬇️", description: "Consigue la demo oficial en itch.io" },
  { label: "Estado del Día 3", href: "/es/day-3", icon: "📅", description: "Progreso oficial y hoja de ruta del Día 3" },
  { label: "Walkthroughs (EN)", href: "/walkthroughs", icon: "🎮", description: "Guías día por día, opción por opción (en inglés)" },
];

export default function EsEndings() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(endingsJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            {ENDINGS_CONFIRMED} final confirmado + {ENDINGS_PLANNED} planeados
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            Guía de finales
          </h1>
          <h2 className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            Lo que sabemos hasta ahora — The Freak Circus Endings
          </h2>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            The Freak Circus, de Neko Bueno, tiene actualmente {ENDINGS_CONFIRMED} final confirmado:
            «Missing» (final malo). La desarrolladora ha planeado {ENDINGS_PLANNED} finales adicionales
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s y &quot;All together&quot;),
            pero ninguno está implementado todavía. La desarrolladora declara:
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            (el guion aún está en desarrollo, así que ningún final está completamente planeado).
          </p>
        </div>
      </section>

      {/* Unverified banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <span className="text-circus-red font-label tracking-widest">⚠ Mucho contenido sin verificar · alto riesgo</span>
            <span className="mx-2">—</span>
            Salvo «Missing», los nombres de finales que circulan por internet no están confirmados oficialmente. Esta página separa con rigor lo verificado de la especulación.
          </p>
        </div>
      </section>

      {/* Step-by-step guides banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/es/walkthroughs/all-endings-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">PASO A PASO · EN</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Guía para desbloquear todos los finales</div>
            <p className="text-faint-paper text-sm mt-1">Walkthrough detallado de cada final, paso a paso (en inglés)</p>
          </Link>
          <Link href="/guides/save-resume" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">ESENCIAL · EN</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Guía de guardado y datos</div>
            <p className="text-faint-paper text-sm mt-1">Puntos de guardado clave, contadores ocultos y estrategia multirrun (en inglés)</p>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <h2 className="font-label text-xs tracking-widest text-faint-paper mb-4">En esta página</h2>
        <div className="flex flex-wrap gap-3">
          {tocSections.map((s) => (
            <Link key={s.name} href={s.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 px-3 py-1 border border-dark-border transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Confirmed ending comparison table */}
      <section id="confirmed" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Finales confirmados</h2>
        <p className="text-faint-paper text-sm mb-8">
          Por ahora solo {ENDINGS_CONFIRMED} final ha sido verificado por múltiples fuentes independientes.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left p-3 text-paper">Final</th>
                <th className="text-left p-3 text-paper">Tipo</th>
                <th className="text-left p-3 text-paper">Condiciones</th>
                <th className="text-left p-3 text-paper">Fuente</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-border">
                <td className="p-3 text-paper font-bold">Missing</td>
                <td className="p-3">
                  <span className="font-label text-[0.6rem] tracking-widest px-2 py-1 border border-circus-red text-circus-red">Final malo</span>
                </td>
                <td className="p-3 text-faint-paper text-xs">
                  Relacionado con la ruta de Harlequin. El personaje jugador desaparece. Activador confirmado: elegir «do nothing» (no hacer nada) en la confrontación inicial del Día 1 (devlog oficial + walkthroughs comunitarios).
                </td>
                <td className="p-3 text-faint-paper text-xs">itch.io · devlog &quot;Almost there!&quot;</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 border border-dark-border p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <strong className="text-paper">Nota:</strong> la desarrolladora lista 4 finales planeados en itch.io
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s, All together), pero ninguno está implementado en la
            versión actual. La desarrolladora declara
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            Cualquier nombre de final que aparezca en internet distinto de «Missing» es una especulación sin verificar.
          </p>
        </div>
      </section>

      {/* Ending archive grid */}
      <section id="archive" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-8">
          // ARCHIVO DE FINALES — {ENDINGS_TOTAL} CONFIRMADO
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">Final confirmado</div>
            <h3 className="font-archive text-lg text-paper mb-2">Missing</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">Final malo</div>
            <p className="text-faint-paper text-sm mb-4">
              El personaje jugador desaparece y nunca más se le encuentra. Relacionado con la ruta de Harlequin. Activador confirmado: elegir &quot;do nothing&quot; (no hacer nada) en la confrontación inicial del Día 1.
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">Fuente</div>
              <p className="text-faint-paper text-xs">itch.io · devlog &quot;Almost there!&quot; (noviembre de 2025) · gameplays de YouTube</p>
            </div>
          </div>
        </div>

        <div id="planned" className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">⚠ {ENDINGS_PLANNED} FINALES PLANEADOS — AÚN NO IMPLEMENTADOS</div>
          <p className="text-faint-paper text-sm leading-relaxed">
            La desarrolladora lista 4 finales planeados en itch.io: <strong>Pierrot&apos;s ending</strong>, <strong>Harlequin&apos;s ending</strong>,
            <strong> Protagonist&apos;s ending</strong> y <strong>&quot;All together&quot;</strong> (protagonista con Pierrot y Harlequin a la vez).
            Pero la desarrolladora también advierte: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            <strong>Ninguno de estos finales existe en la versión {CURRENT_VERSION} actual.</strong>
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Fuente: itch.io (garula.itch.io/the-freak-circus) — sección &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Ending analysis */}
      <section id="explained" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Análisis de finales</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl">
          La versión actual confirma solo un final, «Missing», y hay 4 finales planeados que aún no están implementados.
        </p>

        <div className="space-y-6 mb-12">
          <div className="border border-dark-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-archive text-lg text-paper">Missing (final malo)</h3>
              <span className="font-label text-[0.55rem] tracking-widest text-green-500">VERIFICADO</span>
            </div>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
              Personaje relacionado: Harlequin
            </div>
            <p className="text-faint-paper text-sm mb-3">
              Es el único final confirmado como existente en la versión actual. Los reportes de la comunidad lo describen como un cierre oscuro de la historia de Harlequin: el personaje jugador desaparece. Activador confirmado: elegir &quot;do nothing&quot; (no hacer nada) en la confrontación inicial del Día 1. Los detalles narrativos más allá de eso siguen siendo reportes de la comunidad.
            </p>
            <p className="text-faint-paper text-xs italic">
              Es el final que la mayoría de jugadores encuentra en su primera partida por la ruta de Harlequin.
            </p>
          </div>
        </div>

        <div className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">⚠ FINALES PLANEADOS — AÚN NO APARECEN EN EL JUEGO</div>
          <p className="text-faint-paper text-sm mb-4">
            La desarrolladora lista 4 finales planeados en la sección &quot;What is planned?&quot; de la página oficial de itch.io.
            También advierte: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
          </p>
          <ul className="space-y-2">
            {PLANNED_ENDINGS_LIST.map((name) => (
              <li key={name} className="flex items-center gap-3 text-faint-paper text-sm">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red">PLANEADO</span>
                {name}
              </li>
            ))}
          </ul>
          <p className="text-faint-paper text-xs mt-4">
            Fuente: itch.io (garula.itch.io/the-freak-circus) — sección &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Route graph */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Qué sabemos sobre las rutas de finales</h2>
        <p className="text-faint-paper text-sm mb-8">
          La correspondencia exacta entre rutas y finales aún no está completamente verificada. Esto es lo que confirman las fuentes de la comunidad:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-green-500 mb-3">✓ VERIFICADO</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeConfirmed.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-yellow-500 mb-3">? SIN VERIFICAR</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeUnverified.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">?</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-dark-border border-l-circus-red p-6">
          <h3 className="font-archive text-lg text-paper mb-2">Por qué no tenemos un mapa de rutas</h3>
          <p className="text-faint-paper text-sm leading-relaxed">
            A diferencia de muchas novelas visuales, el árbol completo de rutas de The Freak Circus nunca ha sido
            documentado públicamente. El juego sigue en desarrollo activo (versión actual {CURRENT_VERSION}) y el
            Día 3 aún no se ha publicado. Miembros de la comunidad han compartido hallazgos parciales, pero ninguna
            tabla «ruta → final» completa ha sido verificada de forma independiente.
          </p>
        </div>
      </section>

      {/* Community discoveries */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Descubrimientos de la comunidad</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {discoveries.map((d, i) => (
            <div key={i} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {d.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-green-500 border border-dark-border px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-label text-[0.55rem] text-faint-paper">{d.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Línea temporal</h2>
        <div className="space-y-4">
          {timelineEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-20">{e.date}</span>
              <span className="text-faint-paper text-sm">{e.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Preguntas frecuentes sobre los finales</h2>
        <div className="space-y-4">
          {endingsFaqData.map((faq, i) => (
            <details key={i} className="border border-dark-border p-6 group">
              <summary className="font-archive text-lg text-paper cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <span className="text-circus-red text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-faint-paper text-sm leading-relaxed mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Popular guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Guías de finales</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link key={i} href={guide.href} className="border border-dark-border p-4 hover:border-circus-red/60 transition-colors">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">GUÍA · EN</div>
              <div className="text-paper text-sm font-medium">{guide.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Continue exploring */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-6">Sigue explorando</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors group">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors">{item.label}</h3>
                  <p className="text-faint-paper text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← VOLVER AL INICIO EN ESPAÑOL /ES/
            </Link>
            <Link href="/endings" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
