import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import QuickPeek from "@/components/QuickPeek";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  LAST_VERIFIED_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Dónde jugar The Freak Circus — Fuente oficial en itch.io | Freak Circus Hub",
  description:
    "Juega The Freak Circus a través de la fuente oficial de itch.io. Build actual, plataforma, estado del contenido, notas de seguridad y guía de inicio consciente de spoilers.",
  keywords: [
    "The Freak Circus",
    "jugar online",
    "fuente oficial",
    "itch.io",
    "novela visual de terror",
    "juego de navegador",
  ],
  openGraph: {
    title: "Dónde jugar The Freak Circus — Fuente oficial en itch.io",
    description:
      "Build actual, plataforma, estado del contenido, notas de seguridad y guía de inicio para The Freak Circus.",
    type: "website",
    url: "https://freak-circus.com/es/play-online",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dónde jugar The Freak Circus — Fuente oficial en itch.io",
    description: "Build actual, plataforma, estado del contenido y notas de seguridad.",
  },
  alternates: {
    canonical: "https://freak-circus.com/es/play-online",
  },
};

export default function EsPlayOnline() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[60vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Última verificación: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            Juega a The Freak Circus Online
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Experimenta la demo oficial directamente en tu navegador. Sin descargas. Clasificado 18+ por terror psicológico y contenido narrativo perturbador.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ITCH_IO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
            >
              Play Official Demo → (Jugar la demo oficial)
            </a>
            <Link
              href="/es/download"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Download Game (Descargar el juego)
            </Link>
            <Link
              href="/es/android-installation"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Android Installation (Instalación en Android)
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Acerca del juego
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            The Freak Circus es una novela visual de terror psicológico 18+ que esconde más de lo que muestra. El contenido publicado actualmente cubre {RELEASED_DAYS.join(" y ")}; el Día 3 está planeado. El juego utiliza escenas dirigidas por decisiones, y los reportes de la comunidad sugieren cierto comportamiento consciente de las repeticiones — pero las mecánicas técnicas concretas siguen sin verificarse.
          </p>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            El build actual está clasificado como 18+ por temas maduros, incluidos terror psicológico y contenido narrativo perturbador. La estructura de rutas aún se está documentando; trata las afirmaciones concretas sobre completitud de rutas como reportes de la comunidad a menos que estén confirmadas en la página de guía correspondiente.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Free (Gratis)</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Precio</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">{PLAYTIME_VALUE}</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Duración de la demo (comunidad)</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Browser (Navegador)</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Plataforma</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">18+</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Clasificación</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Cómo jugar
          </h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                1. Elige tu ruta
              </h3>
              <p className="text-on-surface-variant text-sm">
                Comienza con la ruta de Pierrot: es la más accesible para jugadores nuevos e introduce las mecánicas centrales, incluido el sistema de decisiones de diálogo y la dinámica comfort/confess (consuelo/confesión). La demo también incluye acceso parcial a la ruta de Harlequin.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                2. Toma decisiones de diálogo
              </h3>
              <p className="text-on-surface-variant text-sm">
                El juego presenta decisiones de diálogo que afectan las relaciones entre personajes y los desenlaces de la ruta. Algunas opciones solo aparecen tras varias partidas. El juego parece registrar el historial de juego, pero los detalles técnicos concretos no han sido verificados de forma independiente.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                3. Descubre contenido oculto
              </h3>
              <p className="text-on-surface-variant text-sm">
                The Freak Circus recompensa las partidas repetidas. Los reportes de la comunidad sugieren que los personajes pueden referirse a decisiones anteriores. La demo contiene el contenido del Día 1 y del Día 2 con {ENDINGS_CONFIRMED} final confirmado.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Controles
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Teclado
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Avanzar texto</span>
                  <span className="font-[JetBrains_Mono] text-primary">Space / Enter</span>
                </div>
                <div className="flex justify-between">
                  <span>Hacer una elección</span>
                  <span className="font-[JetBrains_Mono] text-primary">1 / 2 / 3 / 4</span>
                </div>
                <div className="flex justify-between">
                  <span>Modo automático</span>
                  <span className="font-[JetBrains_Mono] text-primary">A</span>
                </div>
                <div className="flex justify-between">
                  <span>Modo salto</span>
                  <span className="font-[JetBrains_Mono] text-primary">Ctrl</span>
                </div>
                <div className="flex justify-between">
                  <span>Guardar / Cargar</span>
                  <span className="font-[JetBrains_Mono] text-primary">S / L</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Ratón / Táctil
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Avanzar texto</span>
                  <span className="font-[JetBrains_Mono] text-primary">Click / Tap (Clic / Toque)</span>
                </div>
                <div className="flex justify-between">
                  <span>Hacer una elección</span>
                  <span className="font-[JetBrains_Mono] text-primary">Click option (Clic en la opción)</span>
                </div>
                <div className="flex justify-between">
                  <span>Abrir menú</span>
                  <span className="font-[JetBrains_Mono] text-primary">Right-click (Clic derecho)</span>
                </div>
                <div className="flex justify-between">
                  <span>Desplazar el historial</span>
                  <span className="font-[JetBrains_Mono] text-primary">Scroll wheel (Rueda del ratón)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Duración de la demo
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            Los jugadores de la comunidad reportan unos {PLAYTIME_VALUE} para {RELEASED_DAYS.join(" y ")} combinados. El build actual tiene {ENDINGS_CONFIRMED} final confirmado (&quot;Missing&quot;). La desarrolladora ha listado {ENDINGS_PLANNED} finales planeados, pero aún no están implementados.
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">CONTENIDO DE LA DEMO</div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• Contenido del Día 1 y del Día 2</li>
              <li>• Rutas de Pierrot y Harlequin</li>
              <li>• {ENDINGS_CONFIRMED} final confirmado (&quot;Missing&quot;)</li>
              <li>• Leyenda de Columbina (historia de fondo, no jugable)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Jugar o descargar
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Elige cómo quieres experimentar la demo. La versión de navegador funciona al instante, mientras que la versión descargable permite jugar sin conexión en PC, Mac, Linux y Android. Ambas solo están disponibles a través del canal oficial de itch.io: no existen mirrors de terceros, y cualquier sitio que ofrezca una «versión completa» o un APK de terceros puede incluir builds antiguas, modificadas o malware.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Jugar en el navegador
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                No requiere descarga. Tu progreso se guarda automáticamente en el navegador.
              </p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline"
              >
                Play Online → (Jugar online)
              </a>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Descargar
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Obtén la demo para Windows, macOS o Linux desde la página oficial de itch.io.
              </p>
              <Link href="/es/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Download Guide → (Guía de descarga)
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Android
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Instala el APK en Android. Incluye configuración paso a paso y problemas conocidos.
              </p>
              <Link href="/es/android-installation" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Install on Android → (Instalar en Android)
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Guías relacionadas
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Después de jugar la demo, explora estas guías para descubrir contenido oculto y prepararte para la experiencia completa.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Finales
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Todos los finales confirmados con sus condiciones de desbloqueo. La demo contiene avances de finales que se desbloquean por completo en la versión final.
              </p>
              <Link href="/es/endings" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Browse Endings → (Ver finales)
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Personajes
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Conoce a los 5 personajes principales: Pierrot, Harlequin, The Doctor, Jester y Ticket Taker. Columbina es un personaje fallecido en la historia de fondo.
              </p>
              <Link href="/es/characters" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Explore Characters → (Explorar personajes)
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Walkthroughs
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Guías de ruta paso a paso para cada personaje. Guías de alineación perfecta, ubicaciones de disparadores ocultos y mapeo de decisiones.
              </p>
              <Link href="/es/walkthroughs" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                View Walkthroughs → (Ver walkthroughs)
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            ¿Listo para entrar al circo?
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            La demo es gratuita y funciona directamente en tu navegador. No se requiere cuenta. Tu progreso se guarda automáticamente. Juega solo a través del canal oficial de itch.io.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Play Official Demo → (Jugar la demo oficial)
          </a>
        </div>
      </section>

      <section className="bg-surface py-10 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 bg-surface-container p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el {LAST_VERIFIED_LABEL}.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/es/" className="text-primary hover:opacity-80">
              ← VOLVER AL INICIO EN ESPAÑOL /ES/
            </Link>
            <Link href="/play-online" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <QuickPeek theme="surface" />

      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
