import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { ENDINGS_BAD, ENDINGS_PLANNED, ENDINGS_TOTAL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guia de todos os finais — Informações sobre os finais de The Freak Circus (2026) | Português",
  description: `O que sabemos sobre os finais de The Freak Circus. ${ENDINGS_TOTAL} final reportado: ${ENDINGS_BAD} final ruim confirmado ("Missing") e ${ENDINGS_PLANNED} finais planejados. Apenas "Missing" foi verificado por nome.`,
  keywords: [
    "The Freak Circus todos os finais",
    "The Freak Circus guia de finais",
    "The Freak Circus final Missing",
    "The Freak Circus walkthrough de finais",
  ],
  openGraph: {
    title: "Guia de todos os finais — Informações sobre os finais de The Freak Circus",
    description: "O que sabemos sobre os finais de The Freak Circus. Apenas «Missing» confirmado por nome.",
    type: "article",
    url: "https://freak-circus.com/pt/walkthroughs/all-endings-guide",
  },
  alternates: {
    canonical: "https://freak-circus.com/pt/walkthroughs/all-endings-guide",
  },
};

export default function PtAllEndingsGuidePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-endings.webp" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-4 block">
            Guia de finais
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Guia de todos os finais
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-6 leading-relaxed">
            A build atual tem {ENDINGS_TOTAL} final confirmado (&quot;Missing&quot;). A desenvolvedora listou{" "}
            {ENDINGS_PLANNED} finais planejados no itch.io, mas nenhum está implementado ainda. Não existem
            passos de desbloqueio para os finais planejados.
          </p>
        </div>
      </section>

      {/* Unverified Banner */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="high" />
      </div>

      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Summary */}
          <section>
            <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
              Resumo dos finais
            </h2>
            <div className="glass-card p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-display text-3xl text-primary">{ENDINGS_TOTAL}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Finais na build atual</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-green-500">{ENDINGS_BAD}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Final ruim (com nome)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-yellow-500">{ENDINGS_PLANNED}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Finais planejados (não implementados)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-on-surface/30">—</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Final verdadeiro/secreto</div>
                </div>
              </div>
              <p className="text-on-surface/50 text-xs mt-4 text-center">
                Fonte: declarações oficiais da desenvolvedora — {ENDINGS_BAD} final ruim (atual) e {ENDINGS_PLANNED} finais planejados
              </p>
            </div>
          </section>

          {/* Confirmed Ending */}
          <section>
            <h2 className="font-display text-2xl text-green-500 uppercase tracking-widest mb-4">
              ✓ Final confirmado
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <h3 className="font-display text-xl text-on-surface mb-2">&quot;Missing&quot; — Final ruim</h3>
              <div className="space-y-3 text-on-surface/70 text-sm">
                <p>
                  O YouTube tem vários vídeos da cena do &quot;final ruim&quot;.
                </p>
                <p>
                  <strong>Como alcançá-lo:</strong> segundo o registro de finais, &quot;Missing&quot; é um
                  final ruim do Dia 1, acionado ao escolher &quot;não fazer nada&quot; no confronto inicial
                  do Dia 1.
                </p>
                <p>
                  <strong>Rota associada:</strong> rota de Harlequin — é o final que a maioria dos
                  jogadores encontra na primeira jogatina.
                </p>
                <p>
                  <strong>O que acontece:</strong> os detalhes do conteúdo narrativo deste final não foram
                  verificados de forma independente pela nossa equipe. Relatos da comunidade o descrevem
                  como uma conclusão sombria para a história de Harlequin.
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href="/pt/endings" className="font-mono text-xs text-primary uppercase hover:underline">
                  Ver página de finais  →
                </Link>
              </div>
            </div>
          </section>

          {/* Planned Endings */}
          <section>
            <h2 className="font-display text-2xl text-yellow-500 uppercase tracking-widest mb-4">
              Finais planejados (ainda não implementados)
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500">
              <p className="text-on-surface/70 text-sm mb-4">
                A desenvolvedora listou <strong>{ENDINGS_PLANNED} finais planejados</strong> no itch.io (o de Pierrot, o de
                Harlequin, o do Protagonista e &quot;All together&quot;), mas <strong>nenhum está implementado
                no build atual</strong>. A desenvolvedora afirma: &quot;the script is still a work in
                progress, so no endings are fully planned yet&quot; (o roteiro ainda está em andamento,
                então nenhum final está totalmente planejado ainda).
                Qualquer nome de final específico que você vir em outros lugares está não verificado e pode
                ser especulação ou invenção da comunidade.
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Pierrot's ending (final de Pierrot)",
                    status: "Planejado (não está no jogo)",
                    note: "Listado em «What is planned?» no itch.io.",
                  },
                  {
                    label: "Harlequin's ending (final de Harlequin)",
                    status: "Planejado (não está no jogo)",
                    note: "Listado em «What is planned?» no itch.io.",
                  },
                  {
                    label: "Protagonist's ending (final do Protagonista)",
                    status: "Planejado (não está no jogo)",
                    note: "Listado em «What is planned?» no itch.io.",
                  },
                  {
                    label: "All together",
                    status: "Planejado (não está no jogo)",
                    note: "MC com Pierrot e Harlequin juntos. Listado no itch.io.",
                  },
                ].map((ending) => (
                  <div key={ending.label} className="bg-surface/50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-on-surface">{ending.label}</span>
                      <span className="font-mono text-[9px] text-yellow-500 uppercase">{ending.status}</span>
                    </div>
                    <p className="text-on-surface/50 text-xs">{ending.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What We Don't Know */}
          <section>
            <h2 className="font-display text-2xl text-on-surface/60 uppercase tracking-widest mb-4">
              O que ainda não sabemos
            </h2>
            <div className="glass-card p-6">
              <ul className="space-y-3 text-on-surface/60 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Os detalhes específicos dos {ENDINGS_PLANNED} finais planejados (nenhum está implementado, então não existem passos de desbloqueio para eles)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>As combinações exatas de escolhas necessárias para cada final planejado (quando implementados)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Se existe um final «verdadeiro» que exija completar 100%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Quantos finais serão adicionados no Dia 3 quando for lançado</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Se o conteúdo extraído dos arquivos do jogo (datamined) é realmente acessível na jogatina normal</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Sources */}
          <section>
            <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
              Fontes
            </h2>
            <div className="text-on-surface/40 text-xs space-y-1">
              <p>• itch.io (garula) — Download e informações oficiais do jogo</p>
              <p>• YouTube — Gameplays da comunidade e verificação de finais</p>
              <p>• YouTube — Vários vídeos de cenas de «final ruim» e «final bom» confirmam que os finais existem</p>
              <p>• Última verificação: agosto de 2026</p>
            </div>
          </section>
        </div>
      </article>

      {/* ═══ BARRA DE RODAPÉ ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 12 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← VOLTAR AO INÍCIO EM PORTUGUÊS /PT/
            </Link>
            <Link href="/walkthroughs/all-endings-guide" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring
        title="Continue explorando"
        items={[
          { label: "Personagens", href: "/pt/characters", icon: "🎭", description: "Conheça todos os artistas do circo" },
          { label: "Walkthroughs", href: "/pt/walkthroughs", icon: "🎮", description: "Guias dia a dia para cada rota" },
          { label: "Finais", href: "/pt/endings", icon: "🎪", description: "Todos os finais explicados com condições de desbloqueio" },
          { label: "Arquivo de lore", href: "/pt/lore", icon: "📖", description: "Linha do tempo, símbolos e significados ocultos" },
          { label: "Teorias", href: "/pt/theories", icon: "🧩", description: "Investigações da comunidade e teorias de fãs" },
          { label: "Baixar", href: "/pt/download", icon: "⬇️", description: "Obtenha a demo oficial no itch.io" },
          { label: "Contribuir", href: "/pt/contribute", icon: "✏️", description: "Envie teorias, correções e descobertas" },
          { label: "Recursos", href: "/pt/resources", icon: "🔗", description: "Gráficos incorporáveis, posts sociais e assets de link" },
          { label: "Status do Dia 3", href: "/pt/day-3-release-date", icon: "📅", description: "Status oficial, roteiro e cronograma do Dia 3" },
        ]}
      />

      <Footer />
    </main>
  );
}
