import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guías de The Freak Circus — Walkthroughs, Finales y Guardado | Español",
  description:
    "Guías de The Freak Circus en español: walkthroughs del Día 1 y Día 2, cómo conseguir el final «Missing», cómo funciona el guardado y guías de personajes. Con niveles de evidencia.",
  keywords: [
    "The Freak Circus guía",
    "The Freak Circus walkthrough",
    "The Freak Circus finales",
    "The Freak Circus final Missing",
    "The Freak Circus guardar partida",
  ],
  alternates: { canonical: "https://freak-circus.com/es/guides" },
};

const intents = [
  {
    title: "QUIERO JUGAR",
    desc: "Descarga oficial para Windows, macOS, Linux y Android, con avisos de seguridad.",
    href: "/es/download/",
    cta: "Descargar",
    lang: null,
  },
  {
    title: "ESTOY JUGANDO",
    desc: "Walkthroughs completos del Día 1 y el Día 2, elección por elección.",
    href: "/es/walkthroughs",
    cta: "Abrir walkthroughs",
    lang: "en",
  },
  {
    title: "QUIERO UN FINAL",
    desc: "Cómo conseguir el final confirmado «Missing» y qué finales están planeados.",
    href: "/es/guides/endings",
    cta: "Guía de finales",
    lang: "en",
  },
  {
    title: "QUIERO CONOCER A UN PERSONAJE",
    desc: "Pierrot, Harlequin, El Doctor, Jester y Ticket Taker: lo confirmado y lo especulado.",
    href: "/es/characters/",
    cta: "Ver personajes",
    lang: null,
  },
  {
    title: "QUIERO SABER QUÉ SIGUE",
    desc: "Estado real del Día 3: sin fecha oficial, con las últimas declaraciones de la desarrolladora.",
    href: "/es/day-3/",
    cta: "Estado del Día 3",
    lang: null,
  },
];

export default function EsGuides() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            GUÍAS · HECHAS POR FANS · CON FUENTES
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">GUÍAS DE JUEGO</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            ¿Qué necesitas? Cada guía distingue lo verificado de lo que solo reporta la comunidad. Las guías marcadas
            con <span className="text-circus-red">EN</span> están en inglés (las walkthroughs detalladas aún no tienen
            traducción).
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {intents.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors flex items-center gap-2">
                {card.title}
                {card.lang && (
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5">
                    {card.lang}
                  </span>
                )}
              </h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="border border-dark-border p-5 mb-12">
          <p className="font-label text-circus-red text-xs tracking-widest mb-3">EL FINAL «MISSING» — RESUMEN RÁPIDO</p>
          <p className="text-faint-paper text-sm leading-relaxed">
            Es el único final implementado en la versión actual. Ocurre en el <strong className="text-paper">Día 1</strong>:
            en la confrontación inicial, elige <strong className="text-paper">«Do nothing»</strong> (no hacer nada). Es un
            final malo. Los otros 4 finales (de Pierrot, Harlequin, el protagonista y uno conjunto) están anunciados por
            la desarrolladora pero <strong className="text-paper">aún no están en el juego</strong>.{" "}
            <Link href="/es/guides/endings" className="text-circus-red hover:opacity-80">
              Guía completa de finales (EN) →
            </Link>
          </p>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← INICIO (ES)
            </Link>
            <Link href="/guides/" className="text-faint-paper hover:text-paper">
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
