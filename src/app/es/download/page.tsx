import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Descargar The Freak Circus — Windows, macOS, Linux y Android | Guía en Español",
  description:
    "Cómo descargar The Freak Circus de forma segura: página oficial de itch.io, versiones para Windows, macOS, Linux y Android (APK), instalación paso a paso y avisos sobre mirrors no oficiales.",
  keywords: [
    "The Freak Circus descargar",
    "The Freak Circus APK",
    "The Freak Circus Android",
    "The Freak Circus itch.io",
    "The Freak Circus gratis",
  ],
  alternates: { canonical: "https://freak-circus.com/es/download" },
};

const platforms = [
  {
    name: "Windows",
    note: "Descarga el build para Windows desde la página oficial de itch.io. Si Windows Defender muestra una advertencia de SmartScreen, verifica que el archivo venga de garula.itch.io.",
  },
  {
    name: "macOS",
    note: "Build para macOS disponible en itch.io. Si macOS advierte que es de un desarrollador no identificado, verifica la fuente antes de abrirlo.",
  },
  {
    name: "Linux",
    note: "Build para Linux disponible en itch.io. Revisa los permisos de ejecución tras descargar.",
  },
  {
    name: "Android (APK)",
    note: "APK oficial en itch.io. Para instalarlo: activa «instalar apps de fuentes desconocidas» solo para este archivo, instala y vuelve a desactivarla. Nunca uses APKs de terceros.",
  },
];

const steps = [
  "Entra en la página oficial de itch.io del juego (enlace abajo). Es la única fuente oficial.",
  "Pulsa «Download» y elige tu plataforma: Windows, macOS, Linux o Android.",
  "El juego es gratuito (con opción de apoyar a la desarrolladora). No necesitas cuenta para descargar.",
  "Ejecuta el archivo descargado. En Windows/macOS puede aparecer una advertencia de seguridad por tratarse de un desarrollador independiente — verifica siempre que la fuente sea itch.io.",
  "En Android, habilita temporalmente «fuentes desconocidas» para instalar el APK oficial, y desactívala después.",
];

const warnings = [
  "No existen mirrors oficiales. Cualquier otro sitio que ofrezca «The Freak Circus APK» o instaladores puede contener versiones viejas, modificadas o malware.",
  "El juego tiene +18 años por contenido de terror psicológico.",
  "La versión actual es v0.2 (Prototype): incluye el Día 1 y el Día 2. El Día 3 todavía no está disponible — desconfía de cualquier sitio que prometa «Day 3 completo».",
];

const faqs = [
  {
    question: "¿Es esta la fuente oficial de descarga?",
    answer: `No. Esta página enlaza a la página oficial de itch.io (${ITCH_IO_URL}). No alojamos, espejamos ni redistribuimos el juego.`,
  },
  {
    question: "¿La descarga cuesta algo?",
    answer:
      "No. El build público oficial es gratuito a través de itch.io. Si aparece la opción de «nombre tu precio», puedes introducir $0.",
  },
  {
    question: "¿Cómo verifico que descargué el juego real?",
    answer:
      "Descarga solo desde la página oficial de itch.io, verifica el nombre de la creadora y evita APKs, mirrors, builds republicados o sitios que prometan contenido filtrado del Día 3.",
  },
  {
    question: "¿Qué contenido incluye el build actual?",
    answer: `El build actual es ${CURRENT_VERSION} con ${RELEASED_DAYS_LABEL} disponibles. Tiene ${ENDINGS_CONFIRMED} final confirmado y ${ENDINGS_PLANNED} finales planificados que aún no están implementados.`,
  },
];

export default function EsDownload() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            FUENTE OFICIAL ÚNICA · ITCH.IO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            DESCARGAR THE FREAK CIRCUS
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            Windows, macOS, Linux y Android (APK oficial). Gratuito. Solo desde{" "}
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-circus-red hover:opacity-80">
              garula.itch.io
            </a>{" "}
            — la página oficial de la desarrolladora Neko Bueno.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="btn-archive btn-archive--filled">
              ABRIR ITCH.IO OFICIAL
            </a>
            <Link href="/es/faq/" className="btn-archive btn-archive--ghost">
              PREGUNTAS FRECUENTES
            </Link>
          </div>
        </div>
      </section>

      {/* Feedback-driven note (fb_mvrmxj55): game has no official Spanish localization */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-dark-border p-4 flex gap-3 items-start">
          <span className="text-circus-red font-label text-xs tracking-widest shrink-0 mt-0.5">△ NO OFICIAL</span>
          <p className="text-faint-paper text-sm leading-relaxed">
            El juego no tiene traducción oficial al español: los idiomas oficiales son inglés, portugués (BR) y chino. Existe una traducción fan hecha por la comunidad (△ no verificado) que suele distribuirse por canales comunitarios, no por itch.io.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red mb-8">PLATAFORMAS</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {platforms.map((p) => (
            <div key={p.name} className="border border-dark-border p-6">
              <h2 className="font-archive text-xl mb-3">{p.name}</h2>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">{p.note}</p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
              >
                DESCARGAR EN ITCH.IO ↗
              </a>
            </div>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">INSTALACIÓN PASO A PASO</p>
        <ol className="max-w-3xl space-y-4 mb-12">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4 border border-dark-border p-5">
              <span className="font-archive text-circus-red text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-faint-paper text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <p className="font-label text-circus-red mb-8">ANTES DE DESCARGAR — LÉELO</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {warnings.map((w) => (
            <p key={w} className="border border-circus-red/40 bg-circus-red/5 p-4 text-sm text-faint-paper leading-relaxed">
              ⚠ {w}
            </p>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">PREGUNTAS FRECUENTES</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {faqs.map((faq, i) => (
            <details key={i} className="group border border-dark-border p-5">
              <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                <span className="pr-4">{faq.question}</span>
                <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span>
                <span className="font-label text-[0.55rem] text-circus-red hidden group-open:inline shrink-0">[−]</span>
              </summary>
              <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">ANTES DE JUGAR</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--pierrot)" }}>
            <h2 className="font-archive text-lg mb-3">Ruta recomendada la primera vez</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              Empieza con la ruta de Pierrot: introduce las mecánicas básicas y es la que más documentación tiene en la comunidad.
            </p>
            <Link href="/es/characters/pierrot" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              GUÍA DE PIERROT →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--harlequin)" }}>
            <h2 className="font-archive text-lg mb-3">Consejos de guardado</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              Guarda antes de cada elección importante. Algunas opciones de diálogo solo aparecen una vez y afectan a múltiples finales.
            </p>
            <Link href="/es/walkthroughs" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              GUÍA PASO A PASO →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--blood-red)" }}>
            <h2 className="font-archive text-lg mb-3">Advertencia de contenido</h2>
            <p className="text-faint-paper text-sm leading-relaxed">
              The Freak Circus contiene temas de terror psicológico, imágenes perturbadoras y contenido para adultos. Clasificado 18+.
            </p>
          </div>
        </div>

        <p className="font-label text-circus-red mb-8">SIGUIENTES PASOS</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <Link href="/es/characters" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">📋</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Guías de personajes</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Rutas paso a paso, análisis de personalidad, disparadores ocultos y finales de cada personaje.
              </p>
            </div>
          </Link>
          <Link href="/es/endings" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🎭</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Completa la historia</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Todos los finales, rutas secretas y contenido oculto explicados con sus condiciones de desbloqueo.
              </p>
            </div>
          </Link>
          <Link href="/es/theories" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🧩</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Teorías de la comunidad</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Investigaciones de fans, teorías y el análisis de lore más profundo de la comunidad.
              </p>
            </div>
          </Link>
        </div>

        <div className="border border-dark-border p-8 text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Consigue la demo oficial</h2>
          <p className="text-faint-paper text-sm mb-8 leading-relaxed">
            Descarga la última versión de forma segura desde la página oficial de itch.io. Gratis, sin necesidad de cuenta.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive btn-archive--filled text-base py-3 px-8"
          >
            IR A LA PÁGINA OFICIAL DE ITCH.IO →
          </a>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← INICIO (ES)
            </Link>
            <Link href="/download" className="text-faint-paper hover:text-paper">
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
