import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guia da rota de Pierrot — Walkthrough da comunidade | The Freak Circus Português",
  description:
    "Guia comunitário da rota de Pierrot em The Freak Circus. Cobre a apresentação no Dia 1, o desenvolvimento do Dia 2 e o que a comunidade descobriu sobre a história de Pierrot.",
  keywords: [
    "guia rota Pierrot",
    "walkthrough Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/pt/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Guia da rota de Pierrot — Walkthrough da comunidade | The Freak Circus Português",
    description:
      "Guia comunitário da rota de Pierrot em The Freak Circus. Cobre a apresentação no Dia 1, o desenvolvimento do Dia 2 e o que a comunidade descobriu sobre a história de Pierrot.",
    type: "website",
    url: "https://freak-circus.com/pt/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guia da rota de Pierrot — Walkthrough da comunidade | The Freak Circus Português",
    description:
      "Guia comunitário da rota de Pierrot em The Freak Circus. Cobre a apresentação no Dia 1, o desenvolvimento do Dia 2 e as descobertas da comunidade.",
  },
};

export default function PtPierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Rota de Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            O palhaço melancólico — uma das duas rotas principais de personagens em The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Visão geral</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot é apresentado no Dia 1 como uma figura silenciosa e melancólica. Sua rota
                é uma das duas linhas narrativas principais do jogo (a outra é a de Harlequin).
                O Dia 2 aprofunda seu personagem por meio das rotas das tendas e da lenda de
                Columbina, que revela a história por trás da rivalidade entre Pierrot e Harlequin.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">O que sabemos (verificado)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot é um dos dois personagens principais apresentados no Dia 1</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Ele é descrito como um personagem &quot;yandere&quot; — obsessivo e possessivo</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>O Dia 2 revela a lenda de Columbina, que explica a rivalidade entre Pierrot e Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Múltiplos finais estão associados à sua rota (os nomes específicos não estão confirmados)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Ele aparece ao lado de Harlequin na história do Dia 1</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Relatos da comunidade (não verificado)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Os detalhes a seguir foram relatados por membros da comunidade, mas não foram
                  verificados de forma independente. As opções de diálogo específicas, os nomes
                  das cenas e as mecânicas podem estar imprecisos.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Membros da comunidade descrevem opções de diálogo que afetam os desfechos do relacionamento</li>
                  <li>• Alguns jogadores relatam opções tipo &quot;comfort&quot; (consolar) vs &quot;confess&quot; (confessar) no Dia 1</li>
                  <li>• Segundo relatos, o Dia 2 apresenta cenas em tendas protagonizadas por Pierrot</li>
                  <li>• O número exato de pontos de decisão e de caminhos ramificados é desconhecido</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Dicas</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Salve antes das principais escolhas de diálogo — algumas podem bloquear outras rotas</li>
                  <li>• Complete o Dia 1 primeiro para desbloquear o conteúdo das tendas do Dia 2</li>
                  <li>• Preste atenção à lenda de Columbina no Dia 2 — ela dá contexto para o comportamento de Pierrot</li>
                  <li>• Podem ser necessárias várias jogatinas para ver todo o conteúdo relacionado a Pierrot</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fontes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Gameplays de YouTube (Tiffany L., MrClockWorks) — confirmação do conteúdo do Dia 1 e 2</p>
                <p>• Última verificação: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/pt/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Central de walkthroughs 
            </Link>
            <Link href="/pt/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Página do personagem Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {PT_FOOTER_NOTE} Revisado em 12 de outubro de 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/pt/" className="text-circus-red hover:opacity-80">
                ← VOLTAR AO INÍCIO (PT)
              </Link>
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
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
