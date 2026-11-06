import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";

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
          <p className="text-on-surface-variant text-lg mb-4">
            O {HARLEQUIN_ARCHETYPE.toLowerCase()} — rival de palco de Pierrot, introduzido no Dia 1.
            Lar do final ruim confirmado &quot;Missing&quot;.
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            Build atual: {CURRENT_VERSION} — Dia 1 e Dia 2 disponíveis. Dia 3 planejado. A build atual tem {ENDINGS_CONFIRMED} final confirmado
            (&quot;Missing&quot;). A desenvolvedora listou {ENDINGS_PLANNED} finais planejados no itch.io,
            mas nenhum está implementado ainda. Não existe rota
            &quot;verdadeira&quot; nem final verdadeiro em {CURRENT_VERSION}: o final próprio de Harlequin
            está listado pela desenvolvedora como PLANEJADO (um dos {ENDINGS_PLANNED} finais planejados:
            {" "}{PLANNED_ENDINGS_LIST.join(", ")}), e nenhum deles está implementado na build atual. O único
            final que existe é &quot;Missing&quot;, um final ruim do Dia 1.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Visão geral</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin é introduzido no Dia 1 como o rival de Pierrot. {HARLEQUIN_DESCRIPTION}
                {" "}A lenda de Columbina do Dia 2 lança luz sobre a história do conflito dele com
                Pierrot. Nota: &quot;Missing&quot; é um final do Dia 1 — ele está associado à rota de
                Harlequin no Registro de Finais, mas é acionado no confronto inicial do Dia 1,
                antes de qualquer divisão de rotas.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">O que sabemos (verificado)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin é um dos dois personagens principais, introduzido no Dia 1 ({HARLEQUIN_ARCHETYPE})</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot; é o {ENDINGS_CONFIRMED} final confirmado — um final ruim do Dia 1 associado à rota de Harlequin no Registro de Finais</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot; é acionado ao escolher &quot;Não fazer nada&quot; no confronto inicial do Dia 1 (devlog oficial + dois walkthroughs independentes)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>A página oficial do itch.io lista {ENDINGS_PLANNED} finais planejados — incluindo o final de Harlequin — nenhum implementado em {CURRENT_VERSION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>A lenda de Columbina do Dia 2 revela a história do conflito dele com Pierrot</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">«Missing» — o final ruim confirmado</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Final: «Missing»</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Status:</strong> <span className="text-green-500">CONFIRMADO</span> — o único
                    final implementado na build atual ({ENDINGS_CONFIRMED} de{" "}
                    {ENDINGS_CONFIRMED + ENDINGS_PLANNED} planejados no total).
                  </p>
                  <p>
                    <strong>Tipo:</strong> final ruim, Dia 1.
                  </p>
                  <p>
                    <strong>Como obter:</strong> escolha &quot;Não fazer nada&quot; no confronto inicial
                    do Dia 1. O final se resolve no circo; Doctor, Jester e Ticket Taker aparecem nele —
                    confirmado pelo devlog da desenvolvedora de antes do Dia 2,
                    &quot;Almost there!&quot;, corroborado por dois walkthroughs de fãs independentes.
                  </p>
                  <p>
                    <strong>Fontes:</strong> página oficial do itch.io (&quot;1 bad ending&quot;) ·
                    devlog &quot;Almost there!&quot; (nov/2025) · walkthroughs independentes do Dia 1.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Relatos da comunidade (não verificado)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Os detalhes a seguir foram relatados por membros da comunidade (◐ RELATADO PELA
                  COMUNIDADE), mas não foram verificados contra fontes oficiais ou a build atual.
                  Trate-os como pistas, não como fatos:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ Jogadores relatam opções de diálogo agressivas (aggressive) e cômicas (comedic) nas cenas de Harlequin</li>
                  <li>◐ Alguns jogadores descrevem um sistema de escolhas «comédia vs agressão» — nenhuma fonte oficial confirma essa mecânica</li>
                  <li>◐ Cenas de tenda do Dia 2 com Harlequin são descritas em playthroughs da comunidade</li>
                  <li>◐ Se o final PLANEJADO de Harlequin tem algum dado de gatilho na build atual é desconhecido</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Dicas</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Salve antes do confronto inicial do Dia 1 — &quot;Não fazer nada&quot; ali leva ao final ruim &quot;Missing&quot;</li>
                  <li>• O Dia 1 e o Dia 2 estão lançados; o Dia 3 (e todos os finais planejados, incluindo o de Harlequin) ainda não saíram — nenhum guia pode desbloqueá-los em {CURRENT_VERSION}</li>
                  <li>• Para evitar &quot;Missing&quot; na primeira jogatina, envolva-se com o confronto em vez de não fazer nada</li>
                  <li>• Relatado pela comunidade: salve antes das principais escolhas de diálogo de Harlequin, caso variações de cena importem mais tarde — não verificado</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fontes</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Página oficial do itch.io (Garula) — &quot;1 bad ending&quot;, 4 finais planejados</p>
                <p>• Devlog &quot;Almost there!&quot; (nov/2025) — &quot;Missing&quot; é anterior ao Dia 2; Doctor/Jester/Ticket Taker aparecem nele</p>
                <p>• Dois walkthroughs de fãs independentes — corroboração do gatilho &quot;não fazer nada&quot;</p>
                <p>• Última verificação: {LAST_VERIFIED_LABEL}</p>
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
