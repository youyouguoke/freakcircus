import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { CURRENT_VERSION, ITCH_IO_URL, LAST_VERIFIED_LABEL, PLATFORMS } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Android — Descarga e instalación del APK | Español",
  description:
    "Instala The Freak Circus en Android. Descarga el APK oficial desde itch.io, activa las fuentes desconocidas y sigue la guía de instalación paso a paso. Incluye problemas conocidos y avisos de seguridad.",
  keywords: [
    "The Freak Circus Android",
    "descarga APK",
    "instalar",
    "Android",
    "itch.io",
    "móvil",
    "novela visual",
  ],
  openGraph: {
    title: "The Freak Circus Android — Descarga e instalación del APK",
    description:
      "Descarga e instala el APK oficial de The Freak Circus en Android desde itch.io.",
    type: "website",
    url: "https://freak-circus.com/es/android-installation",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Android — Descarga e instalación del APK",
    description: "Descarga e instala el APK oficial en Android.",
  },
  alternates: {
    canonical: "https://freak-circus.com/es/android-installation",
  },
};

const fileInfo = [
  { label: "Fuente oficial", value: "itch.io", href: ITCH_IO_URL },
  { label: "Build actual", value: CURRENT_VERSION },
  { label: "Plataformas", value: PLATFORMS.join(", ") },
  { label: "Última verificación", value: LAST_VERIFIED_LABEL },
];

const steps = [
  {
    step: "01",
    title: "Descarga el APK",
    description:
      "Ve a la página oficial de itch.io y descarga el archivo APK para Android en tu teléfono.",
  },
  {
    step: "02",
    title: "Permitir fuentes desconocidas",
    description:
      "Abre Ajustes → Seguridad (o Aplicaciones) → activa «Instalar aplicaciones de fuentes desconocidas». La ruta exacta varía según el fabricante.",
  },
  {
    step: "03",
    title: "Instalar el APK",
    description:
      "Abre el archivo descargado desde la barra de notificaciones o la carpeta Descargas, y sigue las instrucciones para instalarlo.",
  },
  {
    step: "04",
    title: "Iniciar y configurar",
    description:
      "Abre el juego y selecciona tu idioma preferido en los ajustes. Tu progreso se guarda localmente en el dispositivo.",
  },
];

const knownIssues = [
  { issue: "Error al introducir el nombre en Android", status: "Conocido" },
  { issue: "El texto se sale de la pantalla en Android", status: "Conocido" },
];

const faqs = [
  {
    question: "¿Cuánto ocupa la versión de Android?",
    answer:
      "Consulta el tamaño actual del archivo en la página oficial de itch.io antes de descargarlo. Este archivo no verifica de forma independiente el tamaño del APK tras cada actualización.",
  },
  {
    question: "¿Puedo jugar en iOS?",
    answer:
      "No. The Freak Circus no está disponible actualmente para iOS. Las plataformas compatibles son Android, Windows, macOS y Linux.",
  },
  {
    question: "¿La versión de Android tiene errores?",
    answer:
      "Sí. La versión para Android tiene problemas conocidos, incluido un error al introducir el nombre y desbordamiento de texto en algunos tamaños de pantalla. La desarrolladora ha reconocido estos problemas.",
  },
];

export default function EsAndroidInstallationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[50vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Última verificación: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus — Versión de Android
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Guía de instalación móvil. Descarga el APK oficial desde itch.io e instálalo en tu teléfono Android.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Ir a la página oficial de itch.io →
          </a>
        </div>
      </section>

      {/* Feedback-driven note (fb_mvrmxj55): game has no official Spanish localization */}
      <section className="bg-surface px-4 md:px-16 py-6">
        <div className="max-w-4xl mx-auto border border-primary/40 p-4 flex gap-3 items-start">
          <span className="text-primary font-[JetBrains_Mono] text-xs tracking-widest shrink-0 mt-0.5">△ NO OFICIAL</span>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            El juego no tiene traducción oficial al español: los idiomas oficiales son inglés, portugués (BR) y chino. Existe una traducción fan hecha por la comunidad (△ no verificado) que suele distribuirse por canales comunitarios, no por itch.io.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {fileInfo.map((item) => (
              <div key={item.label} className="bg-surface-container border border-outline/20 p-4">
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mb-1">{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[Epilogue] text-sm font-bold text-primary hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="font-[Epilogue] text-sm font-bold text-foreground">{item.value}</div>
                )}
              </div>
            ))}
          </div>

          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Pasos de instalación
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="font-[JetBrains_Mono] text-2xl text-primary">{s.step}</div>
                  <div>
                    <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-1">{s.title}</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Problemas conocidos de Android
          </h2>
          <div className="space-y-3 mb-8">
            {knownIssues.map((item) => (
              <div key={item.issue} className="flex justify-between items-center bg-surface-container border border-outline/20 p-4">
                <span className="text-on-surface-variant text-sm">{item.issue}</span>
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase">{item.status}</span>
              </div>
            ))}
          </div>

          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2 uppercase tracking-widest">Aviso de seguridad</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Descarga el APK únicamente desde la página oficial de itch.io. Las versiones descargadas de otros sitios web pueden estar manipuladas o contener malware.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-surface-container border border-outline/20">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-[Epilogue] text-lg font-semibold text-foreground list-none">
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant text-sm border-t border-outline/10">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Páginas relacionadas
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Descarga para todas las plataformas</h3>
              <p className="text-on-surface-variant text-sm mb-4">Consigue la demo para Windows, macOS y Linux.</p>
              <Link href="/es/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Guía de descarga →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Jugar en el navegador</h3>
              <p className="text-on-surface-variant text-sm mb-4">Ejecuta la demo al instante sin instalar nada.</p>
              <Link href="/es/play-online" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Jugar en línea →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">FAQ</h3>
              <p className="text-on-surface-variant text-sm mb-4">Preguntas generales sobre el juego y el archivo.</p>
              <Link href="/es/faq" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Ver FAQ →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Instalar en Android
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Descarga el APK oficial desde itch.io y sigue los pasos anteriores. Gratis, sin necesidad de cuenta.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Ir a la página oficial de itch.io →
          </a>
        </div>
      </section>

      {/* ES footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/es/" className="text-primary hover:underline">
              ← VOLVER AL INICIO EN ESPAÑOL /ES/
            </Link>
            <Link href="/android-installation" className="text-on-surface-variant hover:text-foreground">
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
