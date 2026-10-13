import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guía de la ruta de Harlequin — Walkthrough de la comunidad | Freak Circus Hub",
  description:
    "Guía de la comunidad para la ruta de Harlequin en The Freak Circus. Cubre su introducción en el Día 1, el final malo «Missing» y lo que la comunidad ha descubierto sobre la historia de Harlequin.",
  keywords: [
    "guía ruta Harlequin",
    "walkthrough Harlequin",
    "The Freak Circus Harlequin",
    "final Missing",
  ],
  alternates: {
    canonical: "https://freak-circus.com/es/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "Guía de la ruta de Harlequin — Walkthrough de la comunidad | Freak Circus Hub",
    description:
      "Guía de la comunidad para la ruta de Harlequin en The Freak Circus. Cubre su introducción en el Día 1, el final malo «Missing» y lo que la comunidad ha descubierto sobre la historia de Harlequin.",
    type: "website",
    url: "https://freak-circus.com/es/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guía de la ruta de Harlequin — Walkthrough de la comunidad | Freak Circus Hub",
    description:
      "Guía de la comunidad para la ruta de Harlequin en The Freak Circus. Cubre el Día 1, el final malo «Missing» y los descubrimientos de la comunidad.",
  },
};

export default function EsHarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // HARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Ruta de Harlequin
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            El seductor rival — una de las dos rutas principales de personaje en The Freak Circus.
            Aquí se encuentra el final malo confirmado «Missing».
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Resumen</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin se introduce en el Día 1 como el seductor rival de Pierrot. Entra en la
                historia como una fuerza competidora, creando un triángulo de deseo, manipulación y
                tensión psicológica. Su ruta es una de las dos principales (la otra es la de
                Pierrot). El final malo confirmado «Missing» está asociado a la ruta de Harlequin.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Lo que sabemos (verificado)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin es uno de los dos personajes principales introducidos en el Día 1</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Es descrito como seductor, manipulador y obsesivo</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Se confirma que el final malo «Missing» está asociado a su ruta</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>YouTube tiene vídeos de la escena «Bad End» que confirman que el final existe</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Su rivalidad con Pierrot es un elemento central de la trama, impulsada por la leyenda de Columbina</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">«Missing» — el final malo confirmado</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Final: «Missing»</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Estado:</strong> <span className="text-green-500">CONFIRMADO</span> — el único final
                    confirmado por nombre en cualquier fuente oficial o wiki.
                  </p>
                  <p>
                    <strong>Cómo obtenerlo:</strong> los reportes de la comunidad sugieren que es el final
                    estándar que la mayoría de jugadores encuentra en su primera partida de la ruta de
                    Harlequin. Los requisitos concretos de elección no han sido verificados de forma
                    independiente.
                  </p>
                  <p>
                    <strong>Fuente:</strong> partidas en YouTube confirman «Missing» como el único final con nombre.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Reportes de la comunidad (sin verificar)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Los siguientes detalles los reportan miembros de la comunidad, pero no han sido
                  verificados de forma independiente:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Los jugadores reportan opciones de diálogo agresivas (aggressive) y cómicas (comedic) en las escenas de Harlequin</li>
                  <li>• Según reportes, el Día 2 incluye escenas ambientadas en la tienda que involucran a Harlequin</li>
                  <li>• Algunos jugadores describen un sistema de elecciones «comedia vs agresión»</li>
                  <li>• Se desconoce el número exacto de finales vinculados a Harlequin más allá de «Missing»</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Consejos</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Guarda antes de las decisiones de diálogo importantes — las opciones agresivas (aggressive) y cómicas (comedic) pueden llevar a resultados diferentes</li>
                  <li>• El final «Missing» parece ser el predeterminado — prueba otras elecciones para encontrar alternativas</li>
                  <li>• Completa primero el Día 1 para desbloquear el contenido de la tienda del Día 2</li>
                  <li>• Entender la leyenda de Columbina del Día 2 añade contexto a las motivaciones de Harlequin</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fuentes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Partidas en YouTube — confirmación de la escena «Bad End»</p>
                <p>• Última verificación: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Volver al centro de walkthroughs (EN)
            </Link>
            <Link href="/es/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              Página de personaje de Harlequin →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/es/" className="text-circus-red hover:opacity-80">
                ← VOLVER AL INICIO EN ESPAÑOL /ES/
              </Link>
              <Link href="/walkthroughs/harlequin-true-route" className="text-faint-paper hover:text-paper">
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
