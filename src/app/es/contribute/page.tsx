import { Metadata } from "next";
import Link from "next/link";
import { CURRENT_VERSION, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contribuye a Freak Circus Hub | Teorías, guías y correcciones de la comunidad",
  description:
    "Ayuda a expandir el archivo de The Freak Circus. Envía teorías, corrige guías, comparte descubrimientos ocultos o contribuye walkthroughs. La comunidad mantiene vivo al circo.",
  keywords: [
    "The Freak Circus contribuir",
    "comunidad The Freak Circus",
    "enviar teoría",
    "teorías de fans",
    "wiki The Freak Circus",
    "correcciones The Freak Circus",
    "guía de la comunidad",
  ],
  openGraph: {
    title: "Contribuye a Freak Circus Hub",
    description:
      "Envía teorías, corrige guías, comparte descubrimientos ocultos. La comunidad mantiene vivo al circo.",
    type: "website",
    url: "https://freak-circus.com/es/contribute",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/es/contribute",
  },
};

const contributionTypes = [
  {
    icon: "🧩",
    title: "Envía una teoría",
    description:
      "¿Tienes una teoría sobre el lore del circo, las conexiones entre personajes o significados ocultos? Publicamos teorías de fans bien documentadas con crédito completo.",
    examples: [
      "La conexión de Columbina con el Primer Incendio del Circo",
      "La teoría sobre la verdadera identidad de The Doctor",
      "Por qué Pierrot recuerda entre bucles",
    ],
    link: "/es/theories",
  },
  {
    icon: "📝",
    title: "Corrige una guía",
    description:
      "¿Encontraste un error en nuestros walkthroughs, condiciones de finales o análisis de personajes? Ayúdanos a mantener el archivo exacto.",
    examples: [
      "Elección de diálogo incorrecta en la lista",
      "Condición de desbloqueo de un final actualizada",
      "Disparador oculto faltante",
    ],
    link: "/es/walkthroughs",
  },
  {
    icon: "🔍",
    title: "Comparte un descubrimiento",
    description:
      "¿Encontraste algo oculto en los archivos del juego, un secreto nuevo o una interacción no documentada? Lo verificamos y lo añadimos con crédito.",
    examples: [
      "Nuevo diálogo oculto en el build actual",
      "Sprite sin usar encontrado en los archivos del juego",
      "Nueva condición de final descubierta",
    ],
    link: "/es/lore",
  },
  {
    icon: "📖",
    title: "Escribe un walkthrough",
    description:
      "¿Conoces en detalle una ruta concreta? Contribuye un walkthrough día por día para rutas de personajes que aún no hemos cubierto.",
    examples: [
      "Documentación de la leyenda de Columbina",
      "Guía de los archivos ocultos de The Doctor",
      "Especulación sobre la ruta de Ticket Taker",
    ],
    link: "/es/walkthroughs",
  },
];

const communityStats = [
  { label: "Teorías de la comunidad", value: "25+" },
  { label: "Variaciones de finales", value: "14" },
  { label: "Rutas de personajes", value: "8+" },
  { label: "Secretos ocultos", value: "40+" },
];

export default function EsContributePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ENVIAR</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">VERIFICAR</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">CRÉDITO</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            El circo te necesita
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Freak Circus Hub es mantenido por la comunidad. Cada teoría, corrección y descubrimiento viene de jugadores como tú. Envía tus hallazgos y recibe crédito en el archivo.
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {communityStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[Creepster] text-2xl text-primary">{stat.value}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Types */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Cómo contribuir</h2>
          <p className="text-on-surface-variant text-sm mb-10 max-w-2xl">
            Elige tu tipo de contribución. Todas las propuestas se revisan y reciben crédito.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contributionTypes.map((type) => (
              <div key={type.title} className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <div>
                    <h3 className="font-[Epilogue] text-xl font-bold text-foreground">{type.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{type.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">EJEMPLOS</div>
                  <ul className="space-y-1">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-on-surface-variant text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">›</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={type.link} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  VER PÁGINAS RELACIONADAS →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Guidelines */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Normas de envío</h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Evidencia requerida</h3>
              <p className="text-on-surface-variant text-sm">
                Todas las propuestas deben incluir evidencia: capturas de pantalla, datos de archivos del juego, marcas de tiempo de vídeo o pasos reproducibles. Las afirmaciones sin verificar se marcan como &quot;Bajo investigación&quot; con crédito completo para quien las descubrió.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Crédito y atribución</h3>
              <p className="text-on-surface-variant text-sm">
                Las personas contribuidoras reciben crédito con su nombre (o alias) en la página correspondiente. Los descubrimientos importantes se destacan en nuestra sección de Descubrimientos de la comunidad. Conservas la propiedad total de tus hallazgos.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Sin spoilers sin etiqueta</h3>
              <p className="text-on-surface-variant text-sm">
                Todos los detalles de finales, condiciones secretas y revelaciones de la trama deben llevar aviso de spoiler. Protegemos a quienes juegan por primera vez mientras documentamos todo para los completistas.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Versión del juego</h3>
              <p className="text-on-surface-variant text-sm">
                Indica siempre la versión del juego al reportar descubrimientos. El contenido puede cambiar entre parches. Versión actual conocida: {CURRENT_VERSION} (verificada por última vez el {LAST_VERIFIED_LABEL}).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">¿Listo para enviar?</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">
            Envía tu descubrimiento, teoría o corrección a nuestro equipo. Revisamos cada propuesta en un plazo de 48 horas.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@freak-circus.com?subject=Community Submission: [Your Topic]"
              className="px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors border-2 border-primary shadow-[4px_4px_0px_#000]"
            >
              Envía tu propuesta por correo
            </a>
            <Link
              href="/es/faq"
              className="px-8 py-4 border border-outline/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-[JetBrains_Mono] text-sm uppercase"
            >
              Leer FAQ
            </Link>
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Únete a la comunidad</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Reddit</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Participa en las discusiones de r/visualnovels y r/horrorgaming. Comparte tus teorías y hallazgos con la comunidad.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">r/visualnovels · r/horrorgaming</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tumblr</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Sigue #freakcircus y #the-freak-circus para fan art, teorías y contenido de la comunidad.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">#freakcircus · #visualnovel</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">YouTube</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Mira partidas, vídeos de teorías y recopilaciones de finales. Crea los tuyos propios y enlaza de vuelta al archivo.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">Let&apos;s Plays · Vídeos de teorías</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
            </p>
            <div className="flex gap-5 font-[JetBrains_Mono] text-xs tracking-widest">
              <Link href="/es/" className="text-primary hover:underline">
                ← VOLVER A /ES/
              </Link>
              <Link href="/contribute" className="text-on-surface-variant hover:text-primary">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
