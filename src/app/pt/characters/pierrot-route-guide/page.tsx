import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guia da rota de Pierrot — Walkthrough da comunidade | The Freak Circus Português",
  description:
    "Guia comunitário da rota de Pierrot em The Freak Circus. Cobre a apresentação no Dia 1, o desenvolvimento do Dia 2 e o que a comunidade descobriu sobre a história de Pierrot.",
  keywords: [
    "Pierrot rota The Freak Circus",
    "Pierrot walkthrough",
    "The Freak Circus Pierrot",
    "guia Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/pt/characters/pierrot-route-guide",
  },
};

export default function PtPierrotRouteGuidePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Guia da rota de Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Guia comunitário da rota de Pierrot em The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Visão geral
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot é um dos dois personagens principais de The Freak Circus, apresentado
                no Dia 1 como uma figura silenciosa e melancólica. Sua rota é uma das duas
                linhas narrativas principais (a outra é a de Harlequin). O Dia 2 aprofunda seu
                personagem por meio das rotas das tendas e da lenda de Columbina.
              </p>
              <p className="text-on-surface-variant text-sm">
                O jogo tem vários finais — {ENDINGS_CONFIRMED} final ruim confirmado
                (&quot;Missing&quot;). A desenvolvedora planejou {ENDINGS_PLANNED} finais
                adicionais (o de Pierrot, o de Harlequin, o do protagonista e um conjunto),
                mas nenhum foi implementado ainda. Acredita-se que a rota de Pierrot esteja
                associada a pelo menos um dos finais pendentes, embora as condições
                específicas não tenham sido verificadas de forma independente.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                O que sabemos (verificado)
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot é apresentado no Dia 1 junto com Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Ele é descrito como um personagem &quot;yandere&quot; — obsessivo e possessivo</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>O Dia 2 revela a lenda de Columbina, que explica sua rivalidade com Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>O Dia 2 inclui cenas nas tendas protagonizadas por Pierrot</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Vários finais estão associados à sua rota (os nomes específicos não estão confirmados)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Dicas da comunidade (não verificado)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Salve antes das escolhas de diálogo importantes — algumas podem travar você em rotas específicas</li>
                  <li>• Membros da comunidade descrevem opções tipo &quot;comfort&quot; (consolar) vs &quot;confess&quot; (confessar) no Dia 1</li>
                  <li>• O conteúdo das tendas no Dia 2 parece ser a chave para o desenvolvimento da história de Pierrot</li>
                  <li>• Podem ser necessárias várias jogatinas para ver todo o conteúdo relacionado a Pierrot</li>
                  <li>• A lenda de Columbina fornece contexto importante para entender Pierrot</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Fontes
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Gameplays de YouTube (Tiffany L., MrClockWorks) — confirmação do conteúdo do Dia 1 e 2</p>
                <p>• Última verificação: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Central de walkthroughs (EN)
            </Link>
            <Link href="/characters/pierrot/" className="font-mono text-xs text-secondary uppercase hover:underline">
              Personagem Pierrot (EN) →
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
              <Link href="/characters/pierrot-route-guide" className="text-faint-paper hover:text-paper">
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
