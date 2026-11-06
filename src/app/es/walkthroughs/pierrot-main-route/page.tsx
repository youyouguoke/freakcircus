import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  LAST_VERIFIED_LABEL,
  MAIN_CHARACTERS,
  PIERROT_ARCHETYPE,
  PIERROT_DESCRIPTION,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const metadata: Metadata = {
  title: "Guía de la ruta de Pierrot — Walkthrough comunitario | Freak Circus Hub",
  description: `Guía comunitaria de la ruta de Pierrot en The Freak Circus (${CURRENT_VERSION}). El final propio de Pierrot está listado por la desarrolladora como planeado pero AÚN NO implementado — el build actual solo tiene ${ENDINGS_CONFIRMED} final confirmado ("Missing").`,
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
      `Guía comunitaria de la ruta de Pierrot en The Freak Circus. El final de Pierrot está planeado pero aún no implementado en ${CURRENT_VERSION}; solo "Missing" está confirmado.`,
    type: "website",
    url: "https://freak-circus.com/es/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guía de la ruta de Pierrot — Walkthrough comunitario | Freak Circus Hub",
    description:
      "Guía comunitaria de la ruta de Pierrot. El final de Pierrot está planeado, aún no implementado — solo \"Missing\" está confirmado.",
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
          <p className="text-on-surface-variant text-lg mb-4">
            El payaso melancólico — uno de los {CHARACTERS_COUNT} personajes principales de The Freak Circus.
          </p>

          {/* Estado del build actual — según ENDING_REGISTRY */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">Build actual ({CURRENT_VERSION}):</strong> solo existe{" "}
              {ENDINGS_CONFIRMED} final en el juego — &quot;{missingEnding?.name}&quot; (Día 1,
              final malo). El final propio de Pierrot está listado por la desarrolladora como{" "}
              <strong>planeado pero aún no implementado</strong>. Consulta la{" "}
              <Link href="/es/endings" className="text-primary hover:underline">
                página de finales
              </Link>{" "}
              o{" "}
              <Link href="/es/day-3" className="text-primary hover:underline">
                qué viene después
              </Link>{" "}
              para más detalles.
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Resumen</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot es uno de los {CHARACTERS_COUNT} personajes principales de The Freak Circus (
                {MAIN_CHARACTERS.join(", ")}). Su arquetipo es &quot;{PIERROT_ARCHETYPE}&quot; —{" "}
                {PIERROT_DESCRIPTION} La desarrolladora ha listado &quot;{pierrotEnding?.name}&quot; entre{" "}
                {ENDINGS_PLANNED} finales planeados en la página oficial de itch.io, por eso las guías de la
                comunidad tratan a Pierrot como una de las dos rutas principales de personaje (la otra es la de
                Harlequin). Ten en cuenta que la estructura de rutas basada en días con ramas de personaje es
                oficial, pero la disposición exacta de las ramas no ha sido detallada formalmente por la
                desarrolladora.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Lo que sabemos (verificado)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Pierrot es uno de los {CHARACTERS_COUNT} personajes principales del juego (fuente:
                    sitio oficial/itch.io)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Su arquetipo oficial es &quot;{PIERROT_ARCHETYPE}&quot; — &quot;quiet, watchful, and
                    deeply possessive&quot; (callado, observador y profundamente posesivo) (fuente: thefreakcircus.my)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    La desarrolladora ha listado &quot;{pierrotEnding?.name}&quot; como PLANEADO en la página
                    oficial de itch.io — NO está implementado en el build actual
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    El único final confirmado como existente en {CURRENT_VERSION} es &quot;{missingEnding?.name}
                    &quot; ({missingEnding?.day === "Day 1" ? "Día 1" : missingEnding?.day}, final malo) — y el registro de finales lo asocia con
                    Harlequin, no con Pierrot
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Aparece junto a Harlequin en la historia del Día 1 (fuente: devlog oficial &quot;Almost
                    there!&quot;, noviembre de 2025)
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Finales planeados (aún no implementados)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  La página oficial de itch.io lista {ENDINGS_PLANNED} finales planeados bajo &quot;What is
                  planned?&quot;. Ninguno está en el build actual ({CURRENT_VERSION}) — la desarrolladora
                  señala que el guion aún está en desarrollo.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} — PLANEADO</li>
                  ))}
                </ul>
              </div>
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
                  <li>• Miembros de la comunidad describen escenas del Día 2 con una leyenda de Columbina que aporta trasfondo a la dinámica entre Pierrot y Harlequin — no confirmado oficialmente</li>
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
                  <li>• Conserva tus partidas guardadas — la desarrolladora ha listado el final de Pierrot como planeado, así que futuras versiones pueden ramificarse de otra forma</li>
                  <li>• El build actual solo contiene el contenido del Día 1 y el Día 2; todo lo demás está planeado, no es jugable</li>
                  <li>• Si quieres el único final confirmado (&quot;Missing&quot;, Día 1), consulta la página de finales para conocer su activador reportado por la comunidad</li>
                  <li>• Trata con cautela los walkthroughs detallados elección por elección — las mecánicas de ruta más allá de la estructura por días son reportes de la comunidad</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fuentes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Página oficial de itch.io (Garula) — estado del build {CURRENT_VERSION}, 1 final confirmado, {ENDINGS_PLANNED} finales planeados</p>
                <p>• Devlog oficial &quot;Almost there!&quot; (noviembre de 2025) — presencia de Pierrot y Harlequin en la historia del Día 1</p>
                <p>• Reportes de jugadores de la comunidad — detalles de ruta sin verificar (opciones de diálogo, escenas de tiendas)</p>
                <p>• Última verificación: {LAST_VERIFIED_LABEL}</p>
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
              {ES_FOOTER_NOTE} Última verificación: {LAST_VERIFIED_LABEL}.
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
