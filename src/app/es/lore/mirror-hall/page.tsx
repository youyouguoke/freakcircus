import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Escena del Espejo — Momento clave del Día 2 | The Freak Circus en Español",
  description:
    "La escena del espejo en The Freak Circus Día 2 — lo que sabemos sobre este momento de la historia confirmado y las interpretaciones de la comunidad.",
  keywords: [
    "The Freak Circus escena del espejo",
    "espejo Día 2 The Freak Circus",
    "lore The Freak Circus",
    "Mirror Scene The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/es/lore/mirror-hall" },
  openGraph: {
    title: "Escena del Espejo — Momento clave del Día 2 | The Freak Circus en Español",
    description:
      "La escena del espejo en The Freak Circus Día 2 — lo que sabemos sobre este momento de la historia confirmado y las interpretaciones de la comunidad.",
    type: "article",
    url: "https://freak-circus.com/es/lore/mirror-hall",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Escena del Espejo — Momento clave del Día 2 | The Freak Circus en Español",
    description:
      "La escena del espejo en The Freak Circus Día 2 — lo que sabemos sobre este momento de la historia confirmado y las interpretaciones de la comunidad.",
  },
};

const confirmedFacts = [
  <>La escena del espejo existe en el Día 2 — confirmada por múltiples gameplays de YouTube (más de 240 mil reproducciones)</>,
  <>Parece ser un punto de inflexión clave en la narrativa</>,
  <>Forma parte del contenido de la ruta de la carpa del Día 2</>,
];

const communityReads = [
  <>Algunos miembros de la comunidad interpretan el espejo como una representación de la autorreflexión o la dualidad</>,
  <>Otros lo relacionan con la rivalidad Pierrot-Harlequin y el tema de la identidad</>,
  <>Si el espejo tiene mecánicas ocultas (p. ej., mostrar reflejos diferentes según las decisiones) no está verificado</>,
  <>Los números de escena concretos y los detalles técnicos reportados por miembros de la comunidad no han sido confirmados de forma independiente</>,
];

export default function EsMirrorHallPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE // ESCENA_DEL_ESPEJO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            La Escena del Espejo
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Mirror Scene — Momento clave del Día 2
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Un momento clave de la historia en el Día 2 de The Freak Circus.
          </p>
        </div>
      </section>

      {/* Aviso de verificación */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            △ Esta página contiene tanto hechos confirmados como interpretaciones de la comunidad, claramente separados. La clasificación coincide con la versión en inglés, sin cambios de categoría.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-12">
          {/* Confirmado */}
          <div>
            <h2 className="font-archive text-2xl mb-4">Lo que sabemos (verificado)</h2>
            <ul className="space-y-3">
              {confirmedFacts.map((fact, i) => (
                <li key={i} className="flex items-start gap-2 text-faint-paper text-sm leading-relaxed">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interpretaciones de la comunidad */}
          <div>
            <h2 className="font-archive text-2xl mb-4">Interpretaciones de la comunidad (sin verificar)</h2>
            <div className="border border-dark-border border-l-4 border-l-yellow-500 p-6">
              <ul className="space-y-3 text-faint-paper text-sm leading-relaxed">
                {communityReads.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-0.5">△</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Fuentes */}
          <div>
            <h2 className="font-label text-faint-paper text-xs tracking-widest uppercase mb-4">
              Fuentes
            </h2>
            <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
              <p>• YouTube — Tiffany L. &quot;The Freak Circus (Day 1 &amp; 2) Full Walkthrough&quot; (240 mil reproducciones)</p>
              <p>• YouTube — MrClockWorks &quot;The Freak Circus Day 2 All Routes&quot; (170 mil reproducciones)</p>
              <p>• Verificado por última vez: agosto de 2026</p>
            </div>
          </div>
        </div>

        {/* Barra de pie */}
        <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/lore" className="text-circus-red hover:opacity-80">
              ← VOLVER A LORE
            </Link>
            <Link href="/es/theories" className="text-faint-paper hover:text-paper">
              TEORÍAS DE LA COMUNIDAD →
            </Link>
            <Link href="/lore/mirror-hall" className="text-faint-paper hover:text-paper">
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
