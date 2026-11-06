import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { ENDINGS_BAD, ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guía de todos los finales — Información sobre los finales de The Freak Circus (2026) | Español",
  description: `Lo que sabemos sobre los finales de The Freak Circus. ${ENDINGS_TOTAL} final reportado: ${ENDINGS_BAD} final malo confirmado ("Missing") y ${ENDINGS_PLANNED} finales planeados. Solo "Missing" ha sido verificado por nombre.`,
  keywords: [
    "The Freak Circus todos los finales",
    "The Freak Circus guía de finales",
    "The Freak Circus final Missing",
    "The Freak Circus walkthrough de finales",
  ],
  openGraph: {
    title: "Guía de todos los finales — Información sobre los finales de The Freak Circus",
    description: "Lo que sabemos sobre los finales de The Freak Circus. Solo «Missing» confirmado por nombre.",
    type: "article",
    url: "https://freak-circus.com/es/walkthroughs/all-endings-guide",
  },
  alternates: {
    canonical: "https://freak-circus.com/es/walkthroughs/all-endings-guide",
  },
};

export default function EsAllEndingsGuidePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-endings.webp" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-4 block">
            Guía de finales
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Guía de todos los finales
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-6 leading-relaxed">
            El build actual tiene {ENDINGS_CONFIRMED} final confirmado (&quot;Missing&quot;). La desarrolladora
            ha listado {ENDINGS_PLANNED} finales planeados en itch.io, pero ninguno está implementado todavía.
            No existen pasos de desbloqueo para los finales planeados.
          </p>
        </div>
      </section>

      {/* Unverified Banner */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="high" />
      </div>

      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Summary */}
          <section>
            <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
              Resumen de finales
            </h2>
            <div className="glass-card p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-display text-3xl text-primary">{ENDINGS_TOTAL}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Finales en el build actual</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-green-500">{ENDINGS_BAD}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Final malo (con nombre)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-yellow-500">{ENDINGS_PLANNED}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Finales planeados (sin implementar)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-on-surface/30">—</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Final verdadero/secreto</div>
                </div>
              </div>
              <p className="text-on-surface/50 text-xs mt-4 text-center">
                Fuente: declaraciones oficiales de la desarrolladora — {ENDINGS_BAD} final malo (actual) y {ENDINGS_PLANNED} finales planeados
              </p>
            </div>
          </section>

          {/* Confirmed Ending */}
          <section>
            <h2 className="font-display text-2xl text-green-500 uppercase tracking-widest mb-4">
              ✓ Final confirmado
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <h3 className="font-display text-xl text-on-surface mb-2">&quot;Missing&quot; — Final malo</h3>
              <div className="space-y-3 text-on-surface/70 text-sm">
                <p>
                  YouTube tiene varios vídeos de la escena del «final malo».
                </p>
                <p>
                  <strong>Cómo desbloquearlo:</strong> según el registro de finales, &quot;Missing&quot; es un
                  final malo del Día 1 activado al elegir &quot;do nothing&quot; (no hacer nada) en la
                  confrontación inicial del Día 1.
                </p>
                <p>
                  <strong>Ruta asociada:</strong> ruta de Harlequin — es el final que la mayoría de
                  jugadores encuentra en su primera partida.
                </p>
                <p>
                  <strong>Qué ocurre:</strong> los detalles del contenido narrativo de este final no han
                  sido verificados de forma independiente por nuestro equipo. Los reportes de la comunidad
                  lo describen como una conclusión oscura para la historia de Harlequin.
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href="/endings" className="font-mono text-xs text-primary uppercase hover:underline">
                  Ver página de finales (EN) →
                </Link>
              </div>
            </div>
          </section>

          {/* Planned Endings */}
          <section>
            <h2 className="font-display text-2xl text-yellow-500 uppercase tracking-widest mb-4">
              Finales planeados (aún no implementados)
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500">
              <p className="text-on-surface/70 text-sm mb-4">
                La desarrolladora ha listado <strong>{ENDINGS_PLANNED} finales planeados</strong> en itch.io (el de Pierrot, el de
                Harlequin, el del Protagonista y &quot;All together&quot;), pero <strong>ninguno está implementado
                en el build actual</strong>. La desarrolladora afirma: &quot;the script is still a work in
                progress, so no endings are fully planned yet&quot; (el guion sigue en desarrollo, así que
                ningún final está completamente planeado todavía).
                Cualquier nombre de final concreto que veas en otros sitios está sin verificar y puede ser
                especulación o invención de la comunidad.
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Pierrot's ending (final de Pierrot)",
                    status: "Planeado (no está en el juego)",
                    note: "Listado bajo «What is planned?» en itch.io.",
                  },
                  {
                    label: "Harlequin's ending (final de Harlequin)",
                    status: "Planeado (no está en el juego)",
                    note: "Listado bajo «What is planned?» en itch.io.",
                  },
                  {
                    label: "Protagonist's ending (final del Protagonista)",
                    status: "Planeado (no está en el juego)",
                    note: "Listado bajo «What is planned?» en itch.io.",
                  },
                  {
                    label: "All together",
                    status: "Planeado (no está en el juego)",
                    note: "MC con Pierrot y Harlequin a la vez. Listado en itch.io.",
                  },
                ].map((ending) => (
                  <div key={ending.label} className="bg-surface/50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-on-surface">{ending.label}</span>
                      <span className="font-mono text-[9px] text-yellow-500 uppercase">{ending.status}</span>
                    </div>
                    <p className="text-on-surface/50 text-xs">{ending.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What We Don't Know */}
          <section>
            <h2 className="font-display text-2xl text-on-surface/60 uppercase tracking-widest mb-4">
              Lo que aún no sabemos
            </h2>
            <div className="glass-card p-6">
              <ul className="space-y-3 text-on-surface/60 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Los detalles concretos de los {ENDINGS_PLANNED} finales planeados (ninguno está implementado, así que no hay pasos de desbloqueo para ellos)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Las combinaciones exactas de elecciones necesarias para cada final planeado (cuando se implementen)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Si existe un final «verdadero» que requiera completar el 100%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Cuántos finales se añadirán en el Día 3 cuando se lance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Si el contenido extraído de los archivos del juego (datamined) es realmente accesible en el juego normal</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Sources */}
          <section>
            <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
              Fuentes
            </h2>
            <div className="text-on-surface/40 text-xs space-y-1">
              <p>• itch.io (garula) — Descarga e información oficiales del juego</p>
              <p>• YouTube — Partidas de la comunidad y verificación de finales</p>
              <p>• YouTube — Varios vídeos de escenas de «final malo» y «final bueno» confirman que los finales existen</p>
              <p>• Última verificación: {LAST_VERIFIED_LABEL}</p>
            </div>
          </section>
        </div>
      </article>

      {/* ═══ BARRA DE PIE ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Última verificación: {LAST_VERIFIED_LABEL}.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← VOLVER AL INICIO EN ESPAÑOL /ES/
            </Link>
            <Link href="/walkthroughs/all-endings-guide" className="text-faint-paper hover:text-paper">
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
