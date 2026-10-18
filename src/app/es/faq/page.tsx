import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import {
  CURRENT_VERSION,
  DEVELOPER,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  GAME_GENRE,
  ITCH_IO_URL,
  PLANNED_ENDINGS_LIST,
  PLAYTIME_VALUE,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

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
  alternates: { canonical: "https://freak-circus.com/es/faq" },
};

const sections = [
  {
    title: "Fundamentos del juego",
    items: [
      {
        q: "¿Qué es The Freak Circus?",
        a: `${GAME_GENRE} de ${DEVELOPER}. La build pública actual es ${CURRENT_VERSION}, con ${RELEASED_DAYS_LABEL} disponibles y el Día 3 planificado.`,
      },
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
        q: "¿Es para mayores de 18 años?",
        a: "Sí. Está clasificado como 18+ por terror psicológico, temas maduros, imágenes perturbadoras y contenido relacionado.",
      },
    ],
  },
  {
    title: "Jugabilidad",
    items: [
      {
        q: "¿Cuánto dura?",
        a: `◐ Aproximadamente ${PLAYTIME_VALUE} para el Día 1 + Día 2 juntos, según reportes de la comunidad. Es una estimación, no un dato oficial.`,
      },
      {
        q: "¿Hay un Capítulo 2 (Día 2)?",
        a: "Sí. La build pública actual incluye el Día 1 y el Día 2 completos; el Día 3 está en desarrollo. Si buscas avanzar en el Día 2, la guía paso a paso en español está en /es/walkthroughs/day-2/.",
      },
      {
        q: "¿Cómo funcionan las decisiones?",
        a: "◐ El juego presenta diálogos y decisiones de ruta. Los reportes de la comunidad sugieren que algunas decisiones afectan escenas y resultados de ruta, pero las mecánicas exactas y los desencadenantes ocultos no han sido verificados del todo con la build actual.",
      },
      {
        q: "¿Las decisiones pueden afectar los finales?",
        a: "◐ La build actual tiene un final confirmado, «Missing». Los reportes de la comunidad sugieren que las decisiones pueden afectar los resultados de ruta, pero las condiciones exactas para desencadenar finales siguen sin verificarse.",
      },
      {
        q: "¿Cómo funciona el guardado?",
        a: "◐ Reportado por la comunidad: en navegador usa almacenamiento local; en PC, archivos de guardado en la carpeta del juego (motor Ren'Py). Los detalles exactos (número de ranuras, compatibilidad entre versiones) no están confirmados. Guía detallada: /guides/save-resume/ (en inglés).",
      },
    ],
  },
  {
    title: "Personajes",
    items: [
      {
        q: "¿Quién es Pierrot?",
        a: "Silencioso, atento y profundamente posesivo. Pierrot rara vez dice más de lo necesario, pero su presencia es imposible de ignorar.",
      },
      {
        q: "¿Quién es Harlequin?",
        a: "El rival escénico de Pierrot: carismático, manipulador y peligroso. Su contenido de ruta está presente en la build publicada, mientras que algunos detalles de escenas reportados siguen siendo solo de la comunidad.",
      },
      {
        q: "¿Quién es Jester?",
        a: "◐ Jester es un personaje tramposo/observador asociado con escenas periféricas del Día 2. Las mecánicas específicas, el estado de su ruta y su significado metanarrativo siguen sin verificarse.",
      },
      {
        q: "¿Quién es Ticket Taker?",
        a: "Ticket Taker es el guardián de la entrada del circo, introducido en el Día 1 y ampliado en el Día 2. Si tiene una ruta o finales dedicados no está verificado.",
      },
    ],
  },
  {
    title: "Finales",
    items: [
      {
        q: "¿Cuántos finales tiene?",
        a: `En la versión actual hay ${ENDINGS_CONFIRMED} final implementado («Missing», un final malo del Día 1 que se obtiene eligiendo «Do nothing» al inicio). La desarrolladora anunció ${ENDINGS_PLANNED} finales adicionales, pero ninguno está todavía en el juego.`,
      },
      {
        q: "¿Qué finales están planeados?",
        a: `${ENDINGS_PLANNED} finales están listados como planeados: ${PLANNED_ENDINGS_LIST.join("; ")}. No están implementados en la build actual.`,
      },
      {
        q: "¿El final «Missing» está confirmado?",
        a: "Sí. «Missing» es el único final confirmado actualmente por fuentes oficiales y verificación cruzada de la comunidad.",
      },
    ],
  },
  {
    title: "Actualizaciones",
    items: [
      {
        q: "¿Cuál es la build actual?",
        a: CURRENT_VERSION,
      },
      {
        q: "¿Cuándo sale el Día 3?",
        a: "Sin fecha oficial. AMA del 28-08-2026: la desarrolladora espera publicar la actualización «este año», como aspiración. Actualización semanal del 18-09-2026: una ruta casi funcional. Estado completo: /es/day-3/.",
      },
      {
        q: "¿Hay traducción al español?",
        a: "✓ Sí: existe una traducción al español hecha por fans (también al ruso y al indonesio). El juego en sí está oficialmente en inglés, portugués (BR) y chino. La traducción fan suele distribuirse por canales de la comunidad, no por itch.io.",
      },
      {
        q: "¿Es seguro descargar el APK de otros sitios?",
        a: `No. La única fuente oficial es ${ITCH_IO_URL}. Los mirrors de APK pueden tener versiones viejas o modificadas. Si ya descargaste de otro sitio, compara el nombre del archivo con el de la página oficial.`,
      },
      {
        q: "¿Con qué frecuencia se actualiza este archivo?",
        a: "Las páginas se actualizan cuando cambia la información oficial o cuando se revisan y clasifican los reportes de la comunidad. Los datos de estado del juego fueron verificados por última vez el 2026-08-17.",
      },
      {
        q: "¿Hay spoilers aquí?",
        a: "Sí. Este archivo es para jugadores que ya han empezado el juego o que quieren spoilers y análisis de teorías explícitamente.",
      },
    ],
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
        <div className="space-y-12 mb-12">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-archive text-xl md:text-2xl mb-5 text-paper">
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.items.map((faq) => (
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

      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
