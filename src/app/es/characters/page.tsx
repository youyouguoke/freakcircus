import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";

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
  ],
  alternates: { canonical: "https://freak-circus.com/es/characters" },
};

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
            El juego tiene cinco personajes principales. Cada uno ya tiene su guía completa en español (con matriz de evidencia) —{" "}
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

      <Footer />
    </main>
  );
}
