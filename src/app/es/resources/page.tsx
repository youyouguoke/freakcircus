import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Recursos de Freak Circus | Gráficas para incrustar, guías para compartir y enlaces",
  description:
    "Recursos incrustables gratuitos para creadores de contenido de Freak Circus: gráficas de finales, guías de personajes, tier lists y tarjetas para redes sociales. Enlaza al archivo.",
  keywords: [
    "recursos Freak Circus",
    "embed Freak Circus",
    "gráfica Freak Circus",
    "tier list Freak Circus",
    "infografía Freak Circus",
    "recursos visual novel",
    "guía incrustable",
  ],
  openGraph: {
    title: "Recursos de Freak Circus — Contenido incrustable gratuito",
    description:
      "Recursos incrustables gratuitos para creadores de contenido: gráficas de finales, guías de personajes y tarjetas para redes sociales.",
    type: "website",
    url: "https://freak-circus.com/es/resources",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/es/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "Recursos de Freak Circus — Contenido incrustable gratuito | Freak Circus Hub",
    description:
      "Gráficas de finales, guías de personajes y tarjetas para redes sociales. Enlaza al archivo.",
  },
};

const endingsStatusEs = `El build actual tiene ${ENDINGS_CONFIRMED} final confirmado («Missing»). La desarrolladora ha listado ${ENDINGS_PLANNED} finales planeados en itch.io, pero ninguno está implementado todavía.`;

const embeddableCharts = [
  {
    title: "Resumen de todos los finales",
    description: `Información verificada sobre los finales de The Freak Circus. ${ENDINGS_CONFIRMED} final confirmado (Missing) más ${ENDINGS_PLANNED} finales planeados listados por la desarrolladora.`,
    url: "https://freak-circus.com/endings",
    pageHref: "/es/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Endings Guide\">Freak Circus Endings Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["finales", "guía", "verificado"],
  },
  {
    title: "Mapa de rutas de personajes",
    description: "Mapa interactivo de relaciones entre personajes que muestra todas las rutas, dependencias y conexiones ocultas.",
    url: "https://freak-circus.com/characters",
    pageHref: "/es/characters",
    embedCode: `<a href=\"https://freak-circus.com/characters\" title=\"Freak Circus Character Guide\">Freak Circus Characters</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["personajes", "rutas", "mapa"],
  },
  {
    title: "Tier list de dificultad de finales",
    description: "Información de finales con estado de verificación. Solo «Missing» está confirmado — los finales planeados están claramente etiquetados.",
    url: "https://freak-circus.com/endings",
    pageHref: "/es/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Ending Guide\">Ending Verification Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["finales", "verificación", "guía"],
  },
  {
    title: "Guía de puntos de guardado",
    description: "Ubicaciones de guardado esenciales para todas las rutas con explicaciones de contadores ocultos.",
    url: "https://freak-circus.com/walkthroughs/save-guide",
    pageHref: "/es/guides/save-resume",
    embedCode: `<a href=\"https://freak-circus.com/walkthroughs/save-guide\" title=\"Freak Circus Save Guide\">Save Points Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["guardado", "guía", "esencial"],
  },
];

const socialCards = [
  {
    platform: "Reddit",
    title: "Los finales de The Freak Circus — qué está realmente confirmado vs planeado",
    body: `Llevo siguiendo la situación de los finales en The Freak Circus. ${endingsStatusEs}\n\nGuía verificada: https://freak-circus.com/endings\n\nEste es un archivo mantenido por fans, sin afiliación con la desarrolladora. ¡Las correcciones son bienvenidas!`,
    subreddit: "r/visualnovels",
  },
  {
    platform: "Reddit",
    title: "¿The Freak Circus rastrea tus partidas? Observaciones de la comunidad",
    body: "Algunos jugadores reportan que el diálogo parece cambiar tras partidas repetidas en The Freak Circus. Se debate si es diseño intencional o percepción del jugador.\n\nObservaciones de la comunidad: https://freak-circus.com/theories/pierrot-remembers-routes\n\n¿Alguien más lo ha notado? El juego es gratis en itch.io.",
    subreddit: "r/horrorgaming",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus — análisis de la comunidad sobre el comportamiento de Pierrot entre partidas",
    body: "He estado documentando el diálogo de Pierrot a lo largo de varias partidas. Algunos jugadores reportan cambios que hacen referencia a partidas anteriores, pero esto no ha sido verificado de forma independiente.\n\nAnálisis de la comunidad: https://freak-circus.com/theories/pierrot-remembers-routes\n\nEl juego es gratis en itch.io si quieres comprobarlo por ti mismo.",
    subreddit: "r/visualnovels",
  },
  {
    platform: "Tumblr",
    title: "Los finales de The Freak Circus — guía verificada con lo confirmado y lo planeado",
    body: `Para quien tenga curiosidad sobre los finales de The Freak Circus:\n\n✅ 1 final confirmado ('Missing' — final malo)\n📋 4 finales planeados listados por la desarrolladora (aún no en el juego)\n⚠️ El juego sigue en ${CURRENT_VERSION}\n\nGuía verificada: https://freak-circus.com/endings\nGuías de personajes: https://freak-circus.com/characters\n\n#freakcircus #the-freak-circus #visualnovel #horrorgame #indiegame`,
    tags: ["freakcircus", "visualnovel", "horrorgame"],
  },
  {
    platform: "Tumblr",
    title: "Análisis del personaje Pierrot — por qué es el protagonista de horror VN más complejo",
    body: "Pierrot en The Freak Circus no es solo un payaso triste — es un personaje que parece RECORDAR tus decisiones entre partidas. La comunidad ha documentado cambios de diálogo que hacen referencia a partidas anteriores.\n\nAnálisis completo: https://freak-circus.com/characters/pierrot\n\nLa metanarrativa de este juego es genuinamente inquietante. Es gratis en itch.io.\n\n#freakcircus #pierrot #visualnovel #horrorgame #characteranalysis",
    tags: ["freakcircus", "pierrot", "characteranalysis"],
  },
];

const quickLinks = [
  { label: "Guía de finales", href: "/es/endings", description: `${ENDINGS_CONFIRMED} confirmados + ${ENDINGS_PLANNED} planeados` },
  { label: "Guías de personajes", href: "/es/characters", description: "Walkthroughs de ruta para cada personaje" },
  { label: "Walkthroughs", href: "/es/walkthroughs", description: "Guías día a día para todas las rutas" },
  { label: "Archivo de lore", href: "/es/lore", description: "Cronología, símbolos y significados ocultos" },
  { label: "Teorías de la comunidad", href: "/es/theories", description: "Investigaciones y análisis de fans" },
  { label: "Guía de guardado", href: "/es/guides/save-resume", description: "Ubicaciones clave de guardado y contadores ocultos" },
];

export default function EsResourcesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[40vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">INCRUSTAR</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">COMPARTIR</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ENLACE</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Recursos para enlazar y compartir
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Contenido incrustable gratuito para creadores de contenido, editores de wikis y miembros de la comunidad. Enlaza de vuelta al archivo y ayuda a los jugadores a encontrar la información que necesitan.
          </p>
        </div>
      </section>

      {/* Gráficas y guías incrustables */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Gráficas y guías incrustables</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Copia el fragmento HTML para incrustar estos recursos en tu wiki, blog o post del foro. Los fragmentos de abajo tienen el texto de anclaje en inglés para que los enlaces funcionen en sitios de terceros; solo pedimos un enlace de vuelta a Freak Circus Hub.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {embeddableCharts.map((chart) => (
              <div key={chart.title} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">{chart.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{chart.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {chart.tags.map((tag) => (
                    <span key={tag} className="font-[JetBrains_Mono] text-xs px-2 py-1 border border-outline/30 text-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-surface border border-outline/20 p-3 mb-4">
                  <code className="text-xs text-on-surface-variant break-all">{chart.embedCode}</code>
                </div>
                <Link href={chart.pageHref} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  VER PÁGINA →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publicaciones listas para usar */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Publicaciones listas para usar</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Posts preescritos para Reddit, Tumblr y otras plataformas. Copia, personaliza y publica — solo añade tu propia experiencia.
          </p>
          <div className="space-y-6">
            {socialCards.map((card) => (
              <div key={card.title} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-[JetBrains_Mono] text-xs px-3 py-1 bg-primary text-surface">{card.platform}</span>
                  {card.subreddit && (
                    <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{card.subreddit}</span>
                  )}
                </div>
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <div className="bg-surface border border-outline/20 p-4 mb-4">
                  <pre className="text-sm text-on-surface-variant whitespace-pre-wrap font-sans">{card.body}</pre>
                </div>
                {card.tags && (
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span key={tag} className="font-[JetBrains_Mono] text-xs text-primary">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Directorio de enlaces rápidos */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Directorio de enlaces rápidos</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-surface-container border border-outline/20 p-4 hover:border-primary transition-colors group"
              >
                <div className="font-[JetBrains_Mono] text-xs text-primary mb-1">ENLACE DIRECTO</div>
                <div className="font-[Epilogue] text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </div>
                <div className="text-on-surface-variant text-sm mt-1">{link.description}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mt-2 break-all">
                  freak-circus.com{link.href}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Barra de pie */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/es/" className="text-primary hover:underline">
              ← VOLVER /ES/
            </Link>
            <Link href="/resources" className="text-on-surface-variant hover:text-primary">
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
