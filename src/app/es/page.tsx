import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_LEGEND, ES_FOOTER_NOTE } from "@/i18n/es";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_EYES,
  HARLEQUIN_HEIGHT,
  ITCH_IO_URL,
  PIERROT_EYES,
  PIERROT_HEIGHT,
  PLANNED_ENDINGS_LIST,
  PLAYTIME_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus en Español — Guía, Personajes y Descarga",
  description:
    "Guía en español de The Freak Circus (juego, no película): qué es, dónde descargarlo en Windows, macOS, Linux y Android, personajes, finales y el estado real del Día 3. Hecha por fans con fuentes oficiales.",
  keywords: [
    "The Freak Circus español",
    "The Freak Circus guía",
    "The Freak Circus descargar",
    "The Freak Circus Día 3",
    "visual novel terror",
    "Pierrot",
    "Harlequin",
  ],
  openGraph: {
    title: "The Freak Circus en Español — Guía, Personajes y Descarga",
    description:
      "Guía en español de The Freak Circus: descarga oficial, personajes, finales y estado del Día 3. Hecha por fans con fuentes oficiales.",
    type: "website",
    url: "https://freak-circus.com/es",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — Guía en Español" }],
  },
  alternates: { canonical: "https://freak-circus.com/es" },
};

const taskCards = [
  {
    title: "DESCARGAR Y JUGAR",
    desc: "Windows, macOS, Linux y Android (APK oficial). Solo desde itch.io — sin mirrors de terceros.",
    href: "/es/download/",
    cta: "Ir a la descarga",
  },
  {
    title: "GUÍAS DE JUEGO",
    desc: "Walkthroughs del Día 1 y el Día 2, finales y cómo funciona el guardado de partida.",
    href: "/es/guides/",
    cta: "Ver guías",
  },
  {
    title: "PERSONAJES",
    desc: "Pierrot, Harlequin, El Doctor, Jester, Ticket Taker y Columbina — lo confirmado y lo que solo es teoría.",
    href: "/es/characters/",
    cta: "Ver personajes",
  },
  {
    title: "DÍA 3",
    desc: "¿Cuándo sale? Estado real del desarrollo, con las actualizaciones oficiales — sin rumores.",
    href: "/es/day-3/",
    cta: "Estado del Día 3",
  },
];

const faqs = [
  {
    q: "¿The Freak Circus es una película?",
    a: "No. Es un videojuego: una visual novel de terror psicológico para mayores de 18 años, desarrollada por Neko Bueno. Si buscas «la película de The Freak Circus», lo que quieres es el juego oficial en itch.io.",
  },
  {
    q: "¿Dónde se descarga?",
    a: `Únicamente desde la página oficial de itch.io (${ITCH_IO_URL}). Cualquier otro sitio que ofrezca APKs o instaladores es un mirror no oficial — puede contener versiones viejas o modificadas.`,
  },
  {
    q: "¿Cuándo sale el Día 3?",
    a: "No hay fecha oficial. En un AMA del 28 de agosto de 2026 la desarrolladora dijo que espera publicar la actualización «en algún momento de este año», pero lo presentó como una aspiración, no un compromiso. La actualización semanal del blog oficial (18 de septiembre de 2026) reporta que una ruta ya es casi completamente funcional.",
  },
];

export default function EsLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            GUÍA NO OFICIAL · HECHA POR FANS · FUENTE OFICIAL: ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">GUÍA EN ESPAÑOL</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus es una visual novel de terror psicológico para mayores de 18 años, desarrollada por{" "}
            <strong className="text-paper">Neko Bueno</strong>. No es una película ni una serie: es un juego que se
            obtiene desde itch.io. La versión actual es <strong className="text-paper">{CURRENT_VERSION}</strong> e
            incluye el Día 1 y el Día 2. El Día 3 todavía no ha sido publicado.
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ DÍA 1 + DÍA 2", `◐ ≈${PLAYTIME_VALUE} (comunidad)`, "18+ · GRATUITO"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/es/download/" className="btn-archive btn-archive--filled">
              DESCARGAR EL JUEGO
            </Link>
            <Link href="/es/guides/" className="btn-archive btn-archive--ghost">
              VER GUÍAS
            </Link>
          </div>
        </div>
      </section>

      {/* Spoiler-free guide */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-dark-border p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="font-label text-circus-red mb-4 text-[0.6rem] tracking-widest">
                BRIEFING PARA JUGADORES NUEVOS
              </p>
              <h2 className="font-archive text-2xl md:text-3xl text-paper mb-4">Empieza aquí sin spoilers</h2>
              <p className="text-faint-paper text-sm mb-6 leading-relaxed">
                ¿Nuevo en The Freak Circus? Esta guía de inicio rápido explica qué es el juego, qué ruta jugar
                primero, cuánto dura y qué esperar — sin revelar detalles de la historia ni condiciones de los
                finales.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/es/characters/pierrot" className="btn-archive btn-archive--filled">
                  EMPIEZA CON PIERROT
                </Link>
                <Link href="/es/characters/" className="btn-archive btn-archive--ghost">
                  CONOCE AL ELENCO
                </Link>
              </div>
              <p className="text-dim-paper text-xs mt-4">
                Nota: el resto de este archivo contiene spoilers completos. Completa al menos una ruta antes de
                seguir explorando.
              </p>
            </div>
            <div className="md:w-56 shrink-0">
              <div className="space-y-2.5">
                {[
                  "¿Qué tipo de juego es?",
                  "¿Qué ruta primero?",
                  "¿Cuánto dura una partida?",
                  "¿Es gratuito?",
                  "Qué esperar (sin spoilers)",
                ].map((q) => (
                  <div key={q} className="flex items-center gap-2.5">
                    <span className="text-circus-red text-xs">▸</span>
                    <span className="text-faint-paper text-sm">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Task cards */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">¿QUÉ NECESITAS?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest updates */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-3xl md:text-4xl text-paper mb-8 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          Últimas actualizaciones
        </h2>
        <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
          <a
            href="https://garula.itch.io/the-freak-circus/devlog/1585532/official-merch-plush-and-partnership"
            target="_blank"
            rel="noopener noreferrer"
            className="block border border-dark-border p-6 hover:border-circus-red/50 transition-colors"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[0.65rem] text-dim-paper">Sep 2026</span>
              <span className="font-label text-[0.6rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                MERCH
              </span>
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">Merch oficial — peluche de Pierrot y colaboración</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              Garula anunció merchandising oficial de The Freak Circus, incluido un peluche de Pierrot por tiempo
              limitado. Disponible desde la página de itch.io.{" "}
              <span className="text-dim-paper text-xs">✓ Fuente: devlog oficial de itch.io</span>
            </p>
          </a>
          <Link
            href="/es/endings/"
            className="block border border-dark-border p-6 hover:border-circus-red/50 transition-colors"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[0.65rem] text-dim-paper">Ago 2026</span>
              <span className="font-label text-[0.6rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                ACTUALIZACIÓN
              </span>
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">Verificación de contenido completada en todo el sitio</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              Las páginas de personajes, teorías, lore y finales se han contrastado con los datos oficiales de
              itch.io. Se eliminó el contenido inventado. Todas las páginas usan ahora información verificada y
              coherente.
            </p>
          </Link>
        </div>
      </section>

      {/* Popular pages */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-3xl md:text-4xl text-paper mb-8 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          Páginas populares
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              num: "01",
              title: "Guía de personaje: Pierrot",
              desc: "Análisis completo de Pierrot — el payaso melancólico y una de las dos rutas principales.",
              href: "/es/characters/pierrot/",
              tag: "PERSONAJE",
            },
            {
              num: "02",
              title: "Guía de personaje: Harlequin",
              desc: "El rival seductor de Pierrot. En su ruta está el final malo confirmado «Missing».",
              href: "/es/characters/harlequin/",
              tag: "PERSONAJE",
            },
            {
              num: "03",
              title: "Guía del final «Missing»",
              desc: "El único final confirmado en la versión actual. Condiciones de activación y detalles de la historia.",
              href: "/es/endings/",
              tag: "FINAL",
            },
            {
              num: "04",
              title: "Walkthrough del Día 1",
              desc: "Guía de la comunidad para el Día 1 — presentaciones, la escena de la cafetería y los primeros encuentros.",
              href: "/es/walkthroughs/day-1/",
              tag: "WALKTHROUGH",
            },
            {
              num: "05",
              title: "Columbina — personaje de lore fallecido",
              desc: "No jugable. Asesinada por Harlequin. Su historia se cuenta a través de la leyenda de Columbina en el Día 2.",
              href: "/es/characters/columbina/",
              tag: "LORE",
            },
            {
              num: "06",
              title: "Teorías de la comunidad",
              desc: "Análisis de los fans sobre diálogos que recuerdan partidas anteriores, teorías de bucle y motivaciones. La mayoría siguen sin verificar.",
              href: "/es/theories/",
              tag: "TEORÍAS",
            },
          ].map((page) => (
            <Link
              key={page.num}
              href={page.href}
              className="group border border-dark-border bg-void-black p-5 hover:border-circus-red/60 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[0.65rem] text-dim-paper">{page.num}</span>
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                  {page.tag}
                </span>
              </div>
              <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors mb-2">
                {page.title}
              </h3>
              <p className="text-faint-paper text-xs leading-relaxed line-clamp-2">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Endings hub */}
      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            CATÁLOGO DE FINALES
          </p>
          <h2 className="font-archive text-3xl md:text-4xl text-paper mb-3">Finales</h2>
          <p className="text-faint-paper text-sm max-w-lg mb-8">
            {ENDINGS_CONFIRMED} final confirmado. {ENDINGS_PLANNED} finales planeados listados por la desarrolladora
            (aún no implementados).
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/es/endings/" className="group block">
              <div className="border border-dark-border bg-void-black p-6 h-full transition-colors group-hover:border-circus-red/40">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-label text-[0.55rem] px-2 py-0.5 border border-blood-red/30 text-blood-red">
                    FINAL MALO
                  </span>
                  <span className="ml-auto font-label text-[0.5rem] px-1.5 py-0.5 border border-status-confirmed/30 text-status-confirmed">
                    ✓ VERIFICADO
                  </span>
                </div>
                <h3 className="font-archive text-lg text-paper mb-3 group-hover:text-circus-red transition-colors">
                  Missing
                </h3>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">
                  El único final confirmado en la versión actual. El personaje jugador desaparece y nunca se le
                  encuentra. Asociado a la ruta de Harlequin (Día 1).
                </p>
                <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                  SABER MÁS <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>
            <div className="border border-dark-border bg-void-black p-6">
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 inline-block mb-4">
                PLANEADO — NO ESTÁ EN EL JUEGO
              </div>
              <ul className="space-y-2">
                {PLANNED_ENDINGS_LIST.map((name) => (
                  <li key={name} className="text-faint-paper text-sm flex items-center gap-2">
                    <span className="text-amber-400">📋</span> {name}
                  </li>
                ))}
              </ul>
              <p className="text-dim-paper text-xs mt-4">✓ Fuente: itch.io «What is planned?»</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/es/endings/" className="btn-archive">
              VER DETALLES DE LOS FINALES
            </Link>
          </div>
        </div>
      </section>

      {/* Main characters */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          EXPEDIENTES DE SUJETOS
        </p>
        <h2 className="font-archive text-3xl md:text-4xl text-paper mb-3">Conoce al elenco</h2>
        <p className="text-faint-paper text-sm max-w-lg mb-8">
          Los {CHARACTERS_COUNT} personajes principales de The Freak Circus. Columbina es un personaje de lore
          fallecido, no jugable.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              name: "Pierrot",
              role: "EL PAYASO",
              caseFile: "01",
              image: "/Pierrot.jpg",
              status: "ACTIVO",
              desc: `${PIERROT_HEIGHT}, ojos ${PIERROT_EYES.toLowerCase()}. Yandere silencioso y posesivo. Suele ser la primera ruta de los jugadores. Tiene un final planeado que aún no está implementado.`,
              href: "/es/characters/pierrot/",
            },
            {
              name: "Harlequin",
              role: "EL ARTISTA",
              caseFile: "02",
              image: "/Harlequin.jpg",
              status: "ACTIVO",
              desc: `${HARLEQUIN_HEIGHT}, ojos ${HARLEQUIN_EYES.toLowerCase()}. El rival seductor de Pierrot. Asesinó a Columbina. En su ruta está el final malo confirmado «Missing».`,
              href: "/es/characters/harlequin/",
            },
            {
              name: "The Doctor",
              role: "EL MÉDICO",
              caseFile: "03",
              image: "/Doctor.jpg",
              status: "ACTIVO",
              desc: "Personaje del Día 2. Médico del circo con archivos médicos. Si tiene ruta propia o finales dedicados no está verificado.",
              href: "/es/characters/doctor/",
            },
            {
              name: "Jester",
              role: "EL BUFÓN",
              caseFile: "04",
              image: "/Jester2.png",
              status: "DESCONOCIDO",
              desc: "Personaje del Día 2. Actúa al margen de la narrativa — observando, comentando y soltando frases con doble sentido.",
              href: "/es/characters/jester/",
            },
            {
              name: "Ticket Taker",
              role: "EL GUARDIÁN",
              caseFile: "05",
              image: "/tickettaker.jpg",
              status: "ACTIVO",
              desc: "El primer personaje que encuentras en el Día 1. El centinela enigmático en el umbral del circo.",
              href: "/es/characters/ticket-taker/",
            },
          ].map((char) => (
            <Link key={char.name} href={char.href} className="group block">
              <div className="border border-dark-border bg-void-black p-6 h-full transition-colors group-hover:border-circus-red/40">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-label text-[0.55rem] text-faint-paper">EXPEDIENTE {char.caseFile}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5"
                    style={
                      char.status === "ACTIVO"
                        ? { color: "var(--status-confirmed)", border: "1px solid rgba(76,175,110,0.3)" }
                        : { color: "var(--status-unverified)", border: "1px solid rgba(138,128,120,0.3)" }
                    }
                  >
                    {char.status}
                  </span>
                </div>
                <div className="relative mb-4 overflow-hidden">
                  <img src={char.image} alt={char.name} className="w-full h-48 object-cover img-cinematic" />
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent" />
                </div>
                <h3 className="font-archive text-xl text-paper mb-0.5 group-hover:text-circus-red transition-colors">
                  {char.name}
                </h3>
                <p className="font-label text-[0.6rem] text-faint-paper mb-3">{char.role}</p>
                <p className="text-faint-paper text-xs leading-relaxed mb-4 line-clamp-3">{char.desc}</p>
                <div className="font-label text-[0.6rem] text-circus-red flex items-center gap-2">
                  VER EXPEDIENTE
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Character relationships */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-3xl md:text-4xl text-paper mb-4">Relaciones entre personajes</h2>
        <p className="text-faint-paper text-sm mb-8">Conexiones verificadas de la historia del juego.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/es/characters/" className="group block">
            <div className="border border-dark-border bg-void-black p-6 transition-colors group-hover:border-circus-red/60">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm text-paper">Pierrot</span>
                <span className="text-faint-paper">↔️</span>
                <span className="text-sm text-paper">Harlequin</span>
                <span className="ml-auto font-label text-[0.55rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                  RIVALES
                </span>
              </div>
              <p className="text-faint-paper text-sm mb-2 leading-relaxed">
                La leyenda de Columbina revela el origen de su rivalidad: Harlequin mató a Columbina, la antigua
                pareja de Pierrot. Este es el conflicto central de la historia.
              </p>
              <span className="text-[0.65rem] text-status-confirmed">
                ✓ Leyenda de Columbina del Día 2 (verificado)
              </span>
            </div>
          </Link>
        </div>
        <p className="text-dim-paper text-xs mt-6">
          Otras relaciones entre personajes (The Doctor, Jester, Ticket Taker) no se han verificado de forma
          independiente y no se listan aquí.
        </p>
      </section>

      {/* Current status */}
      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">ESTADO ACTUAL DEL JUEGO</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">VERSIÓN</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ Fuente oficial: itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">DÍAS DISPONIBLES</p>
              <p className="font-archive text-2xl">Día 1 y Día 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ Confirmado (el Día 2 salió el 3 de diciembre de 2025)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">DURACIÓN</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ Reportado por la comunidad (Día 1 + Día 2)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">FINALES</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} confirmado · {ENDINGS_PLANNED} planeados
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ «Missing» existe en el juego; los {ENDINGS_PLANNED} restantes aún no están implementados
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">DÍA 3</span>
              Sin fecha oficial. AMA del 28-08-2026: la desarrolladora espera publicar la actualización «en algún
              momento de este año» (aspiración, no compromiso). Actualización semanal del 18-09-2026: una ruta casi
              completamente funcional. No existe build público ni beta abierta.
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ El juego cuenta con traducción al español hecha por fans (también al ruso y al indonesio). Las
            localizaciones oficiales del idioma del juego son inglés, portugués (BR) y chino.
          </p>
        </div>
      </section>

      {/* Evidence legend */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">CÓMO LEEMOS LAS EVIDENCIAS</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          Cada afirmación de esta guía lleva una etiqueta. Si algo no está confirmado, lo decimos — no lo presentamos
          como hecho.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {ES_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* About the game */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          SOBRE EL JUEGO
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border bg-void-black p-6">
            <h3 className="font-archive text-lg text-paper mb-3">¿Qué es The Freak Circus?</h3>
            <p className="text-faint-paper text-sm mb-3 leading-relaxed">
              The Freak Circus es una visual novel de terror psicológico para mayores de 18 años, creada por Neko
              Bueno. Un trabajador de cafetería es arrastrado a un circo itinerante — el Circus of Horrors — donde
              chocan la obsesión, la rivalidad y la supervivencia. El juego no usa jump scares tradicionales:
              construye el terror con silencio, repetición y la creciente sensación de que los personajes saben más
              de lo que deberían.
            </p>
            <p className="text-dim-paper text-xs">
              Este archivo de fans recopila todo lo verificado por múltiples fuentes, separando los hechos
              confirmados de la especulación.
            </p>
          </div>
          <div className="border border-dark-border bg-void-black p-6">
            <h3 className="font-archive text-lg text-paper mb-3">Por qué funciona este juego</h3>
            <p className="text-faint-paper text-sm mb-3 leading-relaxed">
              A diferencia de la mayoría de visual novels de terror, The Freak Circus usa la repetición y el
              silencio para construir tensión psicológica. Miembros de la comunidad debaten si el juego registra el
              comportamiento del jugador entre partidas — algunos reportan cambios de diálogo tras repetir
              partidas, pero esto sigue sin verificarse.
            </p>
            <p className="text-dim-paper text-xs">
              🧠 Si el juego realmente «recuerda» tus elecciones anteriores o se trata de percepción del jugador es
              uno de los debates más activos de la comunidad.
            </p>
          </div>
          <div className="border border-dark-border bg-void-black p-6">
            <h3 className="font-archive text-lg text-paper mb-3">¿Cuántos finales tiene?</h3>
            <p className="text-faint-paper text-sm mb-3 leading-relaxed">
              La versión actual ({CURRENT_VERSION}) tiene {ENDINGS_CONFIRMED} final confirmado: «Missing» (final
              malo). La desarrolladora ha listado {ENDINGS_PLANNED} finales planeados en itch.io, pero ninguno está
              implementado todavía.
            </p>
            <Link href="/es/endings/" className="text-circus-red text-xs hover:opacity-80">
              Ver todos los finales →
            </Link>
          </div>
          <div className="border border-dark-border bg-void-black p-6">
            <h3 className="font-archive text-lg text-paper mb-3">Dónde jugar</h3>
            <p className="text-faint-paper text-sm mb-3 leading-relaxed">
              La fuente oficial es itch.io ({ITCH_IO_URL}). Los jugadores de la comunidad reportan {PLAYTIME_LABEL}{" "}
              para {RELEASED_DAYS_LABEL} combinados. Está clasificado como 18+ por terror psicológico.
            </p>
            <Link href="/es/download/" className="text-circus-red text-xs hover:opacity-80">
              Descargar / Jugar →
            </Link>
          </div>
        </div>
      </section>

      {/* Quick nav */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          ÍNDICE DEL ARCHIVO
        </p>
        <h2 className="font-archive text-3xl md:text-4xl text-paper mb-8">Navega por el archivo</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { title: "Guías de juego", desc: "Empieza por lo que quieres hacer.", href: "/es/guides/", icon: "🎪" },
            { title: "Personajes", desc: "Expedientes de todos los personajes.", href: "/es/characters/", icon: "📋" },
            { title: "Finales", desc: "Cada final, verificado y catalogado.", href: "/es/endings/", icon: "🎭" },
            { title: "Walkthroughs", desc: "Cada ruta, cada elección mapeada.", href: "/es/walkthroughs/", icon: "🗺️" },
            { title: "Estado del Día 3", desc: "Lo confirmado y lo desconocido.", href: "/es/day-3/", icon: "🎫" },
          ].map((s) => (
            <Link key={s.title} href={s.href} className="group block">
              <div className="border border-dark-border bg-void-black p-6 h-full text-center transition-colors group-hover:border-circus-red/40">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-archive text-lg text-paper mb-2 group-hover:text-circus-red transition-colors">
                  {s.title}
                </h3>
                <p className="text-faint-paper text-sm mb-4">{s.desc}</p>
                <span className="font-label text-[0.55rem] text-circus-red">EXPLORAR →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Community theories */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          BASE DE DATOS DE TEORÍAS
        </p>
        <h2 className="font-archive text-3xl md:text-4xl text-paper mb-8">Teorías de la comunidad</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              id: "T_03",
              title: "La muerte de Columbina lo impulsa todo",
              status: "◐ PARCIALMENTE VERIFICADO",
              verified: true,
              desc: "Se confirma que la leyenda de Columbina aparece en el Día 2 y explica la rivalidad entre Pierrot y Harlequin. Columbina fue asesinada por Harlequin — el evento central que impulsa la historia.",
              href: "/es/theories/",
            },
            {
              id: "T_05",
              title: "Pierrot recuerda partidas anteriores",
              status: "△ SIN VERIFICAR",
              verified: false,
              desc: "Algunos jugadores reportan que el diálogo de Pierrot cambia tras repetir partidas. Las afirmaciones sobre mecánicas específicas de archivos de guardado (p. ej., contadores ocultos) son especulación sin confirmar.",
              href: "/es/theories/pierrot-remembers-routes/",
            },
            {
              id: "T_06",
              title: "El circo es un bucle",
              status: "🧠 TEORÍA",
              verified: false,
              desc: "La teoría de que todo el circo funciona como un ciclo que se repite, con personajes que conservan fragmentos de memoria entre ciclos. Sin confirmación oficial.",
              href: "/es/theories/",
            },
          ].map((t) => (
            <Link key={t.id} href={t.href} className="group block">
              <div className="border border-dark-border bg-void-black p-6 h-full transition-colors group-hover:border-circus-red/40">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-label text-[0.55rem] text-faint-paper">{t.id}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5"
                    style={
                      t.verified
                        ? {
                            color: "var(--status-likely)",
                            border: "1px solid rgba(196,154,60,0.3)",
                            background: "rgba(196,154,60,0.08)",
                          }
                        : {
                            color: "var(--status-unverified)",
                            border: "1px solid rgba(138,128,120,0.3)",
                            background: "rgba(138,128,120,0.08)",
                          }
                    }
                  >
                    {t.status}
                  </span>
                </div>
                <h3 className="font-archive text-base text-paper mb-3 group-hover:text-circus-red transition-colors">
                  {t.title}
                </h3>
                <p className="text-faint-paper text-sm leading-relaxed mb-4 line-clamp-3">{t.desc}</p>
                <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                  VER TEORÍA <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/es/theories/" className="btn-archive">
            VER TODAS LAS TEORÍAS
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">PREGUNTAS FRECUENTES</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Archive index */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          ÍNDICE COMPLETO
        </p>
        <h2 className="font-archive text-3xl md:text-4xl text-paper mb-8">Índice del archivo</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">PERSONAJES</h3>
            <ul className="space-y-2">
              {[
                { name: "Pierrot", href: "/es/characters/pierrot/" },
                { name: "Harlequin", href: "/es/characters/harlequin/" },
                { name: "The Doctor", href: "/es/characters/doctor/" },
                { name: "Jester", href: "/es/characters/jester/" },
                { name: "Ticket Taker", href: "/es/characters/ticket-taker/" },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-faint-paper text-sm hover:text-paper transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">FINALES</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/es/endings/" className="text-faint-paper text-sm hover:text-paper transition-colors">
                  Missing (confirmado)
                </Link>
              </li>
              <li>
                <Link href="/es/endings/" className="text-faint-paper text-sm hover:text-paper transition-colors">
                  Todos los finales
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">LORE</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/es/lore/mirror-hall/" className="text-faint-paper text-sm hover:text-paper transition-colors">
                  Mirror Hall
                </Link>
              </li>
              <li>
                <Link href="/es/lore/" className="text-faint-paper text-sm hover:text-paper transition-colors">
                  Todo el lore
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">TEORÍAS</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/es/theories/pierrot-remembers-routes/"
                  className="text-faint-paper text-sm hover:text-paper transition-colors"
                >
                  Pierrot recuerda
                </Link>
              </li>
              <li>
                <Link href="/es/theories/" className="text-faint-paper text-sm hover:text-paper transition-colors">
                  Todas las teorías
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 overflow-hidden flex flex-col items-center justify-center text-center border-y border-dark-border">
        <div className="relative z-10 px-4">
          <p className="font-label text-circus-red text-[0.6rem] mb-6 flex items-center justify-center gap-3 tracking-widest">
            <span className="inline-block w-8 h-px bg-circus-red" />
            CLASIFICADO
            <span className="inline-block w-8 h-px bg-circus-red" />
          </p>
          <h2 className="font-archive text-4xl md:text-6xl text-paper mb-4 leading-tight">
            EL ARCHIVO
            <br />
            <span className="text-circus-red">TE ESPERA</span>
          </h2>
          <p className="text-faint-paper text-sm md:text-base max-w-md mx-auto mb-8">
            Cada ruta esconde otra historia. Cada final revela otro secreto.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/es/characters/" className="btn-archive btn-archive--filled">
              ENTRAR AL ARCHIVO
            </Link>
            <Link href="/es/download/" className="btn-archive btn-archive--ghost">
              DESCARGAR EL JUEGO
            </Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-16">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/" className="text-circus-red hover:opacity-80">
              VERSIÓN EN INGLÉS (COMPLETA)
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              ITCH.IO OFICIAL
            </a>
            <Link href="/es/contribute" className="text-faint-paper hover:text-paper">
              CORREGIR ESTA PÁGINA
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
