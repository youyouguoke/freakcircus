import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--doctor)";

const endingsStatusEs = `La versión actual tiene ${ENDINGS_CONFIRMED} final confirmado («Missing»). El desarrollador ha publicado ${ENDINGS_PLANNED} finales planificados en itch.io, pero ninguno está implementado todavía.`;

const STATUS_STYLES: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNVERIFIED: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  THEORY: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
};

const evidenceRows = [
  {
    fact: "Médico del circo; presentado oficialmente en el contenido de tienda del Día 2",
    status: "VERIFIED",
    label: "VERIFICADO",
    detail:
      "Devlog oficial «Almost there!» (nov 2025): la actualización del Día 2 «will properly introduce you to ... the Doctor». Fuente: devlog-almost-there. Comprobado el 2026-09-18.",
  },
  {
    fact: "Aparece en la escena del final malo «Missing» del Día 1",
    status: "SUPPORTED",
    label: "RESPALDADO",
    detail:
      "El devlog menciona que los jugadores lo recuerdan «from the Missing bad end»; el final «Missing» es anterior al Día 2 según dos guías del Día 1 independientes. Comprobado el 2026-09-18.",
  },
  {
    fact: "No hay ningún final confirmado ligado a una ruta dedicada de The Doctor",
    status: "VERIFIED",
    label: "VERIFICADO",
    detail:
      "La sección «Current Features» de itch.io lista exactamente 1 final malo; no hay ningún final de la ruta de The Doctor implementado en la v0.2. Comprobado el 2026-09-18.",
  },
  {
    fact: "Patrones de diálogo inusuales / posible presagio",
    status: "COMMUNITY",
    label: "COMUNIDAD",
    detail:
      "Reportes de jugadores en partidas del Día 2. Sin verificación independiente; el desarrollador no se ha pronunciado.",
  },
  {
    fact: "Consciencia meta del jugador o de la estructura del juego",
    status: "THEORY",
    label: "TEORÍA",
    detail:
      "Especulación interpretativa. No existe ninguna declaración oficial en ningún sentido.",
  },
  {
    fact: "Archivos u objetos ocultos relacionados con The Doctor",
    status: "UNVERIFIED",
    label: "SIN VERIFICAR",
    detail:
      "Especulado por miembros de la comunidad; sin evidencia reproducible de ninguna ubicación o contenido específico.",
  },
];

const hiddenTriggers = [
  {
    title: "Comportamiento observado por la comunidad",
    desc: "Jugadores han reportado que The Doctor muestra patrones de diálogo inusuales en el contenido del Día 2. Si estas observaciones representan un diseño intencional o una interpretación de los jugadores no está verificado.",
  },
  {
    title: "Contenido oculto reportado",
    desc: "Miembros de la comunidad han especulado sobre archivos u objetos ocultos relacionados con The Doctor. No existe verificación independiente de ubicaciones o contenidos específicos.",
  },
];

const personalityTraits = [
  {
    title: "Actitud clínica",
    text: "The Doctor se muestra distante y clínico en sus interacciones. Si esto oculta una conciencia más profunda o es simplemente su arquetipo de personaje no está verificado.",
  },
  {
    title: "Rol de observador",
    text: "Miembros de la comunidad han notado que The Doctor parece observar a otros personajes y eventos. Si esto constituye conciencia meta o es una función narrativa estándar no está verificado.",
  },
  {
    title: "Conexión con Ticket Taker",
    text: "Ambos personajes aparecen en contenido de tienda del Día 2. Si tienen una conexión narrativa más profunda es especulación sin verificar de la comunidad.",
  },
];

const faqData = [
  {
    question: "¿Quién es The Doctor en The Freak Circus?",
    answer:
      "The Doctor es el médico del circo introducido en el Día 2. Aparece en escenas de terror en la tienda junto a Ticket Taker. Su carácter es clínico y distante.",
  },
  {
    question: "¿The Doctor tiene una ruta?",
    answer:
      "The Doctor aparece en rutas de tienda del Día 2. Si tiene una ruta jugable dedicada con finales específicos no está verificado. Miembros de la comunidad especulan sobre mecánicas ocultas, pero no existe verificación independiente.",
  },
  {
    question: "¿The Doctor está conectado con Ticket Taker?",
    answer:
      "Ambos aparecen en rutas de tienda del Día 2. Si tienen una conexión más profunda es especulación sin verificar de la comunidad.",
  },
  {
    question: "¿The Doctor tiene finales?",
    answer: `${endingsStatusEs} Si alguno está ligado a The Doctor no está verificado.`,
  },
  {
    question: "¿Cuál es el rol de The Doctor en la historia?",
    answer:
      "The Doctor es uno de los tres personajes añadidos en la actualización del Día 2. Aparece en contenido de la tienda junto a Jester y Ticket Taker.",
  },
];

export const metadata: Metadata = {
  title: "The Doctor en The Freak Circus — Guía del personaje y estado de la ruta | Español",
  description:
    "The Doctor es el médico del circo que aparece en el contenido del Día 2 de The Freak Circus. Consulta sus apariciones conocidas, la información del personaje y el estado actual de su ruta y sus finales.",
  keywords: [
    "The Freak Circus The Doctor",
    "personaje The Doctor",
    "personajes de The Freak Circus",
    "personaje del Día 2",
    "guía de The Doctor",
  ],
  alternates: { canonical: "https://freak-circus.com/es/characters/doctor" },
  openGraph: {
    title: "The Doctor en The Freak Circus — Guía del personaje y estado de la ruta | Español",
    description:
      "The Doctor es el médico del circo que aparece en el contenido del Día 2 de The Freak Circus. Consulta sus apariciones conocidas, la información del personaje y el estado actual de su ruta y sus finales.",
    type: "article",
    url: "https://freak-circus.com/es/characters/doctor",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Doctor en The Freak Circus — Guía del personaje y estado de la ruta | Español",
    description:
      "The Doctor es el médico del circo que aparece en el contenido del Día 2 de The Freak Circus. Consulta sus apariciones conocidas, la información del personaje y el estado actual de su ruta y sus finales.",
  },
};

export default function EsDoctorPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article>
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="/doctor-hero-new.webp" alt="" className="w-full h-full object-cover object-top opacity-45 img-cinematic" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div>
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3"><span className="inline-block w-8 h-px" style={{ background: accent }} />EXPEDIENTE 03</div>
              <h1 className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2" style={{ color: accent }}>THE DOCTOR</h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">EL MÉDICO</p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">ESTADO: ACTIVO</span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">PRIMER ENCUENTRO: Día 1 (escena del final «Missing»); Día 2 (rutas de tienda)</span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {[{ label: "ROL", value: "Médico del circo" }, { label: "ESTADO", value: "Activo" }, { label: "FINALES", value: "Ninguno confirmado" }, { label: "CONSCIENCIA", value: "★★★★★" }].map((i) => (
                <div key={i.label} className="bg-void-black p-4"><div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div><div className="text-paper text-sm font-medium">{i.value}</div></div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />ANÁLISIS DEL SUJETO</div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">¿Quién es The Doctor?</h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>RESPUESTA RÁPIDA</div>
                <p className="text-faint-paper text-sm leading-relaxed"><strong className="text-paper">The Doctor</strong> es el médico del circo que aparece en el contenido de tienda del Día 2. Se muestra clínico y distante. Si tiene una importancia narrativa más profunda o conciencia meta es especulación sin verificar de la comunidad.</p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">Reportes de la comunidad sugieren que The Doctor puede hacer referencia a eventos antes de que ocurran. Si esto es diseño intencional o interpretación de los jugadores sigue sin verificarse.</p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img src="/doctor-hero-new.webp" alt="Retrato de The Doctor" className="w-full object-cover img-cinematic" />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4"><div className="font-label text-[0.5rem] text-faint-paper">RETRATO DEL SUJETO</div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />PERFIL DEL SUJETO</div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Perfil del personaje</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">EVALUACIÓN DE LA COMUNIDAD</div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">NIVEL DE AMENAZA</div>
                    <p className="text-faint-paper text-sm">El nivel de amenaza de The Doctor no está claro: su actitud clínica inquieta a algunos jugadores, pero si esto indica peligro no está verificado.</p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">CONSCIENCIA</div>
                    <p className="text-faint-paper text-sm">Algunos jugadores interpretan el diálogo de The Doctor como conciencia meta, pero esto sigue siendo especulación sin verificar.</p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">DATOS DE CLASIFICACIÓN</div>
                <div className="space-y-4">
                  {[{ l: "DENOMINACIÓN", v: "The Doctor" }, { l: "CLASIFICACIÓN", v: "Entidad del circo" }, { l: "ROL", v: "Médico del circo" }, { l: "FINALES CONFIRMADOS", v: "Ninguno" }, { l: "APARICIONES CONOCIDAS", v: "Final «Missing» del Día 1; rutas de tienda del Día 2" }].map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4"><span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">{i.l}</span><span className="text-paper text-sm">{i.v}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />MATRIZ DE EVIDENCIA</div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">¿Qué sabemos realmente?</h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                HECHO / ESTADO — PULSA UNA FILA PARA VER POR QUÉ
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact}>
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">{r.fact}</span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${STATUS_STYLES[r.status]}`} data-evidence-status={r.status}>{r.label}</span>
                        <span className="text-faint-paper text-xs">+</span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3" style={{ borderColor: `${accent}55` }}>
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />MECÁNICAS OCULTAS</div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Disparadores de diálogo ocultos</h2>
            <div className="space-y-4">
              {hiddenTriggers.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block" style={{ color: accent, border: `1px solid ${accent}33`, background: `${accent}0D` }}>EVIDENCIA {String(i + 1).padStart(3, "0")}</span>
                  <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />CATÁLOGO DE FINALES</div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Finales de la ruta de The Doctor</h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">SIN FINALES CONFIRMADOS</span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">The Doctor no tiene finales confirmados asociados a una ruta dedicada. Si algún final está ligado específicamente a The Doctor no está verificado.</p>
              <p className="text-muted-paper text-xs mt-3">{endingsStatusEs}</p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />ANÁLISIS DE CONDUCTA</div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Análisis de personalidad</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card"><h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3><p className="text-faint-paper text-sm leading-relaxed">{t.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />CONEXIONES CON TEORÍAS</div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Teorías de fans</h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">Miembros de la comunidad han especulado sobre el rol de The Doctor en la narrativa, incluidas teorías sobre conciencia meta y conexiones con la naturaleza del circo. Si alguna de estas teorías es correcta no está verificado.</p>
              <p className="text-faint-paper text-sm leading-relaxed">Para la lista completa de teorías de la comunidad, consulta el <Link href="/es/theories" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"> centro de teorías</Link>.</p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>ARCHIVOS RELACIONADOS</div>
            <div className="flex flex-wrap gap-2">
              {[{ l: "Todos los personajes", h: "/es/characters" }, { l: "Ticket Taker", h: "/es/characters/ticket-taker" }, { l: "Todas las teorías", h: "/es/theories" }, { l: "Todos los finales", h: "/es/endings" }].map((lnk) => (
                <Link key={lnk.h} href={lnk.h} className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors">{lnk.l}</Link>
              ))}
            </div>
          </div>
        </section>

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
              {[
                { label: "Ver información de la ruta", href: "/walkthroughs/day-2", note: "Rutas de tienda del Día 2 donde aparece The Doctor" },
                { label: "Ver estado de los finales", href: "/guides/endings", note: "Finales confirmados vs planificados en todo el juego" },
                { label: "Guía del Día 1", href: "/walkthroughs/day-1", note: "Contexto del final malo «Missing»" },
                { label: "Enviar evidencia", href: "/es/contribute", note: "Ayúdanos a verificar afirmaciones sobre este personaje" },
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

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />PREGUNTAS FRECUENTES</div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Preguntas y respuestas</h2>
            <div className="space-y-3">
              {faqData.map((f, i) => (
                <details key={i} className="group archive-card">
                  <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none"><span className="pr-4">{f.question}</span><span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span><span className="font-label text-[0.55rem] hidden group-open:inline shrink-0" style={{ color: accent }}>[−]</span></summary>
                  <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">{f.answer}</div>
                </details>
              ))}
            </div>

            <div className="mt-12 border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <p className="text-faint-paper text-xs leading-relaxed">
                {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
              </p>
              <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
                <Link href="/es/" className="text-circus-red hover:opacity-80">
                  ← VOLVER (ES)
                </Link>
                <Link href="/characters/doctor" className="text-faint-paper hover:text-paper">
                  ENGLISH VERSION
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>
      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
