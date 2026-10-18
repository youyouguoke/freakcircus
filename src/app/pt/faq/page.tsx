import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_DESCRIPTION,
  ITCH_IO_URL,
  PIERROT_DESCRIPTION,
  PLAYTIME_VALUE,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Perguntas frequentes sobre The Freak Circus | Português",
  description:
    "FAQ em português: é um jogo (não um filme), onde baixar de graça, plataformas, duração, finais, salvamento, traduções e quando sai o Dia 3.",
  keywords: [
    "The Freak Circus perguntas",
    "The Freak Circus FAQ",
    "The Freak Circus grátis",
    "The Freak Circus filme ou jogo",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/faq" },
};

const faqs = [
  {
    q: "The Freak Circus é um filme?",
    a: "Não. É um jogo: uma visual novel de terror psicológico 18+, desenvolvida por Neko Bueno. Se você procura «o filme», o que você quer é o jogo oficial no itch.io.",
  },
  {
    q: "O jogo é grátis?",
    a: "Sim. Baixa de graça na página oficial do itch.io, com opção voluntária de apoiar a desenvolvedora. Qualquer site que cobre ou exija cadastro é desnecessário — e suspeito.",
  },
  {
    q: "Em quais plataformas está disponível?",
    a: "Windows, macOS, Linux e Android (APK oficial), todos pelo itch.io. Também há versão jogável direto no navegador na página do itch.io. Guia: /pt/download/.",
  },
  {
    q: "Qual é a versão atual do jogo?",
    a: `✓ A build pública atual é ${CURRENT_VERSION}, com ${RELEASED_DAYS_LABEL} disponíveis e o Dia 3 planejado (ainda sem data).`,
  },
  {
    q: "The Freak Circus é 18+?",
    a: "✓ Sim. É classificado como 18+ por terror psicológico, temas maduros, imagens perturbadoras e conteúdo relacionado.",
  },
  {
    q: "Quanto tempo leva?",
    a: `◐ Aproximadamente ${PLAYTIME_VALUE} para o Dia 1 + Dia 2 juntos, segundo relatos da comunidade. É uma estimativa, não um dado oficial.`,
  },
  {
    q: "Existe um Capítulo 2 (Dia 2)?",
    a: "Sim. A build pública atual inclui o Dia 1 e o Dia 2 completos; o Dia 3 está em desenvolvimento. Se quiser avançar no Dia 2, o walkthrough passo a passo em português está em /pt/walkthroughs/day-2/.",
  },
  {
    q: "Como funcionam as escolhas?",
    a: "◐ O jogo apresenta escolhas de diálogo e de rota. Relatos da comunidade indicam que algumas escolhas afetam cenas e desfechos de rota, mas as mecânicas exatas e os gatilhos ocultos não foram totalmente verificados na build atual.",
  },
  {
    q: "As escolhas afetam os finais?",
    a: `◐ A build atual tem ${ENDINGS_CONFIRMED} final confirmado («Missing»). Relatos da comunidade sugerem que escolhas podem afetar desfechos de rota, mas as condições exatas de disparo de finais permanecem não verificadas.`,
  },
  {
    q: "Quantos finais tem?",
    a: `Na versão atual há ${ENDINGS_CONFIRMED} final implementado («Missing», um final ruim do Dia 1 que se obtém escolhendo «Do nothing» no início). A desenvolvedora anunciou mais ${ENDINGS_PLANNED}, mas nenhum está no jogo ainda.`,
  },
  {
    q: "Quais finais estão planejados?",
    a: `✓ ${ENDINGS_PLANNED} finais estão listados como planejados pela desenvolvedora: final do Pierrot; final do Harlequin; final do Protagonista; e «todos juntos» (MC com Pierrot e Harlequin). Nenhum deles está implementado na build atual.`,
  },
  {
    q: "Quem é Pierrot?",
    a: `✓ ${PIERROT_DESCRIPTION} Ele é um dos personagens principais do jogo.`,
  },
  {
    q: "Quem é Harlequin?",
    a: `✓ ${HARLEQUIN_DESCRIPTION} Ele é o rival de palco de Pierrot. O conteúdo da rota dele está presente na build atual, embora alguns detalhes de cenas relatados pela comunidade (◐) ainda não tenham sido verificados.`,
  },
  {
    q: "Quem é Jester?",
    a: "△ Jester é um personagem trapaceiro/observador associado a cenas periféricas do Dia 2. Mecânicas específicas, status de rota e significado meta-narrativo permanecem não verificados.",
  },
  {
    q: "Quem é Ticket Taker?",
    a: "✓ Ticket Taker é o guarda do portão de entrada do circo, introduzido no Dia 1 e expandido no Dia 2. Se ele tem rota dedicada ou finais próprios ainda não foi verificado (△).",
  },
  {
    q: "Como funciona o salvamento?",
    a: "◐ Relatado pela comunidade: no navegador usa armazenamento local; no PC, arquivos de save na pasta do jogo (motor Ren'Py). Detalhes exatos (número de slots, compatibilidade entre versões) não estão confirmados. Guia detalhado: /guides/save-resume/ (em inglês).",
  },
  {
    q: "Tem tradução para português?",
    a: "✓ Sim: português (BR) é idioma oficial do jogo — dá para jogar em português. Além disso, existem traduções de fãs para espanhol, russo e indonésio.",
  },
  {
    q: "Quando sai o Dia 3?",
    a: "Sem data oficial. AMA de 28-08-2026: a desenvolvedora espera lançar a atualização «ainda este ano», como aspiração. Atualização semanal de 18-09-2026: uma rota quase funcional. Status completo: /pt/day-3/.",
  },
  {
    q: "É seguro baixar o APK de outros sites?",
    a: `Não. A única fonte oficial é ${ITCH_IO_URL}. Espelhos de APK podem ter versões antigas ou modificadas. Se você já baixou de outro lugar, compare o nome do arquivo com o da página oficial.`,
  },
  {
    q: "Tem spoilers neste site?",
    a: "✓ Sim. Este arquivo é para quem já começou o jogo ou quer explicitamente spoilers e análise de teorias.",
  },
];

export default function PtFaq() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            PERGUNTAS FREQUENTES · REVISADO EM 2026-09-28
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">FAQ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Respostas diretas, com etiquetas de evidência: <span className="text-circus-red">✓ confirmado</span>,{" "}
            <span className="text-circus-red">◐ relatado pela comunidade</span>.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-4 mb-12">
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

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">{PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.</p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← INÍCIO (PT)
            </Link>
            <Link href="/faq" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="pt" />
      <Footer />
    </main>
  );
}
