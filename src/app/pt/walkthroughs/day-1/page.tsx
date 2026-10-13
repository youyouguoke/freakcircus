import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { ITCH_IO_URL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Walkthrough do Dia 1 | Freak Circus — Encontro com Pierrot, café e circo",
  description:
    "Walkthrough do Dia 1 de The Freak Circus: encontro na rua com Pierrot, cena do café, entrada no circo e final do Dia 1. Baseado em fontes oficiais e relatos da comunidade.",
  keywords: [
    "The Freak Circus dia 1",
    "walkthrough dia 1",
    "encontro com Pierrot",
    "cena do café",
    "entrada do circo",
    "guia do primeiro dia",
  ],
  openGraph: {
    title: "Walkthrough do Dia 1 | Freak Circus — Encontro com Pierrot, café e circo",
    description:
      "Walkthrough do Dia 1 de The Freak Circus: encontro na rua com Pierrot, cena do café, entrada no circo.",
    type: "article",
    url: "https://freak-circus.com/pt/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/pt/walkthroughs/day-1",
  },
};

export default function PtDay1Page() {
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
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              PARCIALMENTE VERIFICADO
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              WALKTHROUGH
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Walkthrough do Dia 1
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            O Dia 1 de The Freak Circus — o primeiro encontro do jogador com Pierrot, a cena do café e o começo de sua obsessão. Baseado na descrição oficial do itch.io e em relatos da comunidade.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">RESPOSTA RÁPIDA</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              O Dia 1 é sobre conhecer Pierrot.
            </p>
            <p className="text-on-surface-variant text-sm">
              O núcleo do Dia 1 é o primeiro encontro do jogador com Pierrot — testemunhar o assédio que ele sofre, escolher ajudá-lo e se tornar o alvo de sua obsessão. O Dia 1 termina quando o jogador é sequestrado por Pierrot ou deixa o circo pela primeira vez.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Fontes:</strong> {ITCH_IO_URL} (oficial) · Vários relatos independentes de jogadores · Verificação cruzada com playthroughs da comunidade. Última verificação: agosto de 2026.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            O fluxo geral do Dia 1 é confirmado pela descrição oficial do itch.io. Os detalhes específicos das cenas e as opções de diálogo vêm de vários relatos independentes de jogadores e não foram verificados linha por linha contra os arquivos do jogo.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ CONFIRMADO — Núcleo oficial
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Descrição oficial do itch.io
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Tradução: «Você trabalha em um café e, um dia, a caminho do trabalho, o destino faz você cruzar com Pierrot. É quando a obsessão dele começa. Mas ele não está sozinho: seu rival de palco resolve entrar no jogo…»
            </p>
            <p className="text-on-surface-variant text-xs">
              Fonte: {ITCH_IO_URL}
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Comentário oficial — final do Dia 1
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Day 1 ends when you are kidnapped by Pierrot or leave the circus for the first time.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Tradução: «O Dia 1 termina quando você é sequestrado por Pierrot ou deixa o circo pela primeira vez.»
            </p>
            <p className="text-on-surface-variant text-xs">
              Fonte: comentários oficiais no itch.io
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Fatos confirmados:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Núcleo do Dia 1 = o jogador conhece Pierrot e a obsessão dele começa</li>
              <li>Harlequin entra como «rival de palco» de Pierrot</li>
              <li>Fim do Dia 1: sequestrado por Pierrot OU deixar o circo</li>
              <li>O Doctor NÃO aparece no Dia 1 (confirmado como adição do Dia 2)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Linha do tempo
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            A ordem das cenas é baseada em vários relatos independentes de jogadores. Os diálogos específicos e os limites exatos de cada cena podem variar.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "Manhã",
                title: "Rua — Encontro com Pierrot",
                desc: "O jogador está a caminho do trabalho. Testemunha Pierrot sendo assediado por transeuntes. Escolha: ajudá-lo ou seguir em frente.",
                status: "◐ COM BASE",
              },
              {
                time: "↓",
                title: "Café",
                desc: "Se o jogador ajudou Pierrot, ele o segue até o café. Breve interação — Pierrot indica que não pode falar durante as apresentações. Agradece ao jogador.",
                status: "◐ COM BASE",
              },
              {
                time: "↓",
                title: "Casa",
                desc: "O jogador fecha o café e vai para casa. Uma figura (possivelmente Pierrot) é vista do lado de fora da janela. Uma sequência de sonho se segue — Pierrot expressa sua obsessão.",
                status: "◐ COMUNIDADE",
              },
              {
                time: "↓",
                title: "Entrada do circo",
                desc: "O jogador chega ao circo com um ingresso. O Ticket Taker está na entrada, conferindo ingressos e atuando como guardião.",
                status: "◐ COM BASE",
              },
              {
                time: "↓",
                title: "Tendas",
                desc: "O jogador pode explorar tendas de cores diferentes. Cada tenda contém personagens e tramas diferentes.",
                status: "◐ COMUNIDADE",
              },
              {
                time: "↓",
                title: "Apresentação de Pierrot",
                desc: "O jogador assiste à apresentação de Pierrot em uma das tendas.",
                status: "◐ COMUNIDADE",
              },
              {
                time: "↓",
                title: "Ponto de ramificação",
                desc: "Aceitar comida do circo afeta o desfecho. Um caminho leva a ser dopado/sequestrado, conectando ao Dia 2.",
                status: "◐ COMUNIDADE",
              },
              {
                time: "Noite",
                title: "Fim do Dia 1",
                desc: "O jogador é sequestrado por Pierrot OU deixa o circo voluntariamente. Isso conecta ao conteúdo do Dia 2.",
                status: "✓ CONFIRMADO",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  Status: {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Personagens que aparecem no Dia 1
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                role: "Personagem central — protagonista do Dia 1",
                desc: "O primeiro encontro do jogador com Pierrot é o evento central do Dia 1. Sua obsessão começa aqui.",
                href: "/pt/characters/pierrot",
                status: "✓ CONFIRMADO",
              },
              {
                name: "Harlequin",
                role: "Rival de palco de Pierrot",
                desc: "Entra como competidor de Pierrot. A descrição oficial menciona que «seu rival de palco resolve entrar no jogo».",
                href: "/pt/characters/harlequin",
                status: "✓ CONFIRMADO",
              },
              {
                name: "Ticket Taker",
                role: "Guardião da entrada do circo",
                desc: "Aparece na entrada do circo para conferir os ingressos. Não está na cena do café.",
                href: "/pt/characters/ticket-taker",
                status: "◐ COM BASE",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>Nota:</strong> O Doctor NÃO aparece no Dia 1. O Doctor é um dos três personagens adicionados na atualização do Dia 2, aparecendo em conteúdo de tendas ao lado de Jester e Ticket Taker. Isso está confirmado na <Link href="/pt/characters/doctor" className="text-primary hover:underline">página do personagem Doctor</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            △ NÃO VERIFICADO — Pendente de confirmação
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Opções de diálogo específicas
              </h3>
              <p className="text-on-surface-variant text-sm">
                As escolhas de diálogo exatas (por exemplo, &quot;Ask / Ignore / Stay Silent&quot; — perguntar / ignorar / ficar em silêncio) e suas mecânicas específicas de flags não foram verificadas contra os arquivos do jogo. Relatos da comunidade descrevem direções gerais de escolha, mas o texto exato e os desfechos não estão confirmados.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Conteúdo da sequência de sonho
              </h3>
              <p className="text-on-surface-variant text-sm">
                Vários jogadores relatam uma sequência de sonho após a cena em casa, mas o conteúdo exato e se ele varia conforme as escolhas não está verificado.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Detalhes do ponto de ramificação da comida
              </h3>
              <p className="text-on-surface-variant text-sm">
                Relatos da comunidade mencionam aceitar comida do circo como ponto de ramificação, mas as mecânicas exatas e todos os desfechos possíveis não estão verificados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Guias relacionados
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/pt/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Personagem Pierrot →</Link>
            <Link href="/pt/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Personagem Harlequin →</Link>
            <Link href="/pt/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/pt/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Walkthrough do Dia 2  →</Link>
            <Link href="/pt/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Todos os finais  →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 12 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-primary hover:underline">
              ← VOLTAR AO INÍCIO EM PORTUGUÊS /PT/
            </Link>
            <Link href="/walkthroughs/day-1" className="text-on-surface-variant hover:underline">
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
