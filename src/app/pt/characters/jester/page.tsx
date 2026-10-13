import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ENDINGS_CONFIRMED, ENDINGS_TOTAL } from "@/lib/site-facts";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--jester)";

export const metadata: Metadata = {
  title: "Jester em The Freak Circus — Guia do Personagem & Status da Rota | Português",
  description:
    "Jester é um personagem do Dia 2 em The Freak Circus, sem rota jogável ou final confirmado. Veja aparições conhecidas, status verificado e relatos da comunidade.",
  keywords: [
    "The Freak Circus Jester",
    "personagem Jester",
    "guia Jester",
    "personagens Freak Circus",
  ],
  openGraph: {
    title: "Jester em The Freak Circus — Guia do Personagem & Status da Rota",
    description:
      "Jester é um personagem do Dia 2 em The Freak Circus, sem rota jogável ou final confirmado. Veja aparições conhecidas, status verificado e relatos da comunidade.",
    type: "article",
    url: "https://freak-circus.com/pt/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/pt/characters/jester" },
};

/* ─── Nível de confiança (labels em PT, classes iguais às do EN) ─── */
const CONFIDENCE: Record<string, { label: string; cls: string }> = {
  verified: { label: "VERIFICADO", cls: "text-status-verified border-status-verified/30 bg-status-verified/8" },
  "multi-source": { label: "MULTIFONTE", cls: "text-gold-accent border-gold-accent/30 bg-gold-accent/8" },
  unverified: { label: "NÃO VERIFICADO", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
  "single-source": { label: "FONTE ÚNICA", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
};

function ConfidenceBadge({ level }: { level: string }) {
  const info = CONFIDENCE[level] || CONFIDENCE.unverified;
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border ${info.cls}`}>
      {info.label}
    </span>
  );
}

/* ─── Tags da matriz de evidência (classes iguais às do EN) ─── */
const EVIDENCE_STYLES: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNVERIFIED: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  THEORY: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const EVIDENCE_LABELS: Record<string, string> = {
  VERIFIED: "VERIFICADO",
  SUPPORTED: "COM SUPORTE",
  COMMUNITY: "COMUNIDADE",
  UNVERIFIED: "NÃO VERIFICADO",
  THEORY: "TEORIA",
  UNKNOWN: "DESCONHECIDO",
};

/* ─── Avistamentos do Dia 2 ─── */
const day2Sightings = [
  {
    scene: "Avistamentos relatados pela comunidade",
    detail:
      "Jogadores relataram encontrar Jester em várias cenas do Dia 2, incluindo reflexos no Mirror Hall e aparições periféricas. Detalhes específicos de cena e mecânicas ainda não foram verificados na build atual do jogo.",
    confidence: "unverified",
  },
  {
    scene: "Presença narrativa",
    detail:
      "Jester parece existir nas bordas das histórias dos outros personagens, oferecendo comentários em vez de ação direta. Se isso constitui uma rota separada ou faz parte da estrutura narrativa mais ampla não está confirmado.",
    confidence: "unverified",
  },
];

/* ─── Conexões entre personagens ─── */
const connections = [
  {
    name: "Ticket Taker",
    href: "/characters/ticket-taker",
    relation: "Conexão especulada",
    detail:
      "Membros da comunidade especulam sobre uma possível conexão entre Jester e Ticket Taker, já que ambos aparecem nas bordas das rotas de outros personagens. Se são a mesma entidade, relacionados ou totalmente separados não está verificado.",
    confidence: "unverified",
  },
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "Interação não verificada",
    detail:
      "Alguns relatos da comunidade sugerem que Jester e The Doctor podem interagir no conteúdo do Dia 2. A natureza e o significado de qualquer conexão não estão verificados.",
    confidence: "unverified",
  },
  {
    name: "Columbina",
    href: "/characters/columbina",
    relation: "Referência de backstory",
    detail:
      "Jester pode referenciar ou estar conectado ao backstory de Columbina. Se isso constitui uma conexão narrativa significativa ou é incidental não está verificado.",
    confidence: "unverified",
  },
  {
    name: "Harlequin",
    href: "/characters/harlequin",
    relation: "Dinâmica não verificada",
    detail:
      "Membros da comunidade especulam sobre a relação de Jester com Harlequin. Se há medo, deferência, rivalidade ou nenhuma dinâmica especial não está verificado.",
    confidence: "unverified",
  },
];

/* ─── Matriz de evidência ─── */
const evidenceRows = [
  {
    fact: "Jester foi introduzido como novo personagem interativo na atualização do Dia 2",
    status: "VERIFIED",
    detail:
      'Devlog oficial "Almost there!" (nov/2025): a atualização do Dia 2 introduz formalmente Ticket Taker, Jester e The Doctor, com Jester listado como novo personagem interativo. Dia 2 lançado em 2025-12-03. Conferido em 2026-09-18.',
  },
  {
    fact: 'Jester aparece na cena do final ruim "Missing" do Dia 1',
    status: "SUPPORTED",
    detail:
      'O devlog afirma que jogadores podem lembrar dos três "do final ruim Missing" no Dia 1; o final Missing é anterior ao Dia 2 segundo dois guias independentes do Dia 1. Conferido em 2026-09-18.',
  },
  {
    fact: "Jester não tem final confirmado ligado a uma rota dedicada",
    status: "VERIFIED",
    detail:
      'A seção "Current Features" do itch.io lista exatamente 1 final ruim na v0.2 (o final "Missing" do Dia 1), com 4 finais planejados; nenhum final de rota do Jester está implementado. Conferido em 2026-09-18.',
  },
  {
    fact: "Avistamentos do Dia 2 relatados pela comunidade (reflexos no Mirror Hall, aparições periféricas)",
    status: "COMMUNITY",
    detail:
      "Múltiplos relatos independentes de jogadores, mas não verificados na build atual do jogo. Relatos da comunidade.",
  },
  {
    fact: "Arquivos de diálogo placeholder rotulados 'JESTER_ROUTE' existem nos dados do jogo, mas estão vazios",
    status: "COMMUNITY",
    detail:
      'Conforme declarado neste caso, baseado em datamining da comunidade; a desenvolvedora apenas listou a rota como "planejada", sem data-alvo. Relatos da comunidade.',
  },
  {
    fact: "Jester pode ser o orquestrador central do circo / ter consciência de ciclos repetidos",
    status: "THEORY",
    detail:
      "Especulação interpretativa de diálogos crípticos; não existe declaração oficial em nenhum sentido.",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Quem é Jester em The Freak Circus?",
    answer:
      "Jester atua nas bordas da narrativa — observando, comentando e entregando falas carregadas de duplos sentidos que alimentam a criação de teorias. Diferente dos outros personagens, Jester não tem rota confirmada e aparece na periferia das histórias dos demais. Alguns membros da comunidade teorizam que Jester pode ser o orquestrador central do circo, mas isso permanece sem confirmação.",
  },
  {
    question: "Jester tem uma rota?",
    answer:
      "Não existe rota confirmada para Jester na versão atual. Dataminers da comunidade encontraram arquivos de diálogo placeholder rotulados 'JESTER_ROUTE', mas eles estão vazios. A desenvolvedora listou Jester como atualmente sem possibilidade de romance, ao lado de Ticket Taker, The Doctor e Boss.",
  },
  {
    question: "Jester é o mesmo que Ticket Taker?",
    answer:
      "O debate da comunidade continua. Alguns teóricos acreditam que Jester e Ticket Taker são a mesma entidade em formas diferentes — apontando padrões de diálogo sobrepostos e o fato de que ambos aparecem nas bordas das rotas de outros personagens. Outros argumentam que são entidades distintas com papéis separados. Não existe confirmação oficial em nenhum sentido. Veja o perfil completo de Ticket Taker (EN) para comparação.",
  },
  {
    question: "O que acontece com Jester no Dia 2?",
    answer:
      "Várias cenas do Dia 2 apresentam Jester em uma capacidade periférica, mas notável. Relatos da comunidade descrevem Jester aparecendo em reflexos do Mirror Hall, corrupção de texto da UI enquanto Jester está na tela, e um show de marionetes na tenda roxa que revela elementos do backstory de Columbina. ⚠️ Esses detalhes vêm de múltiplos relatos da comunidade e não foram verificados de forma independente na build atual do jogo.",
  },
  {
    question: "Jester é vilão ou antagonista?",
    answer:
      "A evidência é insuficiente para classificar Jester como um antagonista simples. Embora algumas fontes da comunidade descrevam Jester como o 'líder' ou 'vilão principal' do circo, essas alegações vêm de wikis terceiros não verificados que se contradizem em detalhes fundamentais como gênero e aparência. O diálogo de Jester contém sim subtons manipuladores, mas o mesmo vale para todo personagem em The Freak Circus. O rótulo de 'antagonista' é uma interpretação da comunidade, não um fato narrativo confirmado.",
  },
  {
    question: "Como Jester é fisicamente?",
    answer:
      "Nenhuma descrição visual oficialmente confirmada foi publicada pela desenvolvedora. Fontes da comunidade dão relatos conflitantes — alguns descrevem olhos roxos e cabelos longos escuros, outros descrevem uma aparência completamente diferente. O sprite no jogo mostra uma figura mascarada, mas detalhes além disso são confiáveis apenas quando verificados contra arte oficial do personagem ou declarações da desenvolvedora.",
  },
  {
    question: "Qual é a relação de Jester com os outros personagens?",
    answer:
      "As interações confirmadas de Jester são limitadas. Jester aparece de forma periférica nas cenas de outros personagens, oferecendo comentários em vez de ação direta. Teorias da comunidade sugerem conexões específicas com The Doctor (alinhamento estratégico), Harlequin (Harlequin pode temer ou se curvar a Jester) e Ticket Taker (possível identidade compartilhada). ⚠️ A maioria dos detalhes de relacionamento é especulativa e vem de 1-2 relatos da comunidade.",
  },
  {
    question: "Jester quebra a quarta parede?",
    answer:
      "Alguns jogadores interpretam o diálogo de Jester como consciência meta — falas como 'aquele que observa' e 'você escolheu vir aqui' poderiam referenciar o jogador em vez do protagonista. Se isso constitui verdadeira quebra da quarta parede ou é apenas a persona de trapaceiro de Jester falando em enigmas é debatido e não verificado.",
  },
  {
    question: "Jester tem consciência do loop temporal?",
    answer:
      "Membros da comunidade notaram que o diálogo de Jester inclui falas como 'de novo?' e 'você sempre começa aqui' que poderiam sugerir consciência de ciclos repetidos. No entanto, se isso representa consciência real do loop ou faz parte da persona de trapaceiro de Jester não está verificado. Diferente de Pierrot, Jester nunca afirma explicitamente lembrar de jogadas anteriores.",
  },
  {
    question: "Quando a rota de Jester será adicionada ao jogo?",
    answer:
      "Nenhum cronograma oficial foi anunciado. A página de status do Dia 3 lista a rota de Jester como 'planejada', sem data-alvo. Arquivos placeholder sugerem que a desenvolvedora começou trabalho preliminar, mas árvores de diálogo vazias indicam que não está em desenvolvimento ativo. Atualizaremos esta página quando informação oficial for lançada.",
  },
  {
    question: "O que a máscara de Jester simboliza?",
    answer:
      "Máscaras são um símbolo recorrente em The Freak Circus, conectados à teoria 'Masks Hide The Same Face' — a ideia de que todos os personagens podem ser fragmentos da mesma entidade. A máscara de Jester é a mais escondida entre todos os personagens, o que teóricos interpretam como esconder a identidade mais importante ou ter o menos a esconder. Veja a análise de símbolos do Arquivo de Lore (EN) para o detalhamento completo.",
  },
  {
    question: "Quantos finais The Freak Circus tem?",
    answer: `The Freak Circus tem ${ENDINGS_TOTAL} finais documentados — ${ENDINGS_CONFIRMED} confirmado e ${ENDINGS_TOTAL - ENDINGS_CONFIRMED} não verificado. Jester não tem finais confirmados associados a uma rota dedicada. Para a lista completa de finais, veja o Arquivo de Finais (EN).`,
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://freak-circus.com/pt" },
        { "@type": "ListItem", position: 2, name: "Personagens", item: "https://freak-circus.com/pt/characters" },
        { "@type": "ListItem", position: 3, name: "Jester", item: "https://freak-circus.com/pt/characters/jester" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function PtJesterPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/jester-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="transition-all duration-1000 opacity-100 translate-y-0">
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                CASE FILE 05
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                JESTER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                O TRAPACEIRO
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-unverified border border-status-unverified/30 bg-status-unverified/8">
                  STATUS: DESCONHECIDO
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  ROTA: NÃO CONFIRMADA
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
              {[
                { label: "PAPEL", value: "Trapaceiro" },
                { label: "PRESENÇA", value: "Periférica" },
                { label: "ROTA", value: "Não confirmada" },
                { label: "CONSCIÊNCIA", value: "★★★★☆" },
              ].map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {i.label}
                  </div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ QUEM É JESTER ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span
                  className="inline-block w-6 h-px"
                  style={{ background: accent }}
                />
                ANÁLISE DO SUJEITO
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Quem é Jester?
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  RESPOSTA RÁPIDA
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Jester</strong> atua nas bordas
                  da narrativa — observando, comentando e entregando falas
                  carregadas de duplos sentidos que alimentam a criação de
                  teorias. Diferente dos outros personagens, Jester não tem rota
                  confirmada e aparece na periferia das histórias dos demais.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester é a figura mais enigmática de The Freak Circus. Enquanto
                os outros personagens têm rotas e finais definidos, Jester
                existe nas margens — aparecendo brevemente nas cenas de outros
                personagens, entregando comentários crípticos e sumindo antes
                que o jogador possa se envolver de verdade. Alguns membros da
                comunidade teorizam que Jester pode ser o orquestrador central
                do circo, mas isso permanece sem confirmação.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/jester-hero-new.webp"
                  alt="Retrato de Jester"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    RETRATO DO SUJEITO
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ AVISTAMENTOS DO DIA 2 ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              RELATÓRIOS DE CAMPO
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Avistamentos do Dia 2 &amp; Cenas Conhecidas
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Cenas relatadas pela comunidade com Jester no Dia 2. Vêm de
              múltiplos relatos independentes de jogadores, mas não foram
              verificadas de forma independente na build atual do jogo.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {day2Sightings.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <ConfidenceBadge level={s.confidence} />
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ PERFIL DO PERSONAGEM ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              PERFIL DO SUJEITO
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Perfil do Personagem
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  AVALIAÇÃO DA COMUNIDADE
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">CONSCIÊNCIA DO LOOP</div>
                    <p className="text-faint-paper text-sm">
                      Membros da comunidade relatam que Jester pode mostrar consciência de ciclos repetidos, mas isso não está verificado.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">NÍVEL DE AMEAÇA</div>
                    <p className="text-faint-paper text-sm">
                      O nível de ameaça de Jester é incerto — alguns o veem como inofensivo, outros como potencialmente perigoso.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">CONSCIÊNCIA DA 4ª PAREDE</div>
                    <p className="text-faint-paper text-sm">
                      Alguns jogadores interpretam o diálogo de Jester como consciência meta, mas isso permanece como especulação não verificada.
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
                    { l: "DESIGNAÇÃO", v: "Jester" },
                    { l: "CLASSIFICAÇÃO", v: "Desconhecida" },
                    { l: "PAPEL", v: "Trapaceiro / Observador" },
                    { l: "STATUS DA ROTA", v: "Não confirmada" },
                    {
                      l: "ASSOCIAÇÕES CONHECIDAS",
                      v: "Todos os personagens (periferia)",
                    },
                  ].map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CONEXÕES ENTRE PERSONAGENS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              MAPA DA REDE
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Conexões entre Personagens
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Relações conhecidas e teorizadas entre Jester e os outros
              personagens. Os níveis de confiança refletem quantas fontes
              independentes corroboram a conexão.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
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
                    <ConfidenceBadge level={c.confidence} />
                  </div>
                  <div className="font-label text-[0.55rem] text-faint-paper">
                    {c.relation}
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {c.detail}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    VER PERFIL (EN) →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ MATRIZ DE EVIDÊNCIA ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              MATRIZ DE EVIDÊNCIA
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              O Que Sabemos De Verdade?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                FATO / STATUS — CLIQUE NUMA LINHA PARA VER O PORQUÊ
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${EVIDENCE_STYLES[r.status]}`}
                          data-evidence-status={r.status}
                        >
                          {EVIDENCE_LABELS[r.status]}
                        </span>
                        <span className="text-faint-paper text-xs group-open:hidden">+</span>
                        <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ TEORIAS RELACIONADAS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              CONEXÕES DE TEORIAS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Teorias Relacionadas
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Teorias da comunidade que referenciam ou dependem do
              comportamento e da presença de Jester. As teorias são mantidas
              na página de teorias.
            </p>
            <div className="grid md:grid-cols-3 gap-4" />
          </div>
        </section>

        {/* ═══ TODOS OS FINAIS ═══ */}
        <section className="bg-archive-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              STATUS DOS FINAIS
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              Todos os Finais
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  SEM FINAIS CONFIRMADOS
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester não tem finais confirmados associados a uma rota dedicada.
                Arquivos de diálogo placeholder rotulados &apos;JESTER_ROUTE&apos;
                existem nos dados do jogo, mas estão vazios. A desenvolvedora
                listou a rota de Jester como &quot;planejada&quot;, sem data-alvo.
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circus tem {ENDINGS_TOTAL} final documentado em todos
                os personagens ({ENDINGS_CONFIRMED} confirmado). Veja o{" "}
                <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                  Arquivo de Finais (EN)
                </Link>{" "}
                para a lista completa.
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
                { l: "Todos os Personagens (PT)", h: "/pt/characters" },
                { l: "Ticket Taker", h: "/pt/characters/ticket-taker" },
                { l: "Todas as Teorias", h: "/pt/theories" },
                { l: "Arquivo de Finais", h: "/pt/endings" },
                { l: "Arquivo de Lore", h: "/pt/lore" },
                { l: "Guias", h: "/pt/walkthroughs" },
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

        {/* ═══ O QUE POSSO FAZER DAQUI? ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              O QUE POSSO FAZER DAQUI?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Continue sua investigação
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Todos os Personagens (PT)", href: "/pt/characters", note: "Visão geral verificada dos cinco personagens principais" },
                { label: "Guia do Dia 2", href: "/pt/walkthroughs/day-2", note: "Conteúdo do Dia 2 onde Jester foi introduzido como interativo" },
                { label: "Status dos Finais", href: "/pt/guides/endings", note: "Finais confirmados vs planejados em todo o jogo" },
                { label: "Guia do Dia 1", href: "/pt/walkthroughs/day-1", note: 'O contexto do final ruim "Missing" onde Jester apareceu primeiro' },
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
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              PERGUNTAS FREQUENTES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Perguntas &amp; Respostas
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
      </article>

      {/* ═══ BARRA DE RODAPÉ PT ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {PT_FOOTER_NOTE} Revisado em 12 de outubro de 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/pt/" className="text-circus-red hover:opacity-80">
                ← VOLTAR (PT)
              </Link>
              <Link href="/characters/jester" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="pt" />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }} />
    </main>
  );
}
