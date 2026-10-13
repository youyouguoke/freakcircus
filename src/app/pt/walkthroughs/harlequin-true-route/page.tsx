import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guia da rota de Harlequin — Walkthrough da comunidade | The Freak Circus Português",
  description:
    "Guia comunitário da rota de Harlequin em The Freak Circus. Cobre a apresentação no Dia 1, o final ruim «Missing» e o que a comunidade descobriu sobre a história de Harlequin.",
  keywords: [
    "guia rota Harlequin",
    "walkthrough Harlequin",
    "The Freak Circus Harlequin",
    "final Missing",
  ],
  alternates: {
    canonical: "https://freak-circus.com/pt/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "Guia da rota de Harlequin — Walkthrough da comunidade | The Freak Circus Português",
    description:
      "Guia comunitário da rota de Harlequin em The Freak Circus. Cobre a apresentação no Dia 1, o final ruim «Missing» e o que a comunidade descobriu sobre a história de Harlequin.",
    type: "website",
    url: "https://freak-circus.com/pt/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guia da rota de Harlequin — Walkthrough da comunidade | The Freak Circus Português",
    description:
      "Guia comunitário da rota de Harlequin em The Freak Circus. Cobre o Dia 1, o final ruim «Missing» e as descobertas da comunidade.",
  },
};

export default function PtHarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // HARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Rota de Harlequin
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            O sedutor rival — uma das duas rotas principais de personagem em The Freak Circus.
            Lar do final ruim confirmado «Missing».
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Visão geral</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin é apresentado no Dia 1 como o sedutor rival de Pierrot. Ele entra na
                história como uma força concorrente, criando um triângulo de desejo, manipulação e
                tensão psicológica. Sua rota é uma das duas linhas narrativas principais (a outra é
                a de Pierrot). O final ruim confirmado «Missing» está associado à rota de Harlequin.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">O que sabemos (verificado)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin é um dos dois personagens principais apresentados no Dia 1</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Ele é descrito como sedutor, manipulador e obsessivo</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>O final ruim «Missing» está confirmado como associado à sua rota</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>YouTube tem vídeos da cena «Bad End» confirmando que o final existe</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Sua rivalidade com Pierrot é um elemento central da trama, impulsionada pela lenda de Columbina</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">«Missing» — o final ruim confirmado</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Final: «Missing»</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Status:</strong> <span className="text-green-500">CONFIRMADO</span> — o único final
                    confirmado por nome em qualquer fonte oficial ou wiki.
                  </p>
                  <p>
                    <strong>Como obter:</strong> relatos da comunidade sugerem que este é o final
                    padrão que a maioria dos jogadores encontra na primeira jogatina da rota de
                    Harlequin. Os requisitos específicos de escolha não foram verificados de forma
                    independente.
                  </p>
                  <p>
                    <strong>Fonte:</strong> gameplays de YouTube confirmam «Missing» como o único final com nome.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Relatos da comunidade (não verificado)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Os detalhes a seguir foram relatados por membros da comunidade, mas não foram
                  verificados de forma independente:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Jogadores relatam opções de diálogo agressivas (aggressive) e cômicas (comedic) nas cenas de Harlequin</li>
                  <li>• Segundo relatos, o Dia 2 apresenta cenas ambientadas na tenda que envolvem Harlequin</li>
                  <li>• Alguns jogadores descrevem um sistema de escolhas «comédia vs agressão»</li>
                  <li>• O número exato de finais vinculados a Harlequin é desconhecido além de «Missing»</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Dicas</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Salve antes das escolhas de diálogo importantes — as opções agressivas (aggressive) e cômicas (comedic) podem levar a resultados diferentes</li>
                  <li>• O final «Missing» parece ser o padrão — experimente escolhas diferentes para encontrar alternativas</li>
                  <li>• Complete primeiro o Dia 1 para desbloquear o conteúdo da tenda no Dia 2</li>
                  <li>• Entender a lenda de Columbina do Dia 2 acrescenta contexto às motivações de Harlequin</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fontes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Gameplays de YouTube — confirmação da cena «Bad End»</p>
                <p>• Última verificação: agosto de 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Central de walkthroughs (EN)
            </Link>
            <Link href="/pt/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              Página do personagem Harlequin →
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
              <Link href="/walkthroughs/harlequin-true-route" className="text-faint-paper hover:text-paper">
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
