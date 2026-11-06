import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  PIERROT_HEIGHT,
  PIERROT_EYES,
  PIERROT_ARCHETYPE,
  PLAYTIME_LABEL,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--pierrot)";

export const metadata: Metadata = {
  title: "Pierrot em The Freak Circus — Guia de personagem e rota | Português",
  description:
    "Pierrot é um dos dois personagens principais de The Freak Circus. A rota do Dia 1–2, fatos confirmados, status dos finais e a história por trás da rivalidade com Harlequin.",
  keywords: [
    "The Freak Circus Pierrot",
    "Pierrot",
    "personagem Pierrot",
    "guia rota Pierrot",
    "yandere silencioso",
    "198cm",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/characters/pierrot" },
  openGraph: {
    title: "Pierrot em The Freak Circus — Guia de personagem e rota",
    description:
      "Pierrot é um dos dois personagens principais de The Freak Circus. A rota do Dia 1–2, fatos confirmados, status dos finais e a história por trás da rivalidade com Harlequin.",
    type: "website",
    url: "https://freak-circus.com/pt/characters/pierrot",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot — Perfil de personagem e guia de rota | Freak Circus Hub",
    description:
      "Perfil de Pierrot em The Freak Circus. 198cm, olhos dourados, yandere silencioso. Uma das duas rotas principais.",
  },
};

const charNavItems = [
  { label: "Perfil", href: "#profile" },
  { label: "Rota", href: "#route" },
  { label: "Finais", href: "#endings" },
  { label: "Personalidade", href: "#personality" },
  { label: "Teorias", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const heroStats = [
  { label: "ALTURA", value: PIERROT_HEIGHT },
  { label: "OLHOS", value: PIERROT_EYES === "Golden" ? "Dourados" : PIERROT_EYES },
  { label: "FINAIS", value: "0 confirmados (1 planejado)" },
  { label: "ARQUÉTIPO", value: PIERROT_ARCHETYPE === "Silent Yandere" ? "Yandere silencioso" : PIERROT_ARCHETYPE },
  { label: "ANIVERSÁRIO", value: "Não divulgado oficialmente" },
];

const personalityTraits = [
  {
    title: "Quieto e observador",
    text: 'O estado padrão de Pierrot é a observação silenciosa. Ele observa em vez de participar, fala em fragmentos e reage às decisões do jogador com respostas emocionais tardias. Descrito como "quiet, watchful, and deeply possessive" (quieto, observador e profundamente possessivo).',
  },
  {
    title: "Apego possessivo",
    text: "Quando o jogador interage com outros personagens, o diálogo de Pierrot muda. Ele menciona a ausência do jogador, questiona sua lealdade e, em cenas posteriores, pode confrontar o jogador diretamente por causa de outros relacionamentos.",
  },
  {
    title: "Tendências yandere",
    text: "A análise da comunidade identifica padrões yandere clássicos: uma gentileza inicial que mascara um comportamento obsessivo e uma dependência emocional que se torna controladora. É uma interpretação da comunidade, não um rótulo oficial.",
  },
  {
    title: "Impulsionado pela lenda de Columbina",
    text: "A lenda de Columbina no Dia 2 dá contexto ao comportamento de Pierrot. Como o MC se parece com Columbina (assassinada por Harlequin), Pierrot transferiu sua obsessão para o MC.",
  },
];

const evidenceRows: { fact: string; status: string; statusClass: string; detail: string }[] = [
  {
    fact: "Pierrot é uma das duas rotas principais (junto a Harlequin), introducida no Dia 1",
    status: "✓ CONFIRMADO",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "Dois walkthroughs independentes do Dia 1 passam pelo conteúdo de Pierrot/Harlequin do Dia 1. Fonte: guide-day1-missing. Revisado em 2026-09-18.",
  },
  {
    fact: "A lenda de Columbina no Dia 2 explica sua rivalidade com Harlequin (Columbina foi assassinada por Harlequin)",
    status: "◐ COM BASE",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "O conteúdo da tenda do Dia 2 foi confirmado pelo devlog oficial (atualização do Dia 2 publicada em 03-12-2025, fonte: devlog-almost-there); a narrativa da lenda é documentada nesta página e em walkthroughs da comunidade, não citada diretamente de uma fonte oficial. Revisado em 2026-09-18.",
  },
  {
    fact: `O build atual tem ${ENDINGS_CONFIRMED} final confirmado ("Missing") mais ${ENDINGS_PLANNED} planejados; o final próprio de Pierrot está planejado, mas não implementado`,
    status: "✓ CONFIRMADO",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail: `Página oficial do itch.io: ${CURRENT_VERSION} lista 1 final ruim nas características atuais e 4 finais planejados; o final de Pierrot aparece em "What is planned?". Fonte: itch-page. Coincide com ENDINGS_STATUS_SENTENCE em site-facts. Revisado em 2026-09-18.`,
  },
  {
    fact: `O único final confirmado, "Missing" (Dia 1), está associado à rota de Harlequin, não à de Pierrot`,
    status: "◐ COM BASE",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      'Dois walkthroughs independentes do Dia 1 confirmam que o final "Missing" é acionado por decisões do Dia 1 e que o Dia 2 não tem finais. Fonte: guide-day1-missing. Revisado em 2026-09-18.',
  },
  {
    fact: "O diálogo de Pierrot pode mudar entre partidas repetidas (comportamento com memória de replay)",
    status: "◐ COMUNIDADE",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "Apenas relatos da comunidade — sem verificação independente e sem resposta da desenvolvedora.",
  },
  {
    fact: "Contadores ocultos ou mecânicas de arquivos de save controlam o comportamento de Pierrot",
    status: "🧠 TEORIA",
    statusClass: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail: "Especulação interpretativa (p. ex., offsets de memória concretos) sem evidência reproduzível nem declaração oficial em nenhum sentido.",
  },
];

const communityTips = [
  "Salve antes das decisões de diálogo importantes — algumas podem bloquear você em rotas concretas",
  "Preste atenção à lenda de Columbina no Dia 2 para entender o contexto",
  "O Dia 1 estabelece a dinâmica Pierrot vs Harlequin — escolha com cuidado",
  "Várias partidas podem revelar variações de diálogo diferentes (não verificado)",
];

const theories = [
  {
    title: "Pierrot lembra de partidas anteriores",
    status: "△ NÃO VERIFICADO",
    statusClass: "text-status-unverified border border-status-unverified/30 bg-status-unverified/8",
    desc: 'Alguns jogadores relatam que o diálogo de Pierrot muda após partidas repetidas. As afirmações sobre mecânicas concretas de arquivos de save (p. ex., contadores ocultos no offset 0x4A20) são especulação não confirmada da comunidade. Ver /theories (EN) para a discussão completa.',
  },
  {
    title: "A morte de Columbina impulsiona tudo",
    status: "◐ PARCIALMENTE CONFIRMADO",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "Está confirmado que a lenda de Columbina aparece no Dia 2. Ela explica a rivalidade entre Pierrot e Harlequin: Harlequin matou Columbina, a antiga parceira de Pierrot. É o evento central que impulsiona a história.",
  },
];

const relatedFiles = [
  { label: "Personagem Harlequin", href: "/pt/characters/harlequin" },
  { label: "Columbina (Falecida)", href: "/pt/characters/columbina" },
  { label: "Todos os finais", href: "/pt/endings" },
  { label: "Teorias", href: "/pt/theories" },
  { label: "Walkthrough rota Pierrot", href: "/pt/walkthroughs/pierrot-main-route" },
];

const decisionLinks = [
  { label: "Ver informações da rota", href: "/pt/walkthroughs/pierrot-main-route", note: "Walkthrough passo a passo da rota de Pierrot" },
  { label: "Ver status dos finais", href: "/pt/guides/endings", note: "Finais confirmados vs planejados em todo o jogo" },
  { label: "Walkthrough relacionado", href: "/pt/walkthroughs/day-2", note: "Rotas da tenda do Dia 2 onde aparece a lenda de Columbina" },
  { label: "Guia de personagens", href: "/pt/characters", note: "Os 5 personagens principais em português" },
];

const faqData = [
  {
    question: "Quem é Pierrot em The Freak Circus?",
    answer:
      "Pierrot é um artista de 198cm de altura com olhos dourados, descrito como um yandere silencioso. Ele se obsessa pelo MC depois que o jogador o defende de um atacante enquanto ele distribuía panfletos do circo.",
  },
  {
    question: "O que aconteceu entre Pierrot e Harlequin?",
    answer:
      "Pierrot esfaqueou Harlequin 5 vezes. Harlequin matou e devorou Columbina (a antiga parceira de Pierrot). Como o MC se parece com Columbina, Pierrot se tornou obcecado por ele/ela.",
  },
  {
    question: "Pierrot lembra de partidas anteriores?",
    answer:
      "Alguns jogadores relatam que o diálogo de Pierrot parece mudar após partidas repetidas, possivelmente referenciando escolhas anteriores. No entanto, isso não foi verificado de forma independente, e as afirmações sobre mecânicas concretas de arquivos de save (como contadores ocultos) são especulação não confirmada da comunidade.",
  },
  {
    question: "Pierrot tem um final confirmado?",
    answer:
      'Não. O único final confirmado no build atual é "Missing" (associado à rota de Harlequin). A desenvolvedora listou um final planejado para Pierrot no itch.io, mas ele ainda não está implementado.',
  },
  {
    question: "Pierrot é yandere?",
    answer:
      "A análise da comunidade sugere que Pierrot exibe tendências yandere — comportamento possessivo, protetor e emocionalmente dependente que se intensifica quando o jogador interage com outros personagens. É uma interpretação da comunidade, não um rótulo oficial.",
  },
];

export default function PtPierrotPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Navegação por âncoras (estática) */}
      <nav className="max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-32">
        <div className="flex flex-wrap gap-2 border-b border-dark-border pb-4">
          {charNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[0.55rem] tracking-widest px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pierrot-hero.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              EXPEDIENTE 01
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              PIERROT
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">O PALHAÇO</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ESTADO: ATIVO
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ROTA: DISPONÍVEL
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
            {heroStats.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ QUEM É PIERROT? ═══ */}
      <section id="profile" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                ANÁLISE DO SUJEITO
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Quem é Pierrot?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  RESPOSTA RÁPIDA
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Pierrot</strong> é um artista de {PIERROT_HEIGHT} de
                  altura com olhos dourados, descrito como um yandere silencioso. Ele se obsessa pelo MC
                  depois que o jogador o defende de um atacante. Sua antiga parceira, Columbina, foi
                  assassinada (envenenada e devorada) por Harlequin. A desenvolvedora planejou um final
                  dedicado para Pierrot, mas ele ainda não está implementado.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Pierrot é um dos dois personagens principais de The Freak Circus, introducido no Dia 1.
                Ele é descrito como quieto, observador e profundamente possessivo. A lenda de Columbina
                no Dia 2 revela a história por trás da rivalidade com Harlequin.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Alguns membros da comunidade relatam que o diálogo de Pierrot pode mudar entre partidas,
                sugerindo um possível comportamento com memória de replay. No entanto, mecânicas concretas
                como contadores ocultos continuam sendo especulação não verificada da comunidade.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pierrot-hero.webp" alt="Retrato de Pierrot" className="w-full object-cover img-cinematic" />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">RETRATO DO SUJEITO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ RESUMO DA ROTA ═══ */}
      <section id="route" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            DADOS DA ROTA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            A rota de Pierrot
          </h2>
          <div className="space-y-4 max-w-3xl">
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ✓ VERIFICADO
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Pierrot é uma das duas rotas principais (junto a Harlequin)</li>
                <li>• Introduzido no Dia 1; a história se aprofunda nas rotas da tenda do Dia 2</li>
                <li>• A lenda de Columbina no Dia 2 explica sua rivalidade com Harlequin</li>
                <li>• Jogadores da comunidade relatam aproximadamente {PLAYTIME_LABEL} para os dois dias combinados</li>
              </ul>
            </div>
            <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                ? NÃO VERIFICADO
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Não se sabe se Pierrot tem múltiplos caminhos de final no build atual</li>
                <li>• Os gatilhos de diálogo concretos e os números de cena não foram confirmados de forma independente</li>
                <li>• Se existe um «diálogo com memória de replay» é objeto de debate na comunidade</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FINAIS ═══ */}
      <section id="endings" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            STATUS DOS FINAIS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Os finais de Pierrot
          </h2>

          <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-3">
              PLANEJADO — NÃO ESTÁ NO JOGO
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">O final de Pierrot</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              A desenvolvedora listou um final planejado para Pierrot na página oficial do itch.io
              em «What is planned?». Este final <strong>ainda não está implementado</strong> no build
              atual ({CURRENT_VERSION}). A desenvolvedora também afirma: «the script is still a work in
              progress, so no endings are fully planned yet» (o roteiro ainda está em desenvolvimento,
              então nenhum final está completamente planejado ainda).
            </p>
            <p className="text-dim-paper text-xs mt-3">Fonte: itch.io ({ITCH_IO_URL})</p>
          </div>

          <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
            <div className="font-label text-[0.55rem] mb-2 text-status-unverified">NOTA</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              O único final confirmado que existe no build atual é &quot;Missing&quot; (final ruim),
              associado à rota de <strong>Harlequin</strong>, não à de Pierrot. Se a rota de Pierrot tem
              algum final no build atual não foi verificado.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ PERSONALIDADE ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ANÁLISE DE CONDUTA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Análise de personalidade
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((trait, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{trait.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{trait.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MATRIZ DE EVIDÊNCIA ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MATRIZ DE EVIDÊNCIA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            O que sabemos de verdade?
          </h2>
          <div className="archive-card">
            <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
              FATO / STATUS — CLIQUE NUMA LINHA PARA VER POR QUÊ
            </div>
            <div className="divide-y divide-dark-border/50">
              {evidenceRows.map((row) => (
                <details key={row.fact} className="group">
                  <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none group">
                    <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                      {row.fact}
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${row.statusClass}`}>
                        {row.status}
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
                      {row.detail}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DICAS DA COMUNIDADE ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            DICAS DA COMUNIDADE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            Jogando a rota de Pierrot
          </h2>
          <div className="grid md:grid-cols-2 gap-3 max-w-3xl">
            {communityTips.map((step, i) => (
              <div key={i} className="archive-card flex items-start gap-3 py-3 px-4">
                <span className="font-label text-[0.5rem] shrink-0 mt-0.5" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-faint-paper text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TEORIAS ═══ */}
      <section id="theories" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TEORIAS DA COMUNIDADE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Teorias relacionadas
          </h2>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between mb-3 gap-4">
                  <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">
              VER TODAS AS TEORIAS (EN) →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ RELACIONADOS ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            ARQUIVOS RELACIONADOS
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedFiles.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {link.label}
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
      <section id="faq" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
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

      {/* ═══ BARRA DE RODAPÉ ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 18 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← VOLTAR AO INÍCIO EM PORTUGUÊS /PT/
            </Link>
            <Link href="/characters/pierrot" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="pt" />
      <Footer />
    </main>
  );
}
