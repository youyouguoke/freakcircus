import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Análisis del personaje Pierrot — Discusión de la comunidad | Freak Circus Hub",
  description:
    "Análisis de la comunidad sobre el personaje de Pierrot en The Freak Circus. Examinamos su naturaleza yandere, su relación con Harlequin y la leyenda de Columbina.",
  keywords: [
    "teoría Pierrot",
    "análisis personaje Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/es/theories/pierrot-remembers-routes",
  },
  openGraph: {
    title: "Análisis del personaje Pierrot — Discusión de la comunidad | Freak Circus Hub",
    description:
      "Análisis de la comunidad sobre el personaje de Pierrot en The Freak Circus. Examinamos su naturaleza yandere, su relación con Harlequin y la leyenda de Columbina.",
    type: "article",
    url: "https://freak-circus.com/es/theories/pierrot-remembers-routes",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Análisis del personaje Pierrot — Discusión de la comunidad | Freak Circus Hub",
    description:
      "Análisis de la comunidad sobre el personaje de Pierrot en The Freak Circus. Examinamos su naturaleza yandere, su relación con Harlequin y la leyenda de Columbina.",
  },
};

export default function EsPierrotAnalysisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            COMMUNITY_ANALYSIS // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot — Análisis de la comunidad
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Discusión y análisis de la comunidad sobre el personaje de Pierrot en The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                ¿Quién es Pierrot?
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot es uno de los dos personajes principales de The Freak Circus, introducido en el
                Día 1 como una figura silenciosa y melancólica. Es descrito como un personaje
                &quot;yandere&quot; — obsesivo y posesivo con el personaje del jugador. Su rival es
                Harlequin, y su conflicto se explica mediante la leyenda de Columbina en el Día 2.
              </p>
              <p className="text-on-surface-variant text-sm">
                Estos son hechos verificados a partir de fuentes oficiales y gameplays de YouTube.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Rasgos de personaje verificados
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Personalidad yandere — obsesiva, posesiva, inicialmente amable</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Rivalidad con Harlequin impulsada por la leyenda de Columbina</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Introducido en el Día 1; la historia se profundiza en las rutas de la tienda del Día 2</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Una de las dos rutas principales de personaje (junto a Harlequin)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Teorías de la comunidad (sin verificar)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Lo siguiente son especulaciones de la comunidad que NO han sido verificadas:
                </p>
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Algunos jugadores reportan que el diálogo de Pierrot cambia tras varias partidas repetidas, lo que sugiere una posible &quot;conciencia de replay&quot; — pero ningún contador oculto ni mecánica de memoria ha sido verificado de forma independiente</li>
                  <li>• Miembros de la comunidad especulan sobre mecánicas de &quot;bucle&quot; en las que el juego rastrea el comportamiento del jugador entre partidas guardadas — esto sigue sin verificarse</li>
                  <li>• Las afirmaciones sobre offsets concretos de archivos de guardado (p. ej., &quot;0x4A20&quot;) y comportamientos específicos de cada build son reportes sin confirmar de la comunidad</li>
                  <li>• Se desconoce si Pierrot tiene un final &quot;verdadero&quot; o una ruta secreta</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Fuentes
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• Gameplays de YouTube — contenido del Día 1 y 2</p>
                <p>• Última verificación: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/es/theories" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Volver a Teorías
            </Link>
            <Link href="/es/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Personaje Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/es/" className="text-circus-red hover:opacity-80">
                ← VOLVER /ES/
              </Link>
              <Link href="/theories/pierrot-remembers-routes" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION →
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
