import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import { CHARACTERS_COUNT, CHARACTER_PROFILES, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Personajes de The Freak Circus — Pierrot, Harlequin, El Doctor y más | Español",
  description:
    "Los 5 personajes principales de The Freak Circus: Pierrot, Harlequin, El Doctor, Jester y Ticket Taker, más Columbina. Lo confirmado por fuentes oficiales, separado de las teorías de la comunidad.",
  keywords: [
    "The Freak Circus personajes",
    "Pierrot The Freak Circus",
    "Harlequin The Freak Circus",
    "The Doctor The Freak Circus",
    "Jester The Freak Circus",
    "Ticket Taker",
    "estaturas personajes The Freak Circus",
    "cumpleaños personajes The Freak Circus",
    "nombres personajes The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/es/characters" },
};

// Los valores del registro de hechos son literales en inglés; se traducen
// solo para presentación. Los campos sin fuente oficial se marcan honestamente.
const ES_VALUE_MAP: Record<string, string> = {
  Golden: "Dorados",
  "Poisonous Green": "Verde venenoso",
  Male: "Hombre",
  "Silent Yandere": "Yandere silencioso",
  "Seductive Rival": "Rival seductor",
  "The Clown": "El payaso",
  "The Rival": "El rival",
  "The Trickster": "El bufón",
  "The Circus Physician": "El médico del circo",
  "The Gatekeeper": "El guardián",
  "Deceased Performer": "Artista fallecida",
};
const esValue = (v?: string) => (v ? (ES_VALUE_MAP[v] ?? v) : undefined);

const ES_NOT_DISCLOSED = "No revelado oficialmente";

function FactCell({ value }: { value?: string }) {
  const v = esValue(value);
  if (v) {
    return (
      <span className="text-paper">
        {v}{" "}
        <span className="text-green-500" title="Confirmado por fuente oficial o de múltiples fuentes">✓</span>
      </span>
    );
  }
  return <span className="text-faint-paper">{ES_NOT_DISCLOSED}</span>;
}

const characters = [
  {
    name: "Pierrot",
    archetype: "Yandere silencioso",
    status: "✓ Confirmado",
    desc: "Callado, observador y profundamente posesivo. Rara vez dice más de lo necesario, pero su presencia es imposible de ignorar. Altura: 198 cm. Ojos dorados.",
    enHref: "/es/characters/pierrot",
  },
  {
    name: "Harlequin",
    archetype: "Rival seductor",
    status: "✓ Confirmado",
    desc: "Un rival carismático que convierte cada interacción en una prueba peligrosa. Ojos verde venenoso. Está vinculado al final «Missing» del Día 1.",
    enHref: "/es/characters/harlequin",
  },
  {
    name: "El Doctor",
    archetype: "Médico del circo",
    status: "✓ Confirmado",
    desc: "Aparece en la escena del final «Missing» (Día 1) y en rutas de la tienda médica en el Día 2. Su rol completo aún se está desarrollando.",
    enHref: "/es/characters/doctor",
  },
  {
    name: "Jester",
    archetype: "Bufón",
    status: "✓ Confirmado",
    desc: "Uno de los cinco personajes principales. Aparece junto a El Doctor y Ticket Taker en la escena del «Missing». Detalles de su ruta: aún sin confirmar.",
    enHref: "/es/characters/jester",
  },
  {
    name: "Ticket Taker",
    archetype: "Taquillero",
    status: "✓ Confirmado",
    desc: "El quinto personaje principal. Su ruta exclusiva es de las menos documentadas por la comunidad — gran parte de lo que circula es especulación.",
    enHref: "/es/characters/ticket-taker",
  },
];

export default function EsCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5 PERSONAJES PRINCIPALES + COLUMBINA
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">PERSONAJES</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            El juego tiene {CHARACTERS_COUNT} personajes principales. Cada uno ya tiene su guía completa en español (con matriz de evidencia) —{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              o consulta el archivo completo en inglés
            </Link>.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((c) => (
            <div key={c.name} className="border border-dark-border p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-archive text-xl">{c.name}</h2>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 shrink-0">
                  {c.archetype}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.desc}</p>
              <p className="text-faint-paper text-xs mt-4">{c.status}</p>
              <Link
                href={c.enHref}
                className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
              >
                GUÍA COMPLETA →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">Columbina</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                Fallecida
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              Personaje clave del pasado del circo. Confirmado que fue asesinada por Harlequin antes de los eventos del
              juego. No es un personaje principal jugable — es parte de la historia.
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ Confirmado</p>
            <Link
              href="/es/characters/columbina"
              className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
            >
              GUÍA COMPLETA →
            </Link>
          </div>
        </div>

        {/* ═══ TABLA DE DATOS CONFIRMADOS ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            SOLO DATOS CON FUENTE — SIN INVENCIONES
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-4">
            ESTATURAS, OJOS Y CUMPLEAÑOS — QUÉ ESTÁ REALMENTE CONFIRMADO
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-3xl leading-relaxed">
            Las wikis de fans circulan cumpleaños, edades y medidas inventadas para estos personajes. Esta tabla
            lista solo lo que se remonta a una base oficial o de múltiples fuentes — todo lo demás se marca como{" "}
            <em>no revelado oficialmente</em>, no se rellena con suposiciones. Los datos provienen del registro de
            hechos del sitio, el mismo que usa la versión en inglés.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-dark-border">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">PERSONAJE</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">ALTURA</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">OJOS</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">GÉNERO</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">ARQUETIPO</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">CUMPLEAÑOS</th>
                </tr>
              </thead>
              <tbody>
                {CHARACTER_PROFILES.map((ch) => (
                  <tr key={ch.id} className="border-b border-dark-border">
                    <td className="p-3">
                      <Link href={`/es/characters/${ch.id}`} className="text-paper font-bold hover:text-circus-red transition-colors">
                        {ch.name}
                      </Link>
                      <span className="block text-faint-paper text-xs">{esValue(ch.role) ?? ch.role}</span>
                    </td>
                    <td className="p-3 text-xs"><FactCell value={ch.height} /></td>
                    <td className="p-3 text-xs"><FactCell value={ch.eyes} /></td>
                    <td className="p-3 text-xs"><FactCell value={ch.gender} /></td>
                    <td className="p-3 text-xs"><FactCell value={ch.archetype} /></td>
                    <td className="p-3 text-xs">
                      <span className="text-faint-paper">{ES_NOT_DISCLOSED}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-faint-paper text-xs mt-4 leading-relaxed">
            Ningún cumpleaños de ningún personaje ha sido revelado oficialmente por la desarrolladora. Si encuentras
            una fuente oficial, envíala desde la <Link href="/es/contribute" className="text-circus-red hover:opacity-80">página de contribución</Link>.
          </p>
        </section>

        {/* ═══ RELACIONES ENTRE PERSONAJES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            BASADO EN FUENTES VERIFICADAS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">RELACIONES ENTRE PERSONAJES</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                pair: "Pierrot ↔ Harlequin",
                desc: "La rivalidad central del juego. La leyenda de Columbina del Día 2 revela por qué son rivales: Harlequin mató a Columbina, y ese es el conflicto que impulsa la historia.",
                status: "✓ CONFIRMADO",
                verified: true,
              },
              {
                pair: "Pierrot ↔ Columbina",
                desc: "La muerte de Columbina afecta significativamente a Pierrot. La naturaleza de su relación antes de la muerte de ella no está del todo verificada.",
                status: "✓ CONFIRMADO",
                verified: true,
              },
              {
                pair: "Harlequin ↔ Columbina",
                desc: "Harlequin mató a Columbina. Es el punto de la trama confirmado más significativo del juego.",
                status: "✓ CONFIRMADO",
                verified: true,
              },
              {
                pair: "El Doctor ↔ Ticket Taker",
                desc: "Ambos aparecen en las rutas de tienda del Día 2. Si tienen una conexión más profunda es especulación sin verificar de la comunidad.",
                status: "△ SIN VERIFICAR",
                verified: false,
              },
              {
                pair: "Jester ↔ Todos los personajes",
                desc: "Jester aparece en las rutas de tienda del Día 2 junto a otros personajes. Sus relaciones específicas no están bien documentadas.",
                status: "△ SIN VERIFICAR",
                verified: false,
              },
            ].map((r) => (
              <div key={r.pair} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-archive text-sm">{r.pair}</h3>
                  <span className={`font-label text-[0.55rem] tracking-widest ${r.verified ? "text-circus-red" : "text-faint-paper"}`}>
                    {r.status}
                  </span>
                </div>
                <p className="text-faint-paper text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ INTERÉS DE LA COMUNIDAD ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            SEGÚN DISCUSIONES DE LA COMUNIDAD Y VISTAS DE YOUTUBE
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">INTERÉS DE LA COMUNIDAD</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { char: "Pierrot", interest: "El más comentado: central en la leyenda de Columbina y en la rivalidad Pierrot-Harlequin." },
              { char: "Harlequin", interest: "Segundo más comentado: protagonista del final malo confirmado «Missing»." },
              { char: "Columbina", interest: "Alto interés a pesar de estar fallecida: su leyenda impulsa la historia." },
              { char: "El Doctor", interest: "Interés moderado: las escenas de horror del Día 2 generan discusión." },
              { char: "Jester", interest: "Interés creciente: rol de narrador del Día 2, menos documentado que otros." },
              { char: "Ticket Taker", interest: "Interés moderado: primer personaje que se encuentra; se debate el significado del ticket rosa." },
            ].map((item) => (
              <div key={item.char} className="border border-dark-border p-4 flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 mt-0.5">{item.char}</span>
                <span className="text-faint-paper text-xs leading-relaxed">{item.interest}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ RUTAS DE PERSONAJES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            RUTAS CONFIRMADAS Y PERSONAJES DEL DÍA 2
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">RUTAS DE PERSONAJES</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                status: "✓ RUTA CONFIRMADA",
                desc: "El payaso melancólico. Introducido en el Día 1; su historia se profundiza en el Día 2 con rutas de tienda y la leyenda de Columbina.",
                href: "/es/characters/pierrot",
              },
              {
                name: "Harlequin",
                status: "✓ RUTA CONFIRMADA",
                desc: "El rival seductor. Tiene el final malo confirmado «Missing». Diálogos con ramas agresivas y cómicas.",
                href: "/es/characters/harlequin",
              },
              {
                name: "El Doctor",
                status: "PERSONAJE DEL DÍA 2",
                desc: "Médico del circo introducido en el Día 2. Aparece en escenas de horror de tienda junto a Ticket Taker.",
                href: "/es/characters/doctor",
              },
              {
                name: "Jester",
                status: "PERSONAJE DEL DÍA 2",
                desc: "Personaje narrador introducido en el Día 2. Forma parte del contenido de rutas de tienda.",
                href: "/es/characters/jester",
              },
            ].map((r) => (
              <div key={r.name} className="border border-dark-border p-6 flex flex-col">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 mb-3 self-start">
                  {r.status}
                </span>
                <h3 className="font-archive text-xl mb-2">{r.name}</h3>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{r.desc}</p>
                <Link href={r.href} className="font-label text-[0.6rem] tracking-widest text-circus-red mt-4 hover:opacity-80">
                  VER PERSONAJE →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ FINALES DE PERSONAJES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LO QUE SABEMOS SOBRE LOS FINALES ASOCIADOS A CADA PERSONAJE
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">FINALES DE PERSONAJES</h2>
          <div className="border border-dark-border p-6 space-y-4">
            {[
              {
                char: "Pierrot",
                text: `El desarrollador ha planeado ${ENDINGS_PLANNED} finales, pero ninguno está implementado en la versión actual. Las condiciones específicas se desconocen.`,
              },
              {
                char: "Harlequin",
                text: "El final malo «Missing» está confirmado. La desarrolladora también ha listado un final planeado para Harlequin en itch.io.",
              },
              {
                char: "El Doctor",
                text: "Sin finales confirmados. Ninguno de los 4 finales planeados está asignado a El Doctor por nombre.",
              },
              {
                char: "Jester",
                text: "Sin finales confirmados. El Día 3 podría añadir contenido específico de Jester.",
              },
            ].map((e) => (
              <div key={e.char} className="flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 w-24 mt-0.5">{e.char}</span>
                <span className="text-faint-paper text-sm leading-relaxed">{e.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ TEORÍAS DE LA COMUNIDAD ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            NINGUNA CONFIRMADA POR LA DESARROLLADORA
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">TEORÍAS DE LA COMUNIDAD</h2>
          <div className="space-y-4">
            {[
              { char: "Pierrot", theory: "Algunos jugadores reportan cambios de diálogo tras múltiples partidas, lo que sugiere «conciencia de rejugabilidad» — pero no se ha verificado ninguna mecánica oculta." },
              { char: "Harlequin", theory: "Miembros de la comunidad describen un sistema de elección «agresivo vs cómico». Si esto conduce a distintos finales no está verificado." },
              { char: "El Doctor", theory: "Algunos especulan que El Doctor tiene conciencia meta del juego. Se basa en su rol de observador en el Día 2, pero no se ha verificado diálogo específico." },
              { char: "Columbina", theory: "Su muerte está confirmada. Si su historia tiene capas adicionales (p. ej., que observa desde el más allá) es especulación sin verificar." },
            ].map((t) => (
              <div key={t.char} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-label text-[0.6rem] tracking-widest text-circus-red">{t.char}</span>
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper">🧠 TEORÍA</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.theory}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ EXPLORA MÁS PERSONAJES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            CONEXIONES QUE QUIZÁS NO VISTE
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">EXPLORA MÁS PERSONAJES</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                from: "Pierrot",
                links: [
                  { name: "Guía de Harlequin", href: "/es/characters/harlequin" },
                  { name: "Guía de El Doctor", href: "/es/characters/doctor" },
                ],
              },
              {
                from: "Harlequin",
                links: [
                  { name: "Guía de Pierrot", href: "/es/characters/pierrot" },
                  { name: "Guía de El Doctor", href: "/es/characters/doctor" },
                ],
              },
              {
                from: "El Doctor",
                links: [
                  { name: "Guía de Pierrot", href: "/es/characters/pierrot" },
                  { name: "Guía de Harlequin", href: "/es/characters/harlequin" },
                ],
              },
            ].map((rec) => (
              <div key={rec.from} className="border border-dark-border p-6">
                <p className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
                  SI TE GUSTA {rec.from.toUpperCase()}, LEE:
                </p>
                <div className="flex flex-wrap gap-3">
                  {rec.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ PREGUNTAS MÁS BUSCADAS ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            RESPUESTAS DIRECTAS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">PREGUNTAS MÁS BUSCADAS</h2>
          <div className="space-y-4">
            {[
              { q: "¿Cuántos personajes tiene The Freak Circus?", a: `${CHARACTERS_COUNT} personajes principales: Pierrot, Harlequin, Jester, El Doctor y Ticket Taker. Columbina es un personaje fallecido mencionado en el lore.` },
              { q: "¿Pierrot es malvado?", a: "Pierrot se describe como un personaje yandere: obsesivo y posesivo. Si es «malvado» depende de la interpretación. Su comportamiento se impulsa por la leyenda de Columbina." },
              { q: "¿Harlequin es hombre o mujer?", a: "Harlequin es hombre. Confirmado por VNDB." },
              { q: "¿Qué pasó con Columbina?", a: "Columbina fue asesinada por Harlequin. Confirmado por múltiples fuentes; es el evento central que impulsa la rivalidad Pierrot-Harlequin." },
              { q: "¿El Doctor tiene ruta?", a: "El Doctor aparece en las rutas de tienda del Día 2. Si tiene una ruta jugable dedicada con finales específicos no está verificado." },
              { q: "¿Habrá más personajes en el Día 3?", a: "El Día 3 está planeado pero sin lanzar. Se desconoce si añadirá personajes nuevos." },
            ].map((item) => (
              <div key={item.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{item.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ FAQ DE PERSONAJES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            PREGUNTAS FRECUENTES
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">FAQ DE PERSONAJES</h2>
          <div className="space-y-4">
            {[
              { q: "¿Quiénes son los personajes principales?", a: "Pierrot y Harlequin son los dos principales introducidos en el Día 1. El Doctor, Jester y Ticket Taker se añadieron en la actualización del Día 2. Columbina es un personaje fallecido (no jugable)." },
              { q: "¿Columbina es jugable?", a: "No. Columbina es un personaje fallecido, asesinado por Harlequin. Su historia se cuenta a través de la leyenda de Columbina en el Día 2." },
              { q: "¿Cuántos finales tiene cada personaje?", a: `Solo «Missing» (asociado a Harlequin) está confirmado por nombre. La desarrolladora lista ${ENDINGS_PLANNED} finales planeados en itch.io, aún sin implementar. Qué personaje se asocia con cada final planeado no está verificado.` },
              { q: "¿Con qué personaje debería empezar?", a: "Tanto Pierrot como Harlequin están disponibles desde el Día 1. La comunidad no tiene consenso sobre cuál elegir; ambas rutas funcionan como punto de entrada." },
              { q: "¿El Día 3 añadirá personajes nuevos?", a: "El Día 3 está planeado pero sin lanzar. Se desconoce si añadirá personajes nuevos o expandirá los existentes." },
            ].map((faq) => (
              <div key={faq.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{faq.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← INICIO (ES)
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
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
