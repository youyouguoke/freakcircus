import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { PT_FOOTER_NOTE } from "@/i18n/pt";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guias de The Freak Circus — walkthroughs, finais e save | Português",
  description:
    "Guias de The Freak Circus em português: walkthroughs do Dia 1 e Dia 2, como conseguir o final «Missing», como funciona o salvamento e guias de personagens. Com níveis de evidência.",
  keywords: [
    "The Freak Circus guia",
    "The Freak Circus walkthrough",
    "The Freak Circus finais",
    "The Freak Circus final Missing",
    "The Freak Circus salvar",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/guides/" },
};

const intents = [
  {
    title: "QUERO JOGAR",
    desc: "Download oficial para Windows, macOS, Linux e Android, com avisos de segurança.",
    href: "/pt/download/",
    cta: "Baixar",
    lang: null,
  },
  {
    title: "ESTOU JOGANDO",
    desc: "Walkthroughs completos do Dia 1 e do Dia 2, escolha por escolha.",
    href: "/walkthroughs/",
    cta: "Abrir walkthroughs",
    lang: "en",
  },
  {
    title: "QUERO UM FINAL",
    desc: "Como conseguir o final confirmado «Missing» e quais finais estão planejados.",
    href: "/guides/endings/",
    cta: "Guia de finais",
    lang: "en",
  },
  {
    title: "QUERO CONHECER UM PERSONAGEM",
    desc: "Pierrot, Harlequin, O Doutor, Jester e Ticket Taker: o confirmado e o especulado.",
    href: "/pt/characters/",
    cta: "Ver personagens",
    lang: null,
  },
  {
    title: "QUERO SABER O QUE VEM DEPOIS",
    desc: "Status real do Dia 3: sem data oficial, com as últimas declarações da desenvolvedora.",
    href: "/pt/day-3/",
    cta: "Status do Dia 3",
    lang: null,
  },
];

export default function PtGuides() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            GUIAS · FEITOS POR FÃS · COM FONTES
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">GUIAS DE JOGO</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            O que você precisa? Cada guia separa o verificado do que só a comunidade relata. Guias marcados com{" "}
            <span className="text-circus-red">EN</span> estão em inglês (os walkthroughs detalhados ainda não têm
            tradução).
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {intents.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors flex items-center gap-2">
                {card.title}
                {card.lang && (
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5">
                    {card.lang}
                  </span>
                )}
              </h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="border border-dark-border p-5 mb-12">
          <p className="font-label text-circus-red text-xs tracking-widest mb-3">O FINAL «MISSING» — RESUMO RÁPIDO</p>
          <p className="text-faint-paper text-sm leading-relaxed">
            É o único final implementado na versão atual. Acontece no{" "}
            <strong className="text-paper">Dia 1</strong>: no confronto inicial, escolha{" "}
            <strong className="text-paper">«Do nothing»</strong> (não fazer nada). É um final ruim. Os outros 4 finais
            (de Pierrot, Harlequin, o protagonista e um conjunto) foram anunciados pela desenvolvedora, mas{" "}
            <strong className="text-paper">ainda não estão no jogo</strong>.{" "}
            <Link href="/guides/endings/" className="text-circus-red hover:opacity-80">
              Guia completo de finais (EN) →
            </Link>
          </p>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← INÍCIO (PT)
            </Link>
            <Link href="/guides/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <LanguageSwitcher current="pt" />
    </main>
  );
}
