import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL, DAY2_RELEASE_DATE } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Ticket Taker em The Freak Circus — Guia do Personagem & Status da Rota | Português",
  description:
    "Ticket Taker é o misterioso guardião encontrado pela primeira vez na entrada de The Freak Circus. Veja aparições confirmadas, informações do Dia 1–2 e o status atual da rota.",
  keywords: [
    "The Freak Circus Ticket Taker",
    "guia Ticket Taker",
    "personagens Freak Circus",
    "guardião",
    "análise de personagem",
  ],
  openGraph: {
    title: "Ticket Taker em The Freak Circus — Guia do Personagem & Status da Rota",
    description:
      "Ticket Taker é o misterioso guardião encontrado pela primeira vez na entrada de The Freak Circus. Veja aparições confirmadas, informações do Dia 1–2 e o status atual da rota.",
    type: "article",
    url: "https://freak-circus.com/pt/characters/ticket-taker",
  },
  alternates: { canonical: "https://freak-circus.com/pt/characters/ticket-taker" },
};

const accent = "var(--ticket-taker)";

/* ─── Field Reports ─── */
const fieldReports = [
  {
    scene: "Avistamentos relatados pela comunidade",
    detail:
      "Jogadores relataram encontrar Ticket Taker na entrada do circo e em cenas relacionadas a espelhos. Se isso representa uma rota dedicada ou faz parte da estrutura narrativa mais ampla, não está verificado.",
    confidence: "NÃO VERIFICADO",
  },
  {
    scene: "Cena do espelho",
    detail:
      "Membros da comunidade descreveram uma cena em que o jogador se vê usando a máscara de Ticket Taker. Se isso é uma mecânica confirmada do jogo ou uma interpretação dos jogadores não está verificado na versão atual.",
    confidence: "NÃO VERIFICADO",
  },
];

/* ─── Character connections ─── */
const connections = [
  {
    name: "O Doutor",
    href: "/characters/doctor",
    relation: "Conexão não verificada",
    detail:
      "Ambos os personagens aparecem no conteúdo do Dia 2. Se eles têm uma conexão narrativa mais profunda é especulação não verificada da comunidade.",
    confidence: "NÃO VERIFICADO",
  },
  {
    name: "Jester",
    href: "/characters/jester",
    relation: "Conexão especulada",
    detail:
      "Membros da comunidade especularam sobre uma possível conexão entre Ticket Taker e Jester, já que ambos aparecem nas bordas das rotas de outros personagens. Se são a mesma entidade, relacionados ou totalmente separados não está verificado.",
    confidence: "NÃO VERIFICADO",
  },
  {
    name: "Todos os personagens",
    href: "/characters",
    relation: "Presença narrativa",
    detail:
      "Ticket Taker parece existir na fronteira da narrativa do circo. Se isso constitui uma conexão com todos os personagens ou é uma função narrativa separada não está verificado.",
    confidence: "NÃO VERIFICADO",
  },
];

/* ─── Evidence matrix rows ─── */
const evidenceRows = [
  {
    fact: `Formalmente introduzido na atualização do Dia 2 (lançada em ${DAY2_RELEASE_DATE})`,
    status: "VERIFICADO",
    detail:
      'Devlog oficial "Almost there!" (nov 2025): a atualização do Dia 2 apresenta formalmente Ticket Taker ao lado de Jester e do Doutor. Data de lançamento do Dia 2 conforme os fatos do site. Fontes: devlog-almost-there, site-facts. Verificado em 2026-09-18.',
  },
  {
    fact: 'Aparece na cena do final ruim «Missing» do Dia 1',
    status: "SUSTENTADO",
    detail:
      'O mesmo devlog menciona jogadores que "provavelmente se lembram" de Ticket Taker no final ruim Missing; o final Missing é o único final do Dia 1 confirmado por dois guias independentes. Fontes: devlog-almost-there, guide-day1-missing. Verificado em 2026-09-18.',
  },
  {
    fact: "Nenhum final confirmado ligado a uma rota dedicada de Ticket Taker",
    status: "VERIFICADO",
    detail:
      'A página do itch.io ("Current Features") lista exatamente 1 final ruim na v0.2; o status de finais do site é 1 confirmado ("Missing", Dia 1) + 4 planejados. Nenhum final de rota de Ticket Taker está implementado. Fonte: itch-page. Verificado em 2026-09-18.',
  },
  {
    fact: "Encontrado na entrada do circo e em cenas relacionadas a espelhos",
    status: "COMUNIDADE",
    detail:
      "Relatos de jogadores nesta página (seção Relatórios de Campo). Não verificado de forma independente na versão atual do jogo; não comentado pela desenvolvedora. Relatos da comunidade.",
  },
  {
    fact: "Identidade compartilhada ou conexão mais profunda com Jester ou O Doutor",
    status: "TEORIA",
    detail:
      "Especulação da comunidade documentada na seção de Conexões desta página. Não existe declaração oficial em nenhum dos dois sentidos.",
  },
  {
    fact: "Meta-consciência do jogador ou da estrutura do jogo",
    status: "TEORIA",
    detail:
      "Especulação interpretativa baseada no posicionamento de fronteira do personagem. Não existe declaração oficial em nenhum dos dois sentidos.",
  },
  {
    fact: "Se Ticket Taker tem uma rota dedicada",
    status: "DESCONHECIDO",
    detail:
      "O perfil lista ROTA: NÃO CONFIRMADA; nenhuma fonte oficial confirma ou nega uma rota dedicada na v0.2. Verificado em 2026-09-18.",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Quem é Ticket Taker em The Freak Circus?",
    answer:
      "Ticket Taker é um personagem que aparece na fronteira da narrativa de The Freak Circus. Membros da comunidade relataram encontrar Ticket Taker na entrada do circo e em cenas relacionadas a espelhos. Se Ticket Taker tem uma rota dedicada, finais específicos ou significado narrativo mais profundo não está verificado.",
  },
  {
    question: "Ticket Taker tem rota?",
    answer:
      "Se Ticket Taker tem uma rota jogável dedicada com finais específicos não está verificado. Membros da comunidade especulam sobre mecânicas ocultas, mas não existe verificação independente. A desenvolvedora não confirmou uma rota de Ticket Taker.",
  },
  {
    question: "Ticket Taker está ligado a O Doutor?",
    answer:
      "Ambos os personagens aparecem no conteúdo do Dia 2. Se eles têm uma conexão mais profunda é especulação não verificada da comunidade. Afirmações sobre características físicas compartilhadas ou padrões vocais não estão verificadas.",
  },
  {
    question: "Ticket Taker é o mesmo que Jester?",
    answer:
      "O debate na comunidade continua. Alguns teóricos acreditam que Ticket Taker e Jester são a mesma entidade em formas diferentes. Outros argumentam que são entidades distintas com papéis separados. Não existe confirmação oficial em nenhum dos dois sentidos.",
  },
  {
    question: "O que é a cena do espelho?",
    answer:
      "Membros da comunidade descreveram uma cena em que o jogador se vê usando a máscara de Ticket Taker. Se isso é uma mecânica confirmada do jogo ou uma interpretação dos jogadores não está verificado na versão atual. Alguns jogadores ligaram isso a teorias sobre laços temporais, mas essa conexão é especulativa.",
  },
  {
    question: "Ticket Taker tem finais?",
    answer: `O build atual tem ${ENDINGS_CONFIRMED} final confirmado («Missing»). A desenvolvedora listou ${ENDINGS_PLANNED} finais planejados no itch.io, mas nenhum está implementado ainda. Se algum está ligado especificamente a Ticket Taker não está verificado. Para a lista completa de finais, veja o Arquivo de Finais.`,
  },
  {
    question: "Como Ticket Taker é fisicamente?",
    answer:
      "Nenhuma descrição visual oficialmente confirmada foi publicada pela desenvolvedora. O sprite do jogo mostra uma figura associada à entrada do circo, mas detalhes específicos além disso não estão verificados.",
  },
  {
    question: "Qual é o papel de Ticket Taker na história?",
    answer:
      "Ticket Taker parece funcionar como um personagem de fronteira ou limiar na narrativa. Se esse papel tem significado mais profundo, sentido meta-narrativo ou conexões com outros personagens é especulação não verificada da comunidade.",
  },
];

export default function PtTicketTakerPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tickettaker-hero-new.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px" style={{ background: accent }} />
            DOSSIÊ 06
          </div>
          <h1
            className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
            style={{ color: accent }}
          >
            TICKET TAKER
          </h1>
          <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
            O GUARDA
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
              STATUS: ATIVO
            </span>
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
              ROTA: NÃO CONFIRMADA
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
            {[
              { label: "PAPEL", value: "Bilheteiro" },
              { label: "PRESENÇA", value: "Fronteira" },
              { label: "ROTA", value: "Não confirmada" },
              { label: "CONSCIÊNCIA", value: "★★★★☆" },
            ].map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ QUEM É TICKET TAKER ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ANÁLISE DO SUJEITO
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              Quem é Ticket Taker?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                RESPOSTA RÁPIDA
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Ticket Taker</strong> é um personagem que aparece na
                fronteira da narrativa de The Freak Circus. Membros da comunidade relataram encontrar
                Ticket Taker na entrada do circo e em cenas relacionadas a espelhos. Se Ticket Taker tem
                uma rota dedicada, finais específicos ou significado narrativo mais profundo não está
                verificado.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Ticket Taker existe nas bordas da narrativa — aparecendo em momentos de limiar em vez de
              sequências dedicadas da história. Alguns membros da comunidade teorizam uma conexão com
              Jester ou O Doutor, mas essas conexões permanecem como especulação não verificada.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/tickettaker-hero-new.webp"
                alt="Retrato de Ticket Taker"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">RETRATO DO SUJEITO</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ RELATÓRIOS DE CAMPO ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            RELATÓRIOS DE CAMPO
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            Cenas observadas pela comunidade
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Cenas relatadas pela comunidade com Ticket Taker. Vêm de relatos de jogadores, mas não foram
            verificadas de forma independente na versão atual do jogo.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {fieldReports.map((s) => (
              <div key={s.scene} className="archive-card flex flex-col gap-3" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.6rem] text-paper">{s.scene}</div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {s.confidence}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PERFIL DO PERSONAGEM ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            PERFIL DO SUJEITO
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Perfil do personagem
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                AVALIAÇÃO DA COMUNIDADE
              </div>
              <div className="space-y-3">
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">PAPEL NARRATIVO</div>
                  <p className="text-faint-paper text-sm">
                    Ticket Taker parece funcionar como um personagem de fronteira ou limiar. Se esse
                    papel tem significado mais profundo não está verificado.
                  </p>
                </div>
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">CONSCIÊNCIA</div>
                  <p className="text-faint-paper text-sm">
                    Alguns jogadores interpretam o posicionamento de Ticket Taker como meta-consciência
                    do jogador, mas isso permanece como especulação não verificada.
                  </p>
                </div>
              </div>
            </div>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                DADOS DE CLASSIFICAÇÃO
              </div>
              <div className="space-y-4">
                {[
                  { l: "DESIGNAÇÃO", v: "Ticket Taker" },
                  { l: "CLASSIFICAÇÃO", v: "Entidade do circo" },
                  { l: "PAPEL", v: "Bilheteiro" },
                  { l: "FINAIS CONFIRMADOS", v: "Nenhum" },
                  { l: "APARIÇÕES CONHECIDAS", v: "Entrada do Dia 1, conteúdo do Dia 2" },
                ].map((i) => (
                  <div key={i.l} className="flex items-baseline gap-4">
                    <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">{i.l}</span>
                    <span className="text-paper text-sm">{i.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CONEXÕES ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MAPA DA REDE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            Conexões entre personagens
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Relacionamentos teorizados entre Ticket Taker e outros personagens. Todas as conexões são
            especulação não verificada da comunidade.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {connections.map((c) => (
              <Link
                key={c.name}
                href={c.href}
                className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                    {c.name}
                  </div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {c.confidence}
                  </span>
                </div>
                <div className="font-label text-[0.55rem] text-faint-paper">{c.relation}</div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.detail}</p>
                <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                  VER PERFIL (EN) →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MATRIZ DE EVIDÊNCIAS ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MATRIZ DE EVIDÊNCIAS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            O que sabemos de fato?
          </h2>
          <div className="space-y-3">
            {evidenceRows.map((r) => (
              <details key={r.fact} className="group archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none gap-4">
                  <span className="pr-4">{r.fact}</span>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8 shrink-0">
                    {r.status}
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {r.detail}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TODOS OS FINAIS ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            STATUS DOS FINAIS
          </div>
          <h2 className="font-heading text-2xl font-bold text-paper mb-4">Todos os finais</h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                NENHUM FINAL CONFIRMADO
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Ticket Taker não tem finais confirmados associados a uma rota dedicada. Se algum final está
              ligado especificamente a Ticket Taker não está verificado.
            </p>
            <p className="text-muted-paper text-xs mt-3">
              The Freak Circus tem {ENDINGS_TOTAL} final documentado entre todos os personagens ({ENDINGS_CONFIRMED}{" "}
              confirmado). Veja o{" "}
              <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                Arquivo de Finais
              </Link>{" "}
              para a lista completa.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ TEORIAS ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CONEXÕES DE TEORIAS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Teorias dos fãs
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Membros da comunidade especularam sobre o papel de Ticket Taker na narrativa, incluindo
              teorias sobre laços temporais, identidades compartilhadas com outros personagens e
              significado meta-narrativo. Se alguma dessas teorias está correta não está verificado.
            </p>
            <p className="text-faint-paper text-sm leading-relaxed">
              Para a lista completa de teorias da comunidade, veja o{" "}
              <Link href="/theories" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                Hub de Teorias
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ═══ ARQUIVOS RELACIONADOS ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            ARQUIVOS RELACIONADOS
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { l: "Todos os personagens", h: "/pt/characters" },
              { l: "O Doutor", h: "/pt/characters/doctor" },
              { l: "Jester", h: "/pt/characters/jester" },
              { l: "Todas as teorias", h: "/pt/theories" },
              { l: "Todos os finais", h: "/pt/endings" },
            ].map((lnk) => (
              <Link
                key={lnk.h}
                href={lnk.h}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {lnk.l}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ O QUE POSSO FAZER A PARTIR DAQUI? ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            O QUE POSSO FAZER A PARTIR DAQUI?
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            Continue sua investigação
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Ver informações da rota",
                href: "/pt/walkthroughs/day-2",
                note: "Conteúdo do Dia 2 onde Ticket Taker é formalmente introduzido",
              },
              {
                label: "Guia do Dia 1",
                href: "/pt/walkthroughs/day-1",
                note: "O contexto do final ruim «Missing»",
              },
              {
                label: "Ver status dos finais",
                href: "/pt/guides/endings",
                note: "Finais confirmados vs planejados em todo o jogo",
              },
              {
                label: "Enviar evidência",
                href: "/pt/contribute",
                note: "Ajude-nos a verificar afirmações sobre este personagem",
              },
            ].map((l) => (
              <Link key={l.href + l.label} href={l.href} className="group block">
                <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                      {l.label}
                    </span>
                    <span className="text-circus-red text-sm">→</span>
                  </div>
                  {l.note && (
                    <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            PERGUNTAS FREQUENTES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Perguntas &amp; respostas
          </h2>
          <div className="space-y-3">
            {faqData.map((f, i) => (
              <details key={i} className="group archive-card">
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                  <span className="pr-4">{f.question}</span>
                  <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                    [+]
                  </span>
                  <span
                    className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                    style={{ color: accent }}
                  >
                    [−]
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FOOTER BAR ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/characters" className="text-circus-red hover:opacity-80">
              ← PERSONAGENS (PT)
            </Link>
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              VOLTAR /PT/
            </Link>
            <Link href="/characters/ticket-taker" className="text-faint-paper hover:text-paper">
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
