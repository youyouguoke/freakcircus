import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { ES_LEGEND, ES_FOOTER_NOTE } from "@/i18n/es";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED, ITCH_IO_URL, PLAYTIME_VALUE } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus en Español — Guía, Personajes y Descarga",
  description:
    "Guía en español de The Freak Circus (juego, no película): qué es, dónde descargarlo en Windows, macOS, Linux y Android, personajes, finales y el estado real del Día 3. Hecha por fans con fuentes oficiales.",
  keywords: [
    "The Freak Circus español",
    "The Freak Circus guía",
    "The Freak Circus descargar",
    "The Freak Circus Día 3",
    "visual novel terror",
    "Pierrot",
    "Harlequin",
  ],
  openGraph: {
    title: "The Freak Circus en Español — Guía, Personajes y Descarga",
    description:
      "Guía en español de The Freak Circus: descarga oficial, personajes, finales y estado del Día 3. Hecha por fans con fuentes oficiales.",
    type: "website",
    url: "https://freak-circus.com/es/",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — Guía en Español" }],
  },
  alternates: { canonical: "https://freak-circus.com/es/" },
};

const taskCards = [
  {
    title: "DESCARGAR Y JUGAR",
    desc: "Windows, macOS, Linux y Android (APK oficial). Solo desde itch.io — sin mirrors de terceros.",
    href: "/es/download/",
    cta: "Ir a la descarga",
  },
  {
    title: "GUÍAS DE JUEGO",
    desc: "Walkthroughs del Día 1 y el Día 2, finales y cómo funciona el guardado de partida.",
    href: "/es/guides/",
    cta: "Ver guías",
  },
  {
    title: "PERSONAJES",
    desc: "Pierrot, Harlequin, El Doctor, Jester, Ticket Taker y Columbina — lo confirmado y lo que solo es teoría.",
    href: "/es/characters/",
    cta: "Ver personajes",
  },
  {
    title: "DÍA 3",
    desc: "¿Cuándo sale? Estado real del desarrollo, con las actualizaciones oficiales — sin rumores.",
    href: "/es/day-3/",
    cta: "Estado del Día 3",
  },
];

const faqs = [
  {
    q: "¿The Freak Circus es una película?",
    a: "No. Es un videojuego: una visual novel de terror psicológico para mayores de 18 años, desarrollada por Neko Bueno. Si buscas «la película de The Freak Circus», lo que quieres es el juego oficial en itch.io.",
  },
  {
    q: "¿Dónde se descarga?",
    a: `Únicamente desde la página oficial de itch.io (${ITCH_IO_URL}). Cualquier otro sitio que ofrezca APKs o instaladores es un mirror no oficial — puede contener versiones viejas o modificadas.`,
  },
  {
    q: "¿Cuándo sale el Día 3?",
    a: "No hay fecha oficial. En un AMA del 28 de agosto de 2026 la desarrolladora dijo que espera publicar la actualización «en algún momento de este año», pero lo presentó como una aspiración, no un compromiso. La actualización semanal del blog oficial (18 de septiembre de 2026) reporta que una ruta ya es casi completamente funcional.",
  },
];

export default function EsLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            GUÍA NO OFICIAL · HECHA POR FANS · FUENTE OFICIAL: ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">GUÍA EN ESPAÑOL</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus es una visual novel de terror psicológico para mayores de 18 años, desarrollada por{" "}
            <strong className="text-paper">Neko Bueno</strong>. No es una película ni una serie: es un juego que se
            obtiene desde itch.io. La versión actual es <strong className="text-paper">{CURRENT_VERSION}</strong> e
            incluye el Día 1 y el Día 2. El Día 3 todavía no ha sido publicado.
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ DÍA 1 + DÍA 2", `◐ ≈${PLAYTIME_VALUE} (comunidad)`, "18+ · GRATUITO"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/es/download/" className="btn-archive btn-archive--filled">
              DESCARGAR EL JUEGO
            </Link>
            <Link href="/es/guides/" className="btn-archive btn-archive--ghost">
              VER GUÍAS
            </Link>
          </div>
        </div>
      </section>

      {/* Task cards */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">¿QUÉ NECESITAS?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Current status */}
      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">ESTADO ACTUAL DEL JUEGO</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">VERSIÓN</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ Fuente oficial: itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">DÍAS DISPONIBLES</p>
              <p className="font-archive text-2xl">Día 1 y Día 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ Confirmado (el Día 2 salió el 3 de diciembre de 2025)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">DURACIÓN</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ Reportado por la comunidad (Día 1 + Día 2)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">FINALES</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} confirmado · {ENDINGS_PLANNED} planeados
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ «Missing» existe en el juego; los {ENDINGS_PLANNED} restantes aún no están implementados
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">DÍA 3</span>
              Sin fecha oficial. AMA del 28-08-2026: la desarrolladora espera publicar la actualización «en algún
              momento de este año» (aspiración, no compromiso). Actualización semanal del 18-09-2026: una ruta casi
              completamente funcional. No existe build público ni beta abierta.
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ El juego cuenta con traducción al español hecha por fans (también al ruso y al indonesio). Las
            localizaciones oficiales del idioma del juego son inglés, portugués (BR) y chino.
          </p>
        </div>
      </section>

      {/* Evidence legend */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">CÓMO LEEMOS LAS EVIDENCIAS</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          Cada afirmación de esta guía lleva una etiqueta. Si algo no está confirmado, lo decimos — no lo presentamos
          como hecho.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {ES_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">PREGUNTAS FRECUENTES</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Footer note */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-16">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/" className="text-circus-red hover:opacity-80">
              VERSIÓN EN INGLÉS (COMPLETA)
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              ITCH.IO OFICIAL
            </a>
            <Link href="/contribute" className="text-faint-paper hover:text-paper">
              CORREGIR ESTA PÁGINA
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <LanguageSwitcher current="es" />
    </main>
  );
}
