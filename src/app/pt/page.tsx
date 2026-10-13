import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_LEGEND, PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_HEIGHT,
  ITCH_IO_URL,
  PLAYTIME_LABEL,
  PLAYTIME_VALUE,
  PIERROT_HEIGHT,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus em Português — guia, personagens e download",
  description:
    "Guia em português de The Freak Circus (é um jogo, não um filme): o que é, onde baixar no Windows, macOS, Linux e Android, personagens, finais e o status real do Dia 3. Feito por fãs, com fontes oficiais.",
  keywords: [
    "The Freak Circus português",
    "The Freak Circus guia",
    "The Freak Circus download",
    "The Freak Circus Dia 3",
    "The Freak Circus Brasil",
    "visual novel terror",
  ],
  openGraph: {
    title: "The Freak Circus em Português — guia, personagens e download",
    description:
      "Guia em português de The Freak Circus: download oficial, personagens, finais e status do Dia 3. Feito por fãs, com fontes oficiais.",
    type: "website",
    url: "https://freak-circus.com/pt",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — guia em português" }],
  },
  alternates: { canonical: "https://freak-circus.com/pt" },
};

const taskCards = [
  {
    title: "BAIXAR E JOGAR",
    desc: "Windows, macOS, Linux e Android (APK oficial). Somente pelo itch.io — sem espelhos de terceiros.",
    href: "/pt/download/",
    cta: "Ir ao download",
  },
  {
    title: "GUIAS",
    desc: "Walkthroughs do Dia 1 e do Dia 2, finais e como funciona o salvamento.",
    href: "/pt/guides/",
    cta: "Ver guias",
  },
  {
    title: "PERSONAGENS",
    desc: "Pierrot, Harlequin, O Doutor, Jester, Ticket Taker e Columbina — o que é confirmado e o que é só teoria.",
    href: "/pt/characters/",
    cta: "Ver personagens",
  },
  {
    title: "DIA 3",
    desc: "Quando sai? Status real do desenvolvimento, com as declarações oficiais — sem rumores.",
    href: "/pt/day-3/",
    cta: "Status do Dia 3",
  },
];

const spoilerQuestions = [
  "Que tipo de jogo é?",
  "Qual rota jogar primeiro?",
  "Quanto tempo leva uma jogada?",
  "É gratuito?",
  "O que esperar (sem spoilers)",
];

const latestUpdates = [
  {
    date: "Set 2026",
    tag: "MERCH",
    tagColor: "var(--status-info, #60a5fa)",
    title: "Merch oficial — pelúcia do Pierrot e parceria",
    desc: "Garula anunciou merchandise oficial de The Freak Circus, incluindo uma pelúcia do Pierrot por tempo limitado. Disponível pela página do itch.io.",
    href: "https://garula.itch.io/the-freak-circus/devlog/1585532/official-merch-plush-and-partnership",
    source: "devlog itch.io",
  },
  {
    date: "Ago 2026",
    tag: "ATUALIZAÇÃO",
    tagColor: "var(--status-confirmed)",
    title: "Verificação de conteúdo concluída em todo o site",
    desc: "Páginas de personagens, teorias, lore e finais foram revisadas contra os dados oficiais do itch.io. Conteúdo inventado removido. Todas as páginas agora usam informação consistente e verificada.",
    href: "/pt/endings/",
    source: "Atualização do site",
  },
];

const popularPages = [
  {
    num: "01",
    title: "Guia do personagem Pierrot",
    desc: "Análise completa de Pierrot — o palhaço melancólico e uma das duas rotas principais.",
    href: "/pt/characters/pierrot/",
    tag: "PERSONAGEM",
  },
  {
    num: "02",
    title: "Guia do personagem Harlequin",
    desc: "O rival sedutor de Pierrot. Onde está o final ruim confirmado «Missing».",
    href: "/pt/characters/harlequin/",
    tag: "PERSONAGEM",
  },
  {
    num: "03",
    title: "Guia do final «Missing»",
    desc: "O único final confirmado no build atual. Condições de disparo e detalhes da história.",
    href: "/pt/endings/",
    tag: "FINAL",
  },
  {
    num: "04",
    title: "Walkthrough do Dia 1",
    desc: "Guia da comunidade para o Dia 1 — apresentações, a cena do café e os primeiros encontros.",
    href: "/pt/walkthroughs/day-1/",
    tag: "WALKTHROUGH",
  },
  {
    num: "05",
    title: "Columbina — personagem de lore falecida",
    desc: "Não jogável. Morta por Harlequin. Sua história é contada pela lenda de Columbina no Dia 2.",
    href: "/pt/characters/columbina/",
    tag: "LORE",
  },
  {
    num: "06",
    title: "Teorias da comunidade",
    desc: "Análises de fãs sobre diálogos que respondem a replays, teorias de loop e motivações. A maioria continua não verificada.",
    href: "/pt/theories/",
    tag: "TEORIAS",
  },
];

const endingsList = [
  {
    name: "Missing",
    type: "FINAL RUIM",
    desc: "O único final confirmado no build atual. O personagem jogador desaparece e nunca é encontrado. Associado à rota do Harlequin.",
    href: "/pt/endings/",
  },
];

const plannedEndings = [
  "Final do Pierrot",
  "Final do Harlequin",
  "Final do Protagonista",
  "Todos juntos (MC com Pierrot e Harlequin)",
];

const cast = [
  {
    name: "Pierrot",
    role: "O PALHAÇO",
    caseFile: "01",
    image: "/Pierrot.jpg",
    accent: "var(--pierrot)",
    status: "ATIVO",
    desc: `${PIERROT_HEIGHT}, olhos dourados. Yandere quieto e possessivo. Geralmente a primeira rota dos jogadores. Um final planejado existe, mas ainda não foi implementado.`,
    href: "/pt/characters/pierrot/",
  },
  {
    name: "Harlequin",
    role: "O ARTISTA",
    caseFile: "02",
    image: "/Harlequin.jpg",
    accent: "var(--harlequin)",
    status: "ATIVO",
    desc: `${HARLEQUIN_HEIGHT}, olhos verde-tóxico. O rival sedutor de Pierrot. Matou Columbina. Onde está o final ruim confirmado «Missing».`,
    href: "/pt/characters/harlequin/",
  },
  {
    name: "The Doctor",
    role: "O MÉDICO",
    caseFile: "03",
    image: "/Doctor.jpg",
    accent: "var(--doctor)",
    status: "DESCONHECIDO",
    desc: "Personagem do Dia 2. Médico do circo, com prontuários. Se tem rota ou finais próprios: △ não verificado.",
    href: "/pt/characters/doctor/",
  },
  {
    name: "Jester",
    role: "O TRAPACEIRO",
    caseFile: "04",
    image: "/Jester2.png",
    accent: "var(--jester)",
    status: "DESCONHECIDO",
    desc: "Personagem do Dia 2. Atua nas bordas da narrativa — observando, comentando e soltando falas de duplo sentido.",
    href: "/pt/characters/jester/",
  },
  {
    name: "Ticket Taker",
    role: "O GUARDIÃO",
    caseFile: "05",
    image: "/tickettaker.jpg",
    accent: "var(--ticket-taker)",
    status: "ATIVO",
    desc: "O primeiro personagem que o jogador encontra no Dia 1. O enigmático sentinela do limiar do circo.",
    href: "/pt/characters/ticket-taker/",
  },
];

const relationships = [
  {
    from: "Pierrot",
    to: "Harlequin",
    label: "RIVAIS",
    desc: "A lenda de Columbina revela a origem da rivalidade: Harlequin matou Columbina, antiga parceira de Pierrot. Este é o conflito central da história.",
    source: "Lenda de Columbina do Dia 2 (verificado)",
    href: "/pt/characters/",
  },
];

const aboutCards = [
  {
    title: "O que é The Freak Circus?",
    content:
      "The Freak Circus é uma visual novel de terror psicológico 18+, de Neko Bueno. Um funcionário de café é arrastado para um circo itinerante — o Circus of Horrors — onde obsessão, rivalidade e sobrevivência colidem. O jogo não usa jump scares tradicionais: constrói o terror pelo silêncio, pela repetição e pela crescente percepção de que os personagens sabem mais do que deveriam.",
    extra: "Este arquivo de fãs reúne tudo o que foi verificado por múltiplas fontes, separando fatos confirmados de especulação.",
  },
  {
    title: "Por que este jogo funciona?",
    content:
      "Ao contrário da maioria das visual novels de terror, The Freak Circus usa repetição e silêncio para construir tensão psicológica. A comunidade debate se o jogo rastreia o comportamento do jogador entre playthroughs — alguns relatam mudanças de diálogo após várias runs, mas isso continua △ não verificado.",
    extra: "🧠 TEORIA — se o jogo realmente «lembra» das suas escolhas anteriores ou se isso é percepção dos jogadores é um dos debates mais ativos da comunidade.",
  },
  {
    title: "Quantos finais?",
    content: `O build atual (${CURRENT_VERSION}) tem ${ENDINGS_CONFIRMED} final confirmado: «Missing» (final ruim). A desenvolvedora listou ${ENDINGS_PLANNED} finais planejados no itch.io, mas nenhum foi implementado ainda.`,
    link: { label: "Ver todos os finais", href: "/pt/endings/" },
  },
  {
    title: "Onde jogar",
    content: `A fonte oficial é o itch.io (${ITCH_IO_URL}). Jogadores da comunidade relatam ${PLAYTIME_LABEL} somando ${RELEASED_DAYS_LABEL}. Classificação 18+ por terror psicológico.`,
    link: { label: "Baixar / Jogar", href: "/pt/download/" },
  },
];

const theories = [
  {
    id: "T_03",
    title: "A morte de Columbina move tudo",
    status: "◐ PARCIALMENTE VERIFICADO",
    desc: "A lenda de Columbina está confirmada no Dia 2 e explica a rivalidade entre Pierrot e Harlequin. Columbina foi morta por Harlequin — este é o evento central da história.",
    href: "/pt/theories/",
  },
  {
    id: "T_05",
    title: "Pierrot lembra de playthroughs anteriores",
    status: "△ NÃO VERIFICADO",
    desc: "Alguns jogadores relatam mudanças no diálogo de Pierrot após várias jogadas. Alegações sobre mecânicas específicas de save (ex.: contadores ocultos) são especulação não confirmada da comunidade.",
    href: "/pt/theories/pierrot-remembers-routes/",
  },
  {
    id: "T_06",
    title: "O circo é um loop",
    status: "🧠 TEORIA",
    desc: "A teoria de que o circo inteiro opera como um loop repetitivo, com os personagens retendo fragmentos de memória entre ciclos. Sem confirmação oficial.",
    href: "/pt/theories/",
  },
];

const archiveIndex = [
  {
    title: "Personagens",
    items: [
      { name: "Pierrot", href: "/pt/characters/pierrot/" },
      { name: "Harlequin", href: "/pt/characters/harlequin/" },
      { name: "The Doctor", href: "/pt/characters/doctor/" },
      { name: "Jester", href: "/pt/characters/jester/" },
      { name: "Ticket Taker", href: "/pt/characters/ticket-taker/" },
    ],
  },
  {
    title: "Finais",
    items: [
      { name: "«Missing» (confirmado)", href: "/pt/endings/" },
      { name: "Visão geral de finais", href: "/pt/guides/endings/" },
    ],
  },
  {
    title: "Lore",
    items: [
      { name: "Arquivo de lore", href: "/pt/lore/" },
      { name: "Mirror Hall", href: "/pt/lore/mirror-hall/" },
    ],
  },
  {
    title: "Teorias",
    items: [
      { name: "Pierrot lembra das rotas", href: "/pt/theories/pierrot-remembers-routes/" },
      { name: "Todas as teorias", href: "/pt/theories/" },
    ],
  },
];

const faqs = [
  {
    q: "The Freak Circus é um filme?",
    a: "Não. É um jogo: uma visual novel de terror psicológico 18+, desenvolvida por Neko Bueno. Se você procura «o filme», o que você quer é o jogo oficial no itch.io.",
  },
  {
    q: "Onde baixar?",
    a: `Somente na página oficial do itch.io (${ITCH_IO_URL}). Qualquer outro site oferecendo APK ou instaladores é um espelho não oficial — pode ter versões antigas ou modificadas.`,
  },
  {
    q: "Quando sai o Dia 3?",
    a: "Não há data oficial. Na AMA de 28 de agosto de 2026, a desenvolvedora disse que espera lançar a atualização «ainda este ano», mas apresentou isso como uma aspiração, não um compromisso. Na atualização semanal do blog oficial (18 de setembro de 2026), uma rota está quase totalmente funcional.",
  },
];

export default function PtLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            GUIA NÃO OFICIAL · FEITO POR FÃS · FONTE OFICIAL: ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">GUIA EM PORTUGUÊS</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus é uma visual novel de terror psicológico 18+, desenvolvida por{" "}
            <strong className="text-paper">Neko Bueno</strong>. Não é filme nem série: é um jogo distribuído pelo
            itch.io. A versão atual é <strong className="text-paper">{CURRENT_VERSION}</strong> e inclui o Dia 1 e o
            Dia 2. O Dia 3 ainda não foi lançado.
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ DIA 1 + DIA 2", `◐ ≈${PLAYTIME_VALUE} (comunidade)`, "18+ · GRÁTIS"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/pt/download/" className="btn-archive btn-archive--filled">
              BAIXAR O JOGO
            </Link>
            <Link href="/pt/guides/" className="btn-archive btn-archive--ghost">
              VER GUIAS
            </Link>
          </div>
        </div>
      </section>

      {/* SpoilerFreeGuide — EN ordem #2 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <div className="border border-dark-border bg-archive-black p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="font-label text-[0.6rem] text-circus-red mb-4">BRIEFING PARA NOVOS JOGADORES</p>
              <h2 className="font-archive text-2xl md:text-3xl mb-4">Comece aqui sem spoilers</h2>
              <p className="text-faint-paper text-sm mb-6 leading-relaxed">
                Novo em The Freak Circus? Este guia de início rápido cobre o que é o jogo, qual rota jogar primeiro,
                quanto tempo leva e o que esperar — sem revelar detalhes da história nem condições de final.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/pt/characters/pierrot/" className="btn-archive btn-archive--filled">
                  COMECE COM O PIERROT
                </Link>
                <Link href="/pt/characters/" className="btn-archive btn-archive--ghost">
                  CONHEÇA O ELENCO
                </Link>
              </div>
              <p className="text-dim-paper text-xs mt-4">
                Atenção: o restante deste arquivo contém spoilers completos. Complete pelo menos uma rota antes de
                explorar mais.
              </p>
            </div>
            <div className="md:w-56 shrink-0">
              <div className="space-y-2.5">
                {spoilerQuestions.map((q) => (
                  <div key={q} className="flex items-center gap-2.5">
                    <span className="text-circus-red text-xs">▸</span>
                    <span className="text-faint-paper text-sm">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LatestDiscoveries — EN ordem #3 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">ATUALIZAÇÕES RECENTES</span>
          Últimas atualizações
        </h2>
        <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
          {latestUpdates.map((d, i) => (
            <Link key={i} href={d.href} className="border border-dark-border bg-archive-black p-6 hover:border-circus-red/50 transition-colors block">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[9px] text-faint-paper/60">{d.date}</span>
                <span
                  className="font-mono text-[9px] px-2 py-0.5 uppercase"
                  style={{ color: d.tagColor, background: "var(--surface-container)" }}
                >
                  {d.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm leading-relaxed">{d.desc}</p>
              <p className="text-dim-paper text-[10px] mt-3 font-mono">Fonte: {d.source}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* PopularPages — EN ordem #4 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">MAIS ACESSADAS</span>
          Páginas populares
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPages.map((page) => (
            <Link
              key={page.num}
              href={page.href}
              className="group border border-dark-border bg-archive-black p-5 hover:border-circus-red/60 transition-colors block"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-faint-paper/50">{page.num}</span>
                <span className="font-mono text-[9px] px-2 py-0.5 border border-dark-border text-faint-paper">
                  {page.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2 group-hover:text-circus-red transition-colors">{page.title}</h3>
              <p className="text-faint-paper text-xs leading-relaxed">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* EndingHubPreview — EN ordem #5 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            CATÁLOGO DE FINAIS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">Finais</h2>
          <p className="text-faint-paper text-sm max-w-lg mb-10">
            {ENDINGS_CONFIRMED} final confirmado. {ENDINGS_PLANNED} finais planejados listados pela desenvolvedora
            (ainda não implementados).
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {endingsList.map((ending, i) => (
              <Link key={i} href={ending.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-blood-red/30 text-blood-red bg-blood-red/10">
                      {ending.type}
                    </span>
                    <span className="ml-auto font-label text-[0.5rem] px-1.5 py-0.5 border border-status-confirmed/30 text-status-confirmed bg-status-confirmed/5">
                      ✓ CONFIRMADO
                    </span>
                  </div>
                  <h3 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors duration-300">
                    {ending.name}
                  </h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{ending.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    SABER MAIS{" "}
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </div>
              </Link>
            ))}

            <div className="border border-dark-border bg-void-black p-6">
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/10 inline-block mb-4">
                PLANEJADO — NÃO ESTÁ NO JOGO
              </div>
              <ul className="space-y-2">
                {plannedEndings.map((name) => (
                  <li key={name} className="text-faint-paper text-sm flex items-center gap-2">
                    <span className="text-amber-400">📋</span> {name}
                  </li>
                ))}
              </ul>
              <p className="text-dim-paper text-xs mt-4">Fonte: itch.io «O que está planejado?»</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/pt/endings/" className="btn-archive">
              VER DETALHES DOS FINAIS
            </Link>
          </div>
        </div>
      </section>

      {/* MainCharacters — EN ordem #6 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          DOSSIÊS DOS PERSONAGENS
        </p>
        <h2 className="font-archive text-2xl md:text-3xl mb-3">Conheça o elenco</h2>
        <p className="text-faint-paper text-sm max-w-lg mb-10">
          Os 5 personagens principais de The Freak Circus. Columbina é um personagem de lore falecido, não jogável.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cast.map((char) => (
            <Link key={char.name} href={char.href} className="group block">
              <div
                className="border border-dark-border bg-archive-black relative overflow-hidden transition-all duration-300 h-full"
                style={{ borderLeft: `3px solid ${char.accent}` }}
              >
                <div className="flex items-center justify-between mb-4 p-5 pb-0">
                  <span className="font-label text-[0.55rem] text-faint-paper">DOSSIÊ {char.caseFile}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5"
                    style={
                      char.status === "ATIVO"
                        ? {
                            color: "var(--status-confirmed)",
                            border: "1px solid rgba(76,175,110,0.3)",
                            background: "rgba(76,175,110,0.08)",
                          }
                        : {
                            color: "var(--status-unverified)",
                            border: "1px solid rgba(138,128,120,0.3)",
                            background: "rgba(138,128,120,0.08)",
                          }
                    }
                  >
                    {char.status}
                  </span>
                </div>
                <div className="relative mb-4 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={char.image} alt={char.name} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-archive-black via-transparent to-transparent" />
                </div>
                <div className="p-5 pt-0">
                  <h3 className="font-archive text-xl mb-0.5" style={{ color: char.accent }}>
                    {char.name}
                  </h3>
                  <p className="font-label text-[0.6rem] text-faint-paper mb-3">{char.role}</p>
                  <p className="text-faint-paper text-xs leading-relaxed mb-4">{char.desc}</p>
                  <div className="font-label text-[0.6rem] flex items-center gap-2" style={{ color: char.accent }}>
                    VER DOSSIÊ
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CharacterRelationshipMap — EN ordem #7 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Relações entre personagens</h2>
          <p className="text-faint-paper text-sm mb-8">Conexões verificadas da história do jogo</p>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((rel, i) => (
              <Link key={i} href={rel.href} className="group block">
                <div className="border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-xs text-circus-red">{rel.from}</span>
                    <span className="text-faint-paper">↔️</span>
                    <span className="font-mono text-xs text-circus-red">{rel.to}</span>
                    <span className="ml-auto font-mono text-[10px] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {rel.label}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm mb-2 leading-relaxed">{rel.desc}</p>
                  <span className="font-mono text-[10px] text-status-confirmed">✓ {rel.source}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-faint-paper/50 text-xs mt-6">
            Outras relações (The Doctor, Jester, Ticket Taker) não foram verificadas de forma independente e não estão
            listadas aqui.
          </p>
        </div>
      </section>

      {/* AboutTheGame — EN ordem #8 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">SOBRE O JOGO</span>
          O que você precisa saber
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {aboutCards.map((card, i) => (
            <div key={i} className="border border-dark-border bg-archive-black p-6">
              <h3 className="font-archive text-lg mb-3">{card.title}</h3>
              <p className="text-faint-paper text-sm mb-3 leading-relaxed">{card.content}</p>
              {card.extra && <p className="text-faint-paper/60 text-xs leading-relaxed">{card.extra}</p>}
              {card.link && (
                <Link href={card.link.href} className="text-circus-red font-mono text-xs hover:underline mt-3 inline-block">
                  {card.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* QuickNav equivalente — taskCards existentes (EN ordem #9) */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">O QUE VOCÊ PRECISA?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TrendingTheories — EN ordem #10 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            BANCO DE TEORIAS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">Teorias da comunidade</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {theories.map((t) => (
              <Link key={t.id} href={t.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-label text-[0.55rem] text-faint-paper">{t.id}</span>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {t.status}
                    </span>
                  </div>
                  <h3 className="font-archive text-base mb-3 group-hover:text-circus-red transition-colors">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    VER TEORIA <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/pt/theories/" className="btn-archive">
              VER TODAS AS TEORIAS
            </Link>
          </div>
        </div>
      </section>

      {/* TrustSection equivalente — STATUS ATUAL (EN ordem #11, já traduzido) */}
      <section className="border-b border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">STATUS ATUAL DO JOGO</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">VERSÃO</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ Fonte oficial: itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">DIAS DISPONÍVEIS</p>
              <p className="font-archive text-2xl">Dia 1 e Dia 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ Confirmado (o Dia 2 saiu em 3 de dezembro de 2025)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">DURAÇÃO</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ Relatado pela comunidade (Dia 1 + Dia 2)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">FINAIS</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} confirmado · {ENDINGS_PLANNED} planejados
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ «Missing» existe no jogo; os outros {ENDINGS_PLANNED} ainda não foram implementados
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">DIA 3</span>
              Sem data oficial. AMA de 28-08-2026: a desenvolvedora espera lançar a atualização «ainda este ano»
              (aspiração, não compromisso). Atualização semanal de 18-09-2026: uma rota quase totalmente funcional. Não
              existe build público nem beta aberto.
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ Português (BR) é um dos idiomas oficiais do jogo (além de inglês e chinês) — dá para jogar em português.
            Também existem traduções de fãs para espanhol, russo e indonésio.
          </p>
        </div>
      </section>

      {/* Legenda de evidências (seção PT já existente) */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">COMO AVALIAMOS AS EVIDÊNCIAS</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          Cada afirmação deste guia carrega uma etiqueta. Se algo não está confirmado, nós dizemos — não apresentamos
          como fato.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {PT_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQSection equivalente — já traduzido */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">PERGUNTAS FREQUENTES</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ArchiveIndex — EN ordem #13 */}
      <section className="border-t border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            ÍNDICE COMPLETO
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">Índice do arquivo</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {archiveIndex.map((section) => (
              <div key={section.title}>
                <h3 className="font-archive text-sm mb-4 pb-2 border-b border-dark-border">
                  {section.title.toUpperCase()}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-faint-paper text-sm hover:text-paper transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/" className="text-circus-red hover:opacity-80">
              VERSÃO EM INGLÊS (COMPLETA)
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              ITCH.IO OFICIAL
            </a>
            <Link href="/pt/contribute/" className="text-faint-paper hover:text-paper">
              CORRIGIR ESTA PÁGINA
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="pt" />
      <Footer />
    </main>
  );
}
