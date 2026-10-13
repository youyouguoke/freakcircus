import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--ticket-taker)";

export const metadata: Metadata = {
  title: "Ticket Taker en The Freak Circus — Guía del personaje y estado de la ruta | Español",
  description:
    "Ticket Taker es el misterioso guardián que se encuentra por primera vez en la entrada de The Freak Circus. Consulta las apariciones confirmadas, la información del Día 1–2 y el estado actual de la ruta.",
  keywords: [
    "The Freak Circus Ticket Taker",
    "guía de Ticket Taker",
    "personajes de The Freak Circus",
    "guardián",
    "análisis de personaje",
  ],
  openGraph: {
    title: "Ticket Taker en The Freak Circus — Guía del personaje y estado de la ruta",
    description:
      "Ticket Taker es el misterioso guardián que se encuentra por primera vez en la entrada de The Freak Circus. Consulta las apariciones confirmadas, la información del Día 1–2 y el estado actual de la ruta.",
    type: "article",
    url: "https://freak-circus.com/es/characters/ticket-taker",
  },
  alternates: { canonical: "https://freak-circus.com/es/characters/ticket-taker" },
};

const profile = {
  role: "EL GUARDIÁN",
  status: "ACTIVO",
  route: "NO CONFIRMADA",
  firstEncounter: "Entrada del circo (Día 1)",
};

/* ─── Field Reports ─── */
const fieldReports = [
  {
    scene: "Avistamientos reportados por la comunidad",
    detail:
      "Los jugadores han reportado encontrarse con Ticket Taker en la entrada del circo y en escenas relacionadas con espejos. Si representan una ruta dedicada o son parte de la estructura narrativa general está sin verificar.",
    confidence: "unverified",
  },
  {
    scene: "Escena del espejo",
    detail:
      "Miembros de la comunidad han descrito una escena donde el jugador se ve a sí mismo usando la máscara de Ticket Taker. Si se trata de una mecánica confirmada del juego o de una interpretación del jugador está sin verificar frente a la build actual.",
    confidence: "unverified",
  },
];

/* ─── Character connections ─── */
const connections = [
  {
    name: "El Doctor",
    href: "/characters/doctor",
    relation: "Conexión sin verificar",
    detail:
      "Ambos personajes aparecen en el contenido del Día 2. Si tienen una conexión narrativa más profunda es especulación sin verificar de la comunidad.",
    confidence: "unverified",
  },
  {
    name: "Jester",
    href: "/characters/jester",
    relation: "Conexión especulada",
    detail:
      "Miembros de la comunidad han especulado sobre una posible conexión entre Ticket Taker y Jester, ya que ambos aparecen en los bordes de las rutas de otros personajes. Si son la misma entidad, están relacionados o son completamente separados está sin verificar.",
    confidence: "unverified",
  },
  {
    name: "Todos los personajes",
    href: "/characters",
    relation: "Presencia narrativa",
    detail:
      "Ticket Taker parece existir en el límite de la narrativa del circo. Si esto constituye una conexión con todos los personajes o es una función narrativa separada está sin verificar.",
    confidence: "unverified",
  },
];

/* ─── Evidence matrix ─── */
const evidenceRows = [
  {
    fact: "Presentado oficialmente en la actualización del Día 2 (lanzada el 3 de diciembre de 2025)",
    status: "VERIFICADO",
    detail:
      'Devlog oficial «Almost there!» (nov 2025): la actualización del Día 2 presenta formalmente a Ticket Taker junto a Jester y El Doctor. Fecha de lanzamiento del Día 2: 3 de diciembre de 2025 según los hechos del sitio. Fuentes: devlog-almost-there, site-facts. Verificado el 18 de septiembre de 2026.',
  },
  {
    fact: "Aparece en la escena del final malo «Missing» del Día 1",
    status: "APOYADO",
    detail:
      'El mismo devlog menciona que los jugadores «probablemente recuerdan» a Ticket Taker del final malo Missing; el final Missing es el único final confirmado del Día 1 según dos guías independientes del Día 1. Fuentes: devlog-almost-there, guide-day1-missing. Verificado el 18 de septiembre de 2026.',
  },
  {
    fact: "No hay un final confirmado vinculado a una ruta dedicada de Ticket Taker",
    status: "VERIFICADO",
    detail:
      'itch.io «Current Features» lista exactamente 1 final malo en v0.2; el estado de finales en todo el sitio es 1 confirmado («Missing», Día 1) + 4 planeados. No hay ningún final de ruta de Ticket Taker implementado. Fuente: itch-page. Verificado el 18 de septiembre de 2026.',
  },
  {
    fact: "Encontrado en la entrada del circo y en escenas relacionadas con espejos",
    status: "COMUNIDAD",
    detail:
      "Reportes de jugadores en esta página (sección Informes de campo). No verificado de forma independiente frente a la build actual del juego; no abordado por la desarrolladora. Reportes de la comunidad.",
  },
  {
    fact: "Identidad compartida o conexión más profunda con Jester o El Doctor",
    status: "TEORÍA",
    detail:
      "Especulación de la comunidad documentada en la sección Conexiones de esta página. No existe declaración oficial en ningún sentido.",
  },
  {
    fact: "Metaconciencia del jugador o de la estructura del juego",
    status: "TEORÍA",
    detail:
      "Especulación interpretativa basada en el posicionamiento límite del personaje. No existe declaración oficial en ningún sentido.",
  },
  {
    fact: "Si Ticket Taker tiene una ruta dedicada siquiera",
    status: "DESCONOCIDO",
    detail:
      "El perfil indica ROUTE: NOT CONFIRMED; ninguna fuente oficial confirma ni niega una ruta dedicada en v0.2. Verificado el 18 de septiembre de 2026.",
  },
];

const evidenceStyles: Record<string, string> = {
  VERIFICADO: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  APOYADO: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMUNIDAD: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  TEORÍA: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  DESCONOCIDO: "text-faint-paper border-dark-border bg-dark-border/20",
};

function ConfidenceBadge({ level }: { level: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    verified: { label: "VERIFICADO", cls: "text-status-verified border-status-verified/30 bg-status-verified/8" },
    "multi-source": { label: "MULTIFUENTE", cls: "text-gold-accent border-gold-accent/30 bg-gold-accent/8" },
    unverified: { label: "SIN VERIFICAR", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
    "single-source": { label: "FUENTE ÚNICA", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
  };
  const info = map[level] || map["unverified"];
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border ${info.cls}`}>
      {info.label}
    </span>
  );
}

/* Oración canónica del estado de finales, en español, con los mismos
   números que ENDINGS_STATUS_SENTENCE en site-facts. */
const ES_ENDINGS_STATUS_SENTENCE = `La build actual tiene ${ENDINGS_CONFIRMED} final confirmado («Missing»). La desarrolladora ha listado ${ENDINGS_PLANNED} finales planeados en itch.io, pero ninguno está implementado todavía.`;

const faqData = [
  {
    question: "¿Quién es Ticket Taker en The Freak Circus?",
    answer:
      "Ticket Taker es un personaje que aparece en el límite de la narrativa de The Freak Circus. Miembros de la comunidad han reportado encontrarse con Ticket Taker en la entrada del circo y en escenas relacionadas con espejos. Si Ticket Taker tiene una ruta dedicada, finales específicos o un significado narrativo más profundo está sin verificar.",
  },
  {
    question: "¿Ticket Taker tiene una ruta?",
    answer:
      "Si Ticket Taker tiene una ruta jugable dedicada con finales específicos está sin verificar. Miembros de la comunidad especulan sobre mecánicas ocultas, pero no existe verificación independiente. La desarrolladora no ha confirmado una ruta de Ticket Taker.",
  },
  {
    question: "¿Está Ticket Taker conectado con El Doctor?",
    answer:
      "Ambos personajes aparecen en el contenido del Día 2. Si tienen una conexión más profunda es especulación sin verificar de la comunidad. Las afirmaciones sobre características físicas compartidas o patrones vocales están sin verificar.",
  },
  {
    question: "¿Es Ticket Taker lo mismo que Jester?",
    answer:
      "El debate de la comunidad continúa. Algunos teóricos creen que Ticket Taker y Jester son la misma entidad en formas diferentes. Otros argumentan que son entidades distintas con roles separados. No existe confirmación oficial en ningún sentido.",
  },
  {
    question: "¿Qué es la escena del espejo?",
    answer:
      "Miembros de la comunidad han descrito una escena donde el jugador se ve a sí mismo usando la máscara de Ticket Taker. Si se trata de una mecánica confirmada del juego o de una interpretación del jugador está sin verificar frente a la build actual. Algunos jugadores la han relacionado con teorías sobre bucles temporales, pero esta conexión es especulativa.",
  },
  {
    question: "¿Ticket Taker tiene finales?",
    answer: `${ES_ENDINGS_STATUS_SENTENCE} Si alguno está específicamente vinculado a Ticket Taker está sin verificar. Para la lista completa de finales, consulta el Archivo de Finales.`,
  },
  {
    question: "¿Cómo se ve Ticket Taker?",
    answer:
      "La desarrolladora no ha publicado una descripción visual oficialmente confirmada. El sprite del juego muestra una figura asociada a la entrada del circo, pero los detalles específicos más allá de eso están sin verificar.",
  },
  {
    question: "¿Cuál es el rol de Ticket Taker en la historia?",
    answer:
      "Ticket Taker parece funcionar como un personaje de límite o umbral en la narrativa. Si este rol tiene un significado más profundo, un sentido metanarrativo o conexiones con otros personajes es especulación sin verificar de la comunidad.",
  },
];

export default function EsTicketTakerPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/tickettaker-hero-new.webp"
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
                EXPEDIENTE 06
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                TICKET TAKER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                {profile.role}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  ESTADO: {profile.status}
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  RUTA: {profile.route}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
              {[
                { label: "ROL", value: "Guardián" },
                { label: "PRESENCIA", value: "Límite" },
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

        {/* ═══ WHO IS TICKET TAKER ═══ */}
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
                ¿Quién es Ticket Taker?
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
                  <strong className="text-paper">Ticket Taker</strong> es un
                  personaje que aparece en el límite de la narrativa de The Freak
                  Circus. Miembros de la comunidad han reportado encontrarse con
                  Ticket Taker en la entrada del circo y en escenas relacionadas
                  con espejos. Si Ticket Taker tiene una ruta dedicada, finales
                  específicos o un significado narrativo más profundo está sin
                  verificar.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Ticket Taker existe en los bordes de la narrativa — apareciendo
                en momentos de umbral en lugar de en secuencias de historia
                dedicadas. Algunos miembros de la comunidad teorizan una
                conexión con Jester o El Doctor, pero estas conexiones siguen
                siendo especulación sin verificar.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/tickettaker-hero-new.webp"
                  alt="Retrato de Ticket Taker"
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

        {/* ═══ FIELD REPORTS ═══ */}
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
              Escenas observadas por la comunidad
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Escenas con Ticket Taker reportadas por la comunidad. Provienen de
              reportes de jugadores pero no han sido verificadas de forma
              independiente frente a la build actual del juego.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {fieldReports.map((s) => (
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

        {/* ═══ CHARACTER PROFILE ═══ */}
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
                      ROL NARRATIVO
                    </div>
                    <p className="text-faint-paper text-sm">
                      Ticket Taker parece funcionar como un personaje de límite
                      o umbral. Si este rol tiene un significado más profundo
                      está sin verificar.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      CONSCIENCIA
                    </div>
                    <p className="text-faint-paper text-sm">
                      Algunos jugadores interpretan el posicionamiento de Ticket
                      Taker como metaconciencia del jugador, pero sigue siendo
                      especulación sin verificar.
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
                    { l: "NOMBRE", v: "Ticket Taker" },
                    { l: "CLASIFICACIÓN", v: "Entidad del circo" },
                    { l: "ROL", v: "Guardián" },
                    { l: "FINALES CONFIRMADOS", v: "Ninguno" },
                    { l: "APARICIONES CONOCIDAS", v: "Entrada del Día 1, contenido del Día 2" },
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

        {/* ═══ CHARACTER CONNECTIONS ═══ */}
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
              MAPA DE REDES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Conexiones del personaje
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Relaciones teorizadas entre Ticket Taker y otros personajes. Todas
              las conexiones son especulación sin verificar de la comunidad.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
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

        {/* ═══ EVIDENCE MATRIX ═══ */}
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
                HECHO / ESTADO — TOCA UNA FILA PARA VER POR QUÉ
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${evidenceStyles[r.status]}`}
                          data-evidence-status={r.status}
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

        {/* ═══ ALL ENDINGS ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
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
                Ticket Taker no tiene finales confirmados asociados a una ruta
                dedicada. Si algún final está específicamente vinculado a
                Ticket Taker está sin verificar.
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circus tiene {ENDINGS_TOTAL} finales documentados
                entre todos los personajes ({ENDINGS_CONFIRMED} confirmado).
                Consulta el{" "}
                <Link
                  href="/endings"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Archivo de Finales
                </Link>{" "}
                para la lista completa.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ RELATED THEORIES ═══ */}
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
              CONEXIONES TEÓRICAS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Teorías de fans
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Miembros de la comunidad han especulado sobre el rol de Ticket
                Taker en la narrativa, incluyendo teorías sobre bucles
                temporales, identidades compartidas con otros personajes y
                significado metanarrativo. Si alguna de estas teorías es
                correcta está sin verificar.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Para la lista completa de teorías de la comunidad, consulta el{" "}
                <Link
                  href="/es/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Centro de Teorías
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ═══ RELATED FILES ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              ARCHIVOS RELACIONADOS
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { l: "Todos los personajes", h: "/characters" },
                { l: "El Doctor", h: "/characters/doctor" },
                { l: "Jester", h: "/characters/jester" },
                { l: "Todas las teorías", h: "/es/theories" },
                { l: "Todos los finales", h: "/endings" },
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

        {/* ═══ DECISION LINKS ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              ¿QUÉ PUEDO HACER DESDE AQUÍ?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Continúa tu investigación
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  label: "Ver información de la ruta",
                  href: "/walkthroughs/day-2",
                  note: "Contenido del Día 2 donde se presenta formalmente a Ticket Taker",
                },
                {
                  label: "Guía del Día 1",
                  href: "/walkthroughs/day-1",
                  note: "El contexto del final malo «Missing»",
                },
                {
                  label: "Ver estado de finales",
                  href: "/guides/endings",
                  note: "Finales confirmados vs planeados en todo el juego",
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

        {/* ═══ ES footer bar ═══ */}
        <section className="bg-void-black px-4 md:px-12 pb-16">
          <div className="max-w-6xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/es/" className="text-circus-red hover:opacity-80">
                ← VOLVER (ES)
              </Link>
              <Link
                href="/characters/ticket-taker"
                className="text-faint-paper hover:text-paper"
              >
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </section>
      </article>
      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
