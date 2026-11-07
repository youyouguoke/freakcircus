import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  CHARACTERS_COUNT,
  CHARACTER_PROFILES,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Personagens de The Freak Circus — Pierrot, Harlequin, O Doutor e mais | Português",
  description:
    "Os 5 personagens principais de The Freak Circus: Pierrot, Harlequin, O Doutor, Jester e Ticket Taker, mais Columbina. O que é confirmado por fontes oficiais, separado das teorias da comunidade.",
  keywords: [
    "The Freak Circus personagens",
    "Pierrot The Freak Circus",
    "Harlequin The Freak Circus",
    "The Doctor The Freak Circus",
    "Jester The Freak Circus",
    "Ticket Taker",
    "alturas dos personagens Freak Circus",
    "aniversários personagens Freak Circus",
    "nomes personagens Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/characters" },
};

const characters = [
  {
    name: "Pierrot",
    archetype: "Yandere silencioso",
    status: "✓ Confirmado",
    desc: "Quieto, observador e profundamente possessivo. Raramente diz mais do que o necessário, mas sua presença é impossível de ignorar. Altura: 198 cm. Olhos dourados.",
    enHref: "/pt/characters/pierrot",
  },
  {
    name: "Harlequin",
    archetype: "Rival sedutor",
    status: "✓ Confirmado",
    desc: "Um rival carismático que transforma cada interação em um teste perigoso. Olhos verde venenoso. Ligado ao final «Missing» do Dia 1.",
    enHref: "/pt/characters/harlequin",
  },
  {
    name: "O Doutor",
    archetype: "Médico do circo",
    status: "✓ Confirmado",
    desc: "Aparece na cena do final «Missing» (Dia 1) e em rotas da tenda médica no Dia 2. Seu papel completo ainda está em desenvolvimento.",
    enHref: "/pt/characters/doctor",
  },
  {
    name: "Jester",
    archetype: "Bob",
    status: "✓ Confirmado",
    desc: "Um dos cinco personagens principais. Aparece junto com O Doutor e Ticket Taker na cena do «Missing». Detalhes de sua rota: ainda não confirmados.",
    enHref: "/pt/characters/jester",
  },
  {
    name: "Ticket Taker",
    archetype: "Bilheteiro",
    status: "✓ Confirmado",
    desc: "O quinto personagem principal. Sua rota exclusiva é uma das menos documentadas pela comunidade — boa parte do que circula é especulação.",
    enHref: "/pt/characters/ticket-taker",
  },
];

const relationships = [
  {
    pair: "Pierrot ↔ Harlequin",
    tag: "✓ Confirmado",
    desc: "A rivalidade central do jogo. A lenda de Columbina revelada no Dia 2 explica por que são rivais — Harlequin matou Columbina, e esse é o conflito que move a história.",
  },
  {
    pair: "Pierrot ↔ Columbina",
    tag: "✓ Confirmado",
    desc: "A morte de Columbina afeta Pierrot profundamente. A natureza do relacionamento dos dois antes da morte dela ainda não está totalmente verificada.",
  },
  {
    pair: "Harlequin ↔ Columbina",
    tag: "✓ Confirmado",
    desc: "Harlequin matou Columbina. É o ponto de enredo confirmado mais significativo do jogo.",
  },
  {
    pair: "O Doutor ↔ Ticket Taker",
    tag: "△ Não verificado",
    desc: "Ambos aparecem nas rotas de tenda do Dia 2. Se existe uma conexão mais profunda entre eles é especulação da comunidade, sem verificação.",
  },
  {
    pair: "Jester ↔ Todos os personagens",
    tag: "△ Não verificado",
    desc: "Jester aparece nas rotas de tenda do Dia 2 junto com outros personagens. Seus relacionamentos específicos ainda são pouco documentados.",
  },
];

const communityInterest = [
  { char: "Pierrot", interest: "O mais discutido — central na lenda de Columbina e na rivalidade Pierrot–Harlequin." },
  { char: "Harlequin", interest: "Segundo mais discutido — lar do final ruim confirmado «Missing»." },
  { char: "Columbina", interest: "Alto interesse apesar de falecida — sua lenda conduz a história." },
  { char: "O Doutor", interest: "Interesse moderado — as cenas de horror do Dia 2 geram discussão." },
  { char: "Jester", interest: "Interesse crescente — papel de narrador no Dia 2, menos documentado que os demais." },
  { char: "Ticket Taker", interest: "Interesse moderado — primeiro personagem encontrado; o significado do bilhete rosa é debatido." },
];

const routes = [
  {
    name: "Pierrot",
    status: "Rota confirmada",
    desc: "O palhaço melancólico. Apresentado no Dia 1, sua história se aprofunda no Dia 2 pelas rotas de tenda e pela lenda de Columbina.",
    href: "/pt/characters/pierrot",
  },
  {
    name: "Harlequin",
    status: "Rota confirmada",
    desc: "O rival sedutor. Tem o final ruim confirmado «Missing» e ramificações de diálogo agressivas e cômicas.",
    href: "/pt/characters/harlequin",
  },
  {
    name: "O Doutor",
    status: "Personagem do Dia 2",
    desc: "O médico do circo, apresentado no Dia 2. Aparece nas cenas de terror da tenda junto com Ticket Taker.",
    href: "/pt/characters/doctor",
  },
  {
    name: "Jester",
    status: "Personagem do Dia 2",
    desc: "Personagem narrador apresentado no Dia 2. Faz parte do conteúdo das rotas de tenda.",
    href: "/pt/characters/jester",
  },
];

const endingsByChar = [
  {
    name: "Pierrot",
    tag: "◐ Reportado",
    desc: `O desenvolvedor planejou ${ENDINGS_PLANNED} finais, mas nenhum está implementado na versão atual. As condições específicas são desconhecidas.`,
  },
  {
    name: "Harlequin",
    tag: "✓ Confirmado",
    desc: "O final ruim «Missing» é confirmado. O desenvolvedor também anunciou um final planejado do Harlequin — ainda não implementado, sem detalhes.",
  },
  {
    name: "O Doutor",
    tag: "△ Não verificado",
    desc: "Sem finais confirmados; não está entre os 4 finais planejados anunciados pelo desenvolvedor.",
  },
  {
    name: "Jester",
    tag: "△ Não verificado",
    desc: "Nenhum final confirmado. O Dia 3 pode adicionar conteúdo específico de Jester.",
  },
];

const theories = [
  {
    char: "Pierrot",
    theory: "Alguns jogadores relatam mudanças de diálogo após múltiplas jogadas, sugerindo «consciência de replay» — mas nenhuma mecânica escondida foi verificada.",
  },
  {
    char: "Harlequin",
    theory: "Membros da comunidade descrevem um sistema de escolhas «agressivo vs. cômico». Se isso leva a finais diferentes, não está verificado.",
  },
  {
    char: "O Doutor",
    theory: "Há quem especule que O Doutor tem consciência meta do jogo. Baseia-se no papel de observador dele no Dia 2, mas nenhum diálogo específico foi verificado.",
  },
  {
    char: "Columbina",
    theory: "Sua morte é confirmada. Se sua história tem camadas extras (por exemplo, ela observando de além) é especulação não verificada.",
  },
];

const searchedQuestions = [
  {
    q: "Quantos personagens tem The Freak Circus?",
    a: `${CHARACTERS_COUNT} personagens principais: ${MAIN_CHARACTERS.join(", ")}. Columbina é uma personagem falecida mencionada na lore.`,
  },
  {
    q: "Pierrot é malvado?",
    a: "Pierrot é descrito como um personagem yandere — obsessivo e possessivo. Se ele é «malvado» depende da interpretação. Seu comportamento é impulsionado pela lenda de Columbina.",
  },
  {
    q: "Harlequin é homem ou mulher?",
    a: "Harlequin é homem. Confirmado pela VNDB.",
  },
  {
    q: "O que aconteceu com Columbina?",
    a: "Columbina foi morta por Harlequin. Confirmado por múltiplas fontes e é o evento central que impulsiona a rivalidade Pierrot–Harlequin.",
  },
  {
    q: "O Doutor tem rota?",
    a: "O Doutor aparece nas rotas de tenda do Dia 2. Se ele tem uma rota jogável dedicada com finais específicos não está verificado.",
  },
  {
    q: "Vai ter mais personagens no Dia 3?",
    a: "O Dia 3 está planejado, mas não lançado. Se vai adicionar novos personagens é desconhecido.",
  },
];

const faqs = [
  {
    q: "Quem são os personagens principais?",
    a: "Pierrot e Harlequin são os dois personagens principais apresentados no Dia 1. O Doutor, Jester e Ticket Taker foram adicionados na atualização do Dia 2. Columbina é uma personagem falecida (não jogável).",
  },
  {
    q: "Columbina é jogável?",
    a: "Não. Columbina é uma personagem falecida, morta por Harlequin. Sua história é contada através da lenda de Columbina no Dia 2.",
  },
  {
    q: "Quantos finais cada personagem tem?",
    a: `Apenas «Missing» (associado a Harlequin) foi confirmado por nome. O jogo tem ${ENDINGS_CONFIRMED} final confirmado na versão atual, e o desenvolvedor listou ${ENDINGS_PLANNED} finais planejados que ainda não estão implementados. Qual personagem está associado a cada final planejado não está verificado.`,
  },
  {
    q: "Com qual personagem devo começar?",
    a: "Pierrot e Harlequin estão disponíveis desde o Dia 1. A comunidade não tem consenso sobre por qual começar — ambas as rotas foram desenhadas como pontos de entrada.",
  },
  {
    q: "O Dia 3 vai adicionar novos personagens?",
    a: "O Dia 3 está planejado, mas não lançado. Se vai adicionar novos personagens ou expandir os existentes é desconhecido.",
  },
];

const PT_FACTS_NOT_DISCLOSED = "Não divulgado oficialmente";

const ptRoles: Record<string, string> = {
  pierrot: "O Palhaço",
  harlequin: "O Rival",
  jester: "O Trapaceiro",
  doctor: "O Médico do Circo",
  "ticket-taker": "O Bilheteiro",
  columbina: "Artista Falecida",
};

const ptFactColumns = [
  { key: "height", label: "Altura" },
  { key: "eyes", label: "Olhos" },
  { key: "gender", label: "Gênero" },
  { key: "archetype", label: "Arquétipo" },
  { key: "birthday", label: "Aniversário" },
] as const;

const recommendations = [
  {
    from: "Pierrot",
    text: "Se você gosta de Pierrot, leia:",
    links: [
      { name: "Guia de Harlequin", href: "/pt/characters/harlequin" },
      { name: "Guia de O Doutor", href: "/pt/characters/doctor" },
    ],
  },
  {
    from: "Harlequin",
    text: "Se você gosta de Harlequin, leia:",
    links: [
      { name: "Guia de Pierrot", href: "/pt/characters/pierrot" },
      { name: "Guia de O Doutor", href: "/pt/characters/doctor" },
    ],
  },
  {
    from: "O Doutor",
    text: "Se você gosta de O Doutor, leia:",
    links: [
      { name: "Guia de Pierrot", href: "/pt/characters/pierrot" },
      { name: "Guia de Harlequin", href: "/pt/characters/harlequin" },
    ],
  },
];

export default function PtCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5 PERSONAGENS PRINCIPAIS + COLUMBINA
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">PERSONAGENS</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            O jogo tem cinco personagens principais. Cada um já tem guia completo em português (com matriz de evidência) —{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              ou consulte o arquivo completo em inglês
            </Link>.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((c) => (
            <div key={c.name} className="border border-dark-border p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-archive text-xl">{c.name}</h2>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 shrink-0">
                  {c.archetype}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.desc}</p>
              <p className="text-faint-paper text-xs mt-4">{c.status}</p>
              <Link
                href={c.enHref}
                className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
              >
                GUIA COMPLETO →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">Columbina</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                Falecida
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              Personagem-chave do passado do circo. Confirmado que foi assassinada por Harlequin antes dos eventos do
              jogo. Não é uma personagem principal jogável — faz parte da história.
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ Confirmado</p>
            <Link
              href="/pt/characters/columbina"
              className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
            >
              GUIA COMPLETO →
            </Link>
          </div>
        </div>

        {/* ═══ TABELA DE FATOS DOS PERSONAGENS (registro de fatos) ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            FATOS CONFIRMADOS VS NÃO DIVULGADOS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-4">ALTURAS, OLHOS &amp; ANIVERSÁRIOS — O QUE ESTÁ REALMENTE CONFIRMADO</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-3xl leading-relaxed">
            Wikis de fãs circulam aniversários, idades e medidas inventados para esses personagens. Esta
            tabela lista apenas o que tem base oficial ou em múltiplas fontes — todo o resto está marcado
            como <em>não divulgado oficialmente</em>, em vez de ser preenchido com palpites. Os fatos vêm do{" "}
            <Link href="/contribute" className="text-circus-red hover:opacity-80">
              registro de fatos
            </Link>{" "}
            usado em todo o site.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-dark-border">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="p-3 text-left font-label text-xs text-faint-paper uppercase">Personagem</th>
                  {ptFactColumns.map((c) => (
                    <th key={c.key} className="p-3 text-left font-label text-xs text-faint-paper uppercase">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHARACTER_PROFILES.map((ch) => (
                  <tr key={ch.id} className="border-b border-dark-border">
                    <td className="p-3">
                      <Link href={`/pt/characters/${ch.id}`} className="text-paper font-bold hover:text-circus-red transition-colors">
                        {ch.name}
                      </Link>
                      <span className="block text-faint-paper text-xs">{ptRoles[ch.id] ?? ch.role}</span>
                    </td>
                    {ptFactColumns.map((c) => (
                      <td key={c.key} className="p-3 text-xs">
                        {c.key === "birthday" ? (
                          <span className="text-faint-paper">{PT_FACTS_NOT_DISCLOSED}</span>
                        ) : ch[c.key] ? (
                          <span className="text-paper">
                            {ch[c.key] as string}{" "}
                            <span className="text-green-500" title="Confirmado por fonte oficial ou verificação multi-fonte">✓</span>
                          </span>
                        ) : (
                          <span className="text-faint-paper">{PT_FACTS_NOT_DISCLOSED}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-faint-paper text-xs mt-4">
            Nenhum aniversário de personagem foi divulgado oficialmente pela desenvolvedora. Se você encontrar
            uma fonte oficial, envie pela{" "}
            <Link href="/pt/contribute" className="text-circus-red hover:opacity-80">
              página de contribuição
            </Link>
            .
          </p>
        </section>

        {/* ═══ RELAÇÕES ENTRE PERSONAGENS ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            BASEADO EM FONTES VERIFICADAS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">RELAÇÕES ENTRE PERSONAGENS</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((r) => (
              <div key={r.pair} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-archive text-sm">{r.pair}</h3>
                  <span
                    className={`font-label text-[0.55rem] tracking-widest ${
                      r.tag.includes("Confirmado") ? "text-circus-red" : "text-faint-paper"
                    }`}
                  >
                    {r.tag}
                  </span>
                </div>
                <p className="text-faint-paper text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ INTERESSE DA COMUNIDADE ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            SEGUNDO DISCUSSÕES DA COMUNIDADE E VIEWS DO YOUTUBE
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">INTERESSE DA COMUNIDADE</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {communityInterest.map((item) => (
              <div key={item.char} className="border border-dark-border p-4 flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 mt-0.5">
                  {item.char}
                </span>
                <span className="text-faint-paper text-xs leading-relaxed">{item.interest}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ROTAS DE PERSONAGENS ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ROTAS CONFIRMADAS E PERSONAGENS DO DIA 2
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">ROTAS DE PERSONAGENS</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {routes.map((r) => (
              <div key={r.name} className="border border-dark-border p-6 flex flex-col">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 mb-3 self-start">
                  {r.status}
                </span>
                <h3 className="font-archive text-xl mb-2">{r.name}</h3>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{r.desc}</p>
                <Link href={r.href} className="font-label text-[0.6rem] tracking-widest text-circus-red mt-4 hover:opacity-80">
                  VER PERSONAGEM →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ FINAIS DE PERSONAGENS ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            O QUE SABEMOS SOBRE OS FINAIS ASSOCIADOS A CADA PERSONAGEM
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">FINAIS DE PERSONAGENS</h2>
          <div className="border border-dark-border p-6 space-y-4">
            {endingsByChar.map((e) => (
              <div key={e.name} className="flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 w-24 mt-0.5">
                  {e.name}
                </span>
                <span className="text-faint-paper text-sm leading-relaxed">{e.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ TEORIAS DA COMUNIDADE ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            NENHUMA CONFIRMADA PELA DESENVOLVEDORA
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">TEORIAS DA COMUNIDADE</h2>
          <div className="space-y-4">
            {theories.map((t) => (
              <div key={t.char} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-label text-[0.6rem] tracking-widest text-circus-red">{t.char}</span>
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper">🧠 TEORIA</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.theory}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ EXPLORE MAIS PERSONAGENS ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            CONEXÕES QUE TALVEZ VOCÊ NÃO VIU
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">EXPLORE MAIS PERSONAGENS</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.from} className="border border-dark-border p-6">
                <p className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
                  SE VOCÊ GOSTA DE {rec.from.toUpperCase()}, LEIA:
                </p>
                <div className="flex flex-wrap gap-3">
                  {rec.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ PERGUNTAS MAIS BUSCADAS ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            RESPOSTAS DIRETAS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">PERGUNTAS MAIS BUSCADAS</h2>
          <div className="space-y-4">
            {searchedQuestions.map((item) => (
              <div key={item.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{item.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ FAQ DE PERSONAGENS ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            PERGUNTAS FREQUENTES
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">FAQ DE PERSONAGENS</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{faq.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← INÍCIO (PT)
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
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
