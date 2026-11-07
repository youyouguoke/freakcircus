import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  DEVELOPER,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--circus-red)";

export const metadata: Metadata = {
  title: "Teorias de The Freak Circus — Análise da cronologia e lore oculto | Português",
  description:
    "Guia completo de teorias de The Freak Circus. Explore a teoria do loop de Pierrot, a teoria da consciência de Doctor, a corrupção da cronologia, o lore oculto, os glitches de memória e as investigações da comunidade. Todas as teorias de fãs explicadas com evidências e análise.",
  keywords: [
    "The Freak Circus teorias",
    "The Freak Circus lore",
    "The Freak Circus cronologia",
    "The Freak Circus significado oculto",
    "teoria Pierrot",
    "teoria Doctor",
    "corrupção da cronologia",
    "glitch de memória",
    "lore oculto",
    "teorias de fãs",
    "teoria do loop",
    "anomalia de replay",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/theories" },
  openGraph: {
    title: "Teorias de The Freak Circus — Análise da cronologia e lore oculto",
    description:
      "Guia completo de teorias de The Freak Circus. Teoria do loop de Pierrot, consciência de Doctor, corrupção da cronologia, lore oculto e investigações da comunidade.",
    type: "website",
    url: "https://freak-circus.com/pt/theories",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teorias de The Freak Circus — Guia de lore e teorias de fãs | Freak Circus Hub",
    description:
      "Guia completo de teorias de The Freak Circus. Todas as teorias de fãs explicadas com evidências e análise.",
  },
};

const heroStats = [
  { label: "TEORIAS DA COMUNIDADE", value: "6" },
  { label: "PARCIALMENTE CONFIRMADAS", value: "1" },
  { label: "CONFIRMADAS PELA DESENVOLVEDORA", value: "0" },
];

const evidenceWall = [
  { id: "T_04", title: "O loop de Pierrot", href: "#teorias" },
  { id: "T_11", title: "Doctor sabe?", href: "#teorias" },
  { id: "T_07", title: "Glitch de memória", href: "#teorias" },
  { id: "T_15", title: "Guia de todos os finais", href: "/pt/walkthroughs/all-endings-guide" },
  { id: "T_22", title: "Teoria da máscara", href: "#teorias" },
  { id: "T_??", title: "Corrompido", href: "#teorias" },
];

const theories = [
  {
    id: "T_01",
    title: "Pierrot e Harlequin são espelhos",
    status: "🧠 TEORIA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Pierrot / Harlequin",
    desc: "Alguns fãs teorizam que Pierrot e Harlequin representam dois lados da mesma personalidade: um internaliza a dor, o outro a externaliza. A lenda de Columbina no Dia 2 dá certo apoio a isso, mas continua sendo especulação não verificada.",
    tags: ["Teoria de personagem", "Não verificado"],
  },
  {
    id: "T_02",
    title: "O circo é um loop",
    status: "🧠 TEORIA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Todos",
    desc: "Alguns jogadores acreditam que a estrutura do jogo (Dia 1 → Dia 2 → finais → replay) sugere um loop narrativo. Não se sabe se é uma mecânica de jogo ou um fenômeno dentro do universo. Nenhuma fonte oficial confirmou nem desmentiu.",
    tags: ["Teoria meta", "Não verificado"],
  },
  {
    id: "T_03",
    title: "A morte de Columbina impulsiona tudo",
    status: "◐ PARCIALMENTE CONFIRMADO",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    character: "Columbina",
    desc: "Está confirmado que a lenda de Columbina existe no Dia 2 e explica a rivalidade entre Pierrot e Harlequin. No entanto, os detalhes concretos de sua morte e seu significado narrativo além da rivalidade não foram verificados de forma independente.",
    tags: ["Teoria de lore", "Parcialmente confirmado"],
  },
  {
    id: "T_04",
    title: "Doctor sabe mais do que mostra",
    status: "🧠 TEORIA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Doctor",
    desc: "Membros da comunidade especulam que Doctor tem consciência meta dos eventos do jogo. Baseia-se no seu papel de observador no conteúdo do Dia 2. Nenhum diálogo concreto nem dado do jogo verificou um comportamento de quebra da quarta parede.",
    tags: ["Teoria de personagem", "Não verificado"],
  },
  {
    id: "T_05",
    title: "Os 4 finais planejados formarão um padrão (especulação não verificada)",
    status: "🧠 TEORIA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Todos",
    desc: `Com ${ENDINGS_PLANNED} finais planejados listados pela desenvolvedora (ainda não no jogo), alguns fãs teorizam que podem representar diferentes respostas temáticas ao circo (aceitação, rejeição, transcendência). É pura especulação: nenhuma fonte oficial nomeou nem descreveu os finais.`,
    tags: ["Teoria de finais", "Não verificado"],
  },
  {
    id: "T_06",
    title: "O Dia 3 revelará a verdade",
    status: "🧠 TEORIA",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Todos",
    desc: "O Dia 3 está confirmado como planejado, mas não publicado. Alguns fãs esperam que ele resolva as perguntas sem resposta do Dia 1 e 2. A desenvolvedora declarou que o roteiro está terminado e a programação está em andamento. Os detalhes concretos do conteúdo não foram revelados oficialmente.",
    tags: ["Conteúdo futuro", "Não verificado"],
  },
];

const relatedEndings = [
  { name: "Missing (final ruim)", status: "CONFIRMADO", statusClass: "text-status-confirmed" },
  { name: "Final do Pierrot", status: "PLANEJADO", statusClass: "text-amber-400" },
  { name: "Final do Harlequin", status: "PLANEJADO", statusClass: "text-amber-400" },
  { name: "Final do Protagonista", status: "PLANEJADO", statusClass: "text-amber-400" },
  { name: "Todos juntos", status: "PLANEJADO", statusClass: "text-amber-400" },
];

const relatedFiles = [
  { label: "Columbina (PT)", href: "/pt/characters/columbina" },
  { label: "Todos os personagens (PT)", href: "/pt/characters" },
  { label: "Todos os finais (PT)", href: "/pt/endings" },
  { label: "Walkthroughs (PT)", href: "/pt/walkthroughs" },
  { label: "Pierrot lembra das rotas", href: "/pt/theories/pierrot-remembers-routes" },
  { label: "Lore", href: "/pt/lore" },
];

const faqData = [
  {
    question: "A desenvolvedora confirmou alguma teoria?",
    answer: `Não. A desenvolvedora não confirmou nem desmentiu diretamente nenhuma teoria da comunidade. O jogo segue em desenvolvimento ativo (${CURRENT_VERSION}) com o Dia 3 planejado, mas não publicado.`,
  },
  {
    question: "Pierrot lembra de partidas anteriores?",
    answer:
      "É uma teoria da comunidade não verificada. Alguns jogadores relatam que o diálogo de Pierrot muda após várias partidas, mas nenhum contador oculto nem mecânica de memória foi verificado de forma independente. As afirmações sobre offsets concretos de arquivos de save não estão confirmadas.",
  },
  {
    question: "O que é a lenda de Columbina?",
    answer:
      "Está confirmado que a lenda de Columbina aparece no Dia 2. Ela explica a história por trás da rivalidade entre Pierrot e Harlequin. Columbina é uma personagem falecida, assassinada por Harlequin. Está verificado por playthroughs de YouTube.",
  },
  {
    question: "O Dia 3 responderá às perguntas sem resposta?",
    answer:
      "O Dia 3 está confirmado como planejado, mas ainda não publicado. A desenvolvedora declarou que o roteiro está terminado e a programação está em andamento. Os detalhes concretos do conteúdo não foram revelados oficialmente. Não se sabe se ele resolverá as perguntas em aberto da comunidade.",
  },
  {
    question: "Quantos finais existem?",
    answer: `O build atual tem ${ENDINGS_CONFIRMED} final confirmado: \"Missing\" (final ruim). A desenvolvedora listou ${ENDINGS_PLANNED} finais planejados no itch.io (o do Pierrot, o do Harlequin, o do Protagonista e Todos juntos), mas nenhum está implementado ainda. A desenvolvedora declara: \"the script is still a work in progress, so no endings are fully planned yet\" (o roteiro ainda está em desenvolvimento, então nenhum final está completamente planejado ainda).`,
  },
];

export default function PtTheoriesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-theories.webp"
            alt=""
            className="w-full h-full object-cover opacity-30 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void-black/60 via-void-black/70 to-void-black" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              TEORIAS DA COMUNIDADE
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              TEORIAS
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              ESPECULAÇÃO E ANÁLISE DE FÃS
            </p>
            <p className="text-faint-paper text-sm leading-relaxed max-w-2xl mb-8">
              Teorias da comunidade sobre The Freak Circus — uma novela visual de terror
              psicológico 18+ de {DEVELOPER}. Nenhuma dessas teorias foi confirmada. O Dia 3
              está planejado, mas não publicado.
            </p>
            <div className="grid grid-cols-3 gap-px bg-dark-border max-w-2xl">
              {heroStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-display text-3xl mb-1" style={{ color: accent }}>
                    {item.value}
                  </div>
                  <div className="font-label text-[0.5rem] text-faint-paper">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MURO DE EVIDÊNCIAS ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MURO DE EVIDÊNCIAS // ULTRASSECRETO
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {evidenceWall.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="block bg-archive-black border border-dark-border p-6 hover:border-circus-red transition-colors group"
              >
                <div className="font-label text-xs text-faint-paper mb-2">search</div>
                <div className="font-label text-2xl mb-1" style={{ color: accent }}>
                  {t.id}
                </div>
                <div className="font-heading text-sm font-bold text-paper">{t.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TEORIA EM DESTAQUE ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TEORIA EM DESTAQUE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            A morte de Columbina é a chave
          </h2>
          <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-6">
            ◐ PARCIALMENTE CONFIRMADO
          </div>
          <p className="text-faint-paper text-sm leading-relaxed mb-6">
            A única teoria com algum apoio verificado: a lenda de Columbina no Dia 2 está
            confirmada como a explicação da rivalidade entre Pierrot e Harlequin. Columbina foi
            assassinada por Harlequin, e esse evento impulsiona o conflito central do jogo.
          </p>
          <div className="archive-card">
            <h3 className="font-heading text-lg font-bold text-paper mb-3">O que sabemos</h3>
            <ul className="space-y-2 text-faint-paper text-sm">
              <li>• Columbina é uma personagem falecida — confirmado pela desenvolvedora</li>
              <li>• A lenda de Columbina aparece no Dia 2 — confirmado por playthroughs de YouTube</li>
              <li>• Explica por que Pierrot e Harlequin são rivais — confirmado por múltiplas fontes</li>
              <li>• Os detalhes concretos de sua morte e seu significado mais amplo seguem sem verificação</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ ARQUIVO DE TEORIAS ═══ */}
      <section id="teorias" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ARQUIVO DE TEORIAS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            As 6 teorias da comunidade
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Teorias de fãs sobre The Freak Circus. Nenhuma foi confirmada pela desenvolvedora.
            São especulações da comunidade baseadas em observações de gameplay. As etiquetas{" "}
            <strong className="text-paper">🧠 TEORIA</strong> são interpretação da comunidade:
            <strong className="text-paper"> nunca devem ser tratadas como fatos</strong>.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {theories.map((t) => (
              <div key={t.id} className="archive-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-label text-xs" style={{ color: accent }}>
                    {t.id}
                  </span>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                <div className="font-label text-[0.55rem] text-faint-paper mb-3">
                  ALVO: {t.character}
                </div>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[0.5rem] text-faint-paper border border-dark-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONEXÕES ENTRE TEORIAS ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MAPA DE CONEXÕES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Conexões entre teorias
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Como as principais teorias da comunidade se relacionam entre si. Todas as conexões são
            especulativas, exceto onde indicado como verificado.
          </p>
          <div className="archive-card">
            <div className="space-y-4">
              {[
                { from: "A morte de Columbina", to: "Rivalidade Pierrot–Harlequin", relation: "explica", verified: true },
                { from: "Rivalidade Pierrot–Harlequin", to: "Teoria dos múltiplos finais", relation: "sugere", verified: false },
                { from: "Rotas das barracas no Dia 2", to: "Finais específicos por personagem", relation: "apoia", verified: false },
                { from: `${ENDINGS_PLANNED} finais planejados (ainda não no jogo)`, to: "Teoria de finais por rota", relation: "implica", verified: false },
                { from: "Dia 3 planejado", to: "Mais finais por vir", relation: "confirmado pela desenvolvedora", verified: true },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-faint-paper flex-1 text-right">{c.from}</span>
                  <span
                    className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${
                      c.verified
                        ? "text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8"
                        : "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                    }`}
                  >
                    {c.verified ? "✓ CONFIRMADO" : "◐ COM BASE"}
                  </span>
                  <span className="text-faint-paper flex-1">{c.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ O QUE SABEMOS DE FATO ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            QUADRO DE FATOS VERIFICADOS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            O que sabemos de fato
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Fatos verificados sobre The Freak Circus que servem de base para as teorias da comunidade.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { category: "Personagens", fact: "Pierrot e Harlequin são os dois personagens principais (Dia 1)" },
              { category: "Personagens", fact: "Jester, Doctor e Ticket Taker aparecem no Dia 2" },
              { category: "Lore", fact: "Columbina está morta — assassinada por Harlequin" },
              { category: "Lore", fact: "A lenda de Columbina explica a rivalidade entre Pierrot e Harlequin" },
              { category: "Finais", fact: `${ENDINGS_CONFIRMED} final confirmado: \"Missing\" (final ruim)` },
              { category: "Finais", fact: `${ENDINGS_PLANNED} finais planejados listados no itch.io (o do Pierrot, o do Harlequin, o do Protagonista e Todos juntos) — ainda não implementados` },
              { category: "Estrutura", fact: `${RELEASED_DAYS_LABEL} lançados, Dia 3 planejado` },
              { category: "Estrutura", fact: `O jogo está na versão ${CURRENT_VERSION}, em desenvolvimento ativo` },
            ].map((item, i) => (
              <div key={i} className="archive-card flex items-start gap-3">
                <span className="font-label text-[0.5rem] text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8 px-2 py-0.5 uppercase shrink-0">
                  ✓ {item.category}
                </span>
                <span className="text-faint-paper text-sm">{item.fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ALEGAÇÕES NÃO VERIFICADAS ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ARQUIVO CORROMPIDO
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Alegações não verificadas
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Alegações que circulam na comunidade, mas NÃO foram verificadas de forma independente.
            Trate-as com ceticismo.
          </p>
          <div className="space-y-4">
            {[
              {
                claim: "Mecânicas ocultas de arquivo de save",
                desc: "Alguns jogadores afirmam que o jogo rastreia dados entre partidas usando contadores ocultos nos arquivos de save. As alegações sobre offsets concretos (por exemplo, um contador no offset 0x4A20) são especulação não confirmada da comunidade — nenhuma verificação independente existe.",
              },
              {
                claim: "Diálogo com quebra da quarta parede",
                desc: "Relatos de personagens se referindo ao jogador (não ao protagonista) ou a partidas anteriores. Podem ser diálogos lembrados incorretamente ou mito da comunidade.",
              },
              {
                claim: "Conteúdo não usado minerado dos arquivos",
                desc: "Alegações sobre arquivos não usados do jogo contendo finais cortados, rotas ocultas ou mensagens da desenvolvedora. Nenhum resultado de mineração de dados verificado foi publicado.",
              },
              {
                claim: "Mudanças na arquitetura entre partidas",
                desc: "Alguns jogadores relatam que os ambientes do jogo mudam após várias partidas. Pode ser viés de confirmação ou mecânicas ocultas genuínas — sem verificação independente.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card border-l-4" style={{ borderLeftColor: "rgba(245,158,11,0.3)" }}>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-heading text-lg font-bold text-paper">{item.claim}</h3>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 text-faint-paper border border-dark-border">
                    △ NÃO VERIFICADO
                  </span>
                </div>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ANÁLISE DE SÍMBOLOS ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            LEITURA SIMBÓLICA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Análise de símbolos
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Símbolos recorrentes em The Freak Circus identificados pela comunidade. As interpretações
            são especulativas (△ NÃO VERIFICADO), salvo onde o momento narrativo em si está confirmado.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "O Espelho",
                desc: "A cena do espelho no Dia 2 é um momento de história confirmado. Membros da comunidade interpretam espelhos como autorreflexão, dualidade de identidade e a rivalidade Pierrot–Harlequin — interpretação △ NÃO VERIFICADO.",
              },
              {
                title: "O Bilhete Rosa",
                desc: "O bilhete rosa aparece no Dia 1, na cena do café. Seu significado além de ser um elemento de enredo é desconhecido. A especulação da comunidade sobre simbolismo de cores não foi verificada.",
              },
              {
                title: "As Barracas de Circo",
                desc: "O Dia 2 introduz rotas baseadas em barracas. Cada barraca parece conter conteúdo de personagens diferentes. Se as barracas têm significado simbólico além de sua função narrativa, é desconhecido.",
              },
              {
                title: "A Lenda de Columbina",
                desc: "A história de Columbina é o elemento mais simbolicamente rico confirmado no jogo. Sua morte pelas mãos de Harlequin impulsiona o conflito central e já foi interpretada como representação de inocência perdida — interpretação △ NÃO VERIFICADO.",
              },
            ].map((s, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{s.title}</h3>
                <p className="text-faint-paper text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PERGUNTAS EM ABERTO ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CASOS ABERTOS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Perguntas em aberto
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Perguntas sem resposta sobre The Freak Circus que a comunidade ainda investiga.
          </p>
          <div className="space-y-4">
            {[
              `Quais são os ${ENDINGS_PLANNED} finais planejados?`,
              "O jogo rastreia o comportamento do jogador entre partidas?",
              "O que o Dia 3 adicionará à história?",
              "Existe um final \"verdadeiro\" que exige completar todas as rotas?",
              "Qual é o significado da cena do espelho no Dia 2?",
              "Existem mecânicas ocultas que ainda não foram descobertas?",
            ].map((q, i) => (
              <div key={i} className="archive-card p-4 flex items-center gap-3">
                <span className="font-label text-xs text-faint-paper shrink-0">Q{i + 1}</span>
                <span className="text-faint-paper text-sm">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CRONOLOGIA VERIFICADA ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            LINHA DO TEMPO // VERIFICADA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Cronologia verificada
          </h2>
          <div className="space-y-4">
            {[
              { year: "2024", event: "Lançamento inicial de The Freak Circus — conteúdo do Dia 1 disponível com Pierrot e Harlequin" },
              { year: "2024-25", event: "Atualização do Dia 2 — adiciona rotas de barracas, a lenda de Columbina e os personagens Jester/Doctor/Ticket Taker" },
              { year: "2025", event: "A comunidade confirma \"Missing\" como o único final nomeado" },
              { year: "2025-26", event: `A desenvolvedora lista ${ENDINGS_PLANNED} finais planejados no itch.io — nenhum implementado ainda` },
              { year: "2026", event: "Dia 3 planejado, mas ainda não lançado — a desenvolvedora declara o roteiro terminado e a programação em andamento" },
            ].map((e, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-label text-xs shrink-0 w-16" style={{ color: accent }}>
                  {e.year}
                </span>
                <span className="text-faint-paper text-sm">{e.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DISCUSSÃO DA COMUNIDADE ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            SALA DE INVESTIGAÇÃO
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Discussão da comunidade
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            A comunidade de The Freak Circus está ativa no Reddit (r/TheFreakCircus), no YouTube e no
            Discord. Estes são os principais tópicos de discussão:
          </p>
          <div className="space-y-4">
            {[
              {
                topic: `Quais são os ${ENDINGS_PLANNED} finais planejados?`,
                desc: `A pergunta mais discutida. A desenvolvedora listou ${ENDINGS_PLANNED} finais planejados no itch.io (o do Pierrot, o do Harlequin, o do Protagonista e Todos juntos). Nenhum está implementado no build atual.`,
              },
              {
                topic: "Significado da cena do espelho",
                desc: "A cena do espelho no Dia 2 está confirmada como existente. A comunidade debate seu significado narrativo e se ela esconde mecânicas ocultas.",
              },
              {
                topic: "Expectativas para o Dia 3",
                desc: "Com o Dia 3 confirmado como planejado, a comunidade especula sobre quais conteúdos, finais e revelações ele trará.",
              },
              {
                topic: "A história completa de Columbina",
                desc: "Embora a morte de Columbina esteja confirmada, os detalhes completos de sua história e seu impacto na narrativa seguem sendo objeto de investigação pela comunidade.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{item.topic}</h3>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINAIS RELACIONADOS ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            FINAIS RELACIONADOS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Status dos finais
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {relatedEndings.map((e) => (
              <Link
                key={e.name}
                href="/pt/endings"
                className="archive-card flex items-center justify-between hover:border-circus-red transition-colors"
              >
                <span className="font-heading text-sm font-bold text-paper">{e.name}</span>
                <span className={`font-label text-[0.55rem] ${e.statusClass}`}>{e.status}</span>
              </Link>
            ))}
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

      {/* ═══ ENVIAR UMA NOVA INVESTIGAÇÃO ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            NOVA ENTRADA NO ARQUIVO
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Enviar uma nova investigação
          </h2>

          <div className="border border-dark-border bg-void-black p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  TÍTULO DA TEORIA
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Escreva o título da teoria..."
                />
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  PERSONAGEM CENTRAL
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Qual personagem?"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  NÍVEL DE CONFIANÇA
                </label>
                <select className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none">
                  <option>Aceita pela comunidade</option>
                  <option>Controversa</option>
                  <option>Não verificada</option>
                  <option>Corrompida</option>
                </select>
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  CONDIÇÕES DE REPETIÇÃO (SE APLICÁVEL)
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Número de loops, requisitos de rota..."
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                RESUMO DE EVIDÊNCIA
              </label>
              <textarea
                className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none h-32 resize-none"
                placeholder="Descreva sua evidência e observações..."
              ></textarea>
            </div>

            <button className="px-6 py-3 border border-circus-red text-circus-red hover:bg-circus-red hover:text-void-black transition-colors font-label text-[0.6rem] tracking-widest">
              ENVIAR INVESTIGAÇÃO
            </button>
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
            FAQ de teorias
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
          <p className="text-dim-paper text-xs mt-6">
            Fonte dos dados de finais e versão: itch.io ({ITCH_IO_URL}).
          </p>
        </div>
      </section>

      {/* ═══ ENCERRAMENTO ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              BRANCH_09
            </span>
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              LOOP_FAILED
            </span>
          </div>
          <h2
            className="font-archive text-3xl md:text-5xl mb-4"
            style={{ color: accent }}
          >
            Algumas teorias explicam demais
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl mx-auto">
            Investigue rotas ocultas, anomalias de replay e padrões psicológicos enterrados no
            arquivo de The Freak Circus.
          </p>
          <Link
            href="/lore"
            className="inline-block px-6 py-3 border border-circus-red font-label text-[0.6rem] tracking-widest hover:bg-circus-red hover:text-void-black transition-colors"
          >
            CONTINUAR A INVESTIGAÇÃO →
          </Link>
        </div>
      </section>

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
            <Link href="/theories" className="text-faint-paper hover:text-paper">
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
