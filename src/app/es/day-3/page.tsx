import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { ES_FOOTER_NOTE } from "@/i18n/es";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "¿Cuándo sale The Freak Circus Día 3? Estado real del desarrollo | Español",
  description:
    "El Día 3 de The Freak Circus aún no tiene fecha oficial. Estado real: AMA del 28-08-2026 (la desarrolladora espera publicar «este año», sin compromiso), actualización semanal del 18-09-2026, sin beta pública ni build jugable.",
  keywords: [
    "The Freak Circus Día 3",
    "The Freak Circus Day 3 fecha",
    "The Freak Circus cuándo sale",
    "The Freak Circus actualización",
  ],
  alternates: { canonical: "https://freak-circus.com/es/day-3/" },
};

const confirmed = [
  "El desarrollo sigue activo. El blog oficial publica actualizaciones semanales de progreso.",
  "Actualización del 18 de septiembre de 2026: una ruta ya es casi completamente funcional; errores visuales y de diálogo corregidos; al menos 3-4 bocetos placeholder nuevos con variaciones de escena.",
  "En un AMA del 28 de agosto de 2026, la desarrolladora dijo que la prueba beta está tomando bastante tiempo y que espera publicar la actualización «en algún momento de este año».",
];

const unconfirmed = [
  "Fecha de lanzamiento exacta — no existe.",
  "Ventana de beta pública — no anunciada.",
  "Build jugable del Día 3 — no existe ninguna versión pública.",
  "Cambios concretos de rutas o finales del Día 3.",
  "Cualquier APK o mirror que prometa «Day 3 completo».",
];

export default function EsDay3() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ESTADO DEL DESARROLLO · REVISADO 2026-09-23
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            ¿HA SALIDO EL DÍA 3?
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">NO — SIN FECHA OFICIAL</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            La versión actual del juego (<strong className="text-paper">v0.2 Prototype</strong>) incluye el Día 1 y el
            Día 2. El Día 3 está en desarrollo. No existe fecha de lanzamiento, beta pública ni build jugable. Todo lo
            que prometa lo contrario es falso.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-circus-red tracking-widest mb-5">✓ CONFIRMADO</p>
            <ul className="space-y-4">
              {confirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="text-circus-red shrink-0">✓</span>
                  {item}
                </li>
              ))}
              <li className="text-faint-paper text-sm leading-relaxed flex gap-3">
                <span className="text-circus-red shrink-0">✓</span>
                La afirmación «este año» fue expresada como una aspiración, no un compromiso.
              </li>
            </ul>
          </div>
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-faint-paper tracking-widest mb-5">✗ SIN CONFIRMAR / NO EXISTE</p>
            <ul className="space-y-4">
              {unconfirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="shrink-0">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-circus-red/40 bg-circus-red/5 p-5 mb-12">
          <p className="text-sm text-faint-paper leading-relaxed">
            ⚠ <strong className="text-paper">Cuidado con los spoilers falsos.</strong> No hay capturas oficiales del
            Día 3 ni fecha confirmada. Los «tráilers del Día 3» y las «filtraciones» que circulan en redes son
            contenido de fans o especulación, no material oficial.
          </p>
        </div>

        <div className="max-w-3xl mb-12">
          <p className="font-label text-circus-red mb-6">PREGUNTAS FRECUENTES SOBRE EL DÍA 3</p>
          <div className="space-y-4">
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                ¿Puedo jugar el Día 3 ahora?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                No. El build público actual termina al final del Día 2. No hay beta abierta ni acceso anticipado.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                ¿Qué dijo exactamente la desarrolladora sobre la fecha?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                En el AMA del 28 de agosto de 2026 (blog oficial TFC, AMA 2 Parte 24): la prueba beta está tomando
                bastante tiempo y le gustaría publicar la actualización «en algún momento de este año», pero dejó claro
                que no puede prometer nada. No es una fecha.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                ¿Dónde se anunciará el lanzamiento?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                En los canales oficiales: la página de itch.io del juego y el blog oficial de TFC. Cualquier otra fuente
                es secundaria hasta que se confirme allí.
              </p>
            </details>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026 · Fuente: blog oficial TFC (actualizaciones
            semanales y AMA).
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← INICIO (ES)
            </Link>
            <Link href="/day-3-release-date" className="text-faint-paper hover:text-paper">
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
