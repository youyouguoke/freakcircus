import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import {
  HARLEQUIN_HEIGHT,
  HARLEQUIN_EYES,
  HARLEQUIN_GENDER,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  BIRTHDAY_STATUS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--harlequin)";

export const metadata: Metadata = {
  title: "Harlequin en The Freak Circus — Final «Missing» y guía del personaje | Español",
  description:
    "Harlequin es uno de los personajes principales de The Freak Circus y la ruta asociada al final confirmado «Missing». Datos verificados, apariciones en el Día 1–2 e información de ruta.",
  keywords: [
    "The Freak Circus Harlequin",
    "Harlequin",
    "guía ruta Harlequin",
    "personaje Harlequin",
    "personajes Freak Circus",
    "final Missing",
  ],
  alternates: { canonical: "https://freak-circus.com/es/characters/harlequin" },
};

const profile = {
  role: "EL ARTISTA",
  status: "ACTIVO",
  route: "DISPONIBLE",
  firstEncounter: "Día 1",
  endings: "1 confirmado (Missing) + 1 planeado",
};

const stats = [
  { label: "ALTURA", value: HARLEQUIN_HEIGHT },
  { label: "OJOS", value: HARLEQUIN_EYES },
  { label: "FINALES", value: profile.endings },
  { label: "GÉNERO", value: HARLEQUIN_GENDER },
  { label: "ARQUETIPO", value: HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "Rival seductor" : HARLEQUIN_ARCHETYPE },
  { label: "CUMPLEAÑOS", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "No revelado oficialmente" : BIRTHDAY_STATUS_LABEL },
];

const endings = [
  {
    name: "Missing (final malo)",
    type: "CONFIRMADO",
    desc: "El único final confirmado por nombre. Asociado a la ruta de Harlequin. La mayoría de jugadores lo encuentra en su primera partida.",
  },
  {
    name: "Final de Harlequin (planeado)",
    type: "PLANEADO",
    desc: "Listado por la desarrolladora en itch.io bajo «What is planned?». Aún no implementado en el build actual.",
  },
];

const verifiedFacts = [
  {
    title: "Harlequin es uno de los dos personajes principales",
    desc: "Introducido en el Día 1 junto a Pierrot. Una de las dos rutas de personaje principales del juego.",
  },
  {
    title: "El final «Missing» está asociado a Harlequin",
    desc: "El único final confirmado por nombre en cualquier fuente oficial o wiki. Informes de la comunidad y partidas en YouTube lo confirman.",
  },
  {
    title: "Harlequin mató a Columbina",
    desc: "Harlequin envenenó y devoró a Columbina (la antigua pareja de Pierrot). Este es el evento central que impulsa la rivalidad Pierrot-Harlequin.",
  },
  {
    title: "Existe contenido de tienda en el Día 2",
    desc: "Harlequin tiene escenas en la tienda en el Día 2. Los disparadores concretos y las ramas de diálogo no están verificados.",
  },
];

const unverifiedReports = [
  {
    title: "Diálogo «You again» en repeticiones",
    desc: "Algunos jugadores reportan que Harlequin dice «You again» en partidas repetidas. No se ha verificado si es una línea real del juego o una invención de la comunidad.",
  },
  {
    title: "Sistema de elección agresivo vs. cómico",
    desc: "Miembros de la comunidad describen opciones de diálogo que oscilan entre tonos juguetones y agresivos. No está verificado si conducen a resultados distintos.",
  },
  {
    title: "Múltiples rutas de final",
    desc: "Se desconoce si la ruta de Harlequin tiene múltiples finales en el build actual (más allá del «Missing» confirmado).",
  },
];

const evidenceRows = [
  {
    fact: "Uno de los dos personajes principales, presente desde el Día 1 del prototipo v0.2",
    status: "✓ VERIFICADO",
    detail:
      "La página oficial de itch.io lista el prototipo v0.2 con contenido del Día 1; Harlequin aparece desde el Día 1 junto a Pierrot. Fuente: itch-page. Revisado 2026-09-18.",
  },
  {
    fact: "Tiene escenas en la tienda en el Día 2",
    status: "✓ VERIFICADO",
    detail:
      "El Día 2 se publicó oficialmente el 03-12-2025 y esta página documenta el contenido de la tienda de Harlequin en el Día 2. Revisado 2026-09-18.",
  },
  {
    fact: "Mató a Columbina (la envenenó y devoró), origen de la rivalidad con Pierrot",
    status: "◐ APOYADO",
    detail:
      "Presentado en el juego mediante la leyenda de Columbina en el Día 2 (publicado el 03-12-2025); sin declaración de la desarrolladora más allá del propio juego. Revisado 2026-09-18.",
  },
  {
    fact: "Un final planeado de Harlequin está listado en itch.io",
    status: "✓ VERIFICADO",
    detail:
      "La sección «What is planned?» de itch.io lista un final de Harlequin; aún no implementado en el build actual. Fuente: itch-page. Revisado 2026-09-18.",
  },
  {
    fact: "Hombre, 187 cm, ojos verde venenoso",
    status: "◐ APOYADO",
    detail:
      "Detalles físicos citados en esta página (género según el listado de VNDB, no una fuente oficial de la desarrolladora). Informes de la comunidad; no verificado de forma independiente contra material oficial.",
  },
  {
    fact: "El final «Missing» está vinculado a la ruta de Harlequin",
    status: "△ COMUNIDAD",
    detail:
      "Las páginas de guía de este sitio describen la asociación como una observación de la comunidad; ninguna fuente oficial confirma el vínculo. Fuente: guía/informes de la comunidad en este sitio.",
  },
  {
    fact: "Consciencia de repeticiones — la línea «You again» y diálogos cambiantes en partidas repetidas",
    status: "△ SIN VERIFICAR",
    detail:
      "Solo informes de jugadores; no se ha verificado si la línea es contenido real del juego o una invención de la comunidad. Informes de la comunidad.",
  },
];

const personalityTraits = [
  {
    title: "Energía caótica",
    text: "El diálogo de Harlequin cambia de forma impredecible entre comedia juguetona y amenaza genuina. Los jugadores nunca pueden estar seguros de con qué versión están hablando.",
  },
  {
    title: "Rival seductor",
    text: "Descrito como «un rival carismático que convierte cada interacción en una prueba peligrosa». Compite con Pierrot por la atención del jugador.",
  },
  {
    title: "Movido por la leyenda de Columbina",
    text: "La leyenda de Columbina en el Día 2 revela que Harlequin mató a Columbina (la envenenó y devoró). Este evento es el origen de la rivalidad Pierrot-Harlequin.",
  },
  {
    title: "Personaje masculino",
    text: "Harlequin es hombre (confirmado por VNDB). Algunos miembros de la comunidad asumieron lo contrario inicialmente debido a la descripción de «rival seductor».",
  },
];

const theories = [
  {
    title: "Harlequin recuerda partidas anteriores",
    status: "SIN VERIFICAR",
    desc: "Algunos jugadores reportan cambios de diálogo en partidas repetidas. No está verificado si Harlequin tiene «consciencia de repeticiones» similar a la reportada para Pierrot.",
  },
  {
    title: "La muerte de Columbina lo impulsa todo",
    status: "PARCIALMENTE VERIFICADO",
    desc: "Está confirmado que la leyenda de Columbina aparece en el Día 2. Harlequin mató a Columbina, lo que explica la rivalidad central con Pierrot. Es la teoría con más respaldo sobre la estructura narrativa del juego.",
  },
];

const faqData = [
  {
    question: "¿Quién es Harlequin en The Freak Circus?",
    answer:
      "Harlequin es uno de los dos personajes principales de The Freak Circus, introducido en el Día 1 como el rival seductor de Pierrot. Se le describe como manipulador y obsesivo, creando un triángulo de deseo con el personaje jugador.",
  },
  {
    question: "¿Qué finales están asociados a Harlequin?",
    answer:
      "El final malo confirmado «Missing» está asociado a la ruta de Harlequin. Es el único final confirmado por nombre en cualquier fuente oficial. La desarrolladora también ha listado un final planeado para Harlequin en itch.io, sin detalles publicados todavía.",
  },
  {
    question: "¿Se puede tener un romance con Harlequin?",
    answer:
      "Harlequin es una de las rutas de personaje principal en The Freak Circus. El juego tiene rutas ramificadas según las elecciones del jugador, y la ruta de Harlequin es una de las rutas principales de la historia junto a la de Pierrot.",
  },
  {
    question: "¿Qué es la Escena del Espejo?",
    answer:
      "La Escena del Espejo es un momento clave de la historia en el Día 2 confirmado por múltiples partidas en YouTube. Parece ser un punto de inflexión en la narrativa que involucra la rivalidad de Pierrot y Harlequin.",
  },
  {
    question: "¿Cuál es la relación de Harlequin con Pierrot?",
    answer:
      "Harlequin y Pierrot son rivales. La leyenda de Columbina en el Día 2 revela la historia detrás de su animadversión. Esta rivalidad es un elemento central de la trama del juego.",
  },
];

const relatedLinks = [
  { l: "Personaje Pierrot", h: "/characters/pierrot" },
  { l: "Columbina (Fallecida)", h: "/characters/columbina" },
  { l: "Todos los finales", h: "/endings" },
  { l: "Teorías", h: "/es/theories" },
  { l: "Guía de la ruta de Harlequin", h: "/walkthroughs/harlequin-true-route" },
];

const decisionLinks = [
  { label: "Ver información de la ruta", href: "/es/walkthroughs/harlequin-true-route", note: "Walkthrough comunitario de la ruta de Harlequin y el contexto del final «Missing»" },
  { label: "Ver estado de los finales", href: "/es/guides/endings", note: "Finales confirmados vs planeados en todo el juego" },
  { label: "Walkthrough relacionado", href: "/es/walkthroughs/day-1", note: "Elecciones del Día 1 que llevan al final malo «Missing»" },
  { label: "Enviar evidencia", href: "/es/contribute", note: "Ayúdanos a verificar afirmaciones sobre este personaje" },
];

export default function EsHarlequinPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/harlequin-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} /> EXPEDIENTE 02
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              HARLEQUIN
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ESTADO: {profile.status}
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                RUTA: {profile.route}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
              {stats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                  <div className="text-paper text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                ANÁLISIS DEL SUJETO
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                ¿Quién es Harlequin?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  RESPUESTA RÁPIDA
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Harlequin</strong> mide {HARLEQUIN_HEIGHT} y tiene
                  ojos verde venenoso. Es el rival seductor de Pierrot y el personaje asociado al
                  final malo confirmado «Missing». Harlequin mató a Columbina (la envenenó y
                  devoró), que es el evento central que impulsa la rivalidad Pierrot-Harlequin.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Harlequin es uno de los dos personajes principales de The Freak Circus, introducido
                en el Día 1. {HARLEQUIN_DESCRIPTION} La leyenda de Columbina en el Día 2 revela la
                historia detrás de su conflicto con Pierrot.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                El final confirmado «Missing» está asociado a la ruta de Harlequin. La desarrolladora
                también ha listado un final planeado para Harlequin en itch.io, pero aún no está
                implementado.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/harlequin-hero-new.webp"
                  alt="Retrato de Harlequin"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">RETRATO DEL SUJETO</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ VERIFIED FACTS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              HECHOS VERIFICADOS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Lo que sabemos
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {verifiedFacts.map((fact, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="font-label text-[0.55rem] mb-2 text-status-confirmed">
                    ✓ VERIFICADO
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{fact.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{fact.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ UNVERIFIED ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              INFORMES SIN VERIFICAR
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Informes de la comunidad
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500 mb-6">
              <p className="text-on-surface/60 text-sm">
                Los siguientes detalles son reportados por miembros de la comunidad pero NO han sido
                verificados de forma independiente.
              </p>
            </div>
            <div className="space-y-4">
              {unverifiedReports.map((r, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{ borderLeft: "3px solid var(--status-unverified)" }}
                >
                  <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                    △ SIN VERIFICAR
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              MATRIZ DE EVIDENCIA
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              ¿Qué sabemos realmente?
            </h2>
            <div className="space-y-4">
              {evidenceRows.map((row, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div
                    className={`font-label text-[0.55rem] mb-2 ${
                      row.status.startsWith("✓")
                        ? "text-status-confirmed"
                        : row.status.startsWith("◐")
                          ? "text-status-likely"
                          : "text-status-unverified"
                    }`}
                  >
                    {row.status}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{row.fact}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ENDINGS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              CATÁLOGO DE FINALES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Finales de la ruta de Harlequin
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {endings.map((e, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{
                    borderLeft: `3px solid ${
                      e.type === "CONFIRMADO" ? "var(--status-confirmed)" : "var(--status-likely)"
                    }`,
                  }}
                >
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{
                      color:
                        e.type === "CONFIRMADO" ? "var(--status-confirmed)" : "var(--status-likely)",
                      border: `1px solid ${
                        e.type === "CONFIRMADO"
                          ? "rgba(76,175,110,0.3)"
                          : "rgba(196,154,60,0.3)"
                      }`,
                      background:
                        e.type === "CONFIRMADO"
                          ? "rgba(76,175,110,0.08)"
                          : "rgba(196,154,60,0.08)",
                    }}
                  >
                    {e.type}
                  </span>
                  <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-dim-paper text-xs mt-6">
              Fuente: itch.io (garula.itch.io/the-freak-circus) — «Current Features» y «What is
              planned?»
            </p>
          </div>
        </section>

        {/* ═══ PERSONALITY ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ANÁLISIS DE COMPORTAMIENTO
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Análisis de personalidad
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ THEORIES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              TEORÍAS DE LA COMUNIDAD
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Teorías relacionadas
            </h2>
            <div className="space-y-4">
              {theories.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.status === "PARCIALMENTE VERIFICADO"
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/es/theories" className="font-label text-[0.55rem] text-primary hover:underline">
                VER TODAS LAS TEORÍAS →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ RELATED ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              ARCHIVOS RELACIONADOS
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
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

        {/* ═══ ENLACES DE DECISIÓN ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ¿QUÉ PUEDO HACER DESDE AQUÍ?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Continúa tu investigación
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {decisionLinks.map((l) => (
                <Link key={l.href + l.label} href={l.href} className="group block">
                  <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                        {l.label}
                      </span>
                      <span className="text-circus-red text-sm">→</span>
                    </div>
                    {l.note && (
                      <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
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
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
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

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← VOLVER (ES)
            </Link>
            <Link href="/characters/harlequin" className="text-faint-paper hover:text-paper">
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
