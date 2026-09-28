import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { PT_LEGEND, PT_FOOTER_NOTE } from "@/i18n/pt";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED, ITCH_IO_URL, PLAYTIME_VALUE } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus em Português — guia, personagens e download",
  description:
    "Guia em português de The Freak Circus (é um jogo, não um filme): o que é, onde baixar no Windows, macOS, Linux e Android, personagens, finais e o status real do Dia 3. Feito por fãs, com fontes oficiais.",
  keywords: [
    "The Freak Circus português",
    "The Freak Circus guia",
    "The Freak Circus download",
    "The Freak Circus Dia 3",
    "The Freak Circus Brasil",
    "visual novel terror",
  ],
  openGraph: {
    title: "The Freak Circus em Português — guia, personagens e download",
    description:
      "Guia em português de The Freak Circus: download oficial, personagens, finais e status do Dia 3. Feito por fãs, com fontes oficiais.",
    type: "website",
    url: "https://freak-circus.com/pt/",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — guia em português" }],
  },
  alternates: { canonical: "https://freak-circus.com/pt/" },
};

const taskCards = [
  {
    title: "BAIXAR E JOGAR",
    desc: "Windows, macOS, Linux e Android (APK oficial). Somente pelo itch.io — sem espelhos de terceiros.",
    href: "/pt/download/",
    cta: "Ir ao download",
  },
  {
    title: "GUIAS",
    desc: "Walkthroughs do Dia 1 e do Dia 2, finais e como funciona o salvamento.",
    href: "/pt/guides/",
    cta: "Ver guias",
  },
  {
    title: "PERSONAGENS",
    desc: "Pierrot, Harlequin, O Doutor, Jester, Ticket Taker e Columbina — o que é confirmado e o que é só teoria.",
    href: "/pt/characters/",
    cta: "Ver personagens",
  },
  {
    title: "DIA 3",
    desc: "Quando sai? Status real do desenvolvimento, com as declarações oficiais — sem rumores.",
    href: "/pt/day-3/",
    cta: "Status do Dia 3",
  },
];

const faqs = [
  {
    q: "The Freak Circus é um filme?",
    a: "Não. É um jogo: uma visual novel de terror psicológico 18+, desenvolvida por Neko Bueno. Se você procura «o filme», o que você quer é o jogo oficial no itch.io.",
  },
  {
    q: "Onde baixar?",
    a: `Somente na página oficial do itch.io (${ITCH_IO_URL}). Qualquer outro site oferecendo APK ou instaladores é um espelho não oficial — pode ter versões antigas ou modificadas.`,
  },
  {
    q: "Quando sai o Dia 3?",
    a: "Não há data oficial. Na AMA de 28 de agosto de 2026, a desenvolvedora disse que espera lançar a atualização «ainda este ano», mas apresentou isso como uma aspiração, não um compromisso. Na atualização semanal do blog oficial (18 de setembro de 2026), uma rota está quase totalmente funcional.",
  },
];

export default function PtLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            GUIA NÃO OFICIAL · FEITO POR FÃS · FONTE OFICIAL: ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">GUIA EM PORTUGUÊS</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus é uma visual novel de terror psicológico 18+, desenvolvida por{" "}
            <strong className="text-paper">Neko Bueno</strong>. Não é filme nem série: é um jogo distribuído pelo
            itch.io. A versão atual é <strong className="text-paper">{CURRENT_VERSION}</strong> e inclui o Dia 1 e o
            Dia 2. O Dia 3 ainda não foi lançado.
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ DIA 1 + DIA 2", `◐ ≈${PLAYTIME_VALUE} (comunidade)`, "18+ · GRÁTIS"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/pt/download/" className="btn-archive btn-archive--filled">
              BAIXAR O JOGO
            </Link>
            <Link href="/pt/guides/" className="btn-archive btn-archive--ghost">
              VER GUIAS
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">O QUE VOCÊ PRECISA?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">STATUS ATUAL DO JOGO</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">VERSÃO</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ Fonte oficial: itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">DIAS DISPONÍVEIS</p>
              <p className="font-archive text-2xl">Dia 1 e Dia 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ Confirmado (o Dia 2 saiu em 3 de dezembro de 2025)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">DURAÇÃO</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ Relatado pela comunidade (Dia 1 + Dia 2)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">FINAIS</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} confirmado · {ENDINGS_PLANNED} planejados
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ «Missing» existe no jogo; os outros {ENDINGS_PLANNED} ainda não foram implementados
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">DIA 3</span>
              Sem data oficial. AMA de 28-08-2026: a desenvolvedora espera lançar a atualização «ainda este ano»
              (aspiração, não compromisso). Atualização semanal de 18-09-2026: uma rota quase totalmente funcional. Não
              existe build público nem beta aberto.
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ Português (BR) é um dos idiomas oficiais do jogo (além de inglês e chinês) — dá para jogar em português.
            Também existem traduções de fãs para espanhol, russo e indonésio.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">COMO AVALIAMOS AS EVIDÊNCIAS</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          Cada afirmação deste guia carrega uma etiqueta. Se algo não está confirmado, nós dizemos — não apresentamos
          como fato.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {PT_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">PERGUNTAS FREQUENTES</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-16">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/" className="text-circus-red hover:opacity-80">
              VERSÃO EM INGLÊS (COMPLETA)
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              ITCH.IO OFICIAL
            </a>
            <Link href="/contribute" className="text-faint-paper hover:text-paper">
              CORRIGIR ESTA PÁGINA
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <LanguageSwitcher current="pt" />
    </main>
  );
}
