import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  HARLEQUIN_HEIGHT,
  HARLEQUIN_EYES,
  HARLEQUIN_GENDER,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--harlequin)";

export const metadata: Metadata = {
  title: "Harlequin em The Freak Circus — Final «Missing» e guia do personagem | Português",
  description:
    "Harlequin é um dos personagens principais de The Freak Circus e a rota associada ao final confirmado «Missing». Veja fatos verificados, aparições no Dia 1–2 e informações de rota.",
  keywords: [
    "The Freak Circus Harlequin",
    "Harlequin",
    "guia rota Harlequin",
    "personagem Harlequin",
    "personagens Freak Circus",
    "final Missing",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/characters/harlequin" },
};

const profile = {
  role: "O ARTISTA",
  status: "ATIVO",
  route: "DISPONÍVEL",
  firstEncounter: "Dia 1",
  endings: "1 confirmado (Missing) + 1 planejado",
};

const stats = [
  { label: "ALTURA", value: HARLEQUIN_HEIGHT },
  { label: "OLHOS", value: HARLEQUIN_EYES },
  { label: "FINAIS", value: profile.endings },
  { label: "GÊNERO", value: HARLEQUIN_GENDER },
  { label: "ARQUÉTIPO", value: HARLEQUIN_ARCHETYPE },
  { label: "ANIVERSÁRIO", value: "Não divulgado oficialmente" },
];

const endings = [
  {
    name: "Missing (final ruim)",
    type: "CONFIRMADO",
    desc: "O único final confirmado por nome. Associado à rota de Harlequin. A maioria dos jogadores encontra este final na primeira jogada.",
  },
  {
    name: "Final de Harlequin (planejado)",
    type: "PLANEJADO",
    desc: "Listado pela desenvolvedora no itch.io em «What is planned?». Ainda não implementado no build atual.",
  },
];

const verifiedFacts = [
  {
    title: "Harlequin é um dos dois personagens principais",
    desc: "Introduzido no Dia 1 ao lado de Pierrot. Uma das duas rotas de personagem principais do jogo.",
  },
  {
    title: "O final «Missing» está associado a Harlequin",
    desc: "O único final confirmado por nome em qualquer fonte oficial ou wiki. Relatos da comunidade e gameplays no YouTube confirmam isso.",
  },
  {
    title: "Harlequin matou Columbina",
    desc: "Harlequin envenenou e devorou Columbina (a antiga parceira de Pierrot). Este é o evento central que impulsiona a rivalidade Pierrot-Harlequin.",
  },
  {
    title: "Existe conteúdo de tenda no Dia 2",
    desc: "Harlequin tem cenas na tenda no Dia 2. Os gatilhos específicos e os ramos de diálogo não estão verificados.",
  },
];

const unverifiedReports = [
  {
    title: "Diálogo «You again» em repetições",
    desc: "Alguns jogadores relatam que Harlequin diz «You again» em jogadas repetidas. Não foi verificado se é uma fala real do jogo ou uma invenção da comunidade.",
  },
  {
    title: "Sistema de escolha agressivo vs. cômico",
    desc: "Membros da comunidade descrevem opções de diálogo que oscilam entre tons brincalhões e agressivos. Não está verificado se elas levam a resultados diferentes.",
  },
  {
    title: "Múltiplas rotas de final",
    desc: "Não se sabe se a rota de Harlequin tem múltiplos finais no build atual (além do «Missing» confirmado).",
  },
];

const evidenceRows = [
  {
    fact: "Um dos dois personagens principais, presente desde o Dia 1 do protótipo v0.2",
    status: "✓ CONFIRMADO",
    detail:
      "A página oficial do itch.io lista o protótipo v0.2 com conteúdo do Dia 1; Harlequin aparece desde o Dia 1 ao lado de Pierrot. Fonte: itch-page. Revisado em 18-09-2026.",
  },
  {
    fact: "Tem cenas na tenda no Dia 2",
    status: "✓ CONFIRMADO",
    detail:
      "O Dia 2 foi lançado oficialmente em 03-12-2025 e esta página documenta o conteúdo da tenda de Harlequin no Dia 2. Revisado em 18-09-2026.",
  },
  {
    fact: "Matou Columbina (envenenou e devorou), origem da rivalidade com Pierrot",
    status: "◐ COM BASE",
    detail:
      "Apresentado no jogo por meio da lenda de Columbina no Dia 2 (lançado em 03-12-2025); sem declaração da desenvolvedora além do próprio jogo. Revisado em 18-09-2026.",
  },
  {
    fact: "Um final planejado de Harlequin está listado no itch.io",
    status: "✓ CONFIRMADO",
    detail:
      "A seção «What is planned?» do itch.io lista um final de Harlequin; ainda não implementado no build atual. Fonte: itch-page. Revisado em 18-09-2026.",
  },
  {
    fact: "Homem, 187cm, olhos verde venenoso",
    status: "◐ COM BASE",
    detail:
      "Detalhes físicos citados nesta página (gênero segundo o registro do VNDB, não uma fonte oficial da desenvolvedora). Relatos da comunidade; não verificado de forma independente contra material oficial.",
  },
  {
    fact: "O final «Missing» está ligado à rota de Harlequin",
    status: "△ COMUNIDADE",
    detail:
      "As páginas de guia deste site descrevem a associação como uma observação da comunidade; nenhuma fonte oficial confirma o vínculo. Fonte: guia/relatos da comunidade neste site.",
  },
  {
    fact: "Consciência de repetições — a fala «You again» e diálogos variáveis em jogadas repetidas",
    status: "△ NÃO VERIFICADO",
    detail:
      "Apenas relatos de jogadores; não foi verificado se a fala é conteúdo real do jogo ou uma invenção da comunidade. Relatos da comunidade.",
  },
];

const personalityTraits = [
  {
    title: "Energia caótica",
    text: "O diálogo de Harlequin muda de forma imprevisível entre comédia brincalhona e ameaça genuína. Os jogadores nunca podem ter certeza de com qual versão estão falando.",
  },
  {
    title: "Rival sedutor",
    text: "Descrito como «um rival carismático que transforma cada interação em um teste perigoso». Ele compete com Pierrot pela atenção do jogador.",
  },
  {
    title: "Movido pela lenda de Columbina",
    text: "A lenda de Columbina no Dia 2 revela que Harlequin matou Columbina (envenenou e devorou). Este evento é a origem da rivalidade Pierrot-Harlequin.",
  },
  {
    title: "Personagem masculino",
    text: "Harlequin é homem (confirmado pelo VNDB). Alguns membros da comunidade inicialmente presumiram o contrário devido à descrição de «rival sedutor».",
  },
];

const theories = [
  {
    title: "Harlequin lembra de jogadas anteriores",
    status: "NÃO VERIFICADO",
    desc: "Alguns jogadores relatam mudanças de diálogo em jogadas repetidas. Não está verificado se Harlequin tem «consciência de repetições» semelhante à relatada para Pierrot.",
  },
  {
    title: "A morte de Columbina impulsiona tudo",
    status: "PARCIALMENTE CONFIRMADO",
    desc: "Está confirmado que a lenda de Columbina aparece no Dia 2. Harlequin matou Columbina, o que explica a rivalidade central com Pierrot. Esta é a teoria com mais respaldo sobre a estrutura narrativa do jogo.",
  },
];

const faqData = [
  {
    question: "Quem é Harlequin em The Freak Circus?",
    answer:
      "Harlequin é um dos dois personagens principais de The Freak Circus, introduzido no Dia 1 como o rival sedutor de Pierrot. Ele é descrito como manipulador e obsessivo, criando um triângulo de desejo com o personagem jogador.",
  },
  {
    question: "Quais finais estão associados a Harlequin?",
    answer:
      "O final ruim confirmado «Missing» está associado à rota de Harlequin. É o único final confirmado por nome em qualquer fonte oficial. Relatos da comunidade sugerem que pelo menos um final aberto também está ligado à sua rota.",
  },
  {
    question: "É possível ter um romance com Harlequin?",
    answer:
      "Harlequin é uma das rotas de personagem principal em The Freak Circus. O jogo tem caminhos ramificados baseados nas escolhas do jogador, e a rota de Harlequin é um dos caminhos principais da história ao lado da de Pierrot.",
  },
  {
    question: "O que é a Cena do Espelho?",
    answer:
      "A Cena do Espelho é um momento-chave da história no Dia 2, confirmado por múltiplos gameplays no YouTube. Parece ser um ponto de virada na narrativa que envolve a rivalidade de Pierrot e Harlequin.",
  },
  {
    question: "Qual é a relação de Harlequin com Pierrot?",
    answer:
      "Harlequin e Pierrot são rivais. A lenda de Columbina no Dia 2 revela a história por trás da animosidade entre eles. Esta rivalidade é um elemento central da trama do jogo.",
  },
];

const relatedLinks = [
  { l: "Personagem Pierrot", h: "/pt/characters/pierrot" },
  { l: "Columbina (Falecida)", h: "/pt/characters/columbina" },
  { l: "Todos os finais", h: "/pt/endings" },
  { l: "Teorias", h: "/pt/theories" },
  { l: "Guia da rota de Harlequin", h: "/pt/walkthroughs/harlequin-true-route" },
];

const decisionLinks = [
  { label: "Ver informações da rota", href: "/pt/walkthroughs/harlequin-true-route", note: "Walkthrough comunitário da rota de Harlequin e o contexto do final «Missing»" },
  { label: "Ver status dos finais", href: "/pt/guides/endings", note: "Finais confirmados vs planejados em todo o jogo" },
  { label: "Walkthrough relacionado", href: "/pt/walkthroughs/day-1", note: "Escolhas do Dia 1 que levam ao final ruim «Missing»" },
  { label: "Enviar evidência", href: "/pt/contribute", note: "Ajude-nos a verificar afirmações sobre este personagem" },
];

export default function PtHarlequinPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/harlequin-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} /> EXPEDIENTE 02
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              HARLEQUIN
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                STATUS: {profile.status}
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ROTA: {profile.route}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
              {stats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                  <div className="text-paper text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                ANÁLISE DO SUJEITO
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Quem é Harlequin?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  RESPOSTA RÁPIDA
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Harlequin</strong> mede {HARLEQUIN_HEIGHT} e tem
                  olhos verde venenoso. É o rival sedutor de Pierrot e o personagem associado ao
                  final ruim confirmado «Missing». Harlequin matou Columbina (envenenou e devorou),
                  que é o evento central que impulsiona a rivalidade Pierrot-Harlequin.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Harlequin é um dos dois personagens principais de The Freak Circus, introduzido no
                Dia 1. {HARLEQUIN_DESCRIPTION} A lenda de Columbina no Dia 2 revela a história por
                trás do seu conflito com Pierrot.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                O final confirmado «Missing» está associado à rota de Harlequin. A desenvolvedora
                também listou um final planejado para Harlequin no itch.io, mas ele ainda não está
                implementado.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/harlequin-hero-new.webp"
                  alt="Retrato de Harlequin"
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

        {/* ═══ VERIFIED FACTS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              FATOS VERIFICADOS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              O que sabemos
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {verifiedFacts.map((fact, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="font-label text-[0.55rem] mb-2 text-status-confirmed">
                    ✓ CONFIRMADO
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{fact.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{fact.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ UNVERIFIED ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              RELATOS NÃO VERIFICADOS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Relatos da comunidade
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500 mb-6">
              <p className="text-on-surface/60 text-sm">
                Os detalhes a seguir são relatados por membros da comunidade, mas NÃO foram
                verificados de forma independente.
              </p>
            </div>
            <div className="space-y-4">
              {unverifiedReports.map((r, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{ borderLeft: "3px solid var(--status-unverified)" }}
                >
                  <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                    △ NÃO VERIFICADO
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              MATRIZ DE EVIDÊNCIA
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              O que sabemos de fato?
            </h2>
            <div className="space-y-4">
              {evidenceRows.map((row, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div
                    className={`font-label text-[0.55rem] mb-2 ${
                      row.status.startsWith("✓")
                        ? "text-status-confirmed"
                        : row.status.startsWith("◐")
                          ? "text-status-likely"
                          : "text-status-unverified"
                    }`}
                  >
                    {row.status}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{row.fact}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ENDINGS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              CATÁLOGO DE FINAIS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Finais da rota de Harlequin
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {endings.map((e, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{
                    borderLeft: `3px solid ${
                      e.type === "CONFIRMADO" ? "var(--status-confirmed)" : "var(--status-likely)"
                    }`,
                  }}
                >
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{
                      color:
                        e.type === "CONFIRMADO" ? "var(--status-confirmed)" : "var(--status-likely)",
                      border: `1px solid ${
                        e.type === "CONFIRMADO"
                          ? "rgba(76,175,110,0.3)"
                          : "rgba(196,154,60,0.3)"
                      }`,
                      background:
                        e.type === "CONFIRMADO"
                          ? "rgba(76,175,110,0.08)"
                          : "rgba(196,154,60,0.08)",
                    }}
                  >
                    {e.type}
                  </span>
                  <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-dim-paper text-xs mt-6">
              Fonte: itch.io (garula.itch.io/the-freak-circus) — «Current Features» e «What is
              planned?»
            </p>
          </div>
        </section>

        {/* ═══ PERSONALITY ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ANÁLISE COMPORTAMENTAL
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Análise de personalidade
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ THEORIES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              TEORIAS DA COMUNIDADE
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Teorias relacionadas
            </h2>
            <div className="space-y-4">
              {theories.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.status === "PARCIALMENTE CONFIRMADO"
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/theories"
                className="font-label text-[0.55rem] text-primary hover:underline"
              >
                VER TODAS AS TEORIAS (EN) →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ RELATED ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              ARQUIVOS RELACIONADOS
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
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

        {/* ═══ LINKS DE DECISÃO ═══ */}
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
              {decisionLinks.map((l) => (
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
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              PERGUNTAS FREQUENTES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Perguntas e respostas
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

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← VOLTAR /PT/
            </Link>
            <Link href="/characters/harlequin" className="text-faint-paper hover:text-paper">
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
