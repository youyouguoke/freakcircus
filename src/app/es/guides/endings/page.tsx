import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Finales y rutas — The Freak Circus: confirmados vs planeados | Español",
  description:
    "Todos los finales de The Freak Circus con su estado: 1 final confirmado («Missing», Día 1) y 4 finales planeados de la lista oficial de la desarrolladora. Cada tarjeta muestra el personaje asociado, la evidencia del disparador y la fuente.",
  keywords: [
    "finales The Freak Circus",
    "guía de finales The Freak Circus",
    "rutas The Freak Circus",
    "final Missing The Freak Circus",
    "cuántos finales tiene The Freak Circus",
  ],
  openGraph: {
    title: "Finales y rutas — The Freak Circus: confirmados vs planeados",
    description:
      "1 final confirmado («Missing», Día 1) + 4 finales planeados. Cada tarjeta muestra estado, personaje, evidencia del disparador y fuente.",
    type: "website",
    url: "https://freak-circus.com/es/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finales y rutas — The Freak Circus: confirmados vs planeados",
    description:
      "1 final confirmado («Missing», Día 1) + 4 finales planeados, cada uno con estado, personaje, evidencia del disparador y fuente.",
  },
  alternates: { canonical: "https://freak-circus.com/es/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusLabel: Record<string, string> = {
  CONFIRMED: "Confirmado",
  PLANNED: "Planeado",
  UNVERIFIED: "Sin verificar",
  UNKNOWN: "Desconocido",
};

const characterLinks: Record<string, string> = {
  pierrot: "/es/characters/pierrot",
  harlequin: "/es/characters/harlequin",
  mc: "/es/characters",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

const endingsStatusSentence = `El build actual tiene ${ENDINGS_CONFIRMED} final confirmado («Missing»). La desarrolladora ha listado ${ENDINGS_PLANNED} finales planeados en itch.io, pero ninguno está implementado todavía.`;

export default function EsGuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          GUÍA DE JUGADOR / FINALES Y RUTAS
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          ¿Qué finales existen — y cuáles son reales?
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">RESPUESTA RÁPIDA</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{endingsStatusSentence}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "Final sin nombre"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {statusLabel[e.status] ?? e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">PERSONAJE ASOCIADO</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {e.characterId}
                      </Link>
                    ) : (
                      (e.characterId ?? "Sin asociar")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">DISPARADOR</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Walkthroughs de la comunidad reportan que se activa al elegir «Do nothing» (no hacer nada) en la confrontación inicial del Día 1."
                      : "Sin verificación independiente."}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">EVIDENCIA</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Devlog oficial (previo al Día 2) + dos walkthroughs independientes del Día 1. Día de contenido: Día 1."
                      : "Listado por la desarrolladora en la sección oficial de itch.io «What is planned?» (qué está planeado). Aún no implementado en el build actual."}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/es/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  ARCHIVO COMPLETO DE FINALES (EN) →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          Nuestro{" "}
          <Link href="/endings" className="text-circus-red hover:underline">registro de finales</Link>{" "}
          rastrea {ENDING_REGISTRY.length} finales. Los finales planeados no tienen datos de disparador
          ni de ruta porque aún no existen — no los inventaremos.
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            CÓMO SE CONECTAN LOS FINALES
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            Final → Personaje → Ruta → Evidencia
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "FINAL", desc: "Qué finales existen y su estado", href: "/es/guides/endings", current: true },
              { step: "PERSONAJE", desc: "Quién está ligado a cada final", href: "/es/characters" },
              { step: "RUTA", desc: "Cómo alcanzarlos en el Día 1 y el Día 2", href: "/es/walkthroughs" },
              { step: "EVIDENCIA", desc: "Qué fuente respalda cada afirmación", href: "/es/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-10">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/guides" className="text-circus-red hover:opacity-80">
              ← VOLVER A GUÍAS (ES)
            </Link>
            <Link href="/guides/endings" className="text-faint-paper hover:text-paper">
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
