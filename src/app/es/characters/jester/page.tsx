import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { ENDINGS_CONFIRMED, ENDINGS_TOTAL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--jester)";

export const metadata: Metadata = {
  title: "Jester en The Freak Circus — Guía del personaje y estado de ruta | Español",
  description:
    "Jester es un personaje del Día 2 en The Freak Circus sin ruta jugable ni final confirmado. Consulta apariciones conocidas, estado verificado y reportes de la comunidad.",
  keywords: [
    "The Freak Circus Jester",
    "Jester personaje",
    "guía de Jester",
    "personajes de Freak Circus",
  ],
  openGraph: {
    title: "Jester en The Freak Circus — Guía del personaje y estado de ruta",
    description:
      "Jester es un personaje del Día 2 en The Freak Circus sin ruta jugable ni final confirmado. Consulta apariciones conocidas, estado verificado y reportes de la comunidad.",
    type: "article",
    url: "https://freak-circus.com/es/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/es/characters/jester" },
};

const faqData = [
  {
    question: "¿Quién es Jester en The Freak Circus?",
    answer:
      "Jester opera al margen de la narrativa — observando, comentando y soltando líneas cargadas de dobles sentidos que alimentan las teorías de la comunidad. A diferencia de otros personajes, Jester no tiene ruta confirmada y aparece en la periferia de las historias de los demás. Algunos miembros de la comunidad teorizan que Jester podría ser el orquestador central del circo, pero esto sigue sin confirmarse.",
  },
  {
    question: "¿Jester tiene ruta?",
    answer:
      "No existe ninguna ruta confirmada para Jester en la versión actual. Dataminers de la comunidad han encontrado archivos de diálogo de marcador etiquetados como 'JESTER_ROUTE', pero están vacíos. La desarrolladora ha listado a Jester como actualmente no romanceable, junto a Ticket Taker, El Doctor y Boss.",
  },
  {
    question: "¿Jester es lo mismo que Ticket Taker?",
    answer:
      "El debate continúa en la comunidad. Algunos teóricos creen que Jester y Ticket Taker son la misma entidad en formas distintas — señalando patrones de diálogo superpuestos y el hecho de que ambos aparecen al margen de las rutas de otros personajes. Otros sostienen que son entidades distintas con roles separados. No hay confirmación oficial en ninguno de los dos sentidos. Consulta el perfil completo de Ticket Taker para comparar.",
  },
  {
    question: "¿Qué ocurre con Jester en el Día 2?",
    answer:
      "Varias escenas del Día 2 presentan a Jester en un papel periférico pero notable. Los reportes de la comunidad describen a Jester apareciendo en los reflejos del Mirror Hall, corrupción de texto de la interfaz mientras Jester está en pantalla, y un espectáculo de marionetas en la tienda púrpura que revela elementos del pasado de Columbina. ⚠️ Estos detalles provienen de múltiples reportes de la comunidad y no han sido verificados de forma independiente con la versión actual del juego.",
  },
  {
    question: "¿Jester es un villano o antagonista?",
    answer:
      "La evidencia es insuficiente para clasificar a Jester como un antagonista directo. Aunque algunas fuentes de la comunidad describen a Jester como el 'líder' o el 'villano principal' del circo, estas afirmaciones provienen de wikis de terceros sin verificar que se contradicen en detalles fundamentales como el género y la apariencia. El diálogo de Jester sí contiene matices manipuladores, pero igual que el de todos los personajes de The Freak Circus. La etiqueta de 'antagonista' es una interpretación de la comunidad, no un hecho narrativo confirmado.",
  },
  {
    question: "¿Cómo es Jester físicamente?",
    answer:
      "No se ha publicado ninguna descripción visual confirmada oficialmente por la desarrolladora. Las fuentes de la comunidad ofrecen relatos contradictorios — algunos describen ojos púrpuras y cabello largo y oscuro; otros, una apariencia completamente distinta. El sprite dentro del juego muestra una figura enmascarada, pero los detalles más allá de eso no son fiables hasta verificarse con arte oficial del personaje o declaraciones de la desarrolladora.",
  },
  {
    question: "¿Cuál es la relación de Jester con otros personajes?",
    answer:
      "Las interacciones confirmadas de Jester son limitadas. Jester aparece de forma periférica en las escenas de otros personajes, ofreciendo comentarios en lugar de acción directa. Las teorías de la comunidad sugieren conexiones específicas con El Doctor (alineación estratégica), Harlequin (Harlequin podría temerle o deferirle) y Ticket Taker (posible identidad compartida). ⚠️ La mayoría de los detalles sobre relaciones son especulativos y provienen de 1-2 reportes de la comunidad.",
  },
  {
    question: "¿Jester rompe la cuarta pared?",
    answer:
      "Algunos jugadores interpretan el diálogo de Jester como consciencia meta — líneas como 'el que observa' y 'tú elegiste venir aquí' podrían referirse al jugador y no a la protagonista. Si esto constituye una verdadera ruptura de la cuarta pared o es simplemente el personaje de bromista de Jester hablando en acertijos es debatido y no verificado.",
  },
  {
    question: "¿Jester es consciente del bucle temporal?",
    answer:
      "Miembros de la comunidad han señalado que el diálogo de Jester incluye líneas como '¿otra vez?' y 'siempre empiezas aquí' que podrían sugerir consciencia de los ciclos repetidos. Sin embargo, si esto representa una consciencia real del bucle o forma parte del personaje de bromista de Jester no está verificado. A diferencia de Pierrot, Jester nunca afirma explícitamente recordar partidas anteriores.",
  },
  {
    question: "¿Cuándo se añadirá la ruta de Jester al juego?",
    answer:
      "No se ha anunciado ningún cronograma oficial. La página de estado del Día 3 lista la ruta de Jester como 'planeada' sin fecha objetivo. Los archivos de marcador sugieren que la desarrolladora ha comenzado trabajo preliminar, pero los árboles de diálogo vacíos indican que no está en desarrollo activo. Actualizaremos esta página cuando se publique información oficial.",
  },
  {
    question: "¿Qué simboliza la máscara de Jester?",
    answer:
      "Las máscaras son un símbolo recurrente en todo The Freak Circus, conectado con la teoría 'Masks Hide The Same Face' — la idea de que todos los personajes podrían ser fragmentos de la misma entidad. La máscara de Jester es la que más oculta de todas, lo que los teóricos interpretan como que esconde la identidad más importante o la que menos tiene que esconder. Consulta el análisis de símbolos del Archivo de Lore para el desglose completo.",
  },
  {
    question: "¿Cuántos finales tiene The Freak Circus?",
    answer: `The Freak Circus tiene ${ENDINGS_TOTAL} final documentado — ${ENDINGS_CONFIRMED} confirmado y ${ENDINGS_TOTAL - ENDINGS_CONFIRMED} sin verificar. Jester no tiene finales confirmados asociados a una ruta dedicada. Para la lista completa de finales, consulta el Archivo de Finales.`,
  },
];

/* ─── Avistamientos del Día 2 ─── */
const day2Sightings = [
  {
    scene: "Avistamientos reportados por la comunidad",
    detail:
      "Los jugadores han reportado encontrar a Jester en varias escenas del Día 2, incluyendo reflejos en el Mirror Hall y apariciones periféricas. Los detalles específicos de escenas y mecánicas siguen sin verificarse con la versión actual del juego.",
    confidence: "unverified",
  },
  {
    scene: "Presencia narrativa",
    detail:
      "Jester parece existir al margen de las tramas de otros personajes, ofreciendo comentarios en lugar de acción directa. Si esto constituye una ruta separada o es parte de la estructura narrativa general no está confirmado.",
    confidence: "unverified",
  },
];

/* ─── Conexiones entre personajes ─── */
const connections = [
  {
    name: "Ticket Taker",
    href: "/characters/ticket-taker",
    relation: "Conexión especulada",
    detail:
      "Miembros de la comunidad han especulado sobre una posible conexión entre Jester y Ticket Taker, ya que ambos aparecen al margen de las rutas de otros personajes. Si son la misma entidad, están relacionados o son completamente separados no está verificado.",
    confidence: "unverified",
  },
  {
    name: "El Doctor",
    href: "/characters/doctor",
    relation: "Interacción sin verificar",
    detail:
      "Algunos reportes de la comunidad sugieren que Jester y El Doctor podrían interactuar en contenido del Día 2. La naturaleza y el significado de cualquier conexión no están verificados.",
    confidence: "unverified",
  },
  {
    name: "Columbina",
    href: "/characters/columbina",
    relation: "Referencia de trasfondo",
    detail:
      "Jester podría referenciar o estar conectado al trasfondo de Columbina. Si esto constituye una conexión narrativa significativa o es incidental no está verificado.",
    confidence: "unverified",
  },
  {
    name: "Harlequin",
    href: "/characters/harlequin",
    relation: "Dinámica sin verificar",
    detail:
      "Miembros de la comunidad han especulado sobre la relación de Jester con Harlequin. Si hay miedo, deferencia, rivalidad o ninguna dinámica especial no está verificado.",
    confidence: "unverified",
  },
];

/* ─── Matriz de evidencia ─── */
const evidenceRows = [
  {
    fact: "Jester se introdujo como personaje interactuable nuevo en la actualización del Día 2",
    status: "VERIFICADO",
    statusCls:
      "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      'Devlog oficial "Almost there!" (nov 2025): la actualización del Día 2 presenta formalmente a Ticket Taker, Jester y El Doctor, con Jester listado como personaje interactuable nuevo. El Día 2 se publicó el 2025-12-03. Verificado el 2026-09-18.',
  },
  {
    fact: "Jester aparece en la escena del final malo «Missing» del Día 1",
    status: "RESPALDADO",
    statusCls: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      'El devlog indica que los jugadores pueden recordar a los tres «del final malo Missing» en el Día 1; el final Missing es anterior al Día 2 según dos guías independientes del Día 1. Verificado el 2026-09-18.',
  },
  {
    fact: "Jester no tiene ningún final confirmado ligado a una ruta dedicada",
    status: "VERIFICADO",
    statusCls:
      "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      'La sección "Current Features" de itch.io lista exactamente 1 final malo en v0.2 (el final «Missing» del Día 1) con 4 finales planeados; no hay ningún final de ruta de Jester implementado. Verificado el 2026-09-18.',
  },
  {
    fact: "Avistamientos del Día 2 reportados por la comunidad (reflejos en Mirror Hall, apariciones periféricas)",
    status: "COMUNIDAD",
    statusCls:
      "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail:
      "Múltiples reportes independientes de jugadores, pero no verificados con la versión actual del juego. Reportes de la comunidad.",
  },
  {
    fact: "Existen archivos de diálogo de marcador etiquetados como 'JESTER_ROUTE' en los datos del juego, pero están vacíos",
    status: "COMUNIDAD",
    statusCls:
      "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail:
      'Tal como se indica en este expediente, basado en datamining de la comunidad; la desarrolladora solo ha listado la ruta como "planeada" sin fecha objetivo. Reportes de la comunidad.',
  },
  {
    fact: "Jester podría ser el orquestador central del circo / consciente de los ciclos repetidos",
    status: "TEORÍA",
    statusCls:
      "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail:
      "Especulación interpretativa a partir de diálogos crípticos; no existe declaración oficial en ninguno de los dos sentidos.",
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: "https://freak-circus.com/es" },
        { "@type": "ListItem", position: 2, name: "Personajes", item: "https://freak-circus.com/es/characters" },
        { "@type": "ListItem", position: 3, name: "Jester", item: "https://freak-circus.com/es/characters/jester" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

function ConfidenceBadge({ level }: { level: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    verified: {
      label: "VERIFICADO",
      cls: "text-status-verified border-status-verified/30 bg-status-verified/8",
    },
    "multi-source": {
      label: "MULTIFUENTE",
      cls: "text-gold-accent border-gold-accent/30 bg-gold-accent/8",
    },
    unverified: {
      label: "SIN VERIFICAR",
      cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    },
    "single-source": {
      label: "FUENTE ÚNICA",
      cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    },
  };
  const info = map[level] || map["unverified"];
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border ${info.cls}`}>
      {info.label}
    </span>
  );
}

export default function EsJesterPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/jester-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="transition-all duration-1000 opacity-100 translate-y-0">
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                EXPEDIENTE 05
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                JESTER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                EL BROMISTA
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-unverified border border-status-unverified/30 bg-status-unverified/8">
                  ESTADO: DESCONOCIDO
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  RUTA: NO CONFIRMADA
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
              {[
                { label: "ROL", value: "Bromista" },
                { label: "PRESENCIA", value: "Periférica" },
                { label: "RUTA", value: "Sin confirmar" },
                { label: "CONSCIENCIA", value: "★★★★☆" },
              ].map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {i.label}
                  </div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ QUIÉN ES JESTER ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span
                  className="inline-block w-6 h-px"
                  style={{ background: accent }}
                />
                ANÁLISIS DEL SUJETO
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                ¿Quién es Jester?
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  RESPUESTA RÁPIDA
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Jester</strong> opera al margen
                  de la narrativa — observando, comentando y soltando líneas
                  cargadas de dobles sentidos que alimentan las teorías. A
                  diferencia de otros personajes, Jester no tiene ruta
                  confirmada y aparece en la periferia de las historias de los
                  demás.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester es la figura más enigmática de The Freak Circus. Mientras
                otros personajes tienen rutas y finales definidos, Jester existe
                en los márgenes — apareciendo brevemente en las escenas de otros
                personajes, soltando comentarios crípticos y desvaneciéndose
                antes de que la jugadora pueda interactuar plenamente. Algunos
                miembros de la comunidad teorizan que Jester podría ser el
                orquestador central del circo, pero esto sigue sin confirmarse.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/jester-hero-new.webp"
                  alt="Retrato de Jester"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    RETRATO DEL SUJETO
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ AVISTAMIENTOS DÍA 2 ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              INFORMES DE CAMPO
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Avistamientos del Día 2 y escenas conocidas
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Escenas con Jester en el Día 2 reportadas por la comunidad.
              Provienen de múltiples reportes independientes de jugadores, pero
              no han sido verificadas de forma independiente con la versión
              actual del juego.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {day2Sightings.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <ConfidenceBadge level={s.confidence} />
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ PERFIL DEL PERSONAJE ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              PERFIL DEL SUJETO
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Perfil del personaje
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  EVALUACIÓN DE LA COMUNIDAD
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      CONSCIENCIA DEL BUCLE
                    </div>
                    <p className="text-faint-paper text-sm">
                      Miembros de la comunidad reportan que Jester podría mostrar
                      consciencia de los ciclos repetidos, pero esto no está
                      verificado.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      NIVEL DE AMENAZA
                    </div>
                    <p className="text-faint-paper text-sm">
                      El nivel de amenaza de Jester no está claro — algunos lo
                      consideran inofensivo; otros, potencialmente peligroso.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      CONSCIENCIA DE LA CUARTA PARED
                    </div>
                    <p className="text-faint-paper text-sm">
                      Algunos jugadores interpretan el diálogo de Jester como
                      consciencia meta, pero sigue siendo especulación sin
                      verificar.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  DATOS DE CLASIFICACIÓN
                </div>
                <div className="space-y-4">
                  {[
                    { l: "DESIGNACIÓN", v: "Jester" },
                    { l: "CLASIFICACIÓN", v: "Desconocida" },
                    { l: "ROL", v: "Bromista / Observador" },
                    { l: "ESTADO DE RUTA", v: "Sin confirmar" },
                    { l: "ASOCIACIONES CONOCIDAS", v: "Todos los personajes (periferia)" },
                  ].map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CONEXIONES ENTRE PERSONAJES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              MAPA DE RED
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Conexiones entre personajes
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Relaciones conocidas y teorizadas entre Jester y otros personajes.
              Los niveles de confianza reflejan cuántas fuentes independientes
              corroboran la conexión.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {connections.map((c) => (
                <Link
                  key={c.name}
                  href={c.href}
                  className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                      {c.name}
                    </div>
                    <ConfidenceBadge level={c.confidence} />
                  </div>
                  <div className="font-label text-[0.55rem] text-faint-paper">
                    {c.relation}
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {c.detail}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    VER PERFIL →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ MATRIZ DE EVIDENCIA ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              MATRIZ DE EVIDENCIA
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              ¿Qué sabemos realmente?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                HECHO / ESTADO — PULSA UNA FILA PARA VER POR QUÉ
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${r.statusCls}`}
                        >
                          {r.status}
                        </span>
                        <span className="text-faint-paper text-xs group-open:hidden">
                          +
                        </span>
                        <span
                          className="text-faint-paper text-xs hidden group-open:inline"
                          style={{ color: accent }}
                        >
                          −
                        </span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ TEORÍAS RELACIONADAS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              CONEXIONES DE TEORÍAS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Teorías relacionadas
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Teorías de la comunidad que referencian o dependen del
              comportamiento y la presencia de Jester. Las teorías se mantienen
              en la página de teorías en inglés.
            </p>
            <div className="grid md:grid-cols-3 gap-4" />
          </div>
        </section>

        {/* ═══ TODOS LOS FINALES ═══ */}
        <section className="bg-archive-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              ESTADO DE FINALES
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              Todos los finales
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  SIN FINALES CONFIRMADOS
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester no tiene finales confirmados asociados a una ruta
                dedicada. Existen archivos de diálogo de marcador etiquetados
                como &apos;JESTER_ROUTE&apos; en los datos del juego, pero están
                vacíos. La desarrolladora ha listado la ruta de Jester como
                &quot;planeada&quot; sin fecha objetivo.
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circus tiene {ENDINGS_TOTAL} final documentado en
                total ({ENDINGS_CONFIRMED} confirmado). Consulta el{" "}
                <Link
                  href="/es/endings"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Archivo de Finales
                </Link>{" "}
                para la lista completa.
              </p>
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
              {[
                { l: "Todos los personajes", h: "/characters" },
                { l: "Ticket Taker", h: "/ticket-taker" },
                { l: "Todas las teorías", h: "/es/theories" },
                { l: "Archivo de Finales", h: "/es/endings" },
                { l: "Archivo de Lore", h: "/es/lore" },
                { l: "Guías", h: "/es/walkthroughs" },
              ].map((lnk) => (
                <Link
                  key={lnk.h}
                  href={lnk.h}
                  className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
                >
                  {lnk.l}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ QUÉ PUEDO HACER DESDE AQUÍ ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ¿QUÉ PUEDO HACER DESDE AQUÍ?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Continúa tu investigación
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  label: "Ver información de ruta",
                  href: "/walkthroughs/day-2",
                  note: "Contenido del Día 2 donde Jester se introdujo como interactuable",
                },
                {
                  label: "Ver estado de finales",
                  href: "/guides/endings",
                  note: "Finales confirmados vs planeados en todo el juego",
                },
                {
                  label: "Guía del Día 1",
                  href: "/walkthroughs/day-1",
                  note: "El contexto del final malo «Missing» donde Jester apareció por primera vez",
                },
                {
                  label: "Enviar evidencia",
                  href: "/es/contribute",
                  note: "Ayúdanos a verificar afirmaciones sobre este personaje",
                },
              ].map((l) => (
                <Link key={l.href + l.label} href={l.href} className="group block">
                  <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                        {l.label}
                      </span>
                      <span className="text-circus-red text-sm">→</span>
                    </div>
                    {l.note && (
                      <p className="text-faint-paper text-xs mt-2 leading-relaxed">
                        {l.note}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              PREGUNTAS FRECUENTES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Preguntas y respuestas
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
          </div>
        </section>
      </article>

      {/* ═══ PIE DE PÁGINA ES ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← VOLVER (ES)
            </Link>
            <Link href="/characters/jester" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="es" />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }}
      />
    </main>
  );
}
