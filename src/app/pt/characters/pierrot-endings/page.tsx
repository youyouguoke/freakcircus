import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Finais de Pierrot — O que sabemos | The Freak Circus em Português",
  description:
    "O que sabemos sobre os finais associados a Pierrot em The Freak Circus. Apenas «Missing» foi confirmado por nome. A desenvolvedora listou 4 finais planejados no itch.io, mas nenhum foi implementado ainda.",
  keywords: [
    "finais de Pierrot",
    "The Freak Circus finais de Pierrot",
    "finais da rota de Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/pt/characters/pierrot-endings",
  },
  openGraph: {
    title: "Finais de Pierrot — O que sabemos | The Freak Circus em Português",
    description:
      "O que sabemos sobre os finais associados a Pierrot em The Freak Circus. Apenas «Missing» foi confirmado por nome. A desenvolvedora listou 4 finais planejados no itch.io, mas nenhum foi implementado ainda.",
    type: "website",
    url: "https://freak-circus.com/pt/characters/pierrot-endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finais de Pierrot — O que sabemos | The Freak Circus em Português",
    description:
      "O que sabemos sobre os finais associados a Pierrot em The Freak Circus. Apenas «Missing» foi confirmado por nome. A desenvolvedora listou 4 finais planejados no itch.io, mas nenhum foi implementado ainda.",
  },
};

export default function PtPierrotEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            FINAIS_DE_PERSONAGEM // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Finais de Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            O que sabemos sobre os finais associados a Pierrot em The Freak Circus.
          </p>

          <div className="bg-red-950/30 border-circus-red/40 border rounded-lg px-4 py-3 mb-6">
            <p className="font-[JetBrains_Mono] text-xs font-bold text-paper mb-1">
              🔴 Conteúdo não verificado
            </p>
            <p className="text-paper/70 text-xs leading-relaxed">
              Esta página contém dados do jogo não confirmados por fontes oficiais nem por bases de dados cruzadas. Os nomes de finais, detalhes de rotas e informações de personagens que aparecem abaixo podem ser especulação, relatos da comunidade ou conter erros. Por enquanto, apenas o final ruim «Missing» (Dia 1) foi verificado de forma independente.
            </p>
            <p className="text-paper/50 text-[10px] mt-2 font-[JetBrains_Mono]">
              Fontes: VNDB · itch.io · YouTube · Última verificação: agosto de 2026
            </p>
          </div>

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">O que sabemos</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      A versão atual tem {ENDINGS_CONFIRMED} final confirmado («Missing»). O desenvolvedor publicou {ENDINGS_PLANNED} finais planejados no itch.io, mas nenhum foi implementado ainda.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>A desenvolvedora listou um final planejado para Pierrot no itch.io, mas não há detalhes nem data de lançamento</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>O final planejado de Pierrot não tem nome revelado nem condições de desbloqueio publicadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">✗</span>
                    <span>Nomes de finais listados anteriormente (&quot;Open Ending B&quot;, &quot;Open Ending C&quot;) não estavam verificados e foram removidos</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Relatos da comunidade (não verificado)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Alguns jogadores relatam que diferentes escolhas de diálogo na rota de Pierrot levam a resultados diferentes</li>
                  <li>• Membros da comunidade descrevem escolhas do tipo «confortar» vs «confessar», mas os detalhes não estão verificados</li>
                  <li>• Não se sabe se existe um final «secreto» ligado a condições específicas</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">Fontes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Última verificação: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/pt/characters/pierrot" className="font-mono text-xs text-primary uppercase hover:underline">← Personagem Pierrot</Link>
            <Link href="/endings" className="font-mono text-xs text-secondary uppercase hover:underline">Todos os finais (EN) →</Link>
          </div>

          <div className="mt-12 border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {PT_FOOTER_NOTE} Revisado em 12 de outubro de 2026.
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/pt/" className="text-primary hover:underline">
                ← VOLTAR /PT/
              </Link>
              <Link href="/characters/pierrot-endings" className="text-on-surface/40 hover:text-paper">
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
