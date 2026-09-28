import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { ITCH_IO_URL } from "@/lib/site-facts";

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
  alternates: { canonical: "https://freak-circus.com/es/download/" },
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

      <Footer />
      <LanguageSwitcher current="es" />
    </main>
  );
}
