import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_TOTAL,
  PLANNED_ENDINGS_LIST,
  CURRENT_VERSION,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const endingsFaqData = [
  {
    question: "Quantos finais The Freak Circus tem?",
    answer: `A versão atual tem ${ENDINGS_TOTAL} final confirmado: ${ENDINGS_BAD} final ruim («Missing»). A desenvolvedora planejou ${ENDINGS_PLANNED} finais adicionais (${PLANNED_ENDINGS_LIST.join(", ")}), mas eles ainda NÃO foram implementados. A desenvolvedora declara: "the script is still a work in progress, so no endings are fully planned yet." (o roteiro ainda está em desenvolvimento, então nenhum final está completamente planejado).`,
  },
  {
    question: "Qual é o final verdadeiro de The Freak Circus?",
    answer:
      "Nenhum final é universalmente aceito como o final verdadeiro. A desenvolvedora não confirmou um final canônico.",
  },
  {
    question: "Qual é o final ruim confirmado?",
    answer:
      "«Missing» é o único final confirmado como existente na versão atual. É um final ruim (Bad Ending). As condições exatas de ativação não foram verificadas de forma independente.",
  },
  {
    question: "Os finais planejados existem na demo?",
    answer: `Não. Os ${ENDINGS_PLANNED} finais planejados (Pierrot's, Harlequin's, Protagonist's e "All together") aparecem listados em "What is planned?" na página oficial do itch.io. Eles ainda não estão implementados na versão atual ${CURRENT_VERSION}.`,
  },
  {
    question: "Vai ter mais finais no futuro?",
    answer:
      'Sim. A desenvolvedora listou 4 finais planejados concretos e conteúdo do Dia 3. Mas ela também adverte: "the script is still a work in progress, so no endings are fully planned yet." (o roteiro ainda está em desenvolvimento, então nenhum final está completamente planejado).',
  },
];

const endingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: endingsFaqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "Finais de The Freak Circus — Guia de todos os finais, rotas e requisitos | Português",
  description:
    "Guia de finais de The Freak Circus em português: 1 final confirmado («Missing», final ruim) e 4 finais planejados pela desenvolvedora que ainda não estão implementados. Com análise de rotas, descobertas da comunidade e linha do tempo.",
  keywords: [
    "The Freak Circus finais",
    "The Freak Circus guia de finais",
    "The Freak Circus final Missing",
    "finais The Freak Circus",
    "rotas The Freak Circus",
    "final verdadeiro",
    "como desbloquear final",
    "final do Pierrot",
    "final da Harlequin",
    "final secreto",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/endings" },
};

const tocSections = [
  { name: "Finais confirmados", href: "#confirmed" },
  { name: "Finais planejados (não implementados)", href: "#planned" },
  { name: "Análise de finais", href: "#explained" },
];

const discoveries = [
  {
    title: "«Missing» confirmado como final",
    desc: "A comunidade verificou que «Missing» é o único final com nome no jogo.",
    tags: ["✓ CONFIRMADO", "Final ruim"],
    source: "Gameplays no YouTube",
  },
  {
    title: "1 confirmado + 4 planejados",
    desc: 'A versão atual tem 1 final ruim confirmado («Missing»). A desenvolvedora planeja 4 finais a mais (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together), mas afirma "the script is still a work in progress, so no endings are fully planned yet."',
    tags: ["✓ CONFIRMADO", "Declaração da desenvolvedora"],
    source: "itch.io",
  },
  {
    title: "Cena do Salão de Espelhos (Dia 2)",
    desc: "Vários gameplays no YouTube confirmam que o Dia 2 inclui uma cena no Salão de Espelhos (Mirror Scene), que parece ser um momento-chave da trama.",
    tags: ["◐ COMUNIDADE", "Dia 2"],
    source: "YouTube (240k+ visualizações)",
  },
  {
    title: "Columbina está morta",
    desc: "Fontes da comunidade confirmam que Columbina é uma personagem falecida (morta pela Harlequin), não uma rota disponível.",
    tags: ["◐ COM BASE", "História de fundo"],
    source: "Gameplays no YouTube",
  },
];

const timelineEvents = [
  { date: "2024", event: "Lançamento de The Freak Circus — conteúdo do Dia 1 disponível" },
  { date: "2024–25", event: "Atualização do Dia 2 — rotas da tenda, novos personagens (Jester, O Doutor, Ticket Taker) e a história de Columbina" },
  { date: "2025", event: "A comunidade confirma «Missing» como nome do final ruim" },
  { date: "2025–26", event: 'A desenvolvedora lista 4 finais planejados no itch.io (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together)' },
  { date: "2026", event: "O Dia 3 está planejado, mas ainda não foi publicado" },
];

const routeConfirmed = [
  <>«<strong>Missing</strong>» — final ruim, relacionado à rota de Harlequin</>,
  <>Os <strong>4 finais planejados</strong> listados pela desenvolvedora (ainda não implementados)</>,
  <>As rotas principais são as de <strong>Pierrot e Harlequin</strong></>,
  <>O <strong>Dia 1</strong> completa as apresentações dos personagens principais</>,
  <>O <strong>Dia 2</strong> inclui rotas da tenda e a história de Columbina</>,
];

const routeUnverified = [
  <>Qual final concreto corresponde a cada rota</>,
  <>Se existe um «final verdadeiro» que exija 100% de completude</>,
  <>A combinação exata de escolhas para cada final</>,
  <>Se O Doutor e Jester têm finais próprios</>,
  <>O que o Dia 3 vai adicionar à estrutura de finais</>,
];

const guides = [
  { name: "Guia para desbloquear todos os finais", href: "/pt/walkthroughs/all-endings-guide" },
  { name: `Os ${ENDINGS_TOTAL} finais de relance`, href: "/pt/endings" },
  { name: "Walkthrough do Dia 1", href: "/pt/walkthroughs/pierrot-main-route" },
  { name: "Walkthrough do Dia 2", href: "/pt/walkthroughs/day-2" },
  { name: "Guia de salvamento e dados", href: "/pt/guides/save-resume" },
];

const exploreItems = [
  { label: "Personagens", href: "/pt/characters/", icon: "🎭", description: "Conheça cada artista do circo" },
  { label: "Guias em português", href: "/pt/guides/", icon: "🧭", description: "Encontre o guia que você precisa" },
  { label: "Download", href: "/pt/download/", icon: "⬇️", description: "Baixe a demo oficial no itch.io" },
  { label: "Status do Dia 3", href: "/pt/day-3", icon: "📅", description: "Progresso oficial e roteiro do Dia 3" },
  { label: "Walkthroughs", href: "/pt/walkthroughs", icon: "🎮", description: "Guias dia a dia, opção por opção" },
];

export default function PtEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(endingsJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            {ENDINGS_CONFIRMED} final confirmado + {ENDINGS_PLANNED} planejados
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            Guia de finais
          </h1>
          <h2 className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Freak Circus Endings — What We Know So Far
          </h2>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            The Freak Circus, de Neko Bueno, tem atualmente {ENDINGS_CONFIRMED} final confirmado:
            «Missing» (final ruim). A desenvolvedora planejou {ENDINGS_PLANNED} finais adicionais
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s e &quot;All together&quot;),
            mas nenhum está implementado ainda. A desenvolvedora declara:
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            (o roteiro ainda está em desenvolvimento, então nenhum final está completamente planejado).
          </p>
        </div>
      </section>

      {/* Unverified banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <span className="text-circus-red font-label tracking-widest">⚠ Muito conteúdo não verificado · alto risco</span>
            <span className="mx-2">—</span>
            Fora «Missing», os nomes de finais que circulam na internet não estão confirmados oficialmente. Esta página separa com rigor o verificado da especulação.
          </p>
        </div>
      </section>

      {/* Step-by-step guides banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/pt/walkthroughs/all-endings-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">PASSO A PASSO</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Guia para desbloquear todos os finais</div>
            <p className="text-faint-paper text-sm mt-1">Walkthrough detalhado de cada final, passo a passo</p>
          </Link>
          <Link href="/pt/guides/save-resume" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">ESSENCIAL</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Guia de salvamento e dados</div>
            <p className="text-faint-paper text-sm mt-1">Pontos de salvamento-chave, contadores ocultos e estratégia multi-jogo</p>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <h2 className="font-label text-xs tracking-widest text-faint-paper mb-4">Nesta página</h2>
        <div className="flex flex-wrap gap-3">
          {tocSections.map((s) => (
            <Link key={s.name} href={s.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 px-3 py-1 border border-dark-border transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Confirmed ending comparison table */}
      <section id="confirmed" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Finais confirmados</h2>
        <p className="text-faint-paper text-sm mb-8">
          Por enquanto, apenas {ENDINGS_CONFIRMED} final foi verificado por múltiplas fontes independentes.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left p-3 text-paper">Final</th>
                <th className="text-left p-3 text-paper">Tipo</th>
                <th className="text-left p-3 text-paper">Condições</th>
                <th className="text-left p-3 text-paper">Fonte</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-border">
                <td className="p-3 text-paper font-bold">Missing</td>
                <td className="p-3">
                  <span className="font-label text-[0.6rem] tracking-widest px-2 py-1 border border-circus-red text-circus-red">Final ruim</span>
                </td>
                <td className="p-3 text-faint-paper text-xs">
                  Relacionado à rota de Harlequin. O personagem do jogador desaparece. As condições exatas não foram verificadas de forma independente (sabe-se que está vinculado à opção «Do nothing» (não fazer nada) no confronto inicial do Dia 1).
                </td>
                <td className="p-3 text-faint-paper text-xs">YouTube</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 border border-dark-border p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <strong className="text-paper">Nota:</strong> a desenvolvedora lista 4 finais planejados no itch.io
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s, All together), mas nenhum está implementado na
            versão atual. A desenvolvedora declara
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            Qualquer nome de final que aparecer na internet diferente de «Missing» é especulação não verificada.
          </p>
        </div>
      </section>

      {/* Ending archive grid */}
      <section id="archive" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-8">
          // ARQUIVO DE FINAIS — {ENDINGS_TOTAL} CONFIRMADO
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">Final confirmado</div>
            <h3 className="font-archive text-lg text-paper mb-2">Missing</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">Final ruim</div>
            <p className="text-faint-paper text-sm mb-4">
              O personagem do jogador desaparece e nunca mais é encontrado. Relacionado à rota de Harlequin. As condições exatas não foram verificadas de forma independente.
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">Fonte</div>
              <p className="text-faint-paper text-xs">Gameplays no YouTube (verificado em maio de 2026)</p>
            </div>
          </div>
        </div>

        <div id="planned" className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">⚠ {ENDINGS_PLANNED} FINAIS PLANEJADOS — AINDA NÃO IMPLEMENTADOS</div>
          <p className="text-faint-paper text-sm leading-relaxed">
            A desenvolvedora lista 4 finais planejados no itch.io: <strong>Pierrot&apos;s ending</strong>, <strong>Harlequin&apos;s ending</strong>,
            <strong> Protagonist&apos;s ending</strong> e <strong>&quot;All together&quot;</strong> (protagonista com Pierrot e Harlequin ao mesmo tempo).
            Mas a desenvolvedora também adverte: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            <strong>Nenhum desses finais existe na versão atual {CURRENT_VERSION}.</strong>
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Status por personagem: Pierrot — 0 confirmados (1 planejado); Harlequin — 1 confirmado («Missing») + 1 planejado; Protagonist — 0 confirmados (1 planejado); «All together» — planejado.
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Fonte: itch.io (garula.itch.io/the-freak-circus) — seção &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Ending analysis */}
      <section id="explained" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Análise de finais</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl">
          A versão atual confirma apenas um final, «Missing», e há 4 finais planejados que ainda não estão implementados.
        </p>

        <div className="space-y-6 mb-12">
          <div className="border border-dark-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-archive text-lg text-paper">Missing (final ruim)</h3>
              <span className="font-label text-[0.55rem] tracking-widest text-green-500">✓ CONFIRMADO</span>
            </div>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
              Personagem relacionado: Harlequin
            </div>
            <p className="text-faint-paper text-sm mb-3">
              É o único final confirmado como existente na versão atual. Os relatos da comunidade o descrevem como um desfecho sombrio da história de Harlequin: o personagem do jogador desaparece. Os detalhes concretos da trama ainda não foram verificados de forma independente.
            </p>
            <p className="text-faint-paper text-xs italic">
              É o final que a maioria dos jogadores encontra na primeira jogada pela rota de Harlequin.
            </p>
          </div>
        </div>

        <div className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">⚠ FINAIS PLANEJADOS — AINDA NÃO APARECEM NO JOGO</div>
          <p className="text-faint-paper text-sm mb-4">
            A desenvolvedora lista 4 finais planejados na seção &quot;What is planned?&quot; da página oficial do itch.io.
            Ela também adverte: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
          </p>
          <ul className="space-y-2">
            {PLANNED_ENDINGS_LIST.map((name) => (
              <li key={name} className="flex items-center gap-3 text-faint-paper text-sm">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red">PLANEJADO</span>
                {name}
              </li>
            ))}
          </ul>
          <p className="text-faint-paper text-xs mt-4">
            Fonte: itch.io (garula.itch.io/the-freak-circus) — seção &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Route graph */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">O que sabemos sobre as rotas de finais</h2>
        <p className="text-faint-paper text-sm mb-8">
          A correspondência exata entre rotas e finais ainda não está completamente verificada. É isto que as fontes da comunidade confirmam:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-green-500 mb-3">✓ CONFIRMADO</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeConfirmed.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-yellow-500 mb-3">△ NÃO VERIFICADO</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeUnverified.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">?</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-dark-border border-l-circus-red p-6">
          <h3 className="font-archive text-lg text-paper mb-2">Por que não temos um mapa de rotas</h3>
          <p className="text-faint-paper text-sm leading-relaxed">
            Diferente de muitas visual novels, a árvore completa de rotas de The Freak Circus nunca foi
            documentada publicamente. O jogo segue em desenvolvimento ativo (versão atual {CURRENT_VERSION}) e o
            Dia 3 ainda não foi publicado. Membros da comunidade compartilharam descobertas parciais, mas nenhuma
            tabela completa «rota → final» foi verificada de forma independente.
          </p>
        </div>
      </section>

      {/* Community discoveries */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Descobertas da comunidade</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {discoveries.map((d, i) => (
            <div key={i} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {d.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-green-500 border border-dark-border px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-label text-[0.55rem] text-faint-paper">{d.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Linha do tempo</h2>
        <div className="space-y-4">
          {timelineEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-20">{e.date}</span>
              <span className="text-faint-paper text-sm">{e.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Perguntas frequentes sobre os finais</h2>
        <div className="space-y-4">
          {endingsFaqData.map((faq, i) => (
            <details key={i} className="border border-dark-border p-6 group">
              <summary className="font-archive text-lg text-paper cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <span className="text-circus-red text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-faint-paper text-sm leading-relaxed mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Popular guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Guias de finais</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link key={i} href={guide.href} className="border border-dark-border p-4 hover:border-circus-red/60 transition-colors">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">GUIA</div>
              <div className="text-paper text-sm font-medium">{guide.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Archive index */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            ÍNDICE COMPLETO
          </div>
          <h2 className="font-archive text-2xl md:text-3xl text-paper">Índice do arquivo</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">PERSONAGENS</h3>
            <ul className="space-y-2">
              <li><Link href="/pt/characters/pierrot" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot</Link></li>
              <li><Link href="/pt/characters/harlequin" className="text-faint-paper text-sm hover:text-paper transition-colors">Harlequin</Link></li>
              <li><Link href="/pt/characters/doctor" className="text-faint-paper text-sm hover:text-paper transition-colors">O Doutor</Link></li>
              <li><Link href="/pt/characters/jester" className="text-faint-paper text-sm hover:text-paper transition-colors">Jester</Link></li>
              <li><Link href="/pt/characters/ticket-taker" className="text-faint-paper text-sm hover:text-paper transition-colors">Ticket Taker</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">FINAIS</h3>
            <ul className="space-y-2">
              <li><Link href="/pt/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">«Missing» (confirmado)</Link></li>
              <li><Link href="/pt/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">Visão geral de todos os finais</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">LORE</h3>
            <ul className="space-y-2">
              <li><Link href="/lore/founding-myth" className="text-faint-paper text-sm hover:text-paper transition-colors">Mito da fundação (EN)</Link></li>
              <li><Link href="/pt/lore/mirror-hall" className="text-faint-paper text-sm hover:text-paper transition-colors">Salão de Espelhos</Link></li>
              <li><Link href="/lore/mask-ceremony" className="text-faint-paper text-sm hover:text-paper transition-colors">Cerimônia da máscara (EN)</Link></li>
              <li><Link href="/lore/first-circus-fire" className="text-faint-paper text-sm hover:text-paper transition-colors">Primeiro incêndio do circo (EN)</Link></li>
              <li><Link href="/lore/silent-exit" className="text-faint-paper text-sm hover:text-paper transition-colors">Saída silenciosa (EN)</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">TEORIAS</h3>
            <ul className="space-y-2">
              <li><Link href="/pt/theories/pierrot-remembers-routes" className="text-faint-paper text-sm hover:text-paper transition-colors">O Pierrot lembra</Link></li>
              <li><Link href="/pt/theories" className="text-faint-paper text-sm hover:text-paper transition-colors">Todas as teorias</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Continue exploring */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-6">Continue explorando</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors group">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors">{item.label}</h3>
                  <p className="text-faint-paper text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 12 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← VOLTAR AO INÍCIO EM PORTUGUÊS /PT/
            </Link>
            <Link href="/endings" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
