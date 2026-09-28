import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ITCH_IO_URL, PLAYTIME_VALUE } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Preguntas frecuentes sobre The Freak Circus | Español",
  description:
    "FAQ en español: es un juego (no una película), dónde descargarlo gratis, plataformas, duración, finales, guardado de partida, traducciones y cuándo sale el Día 3.",
  keywords: [
    "The Freak Circus preguntas",
    "The Freak Circus FAQ",
    "The Freak Circus es gratis",
    "The Freak Circus película o juego",
  ],
  alternates: { canonical: "https://freak-circus.com/es/faq/" },
};

const faqs = [
  {
    q: "¿The Freak Circus es una película?",
    a: "No. Es un videojuego: una visual novel de terror psicológico para mayores de 18 años, desarrollada por Neko Bueno. Si buscas «la película», lo que quieres es el juego oficial en itch.io.",
  },
  {
    q: "¿Es gratis?",
    a: "Sí. Se descarga gratis desde la página oficial de itch.io, con opción voluntaria de apoyar a la desarrolladora. Cualquier sitio que lo cobre o pida registro es innecesario — y sospechoso.",
  },
  {
    q: "¿En qué plataformas está disponible?",
    a: "Windows, macOS, Linux y Android (APK oficial), todos desde itch.io. También hay versión jugable en navegador en la propia página de itch.io. Guía: /es/download/.",
  },
  {
    q: "¿Cuánto dura?",
    a: `◐ Aproximadamente ${PLAYTIME_VALUE} para el Día 1 + Día 2 juntos, según reportes de la comunidad. Es una estimación, no un dato oficial.`,
  },
  {
    q: "¿Cuántos finales tiene?",
    a: `En la versión actual hay ${ENDINGS_CONFIRMED} final implementado («Missing», un final malo del Día 1 que se obtiene eligiendo «Do nothing» al inicio). La desarrolladora anunció ${ENDINGS_PLANNED} finales adicionales, pero ninguno está todavía en el juego.`,
  },
  {
    q: "¿Cómo funciona el guardado?",
    a: "◐ Reportado por la comunidad: en navegador usa almacenamiento local; en PC, archivos de guardado en la carpeta del juego (motor Ren'Py). Los detalles exactos (número de ranuras, compatibilidad entre versiones) no están confirmados. Guía detallada: /guides/save-resume/ (en inglés).",
  },
  {
    q: "¿Hay traducción al español?",
    a: "✓ Sí: existe una traducción al español hecha por fans (también al ruso y al indonesio). El juego en sí está oficialmente en inglés, portugués (BR) y chino. La traducción fan suele distribuirse por canales de la comunidad, no por itch.io.",
  },
  {
    q: "¿Cuándo sale el Día 3?",
    a: "Sin fecha oficial. AMA del 28-08-2026: la desarrolladora espera publicar la actualización «este año», como aspiración. Actualización semanal del 18-09-2026: una ruta casi funcional. Estado completo: /es/day-3/.",
  },
  {
    q: "¿Es seguro descargar el APK de otros sitios?",
    a: `No. La única fuente oficial es ${ITCH_IO_URL}. Los mirrors de APK pueden tener versiones viejas o modificadas. Si ya descargaste de otro sitio, compara el nombre del archivo con el de la página oficial.`,
  },
];

export default function EsFaq() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            PREGUNTAS FRECUENTES · REVISADO 2026-09-23
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">FAQ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Respuestas directas, con etiquetas de evidencia: <span className="text-circus-red">✓ verificado</span>,{" "}
            <span className="text-circus-red">◐ reportado por la comunidad</span>.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-4 mb-12">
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

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">{ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.</p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← INICIO (ES)
            </Link>
            <Link href="/faq" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <LanguageSwitcher current="es" />
    </main>
  );
}
