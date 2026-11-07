import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Finales de Pierrot — Lo que sabemos | The Freak Circus en Español",
  description:
    "Lo que sabemos sobre los finales asociados a Pierrot en The Freak Circus. Solo «Missing» está confirmado por nombre. La desarrolladora ha listado 4 finales planeados en itch.io, pero ninguno está implementado todavía.",
  keywords: [
    "finales de Pierrot",
    "The Freak Circus finales de Pierrot",
    "finales de la ruta de Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/es/characters/pierrot-endings",
  },
  openGraph: {
    title: "Finales de Pierrot — Lo que sabemos | The Freak Circus en Español",
    description:
      "Lo que sabemos sobre los finales asociados a Pierrot en The Freak Circus. Solo «Missing» está confirmado por nombre. La desarrolladora ha listado 4 finales planeados en itch.io, pero ninguno está implementado todavía.",
    type: "website",
    url: "https://freak-circus.com/es/characters/pierrot-endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finales de Pierrot — Lo que sabemos | The Freak Circus en Español",
    description:
      "Lo que sabemos sobre los finales asociados a Pierrot en The Freak Circus. Solo «Missing» está confirmado por nombre. La desarrolladora ha listado 4 finales planeados en itch.io, pero ninguno está implementado todavía.",
  },
};

export default function EsPierrotEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            FINALES_DE_PERSONAJE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Finales de Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Lo que sabemos sobre los finales asociados a Pierrot en The Freak Circus.
          </p>

          <div className="bg-red-950/30 border-circus-red/40 border rounded-lg px-4 py-3 mb-6">
            <p className="font-[JetBrains_Mono] text-xs font-bold text-paper mb-1">
              🔴 Contenido sin verificar
            </p>
            <p className="text-paper/70 text-xs leading-relaxed">
              Esta página contiene datos del juego no confirmados por fuentes oficiales ni bases de datos cruzadas. Los nombres de finales, detalles de rutas e información de personajes que aparecen abajo pueden ser especulación, reportes de la comunidad o contener errores. Por ahora solo el final malo «Missing» (Día 1) ha sido verificado de forma independiente.
            </p>
            <p className="text-paper/50 text-[10px] mt-2 font-[JetBrains_Mono]">
              Fuentes: VNDB · itch.io · YouTube · Última verificación: agosto de 2026
            </p>
          </div>

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Lo que sabemos</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      La versión actual tiene {ENDINGS_CONFIRMED} final confirmado («Missing»). El desarrollador ha publicado {ENDINGS_PLANNED} finales planificados en itch.io, pero ninguno está implementado todavía.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>La desarrolladora ha listado un final planeado para Pierrot en itch.io, pero no hay detalles ni fecha de implementación</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>El final planeado de Pierrot no tiene nombre revelado ni condiciones de desbloqueo publicadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">✗</span>
                    <span>Los nombres de finales listados anteriormente (&quot;Open Ending B&quot;, &quot;Open Ending C&quot;) no estaban verificados y han sido eliminados</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Reportes de la comunidad (sin verificar)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Algunos jugadores reportan que distintas opciones de diálogo en la ruta de Pierrot llevan a resultados diferentes</li>
                  <li>• Miembros de la comunidad describen opciones tipo «consolar» vs «confesar», pero los detalles no están verificados</li>
                  <li>• Se desconoce si existe un final «secreto» ligado a condiciones específicas</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">Fuentes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Última verificación: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/characters/pierrot" className="font-mono text-xs text-primary uppercase hover:underline">← Personaje Pierrot (EN)</Link>
            <Link href="/es/endings" className="font-mono text-xs text-secondary uppercase hover:underline">Todos los finales →</Link>
          </div>

          <div className="mt-12 border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/es/" className="text-primary hover:underline">
                ← Volver al inicio (ES)
              </Link>
              <Link href="/characters/pierrot-endings" className="text-on-surface/40 hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
