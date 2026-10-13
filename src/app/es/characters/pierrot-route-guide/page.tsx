import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guía de la ruta de Pierrot — Walkthrough comunitario | The Freak Circus Español",
  description:
    "Guía comunitaria de la ruta de Pierrot en The Freak Circus. Cubre la presentación del Día 1, el desarrollo del Día 2 y lo que la comunidad ha descubierto sobre la historia de Pierrot.",
  keywords: [
    "Pierrot ruta The Freak Circus",
    "Pierrot walkthrough",
    "The Freak Circus Pierrot",
    "guía Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/es/characters/pierrot-route-guide",
  },
};

export default function EsPierrotRouteGuidePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Guía de la ruta de Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Guía comunitaria de la ruta de Pierrot en The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Resumen
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot es uno de los dos personajes principales de The Freak Circus, presentado
                en el Día 1 como una figura silenciosa y melancólica. Su ruta es una de las dos
                líneas argumentales principales (la otra es la de Harlequin). El Día 2 profundiza
                en su personaje a través de las rutas de las tiendas de campaña y la leyenda de
                Columbina.
              </p>
              <p className="text-on-surface-variant text-sm">
                El juego tiene varios finales — 1 final malo confirmado (&quot;Missing&quot;). La
                desarrolladora ha planeado 4 finales adicionales (el de Pierrot, el de Harlequin,
                el del protagonista y uno conjunto), pero ninguno está implementado todavía. Se
                cree que la ruta de Pierrot está asociada al menos a uno de los finales pendientes,
                aunque las condiciones específicas no han sido verificadas de forma independiente.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Lo que sabemos (verificado)
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot aparece en el Día 1 junto a Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Es descrito como un personaje &quot;yandere&quot; — obsesivo y posesivo</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>El Día 2 revela la leyenda de Columbina, que explica su rivalidad con Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>El Día 2 incluye escenas en tiendas de campaña protagonizadas por Pierrot</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Varios finales están asociados a su ruta (los nombres específicos no están confirmados)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Consejos de la comunidad (sin verificar)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Guarda antes de las elecciones de diálogo importantes — algunas pueden bloquearte en rutas específicas</li>
                  <li>• Miembros de la comunidad describen opciones tipo &quot;comfort&quot; (consolar) vs &quot;confess&quot; (confesar) en el Día 1</li>
                  <li>• El contenido de las tiendas del Día 2 parece ser clave para el desarrollo de la historia de Pierrot</li>
                  <li>• Pueden ser necesarias varias partidas para ver todo el contenido relacionado con Pierrot</li>
                  <li>• La leyenda de Columbina aporta contexto importante para entender a Pierrot</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Fuentes
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Gameplays de YouTube (Tiffany L., MrClockWorks) — confirmación del contenido del Día 1 y 2</p>
                <p>• Última verificación: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Centro de walkthroughs
            </Link>
            <Link href="/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Personaje Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {ES_FOOTER_NOTE} Revisado el 30 de septiembre de 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/es/" className="text-circus-red hover:opacity-80">
                ← VOLVER A INICIO (ES)
              </Link>
              <Link href="/characters/pierrot-route-guide" className="text-faint-paper hover:text-paper">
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
