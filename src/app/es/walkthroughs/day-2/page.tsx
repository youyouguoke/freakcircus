import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { currentBuildSummary, LAST_VERIFIED_LABEL, PLAYTIME_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guía del Día 2 | The Freak Circus — Doctor, Jester y nuevos personajes",
  description:
    "Guía del Día 2 de The Freak Circus. Doctor, Jester y la expansión del papel de Ticket Taker. Contenido de las tiendas, el Mirror Hall, el espectáculo de marionetas de la tienda púrpura y el pasado de Columbina.",
  keywords: [
    "The Freak Circus día 2",
    "guía día 2",
    "aparición de Doctor",
    "avistamientos de Jester",
    "tienda púrpura",
    "pasado de Columbina",
    "Mirror Hall",
  ],
  openGraph: {
    title: "Guía del Día 2 | The Freak Circus — Doctor, Jester y nuevos personajes",
    description:
      "Guía del Día 2. Doctor, Jester, expansión de Ticket Taker. Contenido de las tiendas y el pasado de Columbina.",
    type: "article",
    url: "https://freak-circus.com/es/walkthroughs/day-2",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/es/walkthroughs/day-2",
  },
};

export default function EsDay2Page() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              PARCIALMENTE VERIFICADO
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              GUÍA
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Guía del Día 2
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            El Día 2 introduce tres personajes nuevos — Doctor, Jester y un papel ampliado para Ticket Taker. El contenido reportado por la comunidad incluye escenas basadas en tiendas, apariciones en el Mirror Hall y elementos del pasado de Columbina.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">RESPUESTA RÁPIDA</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              El Día 2 añade a Doctor y Jester, y expande a Ticket Taker.
            </p>
            <p className="text-on-surface-variant text-sm">
              El Día 2 es la actualización de contenido que introdujo a Doctor (médico del circo), a Jester (trickster/observador) y expandió el papel de Ticket Taker. Los reportes de la comunidad describen escenas basadas en tiendas, apariciones en el Mirror Hall y un espectáculo de marionetas en la tienda púrpura que, según se dice, revela elementos del pasado de Columbina.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Fuentes:</strong> Devlog oficial &quot;Almost there!&quot; (Garula, noviembre de 2025) · Coincide con las páginas /es/characters/doctor y /es/characters/jester · Reportes de partidas de la comunidad. Última verificación: {LAST_VERIFIED_LABEL}. Build actual: {currentBuildSummary()}
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            La introducción de Doctor, Jester y la expansión de Ticket Taker en la actualización del Día 2 está confirmada por el devlog oficial de la desarrolladora y es consistente en varias páginas de este sitio. Los detalles concretos de las escenas provienen de reportes de la comunidad y no se han verificado línea por línea contra los archivos del juego.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ Verificado — Nuevos personajes confirmados
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Personajes añadidos en el Día 2
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              El devlog oficial de la desarrolladora (Garula, noviembre de 2025 — &quot;Almost there!&quot;) confirma que la actualización del Día 2 presenta formalmente a tres personajes, y es consistente con las páginas de personajes de este sitio:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Doctor</strong> — médico del circo; aparece en contenido basado en tiendas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Jester</strong> — trickster/observador; aparece en escenas periféricas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Ticket Taker</strong> — presentado formalmente en el Día 2 tras aparecer en el final malo &quot;Missing&quot; del Día 1</span>
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Consistencia entre páginas
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Esta información es consistente en:
            </p>
            <ul className="space-y-1 text-on-surface-variant text-sm mt-2">
              <li>• Devlog oficial &quot;Almost there!&quot; (noviembre de 2025) — «esta actualización os presentará formalmente a Ticket Taker, Jester y El Doctor»</li>
              <li>• /es/characters/doctor — «Doctor es uno de los tres personajes añadidos en la actualización del Día 2»</li>
              <li>• /es/characters/jester — «Avistamientos del Día 2 y escenas conocidas»</li>
              <li>• /es/characters/ticket-taker — Ticket Taker aparece en el contenido del Día 2</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Doctor Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Doctor — Contenido del Día 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Estado: Sin verificar — detalles concretos de escenas pendientes de confirmación
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Doctor aparece en escenas de terror basadas en tiendas en el contenido del Día 2. Si Doctor tiene una ruta jugable propia con finales específicos está sin verificar. Miembros de la comunidad especulan sobre mecánicas ocultas, pero no existe verificación independiente.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Para el análisis completo del personaje, consulta la <Link href="/es/characters/doctor" className="text-primary hover:underline">página de Doctor</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Jester Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Jester — Avistamientos del Día 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Estado: Reportado por la comunidad — múltiples reportes independientes de jugadores, no verificado contra el build actual
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Aparición en el Mirror Hall",
                status: "REPORTADO POR LA COMUNIDAD",
                desc: "Los jugadores reportan que el reflejo de Jester aparece en el Mirror Hall incluso cuando no está físicamente presente. Los reportes describen que el reflejo se mueve de forma independiente al personaje del jugador, pero el comportamiento exacto está sin verificar.",
              },
              {
                title: "Corrupción del texto de la interfaz",
                status: "REPORTADO POR LA COMUNIDAD",
                desc: "Los jugadores han reportado que el texto de los diálogos muestra caracteres ilegibles o pierde fotogramas mientras Jester está en pantalla. Si es un diseño intencional o un problema de renderizado está sin verificar.",
              },
              {
                title: "Tienda púrpura — Espectáculo de marionetas",
                status: "REPORTADO POR LA COMUNIDAD",
                desc: "Los reportes de la comunidad describen un espectáculo de marionetas en la tienda púrpura que revela elementos del pasado conectados con Columbina, con Jester como aparente titiritero. Algunos jugadores reportan que puede perderse según el momento en que se entra en la tienda. Sin verificar contra el build actual.",
              },
            ].map((scene) => (
              <div key={scene.title} className="archive-card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-sm font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {scene.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">{scene.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              ⚠️ El contenido anterior proviene de múltiples reportes independientes de jugadores y no ha sido verificado con la versión actual del juego. Para el análisis completo del personaje, consulta la <Link href="/es/characters/jester" className="text-primary hover:underline">página de Jester</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Columbina Backstory */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            El pasado de Columbina — Referenciado en el Día 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Estado: Reportado por la comunidad — gameplays de YouTube y reportes comunitarios; consistente con /es/characters/columbina
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Se dice que el contenido del Día 2 hace referencia al pasado de Columbina. Los reportes de la comunidad y los gameplays de YouTube describen los siguientes elementos:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• Columbina era la antigua pareja de Pierrot</li>
              <li>• Harlequin envenenó y devoró a Columbina</li>
              <li>• Sus últimas palabras fueron «save me», que Harlequin malinterpretó como permiso para consumirla</li>
              <li>• El MC se parece a Columbina, por eso Pierrot transfiere su obsesión al MC</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              Fuentes: gameplays de YouTube, reportes de la comunidad — consistente con la página /es/characters/columbina. Sin verificar línea por línea contra los archivos del juego.
            </p>
          </div>
        </div>
      </section>

      {/* Ticket Taker */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Ticket Taker — Expansión del Día 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Estado: Sin verificar — mecánicas concretas pendientes de confirmación
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              El devlog oficial (Garula, noviembre de 2025) confirma que la actualización del Día 2 presenta formalmente a Ticket Taker junto a Jester y El Doctor — un personaje que los jugadores ya habían visto en el final malo &quot;Missing&quot; del Día 1. Las mecánicas y escenas concretas del Día 2 están pendientes de verificación. Miembros de la comunidad han reportado interacciones relacionadas con espejos, pero los detalles exactos están sin verificar.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Para el análisis completo del personaje, consulta la <Link href="/es/characters/ticket-taker" className="text-primary hover:underline">página de Ticket Taker</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Preguntas frecuentes
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "¿Qué pasa en el Día 2?",
                a: "El Día 2 introduce a Doctor, a Jester y expande el papel de Ticket Taker. El contenido reportado por la comunidad incluye escenas relacionadas con Jester (reflejo en el Mirror Hall, corrupción reportada del texto de la interfaz, un espectáculo de marionetas en la tienda púrpura) y elementos del pasado de Columbina. El orden escena por escena sigue verificándose.",
              },
              {
                q: "¿Cuánto dura el Día 2?",
                a: `Los reportes de la comunidad estiman ${PLAYTIME_LABEL} para el Día 1 + Día 2 combinados. No existe una duración verificada por separado solo para el Día 2.`,
              },
              {
                q: "¿Doctor tiene una ruta en el Día 2?",
                a: "Si Doctor tiene una ruta jugable propia con finales específicos está sin verificar. Miembros de la comunidad especulan sobre mecánicas ocultas, pero no existe verificación independiente. Es consistente con la página del personaje Doctor.",
              },
              {
                q: "¿Jester es lo mismo que Ticket Taker?",
                a: "El debate en la comunidad continúa. Algunos teóricos creen que son la misma entidad. Otros sostienen que son distintos. No existe confirmación oficial en ningún sentido. Consulta las páginas de Jester y de Ticket Taker para la discusión completa.",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">
                    expand_more
                  </span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Guías relacionadas
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/es/characters/doctor" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Doctor →</Link>
            <Link href="/es/characters/jester" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jester →</Link>
            <Link href="/es/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/es/characters/columbina" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Columbina →</Link>
            <Link href="/es/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Todos los personajes →</Link>
            <Link href="/es/walkthroughs/day-1" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Día 1 →</Link>
            <Link href="/es/day-3/" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Día 3 →</Link>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Última verificación: {LAST_VERIFIED_LABEL}.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/es/" className="text-primary hover:opacity-80">
              ← VOLVER A /ES/
            </Link>
            <Link href="/walkthroughs/day-2" className="text-on-surface-variant hover:text-foreground">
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
