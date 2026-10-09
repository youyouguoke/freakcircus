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
} from "@/lib/site-facts";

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
    title: "Los finales abiertos forman un patrón",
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

      <Footer />
    </main>
  );
}
