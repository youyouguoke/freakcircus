import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Personagens de The Freak Circus — Pierrot, Harlequin, O Doutor e mais | Português",
  description:
    "Os 5 personagens principais de The Freak Circus: Pierrot, Harlequin, O Doutor, Jester e Ticket Taker, mais Columbina. O que é confirmado por fontes oficiais, separado das teorias da comunidade.",
  keywords: [
    "The Freak Circus personagens",
    "Pierrot The Freak Circus",
    "Harlequin The Freak Circus",
    "The Doctor The Freak Circus",
    "Jester The Freak Circus",
    "Ticket Taker",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/characters" },
};

const characters = [
  {
    name: "Pierrot",
    archetype: "Yandere silencioso",
    status: "✓ Confirmado",
    desc: "Quieto, observador e profundamente possessivo. Raramente diz mais do que o necessário, mas sua presença é impossível de ignorar. Altura: 198 cm. Olhos dourados.",
    enHref: "/pt/characters/pierrot",
  },
  {
    name: "Harlequin",
    archetype: "Rival sedutor",
    status: "✓ Confirmado",
    desc: "Um rival carismático que transforma cada interação em um teste perigoso. Olhos verde venenoso. Ligado ao final «Missing» do Dia 1.",
    enHref: "/pt/characters/harlequin",
  },
  {
    name: "O Doutor",
    archetype: "Médico do circo",
    status: "✓ Confirmado",
    desc: "Aparece na cena do final «Missing» (Dia 1) e em rotas da tenda médica no Dia 2. Seu papel completo ainda está em desenvolvimento.",
    enHref: "/pt/characters/doctor",
  },
  {
    name: "Jester",
    archetype: "Bob",
    status: "✓ Confirmado",
    desc: "Um dos cinco personagens principais. Aparece junto com O Doutor e Ticket Taker na cena do «Missing». Detalhes de sua rota: ainda não confirmados.",
    enHref: "/pt/characters/jester",
  },
  {
    name: "Ticket Taker",
    archetype: "Bilheteiro",
    status: "✓ Confirmado",
    desc: "O quinto personagem principal. Sua rota exclusiva é uma das menos documentadas pela comunidade — boa parte do que circula é especulação.",
    enHref: "/pt/characters/ticket-taker",
  },
];

export default function PtCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5 PERSONAGENS PRINCIPAIS + COLUMBINA
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">PERSONAGENS</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            O jogo tem cinco personagens principais. Cada um já tem guia completo em português (com matriz de evidência) —{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              ou consulte o arquivo completo em inglês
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
                GUIA COMPLETO →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">Columbina</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                Falecida
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              Personagem-chave do passado do circo. Confirmado que foi assassinada por Harlequin antes dos eventos do
              jogo. Não é uma personagem principal jogável — faz parte da história.
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ Confirmado</p>
            <Link
              href="/pt/characters/columbina"
              className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
            >
              GUIA COMPLETO →
            </Link>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← INÍCIO (PT)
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
