import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guía de la ruta de Pierrot — Walkthrough comunitario | Freak Circus Hub",
  description:
    "Guía comunitaria de la ruta de Pierrot en The Freak Circus. Cubre la presentación del Día 1, el desarrollo del Día 2 y lo que la comunidad ha descubierto sobre la historia de Pierrot.",
  keywords: [
    "guía ruta Pierrot",
    "walkthrough Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/es/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Guía de la ruta de Pierrot — Walkthrough comunitario | Freak Circus Hub",
    description:
      "Guía comunitaria de la ruta de Pierrot en The Freak Circus. Cubre la presentación del Día 1, el desarrollo del Día 2 y lo que la comunidad ha descubierto sobre la historia de Pierrot.",
    type: "website",
    url: "https://freak-circus.com/es/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guía de la ruta de Pierrot — Walkthrough comunitario | Freak Circus Hub",
    description:
      "Guía comunitaria de la ruta de Pierrot en The Freak Circus. Cubre la presentación del Día 1, el desarrollo del Día 2 y los descubrimientos de la comunidad.",
  },
};

export default function EsPierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Ruta de Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            El payaso melancólico — una de las dos rutas principales de personajes en The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Resumen</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot es presentado en el Día 1 como una figura silenciosa y melancólica. Su ruta
                es una de las dos líneas argumentales principales del juego (la otra es la de
                Harlequin). El Día 2 profundiza en su personaje a través de las rutas de las
                tiendas de campaña y la leyenda de Columbina, que revela la historia detrás de la
                rivalidad entre Pierrot y Harlequin.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Lo que sabemos (verificado)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot es uno de los dos personajes principales presentados en el Día 1</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Es descrito como un personaje &quot;yandere&quot; — obsesivo y posesivo</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>El Día 2 revela la leyenda de Columbina, que explica la rivalidad entre Pierrot y Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Varios finales están asociados a su ruta (los nombres específicos no están confirmados)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Aparece junto a Harlequin en la historia del Día 1</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Reportes de la comunidad (sin verificar)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Los siguientes detalles han sido reportados por miembros de la comunidad, pero no
                  han sido verificados de forma independiente. Las opciones de diálogo específicas,
                  los nombres de las escenas y las mecánicas pueden no ser exactos.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Miembros de la comunidad describen opciones de diálogo que afectan los resultados de la relación</li>
                  <li>• Algunos jugadores reportan opciones tipo &quot;comfort&quot; (consolar) vs &quot;confess&quot; (confesar) en el Día 1</li>
                  <li>• Según los reportes, el Día 2 incluye escenas en tiendas de campaña protagonizadas por Pierrot</li>
                  <li>• El número exacto de puntos de decisión y rutas ramificadas se desconoce</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Consejos</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Guarda antes de las elecciones de diálogo importantes — algunas pueden bloquearte en otras rutas</li>
                  <li>• Completa primero el Día 1 para desbloquear el contenido de las tiendas del Día 2</li>
                  <li>• Presta atención a la leyenda de Columbina en el Día 2 — aporta contexto para entender el comportamiento de Pierrot</li>
                  <li>• Pueden ser necesarias varias partidas para ver todo el contenido relacionado con Pierrot</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fuentes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Gameplays de YouTube (Tiffany L., MrClockWorks) — confirmación del contenido del Día 1 y 2</p>
                <p>• Última verificación: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/es/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Volver al centro de walkthroughs
            </Link>
            <Link href="/es/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Página del personaje Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/es/" className="text-circus-red hover:opacity-80">
                ← VOLVER A INICIO (ES)
              </Link>
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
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
