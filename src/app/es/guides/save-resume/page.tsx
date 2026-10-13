import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { CURRENT_VERSION } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guardar y continuar — Archivos de guardado, copias de seguridad y transferencia de The Freak Circus | Español",
  description:
    "Cómo funciona el guardado en The Freak Circus: guardado en navegador y copia de seguridad con Export Saves, carpetas estándar de Ren'Py en escritorio y ubicación de guardado en Android. Cada afirmación etiquetada como verificada, reportada por la comunidad o desconocida.",
  keywords: [
    "The Freak Circus guardar partida",
    "The Freak Circus ubicación de guardado",
    "The Freak Circus copia de seguridad",
    "The Freak Circus Export Saves",
    "The Freak Circus continuar partida",
  ],
  alternates: { canonical: "https://freak-circus.com/es/guides/save-resume" },
  openGraph: {
    title: "Guardar y continuar — Archivos de guardado, copias de seguridad y transferencia de The Freak Circus",
    description:
      "Guardado en navegador, carpetas de guardado en escritorio y ubicación en Android — con etiquetas de evidencia en cada afirmación y desconocidos declarados sin tapujos.",
    type: "website",
    url: "https://freak-circus.com/es/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guardar y continuar — Archivos de guardado, copias de seguridad y transferencia de The Freak Circus",
    description:
      "Guardado en navegador, carpetas de guardado en escritorio y ubicación en Android — con etiquetas de evidencia en cada afirmación.",
  },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusKeyByLabel: Record<string, string> = {
  Verificado: "VERIFIED",
  "Con base": "SUPPORTED",
  "Reportado por la comunidad": "COMMUNITY",
  Desconocido: "UNKNOWN",
};

function StatusTag({ label }: { label: string }) {
  const key = statusKeyByLabel[label] ?? "UNKNOWN";
  return (
    <span className={`font-label text-[0.55rem] px-2 py-0.5 border ${statusBadge[key] ?? statusBadge.UNKNOWN}`}>
      {label}
    </span>
  );
}

const confirmed = [
  {
    claim: "El juego se distribuye como versión de navegador (HTML5) más descargas independientes para Windows, macOS, Linux y Android en la página oficial de itch.io.",
    status: "Verificado",
    source: "Página oficial de itch.io",
  },
  {
    claim: "El juego usa el motor Ren'Py, por lo que su comportamiento de guardado sigue las convenciones de Ren'Py (menús de guardar/cargar dentro del juego y un archivo de datos persistent junto a las partidas).",
    status: "Con base",
    source: "Consistente en múltiples fuentes de la comunidad; no declarado en la página oficial",
  },
];

const browser = [
  "Tu progreso vive en el almacenamiento de tu navegador — no hay cuenta ni sincronización en la nube. Borrar los datos del sitio o cambiar de navegador hace perder tus partidas a menos que las exportes.",
  "Usa el menú Save (guardar) del juego para escribir ranuras de guardado en cualquier momento.",
  "Para hacer una copia de seguridad: abre el menú desplegable de la esquina superior izquierda en la versión de navegador y elige Export Saves (exportar partidas). Esto descarga un savegames.zip que contiene tus archivos .save más el archivo persistent (texto ya visto y estado de desbloqueos).",
  "Para restaurar o cambiar de navegador: usa Import Saves (importar partidas) con tu savegames.zip.",
];

const desktop = [
  "Las versiones independientes almacenan las partidas en la carpeta estándar de Ren'Py de tu sistema operativo: Windows — %APPDATA%/RenPy/<carpeta del juego>/; macOS — ~/Library/Application Support/RenPy/<carpeta del juego>/; Linux — ~/.local/share/RenPy/<carpeta del juego>/.",
  "El nombre exacto de la subcarpeta varía según la build — busca la carpeta modificada más recientemente dentro de RenPy/.",
  "Haz una copia de seguridad copiando la carpeta completa (incluido el archivo persistent) a un lugar seguro. Restáurala copiándola de vuelta y usando el menú Load (cargar) del juego.",
  "Para transferir partidas del navegador a la versión de escritorio: exporta el savegames.zip desde el navegador, coloca los archivos .save y persistent en la carpeta de guardado de Ren'Py de escritorio y luego carga desde el menú Load.",
];

const android = [
  "Las partidas de Android se reportan en /Android/data/garula.thefreakcircus/files/saves/ (el nombre del paquete coincide con el APK oficial de itch.io).",
  "Nota: en Android 11 o superior esta ruta es difícil de alcanzar sin trucos debido al almacenamiento por ámbito (scoped storage). Exportar o hacer copias de seguridad en Android no está verificado.",
];

const unknowns = [
  "El número oficial de ranuras de guardado manual y automático (no documentado por la desarrolladora).",
  "Si las partidas del navegador se transfieren de forma fiable a las versiones de escritorio entre versiones del juego.",
  `Si una futura build del Día 3 leerá las partidas de la build actual (${CURRENT_VERSION}).`,
];

export default function EsSaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          GUÍA DE JUGADOR / GUARDAR Y CONTINUAR
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          ¿Cómo protejo mi progreso?
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">RESPUESTA RÁPIDA</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            En la versión de navegador, tus partidas guardadas viven en el almacenamiento del navegador — usa{" "}
            <strong>Export Saves</strong> (menú desplegable de la esquina superior izquierda) para descargar una
            copia de seguridad. En las versiones de escritorio, las partidas viven en la carpeta estándar de
            Ren&rsquo;Py de tu sistema operativo. Las rutas de Android y el número de ranuras son reportadas por
            la comunidad, no documentadas oficialmente.
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          Nota de corrección: una versión anterior de una guía de guardado hecha por fans (incluida una versión
          anterior de la nuestra) describía un «contador oculto en el desplazamiento 0x4A20 del archivo» y
          números concretos de ranuras de guardado. No pudimos verificar estas afirmaciones con ninguna fuente,
          así que se han eliminado según nuestra política de evidencia.
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            Lo que está confirmado
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">Fuente: {f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Navegador (HTML5)</h2>
            <StatusTag label="Reportado por la comunidad" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {browser.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Desktop */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Escritorio (Windows / macOS / Linux)</h2>
            <StatusTag label="Reportado por la comunidad" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {desktop.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
            <p className="text-faint-paper text-xs mt-5 leading-relaxed">
              Base: comportamiento estándar del motor Ren&rsquo;Py, observado por la comunidad en este juego
              (verificado en 2026-06). La desarrolladora no ha publicado documentación oficial.
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="Reportado por la comunidad" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {android.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Unknowns */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Lo que no sabemos</h2>
            <StatusTag label="Desconocido" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {unknowns.map((u) => (
                <li key={u} className="flex items-start gap-2 text-paper/70 text-sm leading-relaxed">
                  <span className="text-faint-paper mt-0.5">—</span>
                  <span>{u}</span>
                </li>
              ))}
            </ul>
            <p className="text-faint-paper text-xs mt-5">
              No rellenamos estos huecos con conjeturas. Si tienes evidencia verificable,{" "}
              <Link href="/es/contribute" className="text-circus-red hover:underline">envíala →</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">FUENTES Y REVISIÓN</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• Página oficial de itch.io (builds y plataformas) — verificado</p>
            <p>• thefreakcircus.my guía de guardado y copias de seguridad (comunidad, 2026-05) — pasos de exportación/importación en navegador</p>
            <p>• freakcircusguide.click referencia de ubicación de partidas (observado por la comunidad, verificado en 2026-06) — rutas estándar de Ren&rsquo;Py</p>
            <p>• freakcircus.online guía de descarga (comunidad) — ruta de Android</p>
            <p>• Última revisión: 2026-09-21</p>
          </div>
        </section>

        {/* ES footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 21 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/guides/" className="text-circus-red hover:opacity-80">
              ← VOLVER A GUÍAS (ES)
            </Link>
            <Link href="/guides/save-resume" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </article>

      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
