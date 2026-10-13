import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Análise do personagem Pierrot — Discussão da comunidade | Freak Circus Hub",
  description:
    "Análise da comunidade sobre o personagem Pierrot em The Freak Circus. Examinamos sua natureza yandere, sua relação com Harlequin e a lenda de Columbina.",
  keywords: [
    "teoria Pierrot",
    "análise do personagem Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/pt/theories/pierrot-remembers-routes",
  },
  openGraph: {
    title: "Análise do personagem Pierrot — Discussão da comunidade | Freak Circus Hub",
    description:
      "Análise da comunidade sobre o personagem Pierrot em The Freak Circus. Examinamos sua natureza yandere, sua relação com Harlequin e a lenda de Columbina.",
    type: "article",
    url: "https://freak-circus.com/pt/theories/pierrot-remembers-routes",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Análise do personagem Pierrot — Discussão da comunidade | Freak Circus Hub",
    description:
      "Análise da comunidade sobre o personagem Pierrot em The Freak Circus. Examinamos sua natureza yandere, sua relação com Harlequin e a lenda de Columbina.",
  },
};

export default function PtPierrotAnalysisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            COMMUNITY_ANALYSIS // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot — Análise da comunidade
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Discussão e análise da comunidade sobre o personagem Pierrot em The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Quem é Pierrot?
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot é um dos dois personagens principais de The Freak Circus, introduzido no
                Dia 1 como uma figura silenciosa e melancólica. Ele é descrito como um personagem
                &quot;yandere&quot; — obsessivo e possessivo com o personagem do jogador. Seu rival
                é Harlequin, e seu conflito é explicado pela lenda de Columbina no Dia 2.
              </p>
              <p className="text-on-surface-variant text-sm">
                Estes são fatos verificados a partir de fontes oficiais e gameplays de YouTube.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Traços de personagem verificados
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Personalidade yandere — obsessiva, possessiva, inicialmente gentil</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Rivalidade com Harlequin impulsionada pela lenda de Columbina</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Introduzido no Dia 1; a história se aprofunda nas rotas da tenda do Dia 2</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Uma das duas rotas principais de personagem (junto com Harlequin)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Teorias da comunidade (não verificadas)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  O que segue são especulações da comunidade que NÃO foram verificadas:
                </p>
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Alguns jogadores relatam que o diálogo de Pierrot muda após várias partidas repetidas, sugerindo uma possível &quot;consciência de replay&quot; — mas nenhum contador oculto nem mecânica de memória foi verificado de forma independente</li>
                  <li>• Membros da comunidade especulam sobre mecânicas de &quot;loop&quot; nas quais o jogo rastreia o comportamento do jogador entre saves — isso continua sem verificação</li>
                  <li>• As alegações sobre offsets específicos de arquivos de save (por exemplo, &quot;0x4A20&quot;) e comportamentos próprios de cada build são relatos não confirmados da comunidade</li>
                  <li>• Desconhece-se se Pierrot tem um final &quot;verdadeiro&quot; ou uma rota secreta</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Fontes
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• Gameplays de YouTube — conteúdo do Dia 1 e 2</p>
                <p>• Última verificação: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/theories" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Voltar a Teorias (EN)
            </Link>
            <Link href="/pt/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Personagem Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {PT_FOOTER_NOTE} Revisado em 13 de outubro de 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/pt/" className="text-circus-red hover:opacity-80">
                ← VOLTAR AO INÍCIO EM PORTUGUÊS /PT/
              </Link>
              <Link href="/theories/pierrot-remembers-routes" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="pt" />
      <Footer />
    </main>
  );
}
