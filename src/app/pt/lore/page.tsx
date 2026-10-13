import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE, PT_LEGEND } from "@/i18n/pt";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  PLAYTIME_VALUE,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Enciclopédia do lore de The Freak Circus — História, símbolos, linha do tempo e significados ocultos | Português",
  description:
    "O que sabemos sobre a história de The Freak Circus, de Neko Bueno. Lore verificado, conexões entre personagens, o cenário do Circus of Horrors, elementos narrativos do Dia 1 e 2 e a lenda de Columbina. Informação oficial e especulação da comunidade claramente separadas.",
  keywords: [
    "The Freak Circus lore",
    "The Freak Circus história",
    "The Freak Circus mundo",
    "The Freak Circus linha do tempo",
    "The Freak Circus símbolos",
    "The Freak Circus significado",
    "lenda de Columbina",
    "rivalidade Pierrot Harlequin",
    "cena dos espelhos",
    "quando sai o Dia 3",
    "do que se trata The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/lore" },
  openGraph: {
    title: "Enciclopédia do lore de The Freak Circus — História, símbolos, linha do tempo e significados ocultos",
    description:
      "O que sabemos sobre a história de The Freak Circus. Lore verificado e conexões entre personagens.",
    type: "website",
    url: "https://freak-circus.com/pt/lore",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enciclopédia do lore de The Freak Circus — História, símbolos, linha do tempo e significados ocultos",
    description: "O guia definitivo de história e mundo de The Freak Circus.",
  },
};

const timeline = [
  {
    label: "Dia 1 — Ruas e primeiro encontro",
    desc: "O personagem jogador encontra primeiro Pierrot e depois Harlequin. A história começa em uma cafeteria: aqui o jogador recebe um ingresso rosa. Ticket Taker e The Doctor também estreiam neste dia.",
    verified: true,
  },
  {
    label: "Dia 2 — Tendas e rotas",
    desc: "A história passa para uma estrutura de rotas organizada por tendas. A lenda de Columbina é revelada aqui e explica por que Pierrot e Harlequin são rivais. O papel de Jester, The Doctor e Ticket Taker cresce muito. A cena dos espelhos é um momento narrativo central deste capítulo.",
    verified: true,
  },
  {
    label: "A lenda de Columbina",
    desc: "Columbina é uma personagem falecida, assassinada por Harlequin. Sua morte é o evento central que impulsiona a rivalidade entre Pierrot e Harlequin, e é a informação de lore confirmada mais importante até hoje.",
    verified: true,
  },
  {
    label: "Dia 3 — Planejado (não publicado)",
    desc: "O Dia 3 está confirmado nos planos de desenvolvimento. A desenvolvedora disse que o roteiro está pronto e a programação avança, mas ainda não foi publicado.",
    verified: false,
  },
];

const symbols = [
  {
    name: "O ingresso rosa",
    desc: "Aparece pela primeira vez na cena da cafeteria do Dia 1. O ingresso é o catalisador para o jogador entrar no circo. Além de sua função narrativa, sua cor e seu significado mais profundo são desconhecidos.",
    verified: true,
  },
  {
    name: "Os espelhos",
    desc: "A cena dos espelhos do Dia 2 foi confirmada por múltiplos gameplays no YouTube e é um momento narrativo central. A comunidade costuma interpretá-la como um símbolo de introspecção ou dualidade — isso é especulação.",
    verified: true,
  },
  {
    name: "As tendas",
    desc: "O Dia 2 introduz uma estrutura de rotas por tendas, onde cada tenda abriga a história de um personagem diferente. As tendas são o esqueleto da narrativa ramificada.",
    verified: true,
  },
  {
    name: "As máscaras (especulação da comunidade)",
    desc: "Membros da comunidade notaram que os personagens usam maquiagem facial ou máscaras. Se isso tem um significado simbólico além do design de personagens não está confirmado.",
    verified: false,
  },
];

const storyElements = [
  { title: "A cafeteria (Dia 1)", desc: "O ponto de partida: o jogador recebe o ingresso rosa aqui e entra em contato pela primeira vez com o mundo do circo." },
  { title: "A entrada do circo", desc: "Ticket Taker dá as boas-vindas ao jogador aqui. Essa transição marca a queda da vida cotidiana para o circo." },
  { title: "Rotas de tendas (Dia 2)", desc: "O conteúdo ramificado do Dia 2 é organizado em tendas diferentes, cada uma com a história de um personagem." },
  { title: "A cena dos espelhos (Dia 2)", desc: "Momento narrativo central confirmado por múltiplos gameplays no YouTube; seu significado narrativo ainda é debatido na comunidade." },
  { title: "A lenda de Columbina (Dia 2)", desc: "A peça central do lore confirmado: explica por que Pierrot e Harlequin são rivais." },
];

const characterLore = [
  {
    name: "Pierrot",
    role: "Personagem principal (Dia 1)",
    desc: "O palhaço melancólico. Um yandere clássico: possessivo e obsessivo. Sua rivalidade com Harlequin é impulsionada pela lenda de Columbina.",
    points: ["Estreia na cena da cafeteria/rua do Dia 1", "Figura central da rivalidade Pierrot-Harlequin", "O Dia 2 aprofunda sua história nas rotas de tendas"],
    href: "/pt/characters/pierrot",
  },
  {
    name: "Harlequin",
    role: "Personagem principal (Dia 1)",
    desc: "O rival perigoso. Manipulador e obsessivo. Matou Columbina e é a fonte do conflito central da história.",
    points: ["Estreia no Dia 1 como o inimigo de Pierrot", "O final ruim \"Missing\" está associado à sua rota", "A lenda de Columbina revela sua relação com a morte dela"],
    href: "/pt/characters/harlequin",
  },
  {
    name: "The Doctor",
    role: "Personagem do Dia 2",
    desc: "O médico do circo, que aparece no Dia 2. Surge junto a Ticket Taker nas cenas de horror das rotas de tendas.",
    points: ["Aparece nas rotas de tendas do Dia 2", "Um dos três personagens adicionados na atualização do Dia 2", "A comunidade suspeita que ele conhece informações ocultas — sem confirmação"],
    href: "/pt/characters/doctor",
  },
  {
    name: "Jester",
    role: "Personagem do Dia 2",
    desc: "Um personagem narrador que aparece no Dia 2, parte do conteúdo das rotas de tendas.",
    points: ["Estreia no Dia 2 junto a The Doctor e Ticket Taker", "Descrito como um narrador nas rotas de tendas"],
    href: "/pt/characters/jester",
  },
  {
    name: "Ticket Taker",
    role: "Personagem do Dia 1-2",
    desc: "O primeiro personagem a aparecer na cena da cafeteria do Dia 1; seu papel cresce nas rotas de tendas do Dia 2.",
    points: ["O primeiro personagem que o jogador encontra no Dia 1", "Aparece tanto no conteúdo do Dia 1 quanto do Dia 2"],
    href: "/pt/characters/ticket-taker",
  },
];

const verifiedFacts = [
  { fact: `Versão do jogo: ${CURRENT_VERSION}`, source: "itch.io" },
  { fact: "Dia 1 e Dia 2 publicados, Dia 3 planejado", source: "itch.io" },
  { fact: `${CHARACTERS_COUNT} personagens principais: ${MAIN_CHARACTERS.join(", ")}`, source: "VNDB" },
  { fact: "Columbina está morta — assassinada por Harlequin", source: "Gameplays no YouTube" },
  { fact: `${ENDINGS_CONFIRMED} final confirmado: \"Missing\" (final ruim)`, source: "Gameplays no YouTube" },
  { fact: `A desenvolvedora lista ${ENDINGS_PLANNED} finais planejados (ainda não implementados)`, source: "itch.io" },
  { fact: "A lenda de Columbina explica a rivalidade Pierrot-Harlequin", source: "YouTube, wiki" },
  { fact: "A cena dos espelhos existe no Dia 2", source: "YouTube (240K+ visualizações)" },
];

const questions = [
  {
    q: "O que é a lenda de Columbina?",
    a: "Columbina é uma personagem falecida, assassinada por Harlequin. Sua morte explica a rivalidade entre Pierrot e Harlequin, e é a informação de lore confirmada mais importante até hoje.",
    verified: true,
  },
  {
    q: "O circo é um lugar real?",
    a: "O jogo apresenta o circo como um cenário real dentro da história. Se ele tem um significado metafísico mais profundo é apenas especulação não confirmada da comunidade.",
    verified: false,
  },
  {
    q: "Quais são os 4 finais planejados?",
    a: "A desenvolvedora listou 4 finais planejados no itch.io: o final de Pierrot, o final de Harlequin, o final do Protagonist e \"All together\" (o MC com Pierrot e Harlequin juntos). Nenhum está implementado na versão atual.",
    verified: true,
  },
  {
    q: "O Dia 3 revelará mais história?",
    a: "O Dia 3 está planejado, mas não publicado. A desenvolvedora disse que o roteiro está pronto e a programação avança. Detalhes concretos ainda não foram revelados oficialmente.",
    verified: true,
  },
  {
    q: "Os personagens lembram de partidas anteriores?",
    a: "É especulação não confirmada da comunidade. Alguns jogadores relatam mudanças de diálogo após partidas repetidas, mas nenhuma mecânica de memória oculta foi confirmada.",
    verified: false,
  },
  {
    q: "O que significa a cena dos espelhos?",
    a: "A cena dos espelhos do Dia 2 está confirmada como existente. Seu significado narrativo mais profundo ainda é debatido na comunidade.",
    verified: false,
  },
];

const exploreLinks = [
  { label: "Personagens", desc: "Conheça cada membro do circo", href: "/pt/characters" },
  { label: "Finais", desc: "O que se sabe sobre os finais", href: "/pt/endings" },
  { label: "Guias", desc: "Guias do Dia 1 e Dia 2", href: "/pt/walkthroughs" },
  { label: "Download", desc: "Consiga o jogo", href: "/pt/download" },
  { label: "Perguntas frequentes", desc: "FAQ e respostas rápidas", href: "/pt/faq" },
  { label: "Sala dos espelhos", desc: "Análise do lore da sala dos espelhos", href: "/pt/lore/mirror-hall" },
];

const archiveIndex = [
  {
    title: "Personagens",
    items: [
      { name: "Pierrot", href: "/pt/characters/pierrot" },
      { name: "Harlequin", href: "/pt/characters/harlequin" },
      { name: "The Doctor", href: "/pt/characters/doctor" },
      { name: "Jester", href: "/pt/characters/jester" },
      { name: "Ticket Taker", href: "/pt/characters/ticket-taker" },
    ],
  },
  {
    title: "Finais",
    items: [
      { name: "Missing (Confirmado)", href: "/pt/endings" },
      { name: "Visão geral de todos os finais", href: "/pt/endings" },
    ],
  },
  {
    title: "Lore",
    items: [
      { name: "Mito da fundação", href: "/pt/lore" },
      { name: "Sala dos espelhos", href: "/pt/lore/mirror-hall" },
      { name: "Cerimônia das máscaras", href: "/pt/lore" },
      { name: "Primeiro incêndio do circo", href: "/pt/lore" },
      { name: "Saída silenciosa", href: "/pt/lore" },
    ],
  },
  {
    title: "Teorias",
    items: [
      { name: "Pierrot lembra", href: "/pt/theories/pierrot-remembers-routes" },
      { name: "Todas as teorias", href: "/pt/theories" },
    ],
  },
];

const continueExploring = [
  { icon: "🎭", label: "Personagens", desc: "Conheça cada artista do circo", href: "/pt/characters" },
  { icon: "🎮", label: "Guias", desc: "Guias dia a dia para cada rota", href: "/pt/walkthroughs" },
  { icon: "🎪", label: "Finais", desc: "Todos os finais explicados com condições", href: "/pt/endings" },
  { icon: "📖", label: "Arquivo de lore", desc: "Cronologia, símbolos e significados ocultos", href: "/pt/lore" },
  { icon: "🧩", label: "Teorias", desc: "Investigações e teorias da comunidade", href: "/pt/theories" },
  { icon: "⬇️", label: "Baixar", desc: "Obtenha a demo oficial no itch.io", href: "/pt/download" },
  { icon: "✏️", label: "Contribuir", desc: "Envie teorias, correções e descobertas", href: "/pt/contribute" },
  { icon: "🔗", label: "Recursos", desc: "Gráficos incorporáveis, posts e links", href: "/pt/resources" },
  { icon: "📅", label: "Status do Dia 3", desc: "Status oficial, roteiro e cronograma do Dia 3", href: "/pt/day-3" },
];

export default function PtLore() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE ARCHIVE · ARQUIVO DO LORE
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">Enciclopédia do lore</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            O que sabemos sobre a história de The Freak Circus — a novela visual de terror
            psicológico 18+ de Neko Bueno. Você joga como um funcionário de cafeteria arrastado
            para o Circus of Horrors.
          </p>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">2</div>
              <div className="font-label text-xs text-faint-paper uppercase">Dias publicados</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{CHARACTERS_COUNT}</div>
              <div className="font-label text-xs text-faint-paper uppercase">Personagens principais</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">◐</div>
              <div className="font-label text-xs text-faint-paper uppercase">Duração aprox. {PLAYTIME_VALUE}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Estrutura da história: o que se sabe</h2>
        <p className="text-faint-paper text-sm mb-8">
          The Freak Circus não tem uma linha do tempo oficial publicada dentro do jogo. O que
          segue é a estrutura narrativa verificada a partir de fontes da comunidade.
        </p>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.label}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ CONFIRMADO" : "◐ PLANEJADO"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Símbolos e motivos</h2>
        <p className="text-faint-paper text-sm mb-8">
          Elementos visuais e narrativos recorrentes que a comunidade identificou em The Freak
          Circus. Salvo indicação em contrário, as interpretações são especulação.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {symbols.map((s) => (
            <div key={s.name} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{s.name}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    s.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {s.verified ? "✓ CONFIRMADO" : "🧠 TEORIA"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Elementos narrativos centrais</h2>
        <p className="text-faint-paper text-sm mb-8">Elementos narrativos centrais confirmados por fontes da comunidade.</p>
        <div className="space-y-4">
          {storyElements.map((doc, i) => (
            <div key={doc.title} className="border border-dark-border p-5 flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-archive text-base mb-1">{doc.title}</h3>
                <p className="text-faint-paper text-xs leading-relaxed">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Personagens e lore</h2>
        <p className="text-faint-paper text-sm mb-8">
          O papel de cada personagem na história, segundo fontes da comunidade verificadas. As
          fichas completas de personagens estão em{" "}
          <Link href="/pt/characters/" className="text-circus-red hover:opacity-80">
            /pt/characters/
          </Link>
          .
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {characterLore.map((c) => (
            <Link key={c.name} href={c.href} className="border border-dark-border p-6 hover:border-circus-red transition-colors flex flex-col">
              <h3 className="font-archive text-lg mb-1">{c.name}</h3>
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red uppercase mb-3">{c.role}</div>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1 mt-auto">
                {c.points.map((item) => (
                  <li key={item} className="text-faint-paper text-xs flex items-start gap-2 leading-relaxed">
                    <span className="text-circus-red mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <h3 className="font-archive text-lg text-faint-paper mb-1">Columbina</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper uppercase mb-3">Falecida · Passado</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Figura central do passado do circo. Confirmado: foi assassinada por Harlequin antes
              dos eventos do jogo. Sua morte é a origem de toda a rivalidade Pierrot-Harlequin
              e a informação de lore confirmada mais importante.
            </p>
            <p className="text-circus-red text-xs mt-4">✓ CONFIRMADO</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Fatos verificados</h2>
        <p className="text-faint-paper text-sm mb-8">Fatos de The Freak Circus verificados cruzando múltiplas fontes.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {verifiedFacts.map((item) => (
            <div key={item.fact} className="border border-dark-border p-4 flex items-start gap-3">
              <span className="text-circus-red mt-0.5">✓</span>
              <div>
                <span className="text-faint-paper text-sm">{item.fact}</span>
                <div className="font-label text-[0.55rem] tracking-widest text-faint-paper/60 mt-1 uppercase">
                  Fonte: {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Perguntas sobre o lore</h2>
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.q}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ CONFIRMADO" : "🧠 TEORIA"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Explore mais</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <h3 className="font-archive text-base mb-1">{link.label}</h3>
              <p className="text-faint-paper text-xs">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            ÍNDICE COMPLETO
          </p>
          <h2 className="font-archive text-2xl md:text-3xl">Índice do arquivo</h2>
        </div>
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
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Continue explorando</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {continueExploring.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors flex items-start gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <h3 className="font-archive text-base mb-1">{item.label}</h3>
                <p className="text-faint-paper text-xs">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5">
          <p className="text-faint-paper text-xs leading-relaxed mb-4">
            Legenda de evidência:
            {PT_LEGEND.map((l) => (
              <span key={l.label} className="inline-block mr-3">
                {l.icon} {l.label}
              </span>
            ))}
          </p>
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 12 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest mt-4">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← VOLTAR A /PT/
            </Link>
            <Link href="/lore" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
