import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Tracker de Lanzamiento del Día 3 de Freak Circus — Sin fecha anunciada (Verificado) | Español",
  description:
    "Tracker verificado del Día 3 de The Freak Circus: no hay fecha de lanzamiento oficial anunciada ni build público. Última verificación contra fuentes oficiales — actualizaciones confirmadas, desmentidos de rumores y dónde consultar las noticias oficiales.",
  keywords: [
    "The Freak Circus Día 3 fecha de lanzamiento",
    "Freak Circus v0.3",
    "lanzamiento del Día 3",
    "actualización Freak Circus",
    "Día 3 confirmado",
    "desarrollo Freak Circus",
    "estado del Día 3",
    "roadmap Freak Circus",
  ],
  openGraph: {
    title: "Tracker de Lanzamiento del Día 3 de Freak Circus — Sin fecha anunciada (Verificado)",
    description:
      "Tracker verificado del Día 3 de The Freak Circus: no hay fecha de lanzamiento oficial anunciada ni build público. Actualizaciones confirmadas, desmentidos de rumores y fuentes oficiales.",
    type: "article",
    url: "https://freak-circus.com/es/day-3",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tracker de Lanzamiento del Día 3 de Freak Circus — Sin fecha anunciada (Verificado)",
    description:
      "Tracker verificado del Día 3 de The Freak Circus: no hay fecha de lanzamiento oficial anunciada ni build público. Actualizaciones confirmadas, desmentidos de rumores y fuentes oficiales.",
  },
  alternates: {
    canonical: "https://freak-circus.com/es/day-3",
  },
};

const LAST_VERIFIED = "2026-12-30";

/* Etiquetas de estado: alineadas con la clasificación de src/lib/site-facts y el glosario ES */
const badge = {
  confirmed: "bg-primary/15 text-primary border-primary/40",
  unknown: "bg-surface-container text-on-surface-variant border-outline/30",
  unverified: "bg-blood/10 text-blood border-blood/40",
  theory: "bg-tertiary/10 text-tertiary border-tertiary/40",
} as const;

type BadgeKind = keyof typeof badge;

function StatusBadge({ kind, children }: { kind: BadgeKind; children: React.ReactNode }) {
  return (
    <span className={`font-[JetBrains_Mono] text-[11px] px-2 py-0.5 border whitespace-nowrap ${badge[kind]}`}>
      {children}
    </span>
  );
}

const faqData = [
  {
    q: "¿Cuándo es la fecha de lanzamiento del Día 3 de Freak Circus?",
    a: "No se ha anunciado ninguna fecha de lanzamiento oficial. La desarrolladora no ha proporcionado una fecha concreta, una ventana de acceso a la beta ni un build jugable del Día 3.",
  },
  {
    q: "¿El Día 3 está confirmado?",
    a: "El Día 3 está en desarrollo activo — confirmado por el roadmap público de la desarrolladora y las actualizaciones semanales del blog. Sin embargo, «en desarrollo» no es lo mismo que «publicado» o «fecha anunciada».",
  },
  {
    q: "¿El Día 3 está en beta?",
    a: "Hay una beta cerrada en curso: la desarrolladora confirmó el 29 de octubre de 2026 que las primeras pruebas beta ya están en marcha, y la actualización semanal del 30 de octubre describe la corrección de partes de la beta. No hay registro público, ventana ni build de la beta.",
  },
  {
    q: "¿Puedo jugar el Día 3 ahora?",
    a: `No. No existe ningún build público, beta ni acceso anticipado del Día 3. La versión pública actual es ${CURRENT_VERSION}. Cualquier sitio que ofrezca una descarga del Día 3, un APK o un build filtrado es no verificado y potencialmente inseguro.`,
  },
  {
    q: "¿Mis partidas guardadas se transferirán al Día 3?",
    a: "La desarrolladora no ha confirmado los detalles de compatibilidad de partidas guardadas. Según las prácticas habituales de las visual novels, las partidas podrían transferirse, pero no está garantizado.",
  },
  {
    q: "¿Qué contenido incluirá el Día 3?",
    a: "No se ha publicado ninguna lista oficial de contenido. La especulación de la comunidad incluye nuevos finales, rutas de personajes ampliadas y la historia de Ticket Taker — pero nada de esto está confirmado.",
  },
  {
    q: "¿Son reales los videos del Día 3 en YouTube?",
    a: "No. En la última verificación no existe ningún build público del Día 3. Los videos de YouTube que afirman mostrar contenido del Día 3, filtraciones o escenas desbloqueadas usan contenido fabricado, modificado o especulativo.",
  },
  {
    q: "¿Qué debería hacer mientras espero el Día 3?",
    a: `Juega el build actual ${CURRENT_VERSION}. El build actual tiene 1 final confirmado («Missing»). La desarrolladora ha planeado ${ENDINGS_PLANNED} finales adicionales, pero ninguno está implementado aún. Lee el archivo de lore y guarda partida antes de cada elección importante.`,
  },
];

/* Tabla de estado de lanzamiento: elemento / estado / base */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "Fecha de lanzamiento del Día 3", kind: "unknown", status: "Sin anunciar", note: "La desarrolladora no ha dado ninguna fecha en ningún momento" },
  { item: "Build público jugable", kind: "unknown", status: "Ninguno", note: `itch.io sigue sirviendo ${CURRENT_VERSION} (${RELEASED_DAYS_LABEL})` },
  { item: "Anuncio oficial de lanzamiento", kind: "unknown", status: "No realizado", note: "No hay ninguna publicación de lanzamiento en los canales oficiales" },
  { item: "Progreso del desarrollo", kind: "confirmed", status: "Pruebas beta del Día 3 en curso (desde octubre de 2026)", note: "Publicación de la desarrolladora 2026-10-29 + actualización semanal 2026-11-27 (imágenes, diálogos y sonido de una ruta sincronizados; un final añadido completado) + actualización de programación 2026-12-11 (solo programación cerca de la mitad) + actualización de progreso general 2026-12-19 (actualización \"de hecho a mitad de camino\" — todo funciona, solo quedan algunas artes; dos finales malos incluidos)" },
  { item: "Beta pública", kind: "unknown", status: "No disponible", note: "Solo beta cerrada; sin registro ni ventana anunciados" },
  { item: "Disponibilidad del «Chapter 3»", kind: "unknown", status: "No confirmado", note: "«Chapter 3» es el nombre comunitario de la misma actualización del Día 3" },
];

const officiallyConfirmed = [
  "La actualización está en desarrollo activo por la creadora única (publicación de aclaración de canon, 2026-10-05).",
  "El guion de la actualización está terminado; la programación y el arte son el trabajo restante (roadmap + actualizaciones semanales desde mediados de 2026).",
  "Una beta cerrada está en curso: las primeras pruebas beta comenzaron antes del 2026-10-29; la semana del 2026-10-30 se dedicó a corregir partes de la beta para que funcionen y se presenten correctamente (publicaciones oficiales, 2026-10-29 / 2026-10-30).",
  "La beta del Día 3 cubre aproximadamente el 30–40% de lo que incluirá la actualización — la estimación de alcance de la propia desarrolladora, no un calendario (actualización semanal, 2026-10-16).",
  "La desarrolladora quiere publicar la actualización en algún momento de este año, pero no puede prometer una fecha (AMA oficial, 2026-08-28).",
  `El build público actual es ${CURRENT_VERSION} con un final confirmado («Missing»); ${ENDINGS_PLANNED} finales adicionales están planeados pero no implementados (planificación oficial de FAQ + verificación dentro del juego).`,
  "Solo los blogs oficiales y las redes sociales oficiales cuentan como confirmación de canon; los blogs personales de moderadores no (declaración de la desarrolladora, 2026-10-05).",
];

/* Vigilancia de desinformación: se responde a afirmaciones, sin nombrar sitios */
const misinformationWatch = [
  {
    claim: "«Descarga completa del Día 3» o archivos APK del Día 3",
    evidence: `No existe ningún build público del Día 3; la única distribución legítima es la página oficial de itch.io, que sigue sirviendo ${CURRENT_VERSION} (verificado el ${LAST_VERIFIED}). Las copias no autorizadas suelen incluir adware.`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "FALSO / INSEGURO",
  },
  {
    claim: "Gameplay filtrado del Día 3 o videos de escenas desbloqueadas",
    evidence: "Sin ningún build público ni filtrado disponible, las imágenes presentadas como Día 3 no pueden proceder del juego real. El contenido fabricado, modificado o especulativo es común en este nicho.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "NO ES GAMEPLAY REAL",
  },
  {
    claim: "Fechas concretas del Día 3 compartidas en redes sociales",
    evidence: "La desarrolladora afirmó que no hay una fecha fijada y que no puede prometer nada (AMA oficial, 2026-08-28). Cualquier fecha concreta no publicada a través de canales oficiales no procede de la desarrolladora.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "NO OFICIAL",
  },
  {
    claim: "Guías detalladas de mecánicas, estadísticas y finales del Día 3",
    evidence: "La beta cerrada cubre solo ~30–40% de la actualización (estimación de la desarrolladora, 2026-10-16) y el diálogo aún se está terminando (2026-10-30). Las guías de mecánicas completas antes del lanzamiento son especulación, no verificación.",
    verdict: "theory" as BadgeKind,
    verdictLabel: "ESPECULACIÓN",
  },
  {
    claim: "«El Día 3 está cancelado / abandonado»",
    evidence: "Contradicho por las actualizaciones semanales de desarrollo hasta el 2026-12-19 y por la beta cerrada en curso (publicaciones oficiales).",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "CONTRADICHO",
  },
];

const officialSources = [
  {
    name: "Página oficial de itch.io",
    url: "https://garula.itch.io/the-freak-circus",
    note: "Build público actual, archivos y la única descarga legítima.",
  },
  {
    name: "Devlog oficial de itch.io",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "Publicaciones de lanzamiento y anuncios de versiones, directamente de la desarrolladora.",
  },
  {
    name: "Blog oficial TFC",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "Actualizaciones semanales de desarrollo del Día 3 y declaraciones de la desarrolladora, publicadas en el Tumblr oficial de la creadora (@freakcircusofhorrors).",
  },
  {
    name: "Redes sociales de la desarrolladora",
    url: null,
    note: "El roadmap Tumblr de la creadora y las cuentas oficiales de X. Según la desarrolladora (2026-10-05), estos son los canales de confirmación de canon.",
  },
];

const changeLog = [
  {
    date: "2026-12-30",
    change: "Fuentes comprobadas: añadida la nota del 2026-12-23 \"Quick note about Lolja!\" (Lolja verifica pedidos internacionales uno a uno por correo; promoción 2x1 con póster hasta el 07-01-2027), el post de fiestas del 2026-12-25 (felicitaciones del equipo — sin información de desarrollo), el post de Patreon de la creadora del 2026-12-26 (\"Sorry guys\": actualización semanal pospuesta al miércoles 30 de diciembre, prometiendo \"mucho que mostrar\") y el post del 2026-12-29 \"Last call before the curtain falls~\" (la campaña oficial de deskmats con EpicDesk y SnowDay Media termina el 31-12-2026). Sitemap de Patreon también comprobado: la actividad más reciente es el extra \"Echoes of the past - Doctor\" del 24-12-2026 y la votación \"Echoes of the Past - vote\" del 29-12-2026 — sin posts de desarrollo. La página oficial de itch.io sigue sirviendo v0.2 (cuatro archivos); devlog sin cambios; último post del Bluesky de la creadora el 2026-12-16. Estado sin cambios: sin fecha de lanzamiento, sin build público.",
    source: "Blog oficial TFC (2026-12-23, 2026-12-25, 2026-12-29), Patreon de la creadora (2026-12-26), sitemap de Patreon, página y devlog oficiales de itch.io",
    reason: "Verificación semanal programada de los canales oficiales.",
  },
  {
    date: "2026-12-23",
    change: "Fuentes comprobadas: añadida la actualización semanal del blog oficial del 2026-12-19 (\"More update - Day 3\": la actualización está \"de hecho a mitad de camino\" en conjunto — todo funciona, solo quedan algunas artes; dos finales malos, nuevas transiciones y efectos de texto; al menos 2.314 líneas de código y más de 30 imágenes nuevas; el AMA en pausa hasta resolver la tienda), el extra \"Echoes of the past\" de Harlequin del 2026-12-18 (ganador del voto Patreon), \"Official translators results #2\" del 2026-12-21 (bengalí, coreano, español y turco — 17 idiomas con traductor oficial; solicitudes abiertas) y el post \"Prorrogação!\" del 2026-12-21 (promoción Lolja extendida hasta el 07-01-2027). La página oficial de itch.io sigue sirviendo v0.2 (cuatro archivos); devlog sin cambios; último post del Bluesky de la creadora el 2026-12-16. Estado sin cambios: sin fecha de lanzamiento, sin build público.",
    source: "Blog oficial TFC (2026-12-18, 2026-12-19, 2026-12-21 ×2), Bluesky de la creadora (2026-12-16), página y devlog oficiales de itch.io",
    reason: "Verificación semanal programada de los canales oficiales.",
  },
  {
    date: "2026-12-16",
    change: "Fuentes verificadas: se añaden la actualización semanal del blog oficial 2026-11-27 (imágenes, diálogos y sonido de una ruta funcionando juntos; un final añadido al guion completado al 100 %; trabajo pasando a otra ruta; introducción al estilo del Día 2 y entrada de nombre funcionando), la publicación 2026-12-04 (cadencia quincenal confirmada, tienda en pruebas, Harlequin gana la encuesta de Patreon para el próximo \"Echoes of the Past\", sorteos EpicDesk/SnowDay en preparación) y la breve actualización 2026-12-11 (programación muy cerca de la mitad del juego solo en términos de programación; diálogos programados antes del arte, por lo que por ahora son sobre todo pantallas negras con texto), además del sorteo en Bluesky de la creadora 2026-12-13 con EpicDesk/SnowDay (6 ganadores, participación gratuita, cierra el 20 de diciembre hora de Brasilia). El itch.io oficial sigue sirviendo los cuatro archivos de v0.2; devlog sin cambios. Estado sin cambios: sin fecha de lanzamiento, sin build público.",
    source: "Blog oficial TFC (2026-11-27, 2026-12-04, 2026-12-11), Bluesky de la creadora (2026-12-13), página y devlog oficiales de itch.io",
    reason: "Verificación semanal programada de los canales oficiales.",
  },
  {
    date: "2026-11-25",
    change: "Fuentes comprobadas: añadida la actualización rápida del blog oficial de 2026-11-20 (progreso significativo en la actualización; integración de pagos de la tienda de merch con problemas y en pruebas; actualización detallada con imágenes prometida para la semana siguiente) y el regreso del Bluesky del creador el 2026-11-24 (desk mats oficiales de The Freak Circus anunciados en colaboración con EpicDesk y SnowDay Media — dos diseños, disponibles hasta el 31 de diciembre, 20 % de descuento al comprar ambos; publicaciones regulares los viernes retomadas). Estado sin cambios: sin fecha de lanzamiento, sin build público.",
    source: "Blog oficial TFC (actualización rápida 2026-11-20), Bluesky del creador (2026-11-24)",
    reason: "Comprobación semanal programada de canales oficiales.",
  },
  {
    date: "2026-11-18",
    change: "Fuentes comprobadas: añadidas entradas de ritmo del blog oficial — 2026-11-13 (aviso de retraso por corte de luz/conexión) y 2026-11-17 (extra «Echoes of the Past» de la votación de Patreon cubriendo el retraso; semanal de progreso aún pendiente). Estado sin cambios: sin fecha de lanzamiento, sin build público.",
    source: "Blog oficial TFC (aviso 2026-11-13, publicación 2026-11-17)",
    reason: "Comprobación semanal programada de canales oficiales.",
  },
  {
    date: "2026-11-05",
    change: "Página reestructurada como Tracker de Lanzamiento: cabecera de estado de verificación, tabla de estado de lanzamiento, actualizaciones verificadas en orden cronológico inverso, vigilancia de desinformación y este registro de cambios.",
    source: "Editorial (este sitio)",
    reason: "Hacer explícitos el estado de verificación y el historial de actualizaciones; no hay nuevos hechos oficiales desde la última comprobación de fuentes.",
  },
  {
    date: "2026-11-04",
    change: "Fuentes comprobadas; estado sin cambios: sin fecha de lanzamiento, sin build público. Añadida la declaración de beta cerrada del 2026-10-29 y la actualización semanal del 2026-10-30.",
    source: "Blog oficial TFC (publicación del 2026-10-29, actualización semanal del 2026-10-30)",
    reason: "Verificación semanal programada contra los canales oficiales.",
  },
  {
    date: "2026-11-07",
    change: "Fuentes comprobadas contra canales oficiales; añadidas 4 entradas verificadas a la cronología (2026-11-06, 2026-10-30, 2026-10-23, 2026-10-16, todas del Weekly Update del blog oficial TFC); progreso del desarrollo actualizado: pruebas beta del Día 3 en curso (desde octubre de 2026).",
    source: "Blog oficial TFC (Weekly Update, verificado por RSS del blog oficial)",
    reason: "Verificación semanal programada contra los canales oficiales.",
  },
];

const timelineEvents = [
  {
    date: "Principios de 2025",
    signal: "La página oficial de itch.io indica que la historia continuará durante un día más dentro del juego, aún en desarrollo",
    source: "Página oficial de itch.io",
    status: "Oficial — confirma la dirección del desarrollo",
  },
  {
    date: "Mediados de 2025",
    signal: "La discusión de la comunidad crece; los jugadores empiezan a preguntar por el Día 3 en los comentarios de itch.io y en las plataformas sociales",
    source: "Comentarios de itch.io, Reddit, Tumblr",
    status: "Observación de la comunidad — no es una señal de lanzamiento",
  },
  {
    date: "Finales de 2025",
    signal: "Notas vinculadas a la creadora mencionan progreso en el guion de la nueva actualización",
    source: "Tumblr de la creadora",
    status: "Señal de progreso — no es un build público ni una fecha",
  },
  {
    date: "Principios de 2026",
    signal: "La creadora confirma que el guion de la nueva actualización está terminado; hay corrección de código y limpieza de bugs menores en curso",
    source: "Tumblr de la creadora / reporte de la comunidad",
    status: "Señal de progreso — más fuerte que la ausencia de noticias, pero no es una fecha de lanzamiento",
  },
  {
    date: "Mediados de 2026",
    signal: "Videos y Shorts de YouTube usan títulos de filtración del Día 3 o escenas desbloqueadas",
    source: "YouTube",
    status: "Contenido comunitario no verificado — no prueba la existencia de un build jugable",
  },
  {
    date: "2026-07-08",
    signal: `Comprobadas la página oficial de itch.io, el devlog y el Tumblr de la creadora. itch.io sigue mostrando los archivos públicos ${CURRENT_VERSION}; el último elemento visible del devlog es una actualización de idioma chino, no un aviso de lanzamiento del Día 3`,
    source: "itch.io oficial + devlog + Tumblr de la creadora",
    status: "No se confirmó ningún build público oficial del Día 3",
  },
  {
    date: "2026-07-10",
    signal: "El blog oficial TFC indica que el desarrollo de la próxima actualización comenzó tras la limpieza de código; la primera actualización semanal de desarrollo del Día 3 está disponible en Patreon",
    source: "Blog oficial TFC",
    status: "Progreso de desarrollo confirmado — no es un anuncio de build jugable",
  },
  {
    date: "2026-07-17",
    signal: "La actualización semanal pública indica que el trabajo sigue cerca del inicio del guion del Día 3, con varios sprites nuevos añadidos, dos fondos actualizados y una larga escena de cafetería en progreso",
    source: "Blog oficial TFC",
    status: "Detalle de desarrollo público confirmado — no es un anuncio de build jugable",
  },
  {
    date: "2026-07-24",
    signal: "La actualización semanal pública indica que una buena parte de la escena de café ya está programada; aún faltan algunos sprites simples, podrían usarse placeholders temporales, y esos sprites podrían completarse después de la beta",
    source: "Blog oficial TFC",
    status: "Progreso de programación confirmado — no es una beta pública ni una fecha de lanzamiento",
  },
  {
    date: "Verificado el 2026-08-03",
    signal: "La lista de hitos del roadmap de la creadora marca como completados la escritura del guion, su revisión y las correcciones de código y bugs antiguos; «comenzar a programar la actualización» es el próximo hito sin completar",
    source: "Roadmap Tumblr de la creadora",
    status: "Lista de hitos confirmada — solo progreso, no un lanzamiento ni una fecha",
  },
  {
    date: "2026-08-07",
    signal: "Actualización semanal: se añadió otra pequeña sección; se usaron builds de prueba para verificar que las escenas ramificadas funcionan; el mapa difuminado de rutas ramificadas sigue creciendo — las elecciones pueden cambiar escenas y a veces el propio diálogo; existen varias variaciones de la escena de café",
    source: "Blog oficial TFC",
    status: "Progreso de programación confirmado — no es un anuncio de build jugable",
  },
  {
    date: "2026-08-14",
    signal: "Actualización semanal: buen progreso programando diálogos; el siguiente paso es identificar nuevos assets — al menos dos nuevas ilustraciones más cambios de fondo; se adelantó una escena favorita próxima con capturas prometidas",
    source: "Blog oficial TFC",
    status: "Progreso de programación confirmado — no es un anuncio de build jugable",
  },
  {
    date: "2026-08-22",
    signal: "Actualización semanal: todo el diálogo de la cafetería ajustado y escenas pulidas para el ritmo; las ramas de elección rotas reconstruidas para funcionar sin afectar otras elecciones; la desarrolladora señala que aún no ha llegado «a la parte más interesante de la cafetería»",
    source: "Blog oficial TFC",
    status: "Progreso de pulido y reestructuración confirmado — no es un anuncio de build jugable",
  },
  {
    date: "2026-08-28",
    signal: "Publicación AMA: la desarrolladora dice que la prueba beta de la actualización está tomando bastante tiempo; le gustaría publicar la actualización en algún momento de este año, pero deja claro que no puede prometer nada",
    source: "Blog oficial TFC (AMA 2, Parte 24)",
    status: "Declaración oficial sobre la ventana de lanzamiento — aspiracional, no una fecha ni una garantía",
  },
  {
    date: "2026-08-29",
    signal: "Actualización semanal: la desarrolladora trabajó exclusivamente en la tienda y el juego, con buen progreso en la parte inicial; traducción y configuración de mucho diálogo; nuevos sprites decididos para Harlequin, Pierrot y Jester, con capturas compartidas",
    source: "Blog oficial TFC",
    status: "Progreso de arte y programación confirmado — no es un anuncio de build jugable",
  },
  {
    date: "2026-09-04",
    signal: "Aviso del blog: esa semana no hay AMA ni actualización semanal (anuncio del equipo del blog, no un hito de desarrollo)",
    source: "Aviso del blog oficial TFC",
    status: "Solo nota de ritmo — sin señal en ningún sentido",
  },
  {
    date: "2026-09-12",
    signal: "Actualización semanal: de vuelta tras unos días de descanso; buen progreso en programación, ajustes y correcciones; trabajando en una sección complicada con muchas elecciones y ramificaciones, así que las pruebas pueden tardar más; alcanzó una de las partes favoritas de la desarrolladora (captura prometida para la semana siguiente); fondos y sprites corregidos; las correcciones del sprite de Doctor planeadas para cuando se alcancen sus escenas",
    source: "Blog oficial TFC",
    status: "Progreso de programación confirmado — no es un anuncio de build jugable",
  },
  {
    date: "2026-09-18",
    signal: "Actualización semanal: una de las rutas ya es casi completamente funcional; errores visuales y de diálogo corregidos; al menos 3 o 4 bocetos placeholder nuevos iniciados, con variaciones para algunas escenas; la desarrolladora explica por qué un solo bug (por ejemplo, un sprite de jefe que se niega a aparecer) puede tardar días en corregirse",
    source: "Blog oficial TFC",
    status: "Progreso de programación y arte confirmado — no es un anuncio de build jugable ni de fecha de lanzamiento",
  },
  {
    date: "2026-09-25",
    signal: "Actualización semanal: las elecciones de la escena de café necesitaban más pulido, así que la programación avanzó a la escena siguiente; más bocetos y nuevos fondos planeados, con los fondos posiblemente a cargo de un colaborador mientras la desarrolladora trabaja en sprites y código; la desarrolladora dice que está casi a mitad del contenido planeado para la beta (estimación autodescrita, no un calendario); semana retrasada por otra subida ilegal a Google Play — la desarrolladora planea un lanzamiento móvil oficial de pago en Google Play y lo anunciará cuando esté disponible",
    source: "Blog oficial TFC",
    status: "Progreso confirmado + declaración sobre el alcance de la beta — la estimación de mitad no es una beta ni una fecha",
  },
  {
    date: "2026-10-03",
    signal: "Nota de la desarrolladora en lugar de la actualización semanal: la actualización de esta semana se suspendió por exceso de trabajo; la programación avanza bien a pesar del nuevo arte necesario para las nuevas escenas; anunciada una nueva cuenta oficial de X para Japón y Corea (@FreakCircusJPKR); una posible gestión para fans brasileños mencionada como incierta; nuevo cómic canon publicado (la desarrolladora lo describe como triste)",
    source: "Blog oficial TFC («Just a Hi!»)",
    status: "Nota de ritmo + declaración de progreso — no es un anuncio de build jugable ni de fecha",
  },
  {
    date: "2026-10-05",
    signal: "Declaración de la desarrolladora: confirma que sigue siendo la creadora y desarrolladora única de TFC; aclara los límites del canon — solo los blogs oficiales y las redes sociales oficiales cuentan como confirmación de canon, los blogs personales de moderadores no son oficiales; señala que los miembros del circo se tratan como familia, no son parientes de sangre, y no hay parejas entre personajes que no involucren al MC; proporciona correo de soporte (support@garulastudio.com)",
    source: "Blog oficial TFC («Neko here»)",
    status: "Declaración oficial de aclaración de canon — confirma desarrollo único activo, no es una señal de lanzamiento",
  },
  {
    date: "2026-10-09",
    signal: "Actualización semanal: la desarrolladora pasó la semana en programación y la tienda, así que no hay arte nuevo que mostrar (placeholders en uso); explica el flujo de trabajo de programar primero en bruto (escenas programadas como bocetos, arte y pulido después de decidir las escenas); decidió añadir una escena nueva muy corta que menciona brevemente a Columbina; diseñará pronto a Columbina para que las escenas de recuerdo tengan siluetas bien definidas sin revelar aún demasiado detalle; también preparando algo para la comunidad fan brasileña",
    source: "Blog oficial TFC («Weekly Quick Update - Day3»)",
    status: "Progreso de programación y contenido confirmado — no es un anuncio de build jugable ni de fecha",
  },
  {
    date: "2026-10-16",
    signal: "Actualización semanal (más corta): la desarrolladora se tomó unos días de descanso por su salud tras una etapa estresante; una parte de la beta del Día 3 está terminada — solo quedan otra ruta de elección y activar la opción de introducir el nombre del jugador antes de que esté lista para pruebas; la beta cubre alrededor del 30-40% de lo que incluirá la actualización; señalados falsificaciones del peluche de Pierrot, la tienda oficial sigue siendo Gimme Swag",
    source: "Blog oficial TFC («Weekly Update! - Day3»)",
    status: "Declaración de progreso de la beta confirmada — una parte de la beta casi lista para testers, no una beta pública ni una fecha",
  },
  {
    date: "2026-10-23",
    signal: "Actualización semanal: el bug de la entrada del nombre del jugador sigue sin resolverse pero se sortea saltándose esa parte por ahora; la mayor parte de lo que incluirá la beta ya está terminada y funcionando; solo quedan algunos ajustes, y las variables de elecciones anteriores de los Días 2 y 3 se añadirán después; la desarrolladora recalca que preparar la beta (hacer que las elecciones funcionen antes de que todo esté listo) es una de las partes que más tiempo consume; añadidas interacciones de fondo para ambientación",
    source: "Blog oficial TFC («Weekly Update! - Day3»)",
    status: "Declaración de progreso de la beta confirmada — la mayoría del contenido de la beta funciona, no una beta pública ni una fecha",
  },
  {
    date: "2026-10-29",
    signal: "Publicación comunitaria de la desarrolladora («Hellu!»): las primeras pruebas beta ya están en marcha, y la desarrolladora dice que pronto podrá avanzar al resto del juego — descrito como otro gran paso hacia la actualización; la publicación también incluye una declaración de conducta comunitaria contra el acoso",
    source: "Blog oficial TFC (publicación de la creadora)",
    status: "Declaración de beta cerrada confirmada — las pruebas beta en curso no son una beta pública ni una fecha",
  },
  {
    date: "2026-10-30",
    signal: "Actualización semanal: la semana se dedicó a corregir distintas partes de la beta para que todo funcione correctamente y se presente con claridad; algunos placeholders se mantendrán para trabajo posterior, pero con la base de la beta lista la desarrolladora espera que el trabajo restante avance mucho más rápido; parte del diálogo de los personajes aún no está completamente terminado y puede cambiar",
    source: "Blog oficial TFC («Weekly Update! - Day3»)",
    status: "Declaración de pulido de la beta confirmada — beta cerrada en curso, no una beta pública ni una fecha",
  },
  {
    date: "2026-11-06",
    signal: "Desarrolladora: las pruebas beta del Día 3 han comenzado; se están corrigiendo los problemas encontrados en las primeras builds beta; se añadió una nueva escena de Columbina; la animación de transición de la nueva escena incluye un fuerte efecto de sacudida (se reducirá).",
    source: "Blog oficial TFC (Weekly Update)",
    status: "Verificado",
  },
  {
    date: "2026-11-13",
    signal: "Aviso en el blog (equipo de moderación): la desarrolladora tiene problemas de conexión (corte de luz), así que las publicaciones de la semana — incluida la actualización semanal — se retrasan",
    source: "Blog oficial TFC (aviso)",
    status: "Solo nota de ritmo — sin señal de desarrollo",
  },
  {
    date: "2026-11-17",
    signal: "El blog oficial publicó un extra de recuerdo de personaje («Echoes of the Past», de la serie de votaciones de personajes en Patreon) para cubrir el retraso del corte; la publicación indica que las entradas retrasadas se esperan al día siguiente; la actualización semanal de progreso de noviembre sigue pendiente",
    source: "Blog oficial TFC",
    status: "Contenido extra + nota de ritmo — no es una semanal de progreso ni señal de lanzamiento",
  },
  {
    date: "2026-11-20",
    signal: "Actualización rápida en el blog oficial: el progreso en la actualización ha sido significativo; la integración de pagos de la tienda de merch tiene problemas y está en pruebas; se anunció un mensaje para el fandom brasileño; otro extra «Echoes of the Past» estaba previsto para el fin de semana; se prometió una actualización detallada con imágenes «para la próxima semana»",
    source: "Blog oficial TFC («Quick Update!»)",
    status: "Nota breve de ritmo/progreso — semanal detallada aún pendiente; no es señal de lanzamiento",
  },
  {
    date: "2026-11-24",
    signal: "El Bluesky del creador volvió tras ~5 meses (3 publicaciones): desk mats oficiales de The Freak Circus anunciados en colaboración con EpicDesk y SnowDay Media — dos diseños, disponibles hasta el 31 de diciembre, 20 % de descuento al comprar ambos; recibida la primera muestra física; el creador anunció que volverá a publicar cada viernes",
    source: "Bluesky del creador (@nekoblackcat)",
    status: "Noticia de merch oficial + regreso a redes — sin señal de lanzamiento del Día 3",
  },
  {
    date: "2026-11-27",
    signal: "Actualización semanal (replicada en Bluesky el 2026-11-28 UTC): semana a toda prisa terminando una de las rutas; imágenes, diálogos y sonido finalmente funcionando juntos; guion ampliado con un final adicional ya completado al 100 %; el trabajo pasa a otra ruta; introducción al estilo del Día 2 y opción de introducir el nombre funcionando; promesa de mostrar pronto el mapa de rutas actualizado",
    source: "Blog oficial TFC (\"Weekly Update 💚\")",
    status: "Progreso de ruta/final confirmado — un final terminado no es la finalización de toda la actualización, un build público ni una fecha de lanzamiento",
  },
  {
    date: "2026-12-04",
    signal: "Publicación del blog oficial (\"Hello again everyone!\"): las actualizaciones se publican cada dos semanas, con más noticias prometidas para la semana siguiente; la tienda de merch ya está en fase de pruebas resolviendo problemas; Harlequin ganó la encuesta de Patreon para el próximo \"Echoes of the Past\"; sorteos EpicDesk/SnowDay en preparación",
    source: "Blog oficial TFC",
    status: "Nota de cadencia + novedades de comunidad/merch — sin señal de lanzamiento del Día 3",
  },
  {
    date: "2026-12-11",
    signal: "Pequeña actualización (\"Small update\"): contratiempos y una semana más ocupada de lo habitual; sin imágenes nuevas porque el diálogo se programa antes que el arte (por ahora son sobre todo pantallas negras con diálogos); más contenido que mostrar la próxima semana; \"muy cerca de la mitad del juego en términos de programación\"; algo preparado para el domingo",
    source: "Blog oficial TFC (\"Small update\")",
    status: "Progreso de programación confirmado — la estimación de la mitad cubre solo programación, no el avance general, un build público ni una fecha de lanzamiento",
  },
  {
    date: "2026-12-13",
    signal: "Bluesky de la creadora (3 publicaciones): sorteo EpicDesk × SnowDay Media anunciado — seis ganadores eligen cada uno un deskmat/playmat oficial (\"Welcome to the Show\" o \"Double Trouble\"); participación gratuita vía Gleam, cierra el 20 de diciembre a las 23:59 hora de Brasilia (cumple la promesa del domingo de la publicación del 11-12)",
    source: "Bluesky de la creadora (@nekoblackcat)",
    status: "Actividad oficial de merch/comunidad — sin progreso del Día 3 ni señal de lanzamiento",
  },
  {
    date: "2026-12-18",
    signal: "El blog oficial publicó el extra votado en Patreon \"Echoes of the past - Harlequin\" (el ganador anunciado el 2026-12-05), continuando la serie de pasados de personajes que no afecta la historia principal",
    source: "Blog oficial TFC",
    status: "Contenido extra — sin progreso del Día 3 ni señal de lanzamiento",
  },
  {
    date: "2026-12-19",
    signal: "Actualización semanal (\"More update - Day 3\"): la desarrolladora dice por primera vez que la actualización está \"de hecho a mitad de camino\" en conjunto — todo funciona y solo quedan algunas piezas de arte; la actualización ya incluye dos finales malos, nuevas transiciones y nuevos efectos de texto; ya supera las 2.314 líneas de código y más de 30 imágenes nuevas; cada ruta y elección tiene sus propias consecuencias; el AMA sigue en pausa hasta resolver los problemas de la tienda (primera afirmación de \"mitad en general\" — la del 2026-12-11 solo cubría la programación)",
    source: "Blog oficial TFC (\"More update - Day 3\")",
    status: "Progreso general confirmado — estar a mitad de camino no es la finalización total, un build público ni una fecha de lanzamiento",
  },
  {
    date: "2026-12-21",
    signal: "El blog oficial anunció \"Official translators results #2\": nuevos traductores oficiales de bengalí, coreano, español y turco, elevando la cobertura a 17 idiomas con traductor oficial; las solicitudes para otros idiomas siguen abiertas (ampliación del equipo de traducción, probable preparación de un Día 3 multilingüe — no es señal de fecha)",
    source: "Blog oficial TFC (mod yucu)",
    status: "Noticia oficial de equipo/comunidad — sin progreso del Día 3 ni señal de lanzamiento",
  },
  {
    date: "2026-12-21",
    signal: "Post del blog oficial (\"Prorrogação!\"): la promoción oficial de Lolja (compra 2 camisetas y llévate 1 gratis + póster) extendida hasta el 7 de enero de 2027 (operación de merch)",
    source: "Blog oficial TFC",
    status: "Noticia oficial de merch — sin progreso del Día 3 ni señal de lanzamiento",
  },
  {
    date: "2026-12-23",
    signal: "Nota del blog oficial (\"Quick note about Lolja!\"): Lolja está verificando individualmente por correo electrónico todos los pedidos internacionales (nombre, dirección de envío, documentos) antes del despacho; la promoción de 2 camisetas por 1 (código GANHECAMISETA) con póster gratis continúa hasta el 7 de enero de 2027 (logística de merch)",
    source: "Blog oficial TFC",
    status: "Noticia oficial de merch — sin progreso del Día 3 ni señal de lanzamiento",
  },
  {
    date: "2026-12-25",
    signal: "Post de fiestas del blog oficial (\"As the year draws to a close…\"): felicitaciones del equipo y agradecimiento a la comunidad; sin información de desarrollo o lanzamiento (post del equipo, mod darth)",
    source: "Blog oficial TFC (mod darth)",
    status: "Post de fiestas/comunidad — sin señal de desarrollo o lanzamiento",
  },
  {
    date: "2026-12-26",
    signal: "Post de Patreon de la creadora (\"Sorry guys\"): la actualización semanal prevista se pospone — la creadora estaba saturada y no pudo prepararla ese día, pasando al miércoles 30 de diciembre, prometiendo \"mucho que mostrar\" (un aplazamiento de publicación, no un retraso de la actualización del juego en sí)",
    source: "Patreon de la creadora (Neko Bueno)",
    status: "Nota de cadencia — actualización semanal pospuesta al 30-12; no es señal de lanzamiento ni de retraso",
  },
  {
    date: "2026-12-29",
    signal: "Post del blog oficial (\"Last call before the curtain falls~\"): recordatorio final de que la campaña oficial de deskmats/playmats con EpicDesk y SnowDay Media (diseños \"Welcome to the Show\" / \"Double Trouble\") termina el 31 de diciembre de 2026 — después los diseños no volverán (fecha límite de merch)",
    source: "Blog oficial TFC",
    status: "Noticia oficial de merch — sin progreso del Día 3 ni señal de lanzamiento",
  },
];

export default function EsDay3ReleaseTrackerPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + Estado de verificación */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">VERIFICACIÓN DE ESTADO</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">MANTENIDO POR FANS</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">VERIFICACIÓN PRIMERO</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Tracker de Lanzamiento del Día 3
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            ¿Ha salido el Día 3 de Freak Circus? ¿Hay fecha de lanzamiento? ¿Cuál es la última noticia verificada? Tres respuestas, una página — hechos confirmados separados de la especulación de la comunidad.
          </p>

          {/* Tarjeta de estado de verificación */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">ESTADO DE VERIFICACIÓN</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                Última verificación: {LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              Sin fecha oficial anunciada.
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              No hay fecha de lanzamiento, ni beta pública, ni build jugable del Día 3. La versión pública actual sigue siendo {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}). Una beta cerrada está en curso.
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              Rastreamos los anuncios oficiales y separamos la información confirmada de la especulación de la comunidad. La fecha de arriba solo cambia cuando completamos una comprobación real de las fuentes oficiales — nunca para simular frescura.
            </p>
          </div>
        </div>
      </section>

      {/* Suscripción para notificación del Día 3 */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* Estado de lanzamiento */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Estado de Lanzamiento</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Cada fila responde a una pregunta concreta. Todo lo que no está respaldado por una fuente oficial se marca como <StatusBadge kind="unknown">SIN ANUNCIAR</StatusBadge> o <StatusBadge kind="theory">ESPECULACIÓN</StatusBadge> — no rellenamos huecos con suposiciones.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Elemento</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Estado</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Base</th>
                </tr>
              </thead>
              <tbody>
                {releaseStatusRows.map((row) => (
                  <tr key={row.item} className="border-b border-outline/10">
                    <td className="p-4 text-foreground font-bold">{row.item}</td>
                    <td className="p-4">
                      <StatusBadge kind={row.kind}>{row.status}</StatusBadge>
                    </td>
                    <td className="p-4 text-on-surface-variant text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Qué hacer mientras esperas */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">¿Todavía sin fecha? Elige qué hacer a continuación</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            La mayoría de visitantes llegan por una respuesta: el Día 3 aún no está confirmado oficialmente como jugable. No sigas buscando en páginas de rumores — elige la acción que coincida con tu objetivo.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/es/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">JUGAR AHORA</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Juega el build actual</h3>
              <p className="text-on-surface-variant text-sm">Juega el build oficial {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}) a través de la ruta oficial. Evita APKs, mirrors y descargas republicadas.</p>
            </Link>
            <Link href="/es/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">COMPLETAR</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Desbloquea todos los finales</h3>
              <p className="text-on-surface-variant text-sm">1 final confirmado («Missing»). La desarrolladora ha planeado {ENDINGS_PLANNED} finales adicionales, pero ninguno está implementado aún. Guarda partida antes de cada elección importante para prepararte para futuras actualizaciones.</p>
            </Link>
            <Link href="/es/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">PREPARARSE</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Configura tus partidas guardadas</h3>
              <p className="text-on-surface-variant text-sm">Crea partidas separadas para cada ruta. Miembros de la comunidad han especulado sobre un contador oculto que rastrea el historial del jugador, pero esto no está verificado.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Qué está confirmado oficialmente */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">¿Qué está confirmado oficialmente?</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Solo declaraciones rastreables hasta una fuente oficial. Cada elemento nombra su base.
          </p>
          <ul className="space-y-3">
            {officiallyConfirmed.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 bg-surface-container border border-outline/20 p-4">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-on-surface text-sm leading-relaxed">{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Últimas actualizaciones verificadas (orden cronológico inverso) */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Últimas Actualizaciones Verificadas</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Orden cronológico inverso — lo más reciente primero. Cada entrada registra la fecha, la señal, su fuente y el peso que merece.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[...timelineEvents].reverse().map((event, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {event.date}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">{event.signal}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-on-surface-variant text-xs">Fuente: {event.source}</span>
                  <span className="text-on-surface-variant text-xs">Estado: {event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vigilancia de desinformación */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Vigilancia de Desinformación</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Afirmaciones comunes en circulación, contrastadas con evidencia verificable. Nos dirigimos a las afirmaciones, no a otros sitios web.
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">EVIDENCIA</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dónde consultar las noticias oficiales */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Dónde Consultar las Noticias Oficiales</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Estos son los únicos canales cuyas declaraciones tratamos como confirmadas. Si una afirmación no se puede rastrear hasta aquí, sigue sin verificar.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {officialSources.map((s) => (
              <div key={s.name} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-foreground font-bold mb-2">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {s.name} ↗
                    </a>
                  ) : (
                    s.name
                  )}
                </h3>
                <p className="text-on-surface-variant text-sm">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registro de cambios */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Registro de Cambios</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Qué cambió en esta página, cuándo y por qué. La fecha de «última verificación» de arriba solo avanza cuando aquí se registra una comprobación real de fuentes.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Fecha</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Cambio</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Fuente</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Motivo</th>
                </tr>
              </thead>
              <tbody>
                {[...changeLog].reverse().map((row, i) => (
                  <tr key={i} className="border-b border-outline/10 align-top">
                    <td className="p-3 font-[JetBrains_Mono] text-xs text-primary whitespace-nowrap">{row.date}</td>
                    <td className="p-3 text-on-surface text-xs">{row.change}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.source}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Preguntas Frecuentes</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <details key={i} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">expand_more</span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Guías relacionadas */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">Guías Relacionadas</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/es/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Guía del Día 2 →</Link>
            <Link href="/day-3" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Avance del Día 3 →</Link>
            <Link href="/es/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Todos los Finales →</Link>
            <Link href="/es/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Personajes →</Link>
            <Link href="/es/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
          </div>
        </div>
      </section>

      {/* Barra de nota de pie */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Verificado el 7 de noviembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← INICIO (ES)
            </Link>
            <Link
              href="/day-3-release-date"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="es" />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                mainEntity: faqData.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />

    </main>
  );
}
