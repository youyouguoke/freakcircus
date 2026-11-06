import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
  currentBuildSummary,
} from "@/lib/site-facts";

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
          <p className="text-on-surface-variant text-lg mb-4">
            El {HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "rival seductor" : HARLEQUIN_ARCHETYPE} — el rival de
            escenario de Pierrot, introducido en el Día 1. Hogar del final malo confirmado &quot;Missing&quot;.
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            {currentBuildSummary()} El build actual tiene {ENDINGS_CONFIRMED} final confirmado
            (&quot;Missing&quot;). La desarrolladora ha listado {ENDINGS_PLANNED} finales planeados en itch.io,
            pero ninguno está implementado todavía. No existe una &quot;ruta verdadera&quot; ni un final
            verdadero en {CURRENT_VERSION}: el final propio de Harlequin está listado por la desarrolladora
            como PLANEADO (uno de los {ENDINGS_PLANNED} finales planeados:{" "}
            {PLANNED_ENDINGS_LIST.join(", ")}), y ninguno está implementado en el build actual. El único
            final que existe es &quot;Missing&quot;, un final malo del Día 1.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Resumen</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin se introduce en el Día 1 como el rival de Pierrot. {HARLEQUIN_DESCRIPTION}
                {" "}La leyenda de Columbina del Día 2 arroja luz sobre el trasfondo de su conflicto con
                Pierrot. Nota: &quot;Missing&quot; es un final del Día 1 — está asociado a la ruta de
                Harlequin en el registro de finales, pero se activa en la confrontación inicial del Día 1,
                antes de cualquier división de rutas.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Lo que sabemos (verificado)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin es uno de los dos personajes principales, introducido en el Día 1 ({HARLEQUIN_ARCHETYPE})</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot; es el {ENDINGS_CONFIRMED} final confirmado — un final malo del Día 1 asociado a la ruta de Harlequin en el registro de finales</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot; se activa eligiendo &quot;Do nothing&quot; (no hacer nada) en la confrontación inicial del Día 1 (devlog oficial + dos walkthroughs independientes)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>La página oficial de itch.io lista {ENDINGS_PLANNED} finales planeados — incluido el final de Harlequin —; ninguno está implementado en {CURRENT_VERSION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>La leyenda de Columbina del Día 2 revela el trasfondo de su conflicto con Pierrot</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">&quot;Missing&quot; — el final malo confirmado</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Final: &quot;Missing&quot;</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Estado:</strong> <span className="text-green-500">CONFIRMADO</span> — el único
                    final implementado en el build actual ({ENDINGS_CONFIRMED} de{" "}
                    {ENDINGS_CONFIRMED + ENDINGS_PLANNED} planeados en total).
                  </p>
                  <p>
                    <strong>Tipo:</strong> final malo, Día 1.
                  </p>
                  <p>
                    <strong>Cómo obtenerlo:</strong> elige &quot;Do nothing&quot; (no hacer nada) en la
                    confrontación inicial del Día 1. El final se resuelve en el circo; El Doctor, Jester y
                    Ticket Taker aparecen en él — confirmado por el devlog pre-Día 2 &quot;Almost
                    there!&quot; de la desarrolladora, corroborado por dos walkthroughs de fans
                    independientes.
                  </p>
                  <p>
                    <strong>Fuentes:</strong> página oficial de itch.io (&quot;1 bad ending&quot;) ·
                    devlog &quot;Almost there!&quot; (noviembre de 2025) · walkthroughs independientes del Día 1.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Reportes de la comunidad (sin verificar)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Los siguientes detalles los reportan miembros de la comunidad (◐ REPORTADO POR LA
                  COMUNIDAD), pero no han sido verificados contra fuentes oficiales ni contra el build
                  actual. Trátalos como pistas, no como hechos:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ Los jugadores reportan opciones de diálogo agresivas (aggressive) y cómicas (comedic) en las escenas de Harlequin</li>
                  <li>◐ Algunos jugadores describen un sistema de elecciones «comedia vs agresión» — ninguna fuente oficial confirma esta mecánica</li>
                  <li>◐ Las escenas de Harlequin en tiendas del Día 2 se describen en partidas comunitarias</li>
                  <li>◐ Se desconoce si el final PLANEADO de Harlequin tiene datos de activador en el build actual</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Consejos</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Guarda antes de la confrontación inicial del Día 1 — elegir &quot;Do nothing&quot; ahí conduce al final malo &quot;Missing&quot;</li>
                  <li>• El Día 1 y el Día 2 están publicados; el Día 3 (y todos los finales planeados, incluido el de Harlequin) aún no — ninguna guía puede desbloquearlos en {CURRENT_VERSION}</li>
                  <li>• Para evitar &quot;Missing&quot; en una primera partida, participa en la confrontación en lugar de no hacer nada</li>
                  <li>• Reportado por la comunidad: guarda antes de las elecciones de diálogo importantes con Harlequin, por si las variantes de escena importan más adelante — sin verificar</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fuentes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Página oficial de itch.io (Garula) — &quot;1 bad ending&quot;, 4 finales planeados</p>
                <p>• Devlog &quot;Almost there!&quot; (noviembre de 2025) — &quot;Missing&quot; es anterior al Día 2; El Doctor/Jester/Ticket Taker aparecen en él</p>
                <p>• Dos walkthroughs de fans independientes — corroboración del activador &quot;do nothing&quot;</p>
                <p>• Última verificación: {LAST_VERIFIED_LABEL}</p>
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
              {ES_FOOTER_NOTE} Última verificación: {LAST_VERIFIED_LABEL}.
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
