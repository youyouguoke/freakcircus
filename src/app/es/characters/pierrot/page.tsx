import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import {
  PIERROT_HEIGHT,
  PIERROT_EYES,
  PIERROT_ARCHETYPE,
  PLAYTIME_LABEL,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  BIRTHDAY_STATUS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--pierrot)";

export const metadata: Metadata = {
  title: "Pierrot en The Freak Circus — Guía de personaje y ruta | Español",
  description:
    "Pierrot es uno de los dos personajes principales de The Freak Circus. Su ruta del Día 1–2, hechos confirmados, estado de sus finales y la historia detrás de su rivalidad con Harlequin.",
  keywords: [
    "The Freak Circus Pierrot",
    "Pierrot",
    "personaje Pierrot",
    "guía ruta Pierrot",
    "yandere silencioso",
    "198cm",
  ],
  alternates: { canonical: "https://freak-circus.com/es/characters/pierrot" },
  openGraph: {
    title: "Pierrot en The Freak Circus — Guía de personaje y ruta",
    description:
      "Pierrot es uno de los dos personajes principales de The Freak Circus. Su ruta del Día 1–2, hechos confirmados, estado de sus finales y la historia detrás de su rivalidad con Harlequin.",
    type: "website",
    url: "https://freak-circus.com/es/characters/pierrot",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot — Perfil de personaje y guía de ruta | Freak Circus Hub",
    description:
      "Perfil de Pierrot en The Freak Circus. 198cm, ojos dorados, yandere silencioso. Una de las dos rutas principales.",
  },
};

const charNavItems = [
  { label: "Perfil", href: "#profile" },
  { label: "Ruta", href: "#route" },
  { label: "Finales", href: "#endings" },
  { label: "Personalidad", href: "#personality" },
  { label: "Teorías", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const heroStats = [
  { label: "ALTURA", value: PIERROT_HEIGHT },
  { label: "OJOS", value: PIERROT_EYES === "Golden" ? "Dorados" : PIERROT_EYES },
  { label: "FINALES", value: "0 confirmados (1 planeado)" },
  { label: "ARQUETIPO", value: PIERROT_ARCHETYPE === "Silent Yandere" ? "Yandere silencioso" : PIERROT_ARCHETYPE },
  { label: "CUMPLEAÑOS", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "No revelado oficialmente" : BIRTHDAY_STATUS_LABEL },
];

const personalityTraits = [
  {
    title: "Callado y observador",
    text: 'El estado por defecto de Pierrot es la observación silenciosa. Mira en lugar de participar, habla en fragmentos y reacciona a las decisiones del jugador con respuestas emocionales retardadas. Descrito como "quiet, watchful, and deeply possessive" (callado, observador y profundamente posesivo).',
  },
  {
    title: "Apego posesivo",
    text: "Cuando el jugador interactúa con otros personajes, el diálogo de Pierrot cambia. Menciona la ausencia del jugador, cuestiona su lealtad y, en escenas posteriores, puede confrontar directamente al jugador por otras relaciones.",
  },
  {
    title: "Tendencias yandere",
    text: "El análisis de la comunidad identifica patrones yandere clásicos: una amabilidad inicial que enmascara un comportamiento obsesivo y una dependencia emocional que se vuelve controladora. Es una interpretación de la comunidad, no una etiqueta oficial.",
  },
  {
    title: "Impulsado por la leyenda de Columbina",
    text: "La leyenda de Columbina en el Día 2 da contexto al comportamiento de Pierrot. Como el MC se parece a Columbina (asesinada por Harlequin), Pierrot transfirió su obsesión al MC.",
  },
];

const evidenceRows: { fact: string; status: string; statusClass: string; detail: string }[] = [
  {
    fact: "Pierrot es una de las dos rutas principales (junto a Harlequin), introducida en el Día 1",
    status: "✓ CONFIRMADO",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "Dos walkthroughs independientes del Día 1 pasan por el contenido de Pierrot/Harlequin del Día 1. Fuente: guide-day1-missing. Revisado 2026-09-18.",
  },
  {
    fact: "La leyenda de Columbina en el Día 2 explica su rivalidad con Harlequin (Columbina fue asesinada por Harlequin)",
    status: "◐ CON BASE",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "El contenido de la tienda del Día 2 fue confirmado por el devlog oficial (actualización del Día 2 publicada el 03-12-2025, fuente: devlog-almost-there); la narrativa de la leyenda se documenta en esta página y en walkthroughs de la comunidad, no citada directamente de una fuente oficial. Revisado 2026-09-18.",
  },
  {
    fact: `El build actual tiene ${ENDINGS_CONFIRMED} final confirmado ("Missing") más ${ENDINGS_PLANNED} planeados; el final propio de Pierrot está planeado pero no implementado`,
    status: "✓ CONFIRMADO",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail: `Página oficial de itch.io: ${CURRENT_VERSION} lista 1 final malo en características actuales y 4 finales planeados; el final de Pierrot aparece bajo "What is planned?". Fuente: itch-page. Coincide con ENDINGS_STATUS_SENTENCE en site-facts. Revisado 2026-09-18.`,
  },
  {
    fact: `El único final confirmado, "Missing" (Día 1), está asociado a la ruta de Harlequin, no a la de Pierrot`,
    status: "◐ CON BASE",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "Dos walkthroughs independientes del Día 1 confirman que el final \"Missing\" se activa por decisiones del Día 1 y que el Día 2 no tiene finales. Fuente: guide-day1-missing. Revisado 2026-09-18.",
  },
  {
    fact: "El diálogo de Pierrot puede cambiar entre partidas repetidas (comportamiento con memoria de replay)",
    status: "◐ COMUNIDAD",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "Solo reportes de la comunidad — sin verificación independiente y sin respuesta de la desarrolladora.",
  },
  {
    fact: "Contadores ocultos o mecánicas de archivos de guardado controlan el comportamiento de Pierrot",
    status: "🧠 TEORÍA",
    statusClass: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail: "Especulación interpretativa (p. ej., offsets de memoria concretos) sin evidencia reproducible ni declaración oficial en ningún sentido.",
  },
];

const communityTips = [
  "Guarda antes de las decisiones de diálogo importantes — algunas pueden bloquearte en rutas concretas",
  "Presta atención a la leyenda de Columbina en el Día 2 para entender el contexto",
  "El Día 1 establece la dinámica Pierrot vs Harlequin — elige con cuidado",
  "Varias partidas pueden revelar variaciones de diálogo diferentes (sin verificar)",
];

const theories = [
  {
    title: "Pierrot recuerda partidas anteriores",
    status: "△ SIN VERIFICAR",
    statusClass: "text-status-unverified border border-status-unverified/30 bg-status-unverified/8",
    desc: 'Algunos jugadores reportan que el diálogo de Pierrot cambia tras partidas repetidas. Las afirmaciones sobre mecánicas concretas de archivos de guardado (p. ej., contadores ocultos en el offset 0x4A20) son especulación sin confirmar de la comunidad. Ver /theories (EN) para la discusión completa.',
  },
  {
    title: "La muerte de Columbina lo impulsa todo",
    status: "◐ PARCIALMENTE CONFIRMADO",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "Está confirmado que la leyenda de Columbina aparece en el Día 2. Explica la rivalidad entre Pierrot y Harlequin: Harlequin mató a Columbina, la antigua pareja de Pierrot. Es el evento central que impulsa la historia.",
  },
];

const relatedFiles = [
  { label: "Personaje Harlequin (EN)", href: "/characters/harlequin" },
  { label: "Columbina (Fallecida) (EN)", href: "/characters/columbina" },
  { label: "Todos los finales (EN)", href: "/endings" },
  { label: "Teorías", href: "/es/theories" },
  { label: "Walkthrough ruta Pierrot (EN)", href: "/walkthroughs/pierrot-main-route" },
];

const decisionLinks = [
  { label: "Ver información de la ruta", href: "/es/walkthroughs/pierrot-main-route", note: "Walkthrough paso a paso de la ruta de Pierrot" },
  { label: "Ver estado de los finales", href: "/es/guides/endings", note: "Finales confirmados vs planeados en todo el juego" },
  { label: "Walkthrough relacionado", href: "/es/walkthroughs/day-2", note: "Rutas de la tienda del Día 2 donde aparece la leyenda de Columbina" },
  { label: "Enviar evidencia", href: "/es/contribute", note: "Ayúdanos a verificar afirmaciones sobre este personaje" },
];

const faqData = [
  {
    question: "¿Quién es Pierrot en The Freak Circus?",
    answer:
      "Pierrot es un artista de 198cm de altura con ojos dorados, descrito como un yandere silencioso. Se obsesiona con el MC después de que lo defienden de un atacante mientras repartía volantes del circo.",
  },
  {
    question: "¿Qué pasó entre Pierrot y Harlequin?",
    answer:
      "Pierrot apuñaló a Harlequin 5 veces. Harlequin mató y se comió a Columbina (la antigua pareja de Pierrot). Como el MC se parece a Columbina, Pierrot se obsesionó con él/ella.",
  },
  {
    question: "¿Pierrot recuerda partidas anteriores?",
    answer:
      "Algunos jugadores reportan que el diálogo de Pierrot parece cambiar tras partidas repetidas, posiblemente refiriéndose a decisiones anteriores. Sin embargo, esto no ha sido verificado de forma independiente, y las afirmaciones sobre mecánicas concretas de archivos de guardado (como contadores ocultos) son especulación sin confirmar de la comunidad.",
  },
  {
    question: "¿Pierrot tiene un final confirmado?",
    answer:
      'No. El único final confirmado en el build actual es "Missing" (asociado a la ruta de Harlequin). La desarrolladora ha listado un final planeado para Pierrot en itch.io, pero aún no está implementado.',
  },
  {
    question: "¿Pierrot es yandere?",
    answer:
      "El análisis de la comunidad sugiere que Pierrot exhibe tendencias yandere: comportamiento posesivo, protector y emocionalmente dependiente que se intensifica cuando el jugador interactúa con otros personajes. Es una interpretación de la comunidad, no una etiqueta oficial.",
  },
];

export default function EsPierrotPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Navegación por anclas (estática) */}
      <nav className="max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-32">
        <div className="flex flex-wrap gap-2 border-b border-dark-border pb-4">
          {charNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[0.55rem] tracking-widest px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pierrot-hero.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              EXPEDIENTE 01
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              PIERROT
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">EL PAYASO</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ESTADO: ACTIVO
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                RUTA: DISPONIBLE
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
            {heroStats.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ¿QUIÉN ES PIERROT? ═══ */}
      <section id="profile" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                ANÁLISIS DEL SUJETO
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                ¿Quién es Pierrot?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  RESPUESTA RÁPIDA
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Pierrot</strong> es un artista de {PIERROT_HEIGHT} de
                  altura con ojos dorados, descrito como un yandere silencioso. Se obsesiona con el MC
                  después de que lo defienden de un atacante. Su antigua pareja, Columbina, fue asesinada
                  (envenenada y devorada) por Harlequin. La desarrolladora ha planeado un final dedicado
                  para Pierrot, pero aún no está implementado.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Pierrot es uno de los dos personajes principales de The Freak Circus, introducido en el
                Día 1. Es descrito como callado, observador y profundamente posesivo. La leyenda de
                Columbina en el Día 2 revela la historia detrás de su rivalidad con Harlequin.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Algunos miembros de la comunidad reportan que el diálogo de Pierrot puede cambiar entre
                partidas, lo que sugiere un posible comportamiento con memoria de replay. Sin embargo,
                mecánicas concretas como contadores ocultos siguen siendo especulación sin verificar de la
                comunidad.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pierrot-hero.webp" alt="Retrato de Pierrot" className="w-full object-cover img-cinematic" />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">RETRATO DEL SUJETO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ RESUMEN DE LA RUTA ═══ */}
      <section id="route" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            DATOS DE LA RUTA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            La ruta de Pierrot
          </h2>
          <div className="space-y-4 max-w-3xl">
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ✓ VERIFICADO
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Pierrot es una de las dos rutas principales (junto a Harlequin)</li>
                <li>• Introducido en el Día 1; la historia se profundiza en las rutas de la tienda del Día 2</li>
                <li>• La leyenda de Columbina en el Día 2 explica su rivalidad con Harlequin</li>
                <li>• Los jugadores de la comunidad reportan aproximadamente {PLAYTIME_LABEL} para ambos días combinados</li>
              </ul>
            </div>
            <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                ? SIN VERIFICAR
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Se desconoce si Pierrot tiene múltiples caminos de final en el build actual</li>
                <li>• Los disparadores de diálogo concretos y los números de escena no han sido confirmados de forma independiente</li>
                <li>• Si existe un «diálogo con memoria de replay» es objeto de debate en la comunidad</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FINALES ═══ */}
      <section id="endings" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ESTADO DE LOS FINALES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Los finales de Pierrot
          </h2>

          <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-3">
              PLANEADO — NO ESTÁ EN EL JUEGO
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">El final de Pierrot</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              La desarrolladora ha listado un final planeado para Pierrot en la página oficial de itch.io
              bajo «What is planned?». Este final <strong>aún no está implementado</strong> en el build
              actual ({CURRENT_VERSION}). La desarrolladora también afirma: «the script is still a work in
              progress, so no endings are fully planned yet» (el guion sigue en desarrollo, así que
              ningún final está completamente planeado todavía).
            </p>
            <p className="text-dim-paper text-xs mt-3">Fuente: itch.io ({ITCH_IO_URL})</p>
          </div>

          <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
            <div className="font-label text-[0.55rem] mb-2 text-status-unverified">NOTA</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              El único final confirmado que existe en el build actual es &quot;Missing&quot; (final
              malo), asociado a la ruta de <strong>Harlequin</strong>, no a la de Pierrot. Si la ruta de
              Pierrot tiene algún final en el build actual está sin verificar.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ PERSONALIDAD ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ANÁLISIS DE CONDUCTA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Análisis de personalidad
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((trait, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{trait.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{trait.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MATRIZ DE EVIDENCIA ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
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
              {evidenceRows.map((row) => (
                <details key={row.fact} className="group">
                  <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none group">
                    <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                      {row.fact}
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${row.statusClass}`}>
                        {row.status}
                      </span>
                      <span className="text-faint-paper text-xs group-open:hidden">+</span>
                      <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <div className="pb-4 pl-1">
                    <p
                      className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                      style={{ borderColor: `${accent}55` }}
                    >
                      {row.detail}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CONSEJOS DE LA COMUNIDAD ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CONSEJOS DE LA COMUNIDAD
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            Jugar la ruta de Pierrot
          </h2>
          <div className="grid md:grid-cols-2 gap-3 max-w-3xl">
            {communityTips.map((step, i) => (
              <div key={i} className="archive-card flex items-start gap-3 py-3 px-4">
                <span className="font-label text-[0.5rem] shrink-0 mt-0.5" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-faint-paper text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TEORÍAS ═══ */}
      <section id="theories" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TEORÍAS DE LA COMUNIDAD
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Teorías relacionadas
          </h2>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between mb-3 gap-4">
                  <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/es/theories" className="font-label text-[0.55rem] text-primary hover:underline">
              VER TODAS LAS TEORÍAS (EN) →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ RELACIONADOS ═══ */}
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
      <section id="faq" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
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

      {/* ═══ BARRA DE PIE ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 18 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← VOLVER AL INICIO EN ESPAÑOL /ES/
            </Link>
            <Link href="/characters/pierrot" className="text-faint-paper hover:text-paper">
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
