import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { ITCH_IO_URL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Walkthrough del Día 1 | Freak Circus — Encuentro con Pierrot, café y circo",
  description:
    "Walkthrough del Día 1 de The Freak Circus: encuentro callejero con Pierrot, escena del café, entrada al circo y final del Día 1. Basado en fuentes oficiales y reportes de la comunidad.",
  keywords: [
    "The Freak Circus día 1",
    "walkthrough día 1",
    "encuentro con Pierrot",
    "escena del café",
    "entrada al circo",
    "guía del primer día",
  ],
  openGraph: {
    title: "Walkthrough del Día 1 | Freak Circus — Encuentro con Pierrot, café y circo",
    description:
      "Walkthrough del Día 1 de The Freak Circus: encuentro callejero con Pierrot, escena del café, entrada al circo.",
    type: "article",
    url: "https://freak-circus.com/es/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/es/walkthroughs/day-1",
  },
};

export default function EsDay1Page() {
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
              WALKTHROUGH
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Walkthrough del Día 1
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            El Día 1 de The Freak Circus: el primer encuentro del jugador con Pierrot, la escena del café y el comienzo de su obsesión. Basado en la descripción oficial de itch.io y en reportes de la comunidad.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">RESPUESTA RÁPIDA</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              El Día 1 consiste en conocer a Pierrot.
            </p>
            <p className="text-on-surface-variant text-sm">
              El núcleo del Día 1 es el primer encuentro del jugador con Pierrot: presenciar cómo lo acosan, elegir ayudarlo y convertirse en el objetivo de su obsesión. El Día 1 termina cuando el jugador es secuestrado por Pierrot o abandona el circo por primera vez.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Fuentes:</strong> {ITCH_IO_URL} (oficial) · Varios reportes independientes de jugadores · Verificación cruzada con partidas de la comunidad. Última verificación: agosto de 2026.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            El flujo general del Día 1 está confirmado por la descripción oficial de itch.io. Los detalles concretos de las escenas y las opciones de diálogo provienen de varios reportes independientes de jugadores y no se han verificado línea por línea contra los archivos del juego.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ Verificado — Núcleo oficial
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Descripción oficial de itch.io
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Traducción: «Trabajas en un café y, un día, de camino al trabajo, el destino te hace cruzarte con Pierrot. Ahí es cuando comienza su obsesión. Pero no está solo: su rival de escenario ha decidido unirse al juego…»
            </p>
            <p className="text-on-surface-variant text-xs">
              Fuente: {ITCH_IO_URL}
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Comentario oficial — final del Día 1
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Day 1 ends when you are kidnapped by Pierrot or leave the circus for the first time.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Traducción: «El Día 1 termina cuando Pierrot te secuestra o cuando abandonas el circo por primera vez.»
            </p>
            <p className="text-on-surface-variant text-xs">
              Fuente: comentarios oficiales en itch.io
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Hechos confirmados:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>El núcleo del Día 1 = el jugador conoce a Pierrot y comienza su obsesión</li>
              <li>Harlequin entra como «rival de escenario» de Pierrot</li>
              <li>Fin del Día 1: secuestrado por Pierrot O abandonar el circo</li>
              <li>El Doctor NO aparece en el Día 1 (confirmado como añadido del Día 2)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Línea de tiempo
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            El orden de las escenas se basa en varios reportes independientes de jugadores. Los diálogos concretos y los límites exactos de cada escena pueden variar.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "Mañana",
                title: "Calle — Encuentro con Pierrot",
                desc: "El jugador va de camino al trabajo. Es testigo de cómo unos transeúntes acosan a Pierrot. Elección: ayudarlo o seguir de largo.",
                status: "Multifuente",
              },
              {
                time: "↓",
                title: "Café",
                desc: "Si el jugador ayudó a Pierrot, lo sigue hasta el café. Breve interacción: Pierrot indica que no puede hablar durante las funciones. Agradece al jugador.",
                status: "Multifuente",
              },
              {
                time: "↓",
                title: "Casa",
                desc: "El jugador cierra el café y vuelve a casa. Se ve una figura (posiblemente Pierrot) fuera de la ventana. Le sigue una secuencia de sueños: Pierrot expresa su obsesión.",
                status: "Reporte de la comunidad",
              },
              {
                time: "↓",
                title: "Entrada del circo",
                desc: "El jugador llega al circo con una entrada. El Ticket Taker está en la puerta, comprobando entradas y actuando como guardián.",
                status: "Multifuente",
              },
              {
                time: "↓",
                title: "Carpas",
                desc: "El jugador puede explorar carpas de distintos colores. Cada carpa contiene personajes e historias diferentes.",
                status: "Reporte de la comunidad",
              },
              {
                time: "↓",
                title: "Función de Pierrot",
                desc: "El jugador ve actuar a Pierrot en una de las carpas.",
                status: "Reporte de la comunidad",
              },
              {
                time: "↓",
                title: "Punto de ramificación",
                desc: "Si el jugador acepta comida del circo afecta al resultado. Un camino conduce a ser drogado/secuestrado, conectando con el Día 2.",
                status: "Reporte de la comunidad",
              },
              {
                time: "Noche",
                title: "Fin del Día 1",
                desc: "El jugador es secuestrado por Pierrot O abandona el circo voluntariamente. Esto conecta con el contenido del Día 2.",
                status: "Oficial",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  Estado: {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Personajes que aparecen en el Día 1
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                role: "Personaje central — protagonista del Día 1",
                desc: "El primer encuentro del jugador con Pierrot es el evento central del Día 1. Su obsesión comienza aquí.",
                href: "/es/characters/pierrot",
                status: "Confirmado (oficial)",
              },
              {
                name: "Harlequin",
                role: "Rival de escenario de Pierrot",
                desc: "Entra como competidor de Pierrot. La descripción oficial menciona que «su rival de escenario ha decidido unirse al juego».",
                href: "/es/characters/harlequin",
                status: "Confirmado (oficial)",
              },
              {
                name: "Ticket Taker",
                role: "Guardián de la entrada del circo",
                desc: "Aparece en la entrada del circo para comprobar las entradas. No está en la escena del café.",
                href: "/es/characters/ticket-taker",
                status: "Multifuente",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>Nota:</strong> El Doctor NO aparece en el Día 1. El Doctor es uno de los tres personajes añadidos en la actualización del Día 2, y aparece en contenido de carpas junto a Jester y Ticket Taker. Esto está confirmado en la <Link href="/es/characters/doctor" className="text-primary hover:underline">página del personaje El Doctor</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ⚠️ Sin verificar — Pendiente de confirmación
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Opciones de diálogo concretas
              </h3>
              <p className="text-on-surface-variant text-sm">
                Las opciones de diálogo exactas (p. ej., &quot;Ask / Ignore / Stay Silent&quot; — preguntar / ignorar / guardar silencio) y sus mecánicas de marcadores concretas no se han verificado contra los archivos del juego. Los reportes de la comunidad describen direcciones generales de elección, pero el texto exacto y los resultados no están confirmados.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Contenido de la secuencia de sueños
              </h3>
              <p className="text-on-surface-variant text-sm">
                Varios jugadores reportan una secuencia de sueños después de la escena en casa, pero el contenido exacto y si varía según las elecciones no está verificado.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Detalles del punto de ramificación de la comida
              </h3>
              <p className="text-on-surface-variant text-sm">
                Los reportes de la comunidad mencionan que aceptar comida del circo es un punto de ramificación, pero las mecánicas exactas y todos los resultados posibles no están verificados.
              </p>
            </div>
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
            <Link href="/es/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Personaje Pierrot →</Link>
            <Link href="/es/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Personaje Harlequin →</Link>
            <Link href="/es/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/es/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Walkthrough del Día 2 →</Link>
            <Link href="/es/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Todos los finales →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Última verificación: agosto de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-primary hover:underline">
              ← VOLVER A /ES/
            </Link>
            <Link href="/walkthroughs/day-1" className="text-on-surface-variant hover:underline">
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
