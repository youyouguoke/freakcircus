import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  LAST_VERIFIED_LABEL,
  MAIN_CHARACTERS,
  PIERROT_ARCHETYPE,
  PIERROT_DESCRIPTION,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const metadata: Metadata = {
  title: "Guia da rota de Pierrot — Walkthrough da comunidade | The Freak Circus Português",
  description: `Guia comunitário da rota de Pierrot em The Freak Circus (${CURRENT_VERSION}). O final próprio de Pierrot está listado pela desenvolvedora como planejado, mas ainda NÃO implementado — a build atual tem apenas ${ENDINGS_CONFIRMED} final confirmado ("Missing").`,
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
    description: `Guia comunitário da rota de Pierrot em The Freak Circus. O final de Pierrot é planejado, mas ainda não implementado em ${CURRENT_VERSION}; apenas "Missing" está confirmado.`,
    type: "website",
    url: "https://freak-circus.com/pt/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guia da rota de Pierrot — Walkthrough da comunidade | The Freak Circus Português",
    description:
      "Guia comunitário da rota de Pierrot. O final dele é planejado, ainda não implementado — apenas \"Missing\" está confirmado.",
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
          <p className="text-on-surface-variant text-lg mb-4">
            O palhaço melancólico — um dos {CHARACTERS_COUNT} personagens principais de The Freak Circus.
          </p>

          {/* Status da build atual — conforme ENDING_REGISTRY */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">Build atual ({CURRENT_VERSION}):</strong> existe apenas{" "}
              {ENDINGS_CONFIRMED} final no jogo — &quot;{missingEnding?.name}&quot; ({missingEnding?.day},
              final ruim). O final próprio de Pierrot está listado pela desenvolvedora como{" "}
              <strong>planejado, mas ainda não implementado</strong>. Veja a{" "}
              <Link href="/pt/endings" className="text-primary hover:underline">
                página de finais
              </Link>{" "}
              ou{" "}
              <Link href="/pt/day-3" className="text-primary hover:underline">
                o que vem a seguir
              </Link>{" "}
              para detalhes.
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Visão geral</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot é um dos {CHARACTERS_COUNT} personagens principais de The Freak Circus (
                {MAIN_CHARACTERS.join(", ")}). Seu arquétipo é &quot;{PIERROT_ARCHETYPE}&quot; —{" "}
                {PIERROT_DESCRIPTION} A desenvolvedora listou &quot;{pierrotEnding?.name}&quot; entre{" "}
                {ENDINGS_PLANNED} finais planejados na página oficial do itch.io, e é por isso que os guias da
                comunidade tratam Pierrot como um dos dois caminhos de personagem principais (o outro é
                Harlequin). Note que a estrutura de rotas baseada em dias com ramificações por personagem é
                oficial, mas o layout exato das ramificações não foi formalmente detalhado pela desenvolvedora.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">O que sabemos (verificado)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Pierrot é um dos {CHARACTERS_COUNT} personagens principais do jogo (fonte: site oficial/itch.io)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Seu arquétipo oficial é &quot;{PIERROT_ARCHETYPE}&quot; — &quot;quiet, watchful, and
                    deeply possessive&quot; (quieto, observador e profundamente possessivo) (fonte: thefreakcircus.my)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    A desenvolvedora listou &quot;{pierrotEnding?.name}&quot; como PLANEJADO na página oficial do
                    itch.io — ele NÃO está implementado na build atual
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    O único final confirmado em {CURRENT_VERSION} é &quot;{missingEnding?.name}
                    &quot; ({missingEnding?.day}, final ruim) — e o Registro de Finais o associa a
                    Harlequin, não a Pierrot
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Ele aparece ao lado de Harlequin na história do Dia 1 (fonte: devlog oficial &quot;Almost
                    there!&quot;, nov/2025)
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Finais planejados (ainda não implementados)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  A página oficial do itch.io lista {ENDINGS_PLANNED} finais planejados em &quot;What is
                  planned?&quot;. Nenhum deles está na build atual ({CURRENT_VERSION}) — a desenvolvedora
                  observa que o roteiro ainda está em andamento.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} — PLANEJADO</li>
                  ))}
                </ul>
              </div>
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
                  <li>• Membros da comunidade descrevem cenas do Dia 2 com uma lenda de Columbina que dá contexto à dinâmica de Pierrot e Harlequin — não confirmado oficialmente</li>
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
                  <li>• Guarde seus arquivos de save — a desenvolvedora listou o final de Pierrot como planejado, então builds futuras podem ramificar de forma diferente</li>
                  <li>• A build atual contém apenas o conteúdo do Dia 1 e do Dia 2; tudo além disso é planejado, não jogável</li>
                  <li>• Se você quer o único final confirmado (&quot;Missing&quot;, Dia 1), veja a página de finais para o gatilho relatado pela comunidade</li>
                  <li>• Desconfie de walkthroughs detalhados escolha por escolha — as mecânicas de rota além da estrutura de dias são relatadas pela comunidade</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fontes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Página oficial do itch.io (Garula) — status da build {CURRENT_VERSION}, 1 final confirmado, {ENDINGS_PLANNED} finais planejados</p>
                <p>• Devlog oficial &quot;Almost there!&quot; (nov/2025) — presença de Pierrot e Harlequin na história do Dia 1</p>
                <p>• Relatos de jogadores da comunidade — detalhes de rota não verificados (escolhas de diálogo, cenas de tenda)</p>
                <p>• Última verificação: {LAST_VERIFIED_LABEL}</p>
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
