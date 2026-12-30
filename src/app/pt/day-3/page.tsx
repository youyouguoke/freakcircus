import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Dia 3 — Rastreador de Lançamento: sem data anunciada (verificado) | Português",
  description:
    "Rastreador verificado do Dia 3 de The Freak Circus: nenhuma data de lançamento oficial anunciada, nenhum build público. Verificado contra fontes oficiais — atualizações confirmadas, desmentidos de rumores e onde acompanhar as novidades oficiais.",
  keywords: [
    "The Freak Circus Dia 3 data de lançamento",
    "Freak Circus v0.3",
    "Dia 3 lançamento",
    "Freak Circus atualização",
    "Dia 3 confirmado",
    "Freak Circus desenvolvimento",
    "Dia 3 status",
  ],
  openGraph: {
    title: "The Freak Circus Dia 3 — Rastreador de Lançamento: sem data anunciada (verificado)",
    description:
      "Rastreador verificado do Dia 3 de The Freak Circus: nenhuma data oficial anunciada, nenhum build público. Atualizações confirmadas, desmentidos de rumores e fontes oficiais.",
    type: "article",
    url: "https://freak-circus.com/pt/day-3",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Dia 3 — Rastreador de Lançamento: sem data anunciada (verificado)",
    description:
      "Rastreador verificado do Dia 3 de The Freak Circus: nenhuma data oficial anunciada, nenhum build público. Atualizações confirmadas, desmentidos e fontes oficiais.",
  },
  alternates: {
    canonical: "https://freak-circus.com/pt/day-3",
  },
};

const LAST_VERIFIED = "2026-12-30";

/* 验证状态徽标：全站统一口径（与 src/lib/site-facts 的分类一致） */
const badge = {
  confirmed: "bg-primary/15 text-primary border-primary/40",
  unknown: "bg-surface-container text-on-surface-variant border-outline/30",
  unverified: "bg-blood/10 text-blood border-blood/40",
  theory: "bg-tertiary/10 text-tertiary border-tertiary/40",
} as const;

type BadgeKind = keyof typeof badge;

function StatusBadge({ kind, children }: { kind: BadgeKind; children: React.ReactNode }) {
  return (
    <span className={`font-[JetBrains_Mono] text-[11px] px-2 py-0.5 border whitespace-nowrap ${badge[kind]}`}>
      {children}
    </span>
  );
}

const faqData = [
  {
    q: "Qual é a data de lançamento do Dia 3 de Freak Circus?",
    a: "Nenhuma data de lançamento oficial foi anunciada. A desenvolvedora não forneceu uma data específica, janela de beta nem build jogável do Dia 3.",
  },
  {
    q: "O Dia 3 está confirmado?",
    a: "O Dia 3 está em desenvolvimento ativo — confirmado pelo roadmap público e pelas atualizações semanais do blog da desenvolvedora. Porém, «em desenvolvimento» não é o mesmo que «lançado» ou «data anunciada».",
  },
  {
    q: "O Dia 3 está em beta?",
    a: "Um beta fechado está em andamento: a desenvolvedora confirmou em 29 de outubro de 2026 que os primeiros testes beta já começaram, e a atualização semanal de 30 de outubro descreve a correção de partes do beta. Não há inscrição pública, janela nem build de beta público.",
  },
  {
    q: "Posso jogar o Dia 3 agora?",
    a: `Não. Não existe build público, beta ou acesso antecipado do Dia 3. A versão pública atual é ${CURRENT_VERSION}. Qualquer site que ofereça download do Dia 3, APK ou build vazado é não verificado e potencialmente inseguro.`,
  },
  {
    q: "Meus saves vão valer para o Dia 3?",
    a: "A desenvolvedora não confirmou detalhes de compatibilidade de saves. Pelas práticas comuns de visual novels, os saves podem valer, mas isso não é garantido.",
  },
  {
    q: "O que o Dia 3 vai incluir?",
    a: "Nenhuma lista oficial de conteúdo foi publicada. A especulação da comunidade inclui novos finais, rotas de personagens ampliadas e a história do Ticket Taker — mas nada disso está confirmado.",
  },
  {
    q: "Os vídeos de Dia 3 no YouTube são reais?",
    a: "Não. Até a última verificação, não existe nenhum build público do Dia 3. Vídeos no YouTube que alegam mostrar conteúdo, vazamentos ou cenas desbloqueadas do Dia 3 usam conteúdo fabricado, modificado ou especulativo.",
  },
  {
    q: "O que eu faço enquanto espero o Dia 3?",
    a: `Jogue o build atual, ${CURRENT_VERSION}. O build atual tem 1 final confirmado (Missing). A desenvolvedora planejou ${ENDINGS_PLANNED} finais adicionais, mas nenhum foi implementado ainda. Leia o arquivo de lore e salve antes de cada escolha importante.`,
  },
];

/* 发布状态表：条目/状态/依据 */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "Data de lançamento do Dia 3", kind: "unknown", status: "Não anunciada", note: "Nenhuma data foi dada pela desenvolvedora em nenhum momento" },
  { item: "Build público jogável", kind: "unknown", status: "Nenhum", note: `O itch.io ainda serve ${CURRENT_VERSION} (${RELEASED_DAYS_LABEL})` },
  { item: "Anúncio oficial de lançamento", kind: "unknown", status: "Não feito", note: "Nenhum post de lançamento nos canais oficiais" },
  { item: "Progresso do desenvolvimento", kind: "confirmed", status: "Testes beta do Dia 3 em andamento (desde outubro de 2026)", note: "Post da desenvolvedora de 29-10-2026 + atualização semanal de 27-11-2026 (imagens, diálogos e som de uma rota funcionando juntos; um final adicional concluído) + atualização de programação de 11-12-2026 (programação apenas perto da metade) + atualização de progresso geral de 19-12-2026 (atualização \"de fato na metade\" — tudo funcionando, faltam só algumas artes; dois finais ruins incluídos)" },
  { item: "Beta público", kind: "unknown", status: "Indisponível", note: "Apenas beta fechado; sem inscrição ou janela anunciada" },
  { item: "Disponibilidade do «Capítulo 3»", kind: "unknown", status: "Não confirmada", note: "«Capítulo 3» é o nome que a comunidade dá à mesma atualização do Dia 3" },
];

const officiallyConfirmed = [
  "A atualização está em desenvolvimento ativo pela criadora única (post de esclarecimento de cânone, 05-10-2026).",
  "O roteiro da atualização está pronto; programação e arte são o trabalho restante (roadmap + atualizações semanais desde meados de 2026).",
  "Um beta fechado está em andamento: os primeiros testes beta começaram antes de 29-10-2026; a semana de 30-10-2026 foi dedicada a corrigir partes do beta para garantir funcionamento e apresentação (posts oficiais, 29-10-2026 / 30-10-2026).",
  "O beta do Dia 3 cobre cerca de 30–40% do que a atualização vai incluir — estimativa da própria desenvolvedora, não um cronograma (atualização semanal, 16-10-2026).",
  "A desenvolvedora quer lançar a atualização ainda este ano, mas explicitamente não pode prometer uma data (AMA oficial, 28-08-2026).",
  `O build público atual é ${CURRENT_VERSION}, com um final confirmado (Missing); ${ENDINGS_PLANNED} finais adicionais estão planejados, mas não implementados (planejamento oficial na FAQ + verificação in-game).`,
  "Apenas blogs oficiais e redes sociais oficiais contam como confirmação de cânone; blogs pessoais de moderadores não contam (declaração da desenvolvedora, 05-10-2026).",
];

/* 辟谣观察：针对说法给证据，不点名任何网站 */
const misinformationWatch = [
  {
    claim: "«Download completo do Dia 3» ou arquivos APK do Dia 3",
    evidence: `Não existe nenhum build público do Dia 3; a única distribuição legítima é a página oficial no itch.io, que ainda serve ${CURRENT_VERSION} (verificado em ${LAST_VERIFIED}). Cópias não autorizadas costumam vir acompanhadas de adware.`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "FALSO / INSEGURO",
  },
  {
    claim: "Gameplay vazado do Dia 3 ou vídeos de cenas desbloqueadas",
    evidence: "Sem nenhum build público ou vazado disponível, gravações apresentadas como Dia 3 não podem vir do jogo real. Conteúdo fabricado, modificado ou especulativo é comum nesse nicho.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "NÃO É GAMEPLAY REAL",
  },
  {
    claim: "Datas específicas de lançamento do Dia 3 circulando nas redes sociais",
    evidence: "A desenvolvedora declarou que não há data definida e que não pode prometer nada (AMA oficial, 28-08-2026). Qualquer data específica não publicada por canais oficiais não veio da desenvolvedora.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "NÃO OFICIAL",
  },
  {
    claim: "Guias detalhados de mecânicas, atributos e finais do Dia 3",
    evidence: "O beta fechado cobre apenas ~30–40% da atualização (estimativa da desenvolvedora, 16-10-2026) e os diálogos ainda estão sendo finalizados (30-10-2026). Guias completos de mecânicas antes do lançamento são especulação, não verificação.",
    verdict: "theory" as BadgeKind,
    verdictLabel: "ESPECULAÇÃO",
  },
  {
    claim: "«O Dia 3 foi cancelado / abandonado»",
    evidence: "Contradito pelas atualizações semanais de desenvolvimento até 19-12-2026 e pelo beta fechado em andamento (posts oficiais).",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "CONTRADITADO",
  },
];

const officialSources = [
  {
    name: "Página oficial no itch.io",
    url: "https://garula.itch.io/the-freak-circus",
    note: "Build público atual, arquivos e o único download legítimo.",
  },
  {
    name: "Devlog oficial no itch.io",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "Posts de lançamento e anúncios de versão, direto da desenvolvedora.",
  },
  {
    name: "Blog oficial da TFC",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "Atualizações semanais de desenvolvimento do Dia 3 e declarações da desenvolvedora, publicadas no Tumblr oficial da criadora (@freakcircusofhorrors).",
  },
  {
    name: "Redes sociais da desenvolvedora",
    url: null,
    note: "Roadmap no Tumblr da criadora e contas oficiais no X. Segundo a desenvolvedora (05-10-2026), estes são os canais de confirmação de cânone.",
  },
];

const changeLog = [
  {
    date: "2026-12-30",
    change: "Fontes verificadas: adicionada a nota de 23-12-2026 \"Quick note about Lolja!\" (a Lolja verifica pedidos internacionais um a um por e-mail; promoção 2+1 com pôster até 07-01-2027), o post de festas de 25-12-2026 (desejos da equipe — sem informações de desenvolvimento), o post do Patreon do criador de 26-12-2026 (\"Sorry guys\": atualização semanal adiada para quarta-feira, 30 de dezembro, prometendo \"muita coisa para mostrar\") e o post de 29-12-2026 \"Last call before the curtain falls~\" (a campanha oficial de deskmats com EpicDesk e SnowDay Media termina em 31-12-2026). Sitemap do Patreon também verificado: a atividade mais recente é o extra \"Echoes of the past - Doctor\" de 24-12-2026 e a votação \"Echoes of the Past - vote\" de 29-12-2026 — sem post de desenvolvimento. A página oficial no itch.io segue com v0.2 (quatro arquivos); devlog inalterado; último post do Bluesky do criador em 16-12-2026. Status inalterado: sem data de lançamento, sem build público.",
    source: "Blog oficial da TFC (23-12-2026, 25-12-2026, 29-12-2026), Patreon do criador (26-12-2026), sitemap do Patreon, página e devlog oficiais do itch.io",
    reason: "Verificação semanal programada dos canais oficiais.",
  },
  {
    date: "2026-12-23",
    change: "Fontes verificadas: adicionada a atualização semanal do blog oficial de 19-12-2026 (\"More update - Day 3\": a atualização está \"de fato na metade\" no geral — está tudo funcionando, restam apenas algumas artes; dois finais ruins, novas transições e efeitos de texto; pelo menos 2.314 linhas de código e mais de 30 imagens novas; AMA suspensa até resolver a loja), o extra \"Echoes of the past\" do Harlequin de 18-12-2026 (vencedor da votação Patreon), \"Official translators results #2\" de 21-12-2026 (bengali, coreano, espanhol e turco — 17 idiomas com tradutor oficial; inscrições abertas) e o post \"Prorrogação!\" de 21-12-2026 (promoção Lolja prorrogada até 07-01-2027). A página oficial no itch.io segue com v0.2 (quatro arquivos); devlog inalterado; último post do Bluesky do criador em 16-12-2026. Status inalterado: sem data de lançamento, sem build público.",
    source: "Blog oficial da TFC (18-12-2026, 19-12-2026, 21-12-2026 ×2), Bluesky do criador (16-12-2026), página e devlog oficiais do itch.io",
    reason: "Verificação semanal programada dos canais oficiais.",
  },
  {
    date: "2026-12-16",
    change: "Fontes verificadas: adicionadas a atualização semanal do blog oficial de 2026-11-27 (imagens, diálogos e som de uma rota finalmente funcionando em sincronia; um final adicional na história já 100% concluído; trabalho passando para outra rota; introdução ao estilo do Dia 2 e entrada de nome funcionando), a postagem de 2026-12-04 (cadência quinzenal confirmada, loja em testes, Harlequin venceu a enquete do Patreon para o próximo \"Echoes of the Past\", sorteios EpicDesk/SnowDay em preparação) e a breve atualização de 2026-12-11 (programação se aproximando da metade do jogo em termos de programação apenas; diálogos programados antes da arte, por isso a maior parte são telas pretas com falas), além do sorteio de 2026-12-13 no Bluesky do criador com EpicDesk/SnowDay (6 vencedores, participação gratuita, encerra em 20 de dezembro no horário de Brasília). O itch.io oficial continua servindo os quatro arquivos da v0.2; devlog inalterado. Status inalterado: sem data de lançamento, sem build público.",
    source: "Blog oficial TFC (2026-11-27, 2026-12-04, 2026-12-11), Bluesky do criador (2026-12-13), página e devlog oficiais do itch.io",
    reason: "Verificação semanal agendada dos canais oficiais.",
  },
  {
    date: "2026-11-25",
    change: "Fontes verificadas: adicionados o aviso rápido do blog oficial de 2026-11-20 (progresso significativo na atualização; integração de pagamento da loja de merch com problemas e em testes; atualização detalhada com imagens prometida para a semana seguinte) e o retorno do Bluesky do criador em 2026-11-24 (desk mats oficiais de The Freak Circus anunciados em colaboração com EpicDesk e SnowDay Media — dois designs, disponíveis até 31 de dezembro, 20% de desconto na compra dos dois; posts regulares às sextas retomados). Status inalterado: sem data de lançamento, sem build público.",
    source: "Blog oficial da TFC (aviso rápido 2026-11-20), Bluesky do criador (2026-11-24)",
    reason: "Verificação semanal programada contra os canais oficiais.",
  },
  {
    date: "2026-11-18",
    change: "Fontes verificadas: adicionadas entradas de cronograma do blog oficial — 2026-11-13 (aviso de atraso por queda de energia/conexão) e 2026-11-17 (extra \"Echoes of the Past\" da votação de personagens no Patreon, preenchendo o atraso; semanal de progresso ainda pendente). Status inalterado: sem data de lançamento, sem build público.",
    source: "Blog oficial da TFC (aviso de 2026-11-13, postagem de 2026-11-17)",
    reason: "Verificação semanal programada contra os canais oficiais.",
  },
  {
    date: "2026-11-05",
    change: "Página reestruturada como Rastreador de Lançamento: cabeçalho de status de verificação, tabela de status, atualizações verificadas em ordem cronológica reversa, observatório de desinformação e este registro de alterações.",
    source: "Editorial (este site)",
    reason: "Tornar o status de verificação e o histórico de atualizações explícitos; nenhum fato oficial novo desde a última verificação de fontes.",
  },
  {
    date: "2026-11-04",
    change: "Fontes verificadas; status inalterado: sem data de lançamento, sem build público. Adicionada a declaração de beta fechado de 29-10-2026 e a atualização semanal de 30-10-2026.",
    source: "Blog oficial da TFC (post de 29-10-2026, atualização semanal de 30-10-2026)",
    reason: "Verificação semanal programada contra os canais oficiais.",
  },
  {
    date: "2026-11-07",
    change: "Fontes verificadas contra os canais oficiais; 4 entradas verificadas adicionadas à linha do tempo (2026-11-06, 2026-10-30, 2026-10-23, 2026-10-16, todas do Weekly Update do blog oficial da TFC); progresso do desenvolvimento atualizado: testes beta do Dia 3 em andamento (desde outubro de 2026).",
    source: "Blog oficial da TFC (Weekly Update, verificado via RSS do blog oficial)",
    reason: "Verificação semanal programada contra os canais oficiais.",
  },
];

const timelineEvents = [
  {
    date: "Início de 2025",
    signal: "A página oficial no itch.io indica que a história continua por mais um dia dentro do jogo, ainda em desenvolvimento",
    source: "Página oficial no itch.io",
    status: "Oficial — confirma a direção do desenvolvimento",
  },
  {
    date: "Meio de 2025",
    signal: "A discussão na comunidade cresce; jogadores começam a perguntar sobre o Dia 3 nos comentários do itch.io e em redes sociais",
    source: "Comentários do itch.io, Reddit, Tumblr",
    status: "Observação da comunidade — não é um sinal de lançamento",
  },
  {
    date: "Fim de 2025",
    signal: "Notas ligadas à criadora mencionam progresso no roteiro da nova atualização",
    source: "Tumblr da criadora",
    status: "Sinal de progresso — não é um build público nem uma data",
  },
  {
    date: "Início de 2026",
    signal: "A criadora confirma que o roteiro da nova atualização está pronto; correções de código e limpeza de bugs menores estão em andamento",
    source: "Tumblr da criadora / relato da comunidade",
    status: "Sinal de progresso — mais forte que silêncio, mas não é uma data de lançamento",
  },
  {
    date: "Meio de 2026",
    signal: "Vídeos e Shorts no YouTube usam títulos de vazamento do Dia 3 ou cenas desbloqueadas",
    source: "YouTube",
    status: "Conteúdo comunitário não verificado — não prova um build jogável",
  },
  {
    date: "2026-07-08",
    signal: `Página oficial no itch.io, devlog e Tumblr da criadora verificados. O itch.io ainda mostra os arquivos públicos de ${CURRENT_VERSION}; o item mais recente do devlog é uma atualização de idioma chinês, não um aviso de lançamento do Dia 3`,
    source: "itch.io oficial + devlog + Tumblr da criadora",
    status: "Nenhum build público oficial do Dia 3 confirmado",
  },
  {
    date: "2026-07-10",
    signal: "O blog oficial da TFC informa que o desenvolvimento da próxima atualização começou após a limpeza de código; a primeira atualização semanal de desenvolvimento do Dia 3 está disponível no Patreon",
    source: "Blog oficial da TFC",
    status: "Progresso de desenvolvimento confirmado — não é um anúncio de build jogável",
  },
  {
    date: "2026-07-17",
    signal: "Atualização semanal pública: o trabalho ainda está perto do início do roteiro do Dia 3, com vários sprites novos adicionados, dois fundos atualizados e uma longa cena na cafeteria em andamento",
    source: "Blog oficial da TFC",
    status: "Detalhe público de desenvolvimento confirmado — não é um anúncio de build jogável",
  },
  {
    date: "2026-07-24",
    signal: "Atualização semanal: boa parte da cena da cafeteria já foi programada; ainda faltam alguns sprites simples, placeholders temporários podem ser usados, e esses sprites podem ser concluídos depois dos testes beta",
    source: "Blog oficial da TFC",
    status: "Progresso de programação confirmado — não é beta público nem data de lançamento",
  },
  {
    date: "Verificado em 2026-08-03",
    signal: "A lista de marcos do roadmap da criadora marca escrita do roteiro, revisão do roteiro e correções de código/bugs antigos como concluídos; «começar a programar a atualização» é o próximo marco desmarcado",
    source: "Roadmap no Tumblr da criadora",
    status: "Lista de marcos confirmada — apenas progresso, não lançamento nem data",
  },
  {
    date: "2026-08-07",
    signal: "Atualização semanal: mais uma pequena seção adicionada; builds de teste rudimentares usados para verificar se as cenas com ramificações funcionam; o mapa de caminhos ramificados (embaçado) está crescendo — escolhas podem mudar cenas e às vezes o próprio diálogo; existem várias variações da cena da cafeteria",
    source: "Blog oficial da TFC",
    status: "Progresso de programação confirmado — não é um anúncio de build jogável",
  },
  {
    date: "2026-08-14",
    signal: "Atualização semanal: bom progresso na programação de diálogos; o próximo passo é identificar novos assets — pelo menos duas novas ilustrações além de mudanças de fundo; uma cena favorita foi anunciada com promessa de screenshots",
    source: "Blog oficial da TFC",
    status: "Progresso de programação confirmado — não é um anúncio de build jogável",
  },
  {
    date: "2026-08-22",
    signal: "Atualização semanal: todos os diálogos da cafeteria ajustados e cenas polidas para o ritmo; ramificações de escolha quebradas reconstruídas para funcionar sem afetar outras escolhas; a desenvolvedora observa que ainda não chegou «na parte mais interessante da cafeteria»",
    source: "Blog oficial da TFC",
    status: "Progresso de polimento/reestruturação confirmado — não é um anúncio de build jogável",
  },
  {
    date: "2026-08-28",
    signal: "Post de AMA: a desenvolvedora diz que o teste beta da atualização está levando bastante tempo; quer lançar a atualização ainda este ano, mas explicitamente não pode prometer nada",
    source: "Blog oficial da TFC (AMA 2, Parte 24)",
    status: "Declaração oficial de janela de lançamento — aspiracional, não é data nem garantia",
  },
  {
    date: "2026-08-29",
    signal: "Atualização semanal: a desenvolvedora trabalhou exclusivamente na loja e no jogo, com bom progresso na parte inicial; tradução e configuração pesada de diálogos; novos sprites definidos para Harlequin, Pierrot e Jester, com screenshots compartilhados",
    source: "Blog oficial da TFC",
    status: "Progresso de arte/programação confirmado — não é um anúncio de build jogável",
  },
  {
    date: "2026-09-04",
    signal: "Aviso no blog: sem AMA nem atualização semanal naquela semana (anúncio da equipe do blog, não um marco de desenvolvimento)",
    source: "Aviso no blog oficial da TFC",
    status: "Apenas nota de ritmo — sem sinal em nenhuma direção",
  },
  {
    date: "2026-09-12",
    signal: "Atualização semanal: de volta após alguns dias de folga; bom progresso em programação, ajustes e correções; trabalhando em uma seção complicada com muitas escolhas e ramificações, então os testes podem demorar mais; chegou a uma das partes favoritas da desenvolvedora (screenshot prometido para a semana seguinte); fundos e sprites corrigidos; correções do sprite do Doctor planejadas quando as cenas dele forem alcançadas",
    source: "Blog oficial da TFC",
    status: "Progresso de programação confirmado — não é um anúncio de build jogável",
  },
  {
    date: "2026-09-18",
    signal: "Atualização semanal: uma das rotas já está quase completamente funcional; bugs visuais e erros de diálogo corrigidos; pelo menos 3 ou 4 novos esboços placeholder iniciados, com variações para algumas cenas; a desenvolvedora explica por que bugs únicos (ex.: um sprite de chefe que se recusa a aparecer) podem levar dias para corrigir",
    source: "Blog oficial da TFC",
    status: "Progresso de programação/arte confirmado — não é um anúncio de build jogável ou data de lançamento",
  },
  {
    date: "2026-09-25",
    signal: "Atualização semanal: as escolhas da cena da cafeteria precisavam de mais polimento, então a programação avançou para a próxima cena; mais esboços e novos fundos planejados, com fundos possivelmente feitos por uma colaboradora enquanto a desenvolvedora cuida de sprites e programação; a desenvolvedora diz estar quase na metade do conteúdo planejado para o beta (estimativa autodeclarada, não cronograma); semana atrasada por mais um upload ilegal no Google Play — a desenvolvedora planeja um lançamento móvel oficial pago no Google Play e avisará quando estiver no ar",
    source: "Blog oficial da TFC",
    status: "Progresso confirmado + declaração de escopo do beta — a estimativa de metade não é beta nem data de lançamento",
  },
  {
    date: "2026-10-03",
    signal: "Nota da desenvolvedora no lugar da atualização semanal: a semana foi pulada por excesso de trabalho; a programação segue com bom progresso apesar da nova arte necessária para as novas cenas; nova conta oficial no X para Japão e Coreia (@FreakCircusJPKR) anunciada; possível parceria para fãs brasileiros mencionada como incerta; novo quadrinho oficial lançado (a desenvolvedora o descreve como triste)",
    source: "Blog oficial da TFC («Just a Hi!»)",
    status: "Nota de ritmo + declaração de progresso — não é um anúncio de build jogável ou data de lançamento",
  },
  {
    date: "2026-10-05",
    signal: "Declaração da desenvolvedora: confirma que ainda é a criadora e desenvolvedora única do TFC; esclarece os limites do cânone — apenas blogs oficiais e redes sociais oficiais contam como confirmação de cânone, blogs pessoais de moderadores não são oficiais; afirma que os membros do circo se tratam como família, não são parentes por sangue, e não há casais entre personagens que não envolvam o MC; fornece e-mail de suporte (support@garulastudio.com)",
    source: "Blog oficial da TFC («Neko here»)",
    status: "Declaração oficial de esclarecimento de cânone — confirma desenvolvimento ativo por criadora única, não é um sinal de lançamento",
  },
  {
    date: "2026-10-09",
    signal: "Atualização semanal: a desenvolvedora passou a semana em programação e na loja, sem arte nova para mostrar (placeholders em uso); explica o fluxo de programação rascunho-primeiro (cenas programadas como esboços, arte e polimento vêm depois das decisões de cena); decidiu adicionar uma cena nova bem curta que menciona brevemente Columbina; vai desenhar Columbina em breve para que as cenas de flashback tenham silhuetas bem definidas sem revelar muitos detalhes ainda; também preparando algo para a comunidade de fãs brasileira",
    source: "Blog oficial da TFC («Weekly Quick Update - Day3»)",
    status: "Progresso de programação/conteúdo confirmado — não é um anúncio de build jogável ou data de lançamento",
  },
  {
    date: "2026-10-16",
    signal: "Atualização semanal (mais curta): a desenvolvedora tirou alguns dias de folga por saúde após um período estressante; uma parte do beta do Dia 3 está pronta — falta apenas outro caminho de escolha e ativar a opção de entrada do nome do jogador antes de estar pronta para testes; o beta cobre cerca de 30-40% do que a atualização vai incluir; falsificações do boneco de Pierrot sinalizadas, a loja oficial continua sendo a Gimme Swag",
    source: "Blog oficial da TFC («Weekly Update! - Day3»)",
    status: "Declaração de progresso do beta confirmada — uma parte do beta quase pronta para testadores, não é beta público nem data de lançamento",
  },
  {
    date: "2026-10-23",
    signal: "Atualização semanal: o bug de entrada do nome do jogador ainda sem solução, contornado por enquanto pulando essa parte; a maior parte do que entrará no beta já está pronta e funcionando; faltam apenas mais alguns ajustes, e as variáveis de escolhas anteriores dos Dias 2 e 3 serão adicionadas depois; a desenvolvedora ressalta que preparar o beta (fazer as escolhas funcionarem antes de tudo estar pronto) é uma das partes mais demoradas; interações de fundo adicionadas para atmosfera",
    source: "Blog oficial da TFC («Weekly Update! - Day3»)",
    status: "Declaração de progresso do beta confirmada — a maior parte do conteúdo do beta funcionando, não é beta público nem data de lançamento",
  },
  {
    date: "2026-10-29",
    signal: "Post comunitário da desenvolvedora («Hellu!»): os primeiros testes beta já estão em andamento, e ela diz que em breve poderá avançar para o resto do jogo — descrito como mais um grande passo rumo à atualização; o post também inclui uma declaração de conduta comunitária contra bullying",
    source: "Blog oficial da TFC (post da criadora)",
    status: "Declaração de beta fechado confirmada — testes beta em andamento não são beta público nem data de lançamento",
  },
  {
    date: "2026-10-30",
    signal: "Atualização semanal: semana dedicada a corrigir diferentes partes do beta para que tudo funcione corretamente e seja apresentado com clareza; alguns placeholders serão mantidos para trabalho futuro, mas com a base do beta pronta a desenvolvedora espera que o trabalho restante avance muito mais rápido; parte dos diálogos dos personagens ainda não está totalmente finalizada e pode mudar",
    source: "Blog oficial da TFC («Weekly Update! - Day3»)",
    status: "Declaração de polimento do beta confirmada — beta fechado em andamento, não é beta público nem data de lançamento",
  },
  {
    date: "2026-11-06",
    signal: "Desenvolvedora: os testes beta do Dia 3 começaram; problemas encontrados nas primeiras builds beta estão sendo corrigidos; uma nova cena de Columbina foi adicionada; a animação de transição da nova cena contém um forte efeito de tremor (será reduzido).",
    source: "Blog oficial da TFC (Weekly Update)",
    status: "Verificado",
  },
  {
    date: "2026-11-13",
    signal: "Aviso no blog (equipe de moderação): a desenvolvedora está com problemas de conexão (queda de energia), então as publicações da semana — incluindo a atualização semanal — estão atrasadas",
    source: "Blog oficial da TFC (aviso)",
    status: "Apenas nota de cronograma — sem sinal de desenvolvimento",
  },
  {
    date: "2026-11-17",
    signal: "O blog oficial publicou um extra de memória de personagem (\"Echoes of the Past\", da série de votação de personagens no Patreon) para preencher o atraso causado pela queda de energia; a publicação informa que os posts atrasados devem sair no dia seguinte; a atualização semanal de progresso de novembro ainda está pendente",
    source: "Blog oficial da TFC",
    status: "Conteúdo extra + nota de cronograma — não é uma semanal de progresso nem sinal de lançamento",
  },
  {
    date: "2026-11-20",
    signal: "Atualização rápida no blog oficial: o progresso na atualização tem sido significativo; a integração de pagamentos da loja de merch está com problemas e em testes; uma mensagem para a fandom brasileira foi anunciada; outro extra \"Echoes of the Past\" estava previsto para o fim de semana; uma atualização detalhada com imagens foi prometida \"para a próxima semana\"",
    source: "Blog oficial da TFC (\"Quick Update!\")",
    status: "Aviso breve de cronograma/progresso — semanal detalhada ainda pendente; não é sinal de lançamento",
  },
  {
    date: "2026-11-24",
    signal: "O Bluesky do criador voltou a postar após ~5 meses (3 posts): desk mats oficiais de The Freak Circus anunciados em colaboração com EpicDesk e SnowDay Media — dois designs, disponíveis até 31 de dezembro, 20% de desconto na compra dos dois; a primeira amostra física foi recebida; o criador afirmou que voltará a postar toda sexta-feira",
    source: "Bluesky do criador (@nekoblackcat)",
    status: "Notícia de merch oficial + retorno às redes — sem sinal de lançamento do Dia 3",
  },
  {
    date: "2026-11-27",
    signal: "Atualização semanal (espelhada no Bluesky em 2026-11-28 UTC): pressa para terminar uma das rotas nesta semana; imagens, diálogos e som finalmente funcionando juntos; roteiro expandido com um final adicional já 100% concluído; trabalho passando para outra rota; introdução ao estilo do Dia 2 e opção de inserir nome funcionando; promessa de mostrar em breve o mapa de rotas atualizado",
    source: "Blog oficial TFC (\"Weekly Update 💚\")",
    status: "Progresso de rota/final confirmado — um final concluído não é conclusão da atualização inteira, build público ou data de lançamento",
  },
  {
    date: "2026-12-04",
    signal: "Postagem no blog oficial (\"Hello again everyone!\"): atualizações saem a cada duas semanas, com mais novidades prometidas para a semana seguinte; loja de merch já em fase de testes com problemas sendo resolvidos; Harlequin venceu a enquete do Patreon para o próximo \"Echoes of the Past\"; sorteios EpicDesk/SnowDay em preparação",
    source: "Blog oficial TFC",
    status: "Nota de cadência + comunidade/merch — sem sinal de lançamento do Dia 3",
  },
  {
    date: "2026-12-11",
    signal: "Pequena atualização (\"Small update\"): contratempos e semana mais ocupada que o habitual; sem imagens novas porque o diálogo é programado antes da arte (a maior parte são telas pretas com falas por enquanto); mais coisas para mostrar na próxima semana; \"muito perto da metade do jogo em termos de programação\"; algo prometido para o domingo",
    source: "Blog oficial TFC (\"Small update\")",
    status: "Progresso de programação confirmado — a estimativa da metade cobre apenas programação, não conclusão geral, build público ou data de lançamento",
  },
  {
    date: "2026-12-13",
    signal: "Bluesky do criador (3 posts): sorteio EpicDesk × SnowDay Media anunciado — seis vencedores escolhem um deskmat/playmat oficial (\"Welcome to the Show\" ou \"Double Trouble\"); participação gratuita via Gleam, encerra em 20 de dezembro às 23h59 no horário de Brasília (cumpre a promessa de domingo do post de 11-12)",
    source: "Bluesky do criador (@nekoblackcat)",
    status: "Atividade oficial de merch/comunidade — sem progresso do Dia 3 nem sinal de lançamento",
  },
  {
    date: "2026-12-18",
    signal: "Blog oficial publicou o extra escolhido na votação do Patreon \"Echoes of the past - Harlequin\" (o vencedor anunciado em 2026-12-05), dando continuidade à série de passados dos personagens que não afeta a história principal",
    source: "Blog oficial da TFC",
    status: "Conteúdo extra — sem progresso do Dia 3 nem sinal de lançamento",
  },
  {
    date: "2026-12-19",
    signal: "Atualização semanal (\"More update - Day 3\"): a desenvolvedora diz que a atualização está \"de fato na metade\" no geral — está tudo funcionando e restam apenas algumas artes; a atualização agora tem dois finais ruins, novas transições e novos efeitos de texto; já tem pelo menos 2.314 linhas de código e mais de 30 imagens novas; cada rota e escolha tem suas próprias consequências; a AMA segue suspensa até os problemas da loja serem resolvidos (primeira afirmação de \"metade geral\" — a de 11-12 cobria só a programação)",
    source: "Blog oficial da TFC (\"More update - Day 3\")",
    status: "Progresso geral confirmado — estar na metade não é conclusão total, build público ou data de lançamento",
  },
  {
    date: "2026-12-21",
    signal: "Blog oficial anunciou \"Official translators results #2\": novos tradutores oficiais de bengali, coreano, espanhol e turco, elevando a cobertura para 17 idiomas com tradutor oficial; inscrições para os demais idiomas seguem abertas (ampliação do time de tradução, provável base para o Dia 3 multilíngue — não é sinal de data)",
    source: "Blog oficial da TFC (mod yucu)",
    status: "Notícia oficial de equipe/comunidade — sem progresso do Dia 3 nem sinal de lançamento",
  },
  {
    date: "2026-12-21",
    signal: "Post do blog oficial (\"Prorrogação!\"): a promoção oficial da Lolja (compre 2 camisetas e ganhe 1 + pôster) prorrogada até 7 de janeiro de 2027 (operação de merch)",
    source: "Blog oficial da TFC",
    status: "Notícia oficial de merch — sem progresso do Dia 3 nem sinal de lançamento",
  },
  {
    date: "2026-12-23",
    signal: "Nota do blog oficial (\"Quick note about Lolja!\"): a Lolja está verificando individualmente por e-mail todos os pedidos internacionais (nome, endereço, documentos) antes do envio; a promoção de 2 camisetas pagando e 1 grátis (código GANHECAMISETA) com pôster continua até 7 de janeiro de 2027 (logística de merch)",
    source: "Blog oficial da TFC",
    status: "Notícia oficial de merch — sem progresso do Dia 3 ou sinal de lançamento",
  },
  {
    date: "2026-12-25",
    signal: "Post de festas do blog oficial (\"As the year draws to a close…\"): desejos de boas festas da equipe e agradecimento à comunidade; sem informações de desenvolvimento ou lançamento (post da equipe, mod darth)",
    source: "Blog oficial da TFC (mod darth)",
    status: "Post de festas/comunidade — sem sinal de desenvolvimento ou lançamento",
  },
  {
    date: "2026-12-26",
    signal: "Post do Patreon do criador (\"Sorry guys\"): a atualização semanal foi adiada — o criador estava sobrecarregado e não conseguiu prepará-la no dia, passando para quarta-feira, 30 de dezembro, prometendo \"muita coisa para mostrar\" (adiamento do post, não um atraso da atualização do jogo em si)",
    source: "Patreon do criador (Neko Bueno)",
    status: "Nota de cadência — atualização semanal adiada para 30-12; não é sinal de lançamento ou de atraso",
  },
  {
    date: "2026-12-29",
    signal: "Post do blog oficial (\"Last call before the curtain falls~\"): lembrete final de que a campanha oficial de deskmats/playmats com a EpicDesk e a SnowDay Media (designs \"Welcome to the Show\" / \"Double Trouble\") termina em 31 de dezembro de 2026 — depois disso os designs não voltarão (prazo de merch)",
    source: "Blog oficial da TFC",
    status: "Notícia oficial de merch — sem progresso do Dia 3 ou sinal de lançamento",
  },
];

export default function PtDay3ReleaseTrackerPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + Verification Status */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">VERIFICAÇÃO DE STATUS</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">MANTIDO POR FÃS</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">VERIFICAÇÃO PRIMEIRO</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Rastreador de Lançamento do Dia 3
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            O Dia 3 de Freak Circus saiu? Existe data de lançamento? Qual é a novidade verificada mais recente? Três respostas, uma página — fatos confirmados separados da especulação da comunidade.
          </p>

          {/* Verification Status Card */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">STATUS DE VERIFICAÇÃO</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                Última verificação: {LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              Sem data oficialmente anunciada.
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              Sem data de lançamento, sem beta público, sem build jogável do Dia 3. A versão pública atual continua sendo {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}). Um beta fechado está em andamento.
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              Acompanhamos os anúncios oficiais e separamos informações confirmadas da especulação da comunidade. A data acima só muda quando concluímos uma verificação real das fontes oficiais — nunca para simular frescor.
            </p>
          </div>
        </div>
      </section>

      {/* Subscribe for Day 3 Notification */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* Release Status */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Status de Lançamento</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Cada linha responde a uma pergunta específica. Tudo que não tem respaldo em fonte oficial é marcado como <StatusBadge kind="unknown">NÃO ANUNCIADO</StatusBadge> ou <StatusBadge kind="theory">ESPECULAÇÃO</StatusBadge> — não preenchemos lacunas com palpites.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Item</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Status</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Base</th>
                </tr>
              </thead>
              <tbody>
                {releaseStatusRows.map((row) => (
                  <tr key={row.item} className="border-b border-outline/10">
                    <td className="p-4 text-foreground font-bold">{row.item}</td>
                    <td className="p-4">
                      <StatusBadge kind={row.kind}>{row.status}</StatusBadge>
                    </td>
                    <td className="p-4 text-on-surface-variant text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What to Do While Waiting */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Sem data ainda? Escolha o que fazer agora</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            A maioria dos visitantes vem atrás de uma resposta: o Dia 3 ainda não foi confirmado como jogável. Pare de caçar páginas de rumor — escolha a ação que combina com o seu objetivo.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/pt/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">JOGUE AGORA</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Jogue o build atual</h3>
              <p className="text-on-surface-variant text-sm">Jogue o build oficial {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}) pela rota oficial. Evite APKs, espelhos e downloads republicados.</p>
            </Link>
            <Link href="/pt/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">COMPLETE</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Desbloqueie todos os finais</h3>
              <p className="text-on-surface-variant text-sm">1 final confirmado (Missing). A desenvolvedora planejou {ENDINGS_PLANNED} finais adicionais, mas nenhum foi implementado ainda. Salve antes de cada escolha importante para se preparar para as próximas atualizações.</p>
            </Link>
            <Link href="/pt/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">PREPARE-SE</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Configure seus saves</h3>
              <p className="text-on-surface-variant text-sm">Crie saves separados para cada rota. Membros da comunidade especulam sobre um contador oculto que rastreia o histórico do jogador, mas isso é não verificado.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* What Is Officially Confirmed */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">O que está oficialmente confirmado?</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Apenas declarações rastreáveis até uma fonte oficial. Cada item cita a sua base.
          </p>
          <ul className="space-y-3">
            {officiallyConfirmed.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 bg-surface-container border border-outline/20 p-4">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-on-surface text-sm leading-relaxed">{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Latest Verified Updates（倒序） */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Últimas Atualizações Verificadas</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Em ordem cronológica reversa — mais recentes primeiro. Cada entrada registra a data, o sinal, a fonte e o peso que merece.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[...timelineEvents].reverse().map((event, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {event.date}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">{event.signal}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-on-surface-variant text-xs">Fonte: {event.source}</span>
                  <span className="text-on-surface-variant text-xs">Status: {event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Misinformation Watch */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Observatório de Desinformação</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Alegações comuns em circulação, checadas contra evidências verificáveis. Nós tratamos de alegações, não de outros sites.
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">EVIDÊNCIA</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where to Check Official News */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Onde acompanhar as novidades oficiais</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Estes são os únicos canais cujas declarações tratamos como confirmadas. Se uma alegação não pode ser rastreada até aqui, ela continua não verificada.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {officialSources.map((s) => (
              <div key={s.name} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-foreground font-bold mb-2">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {s.name} ↗
                    </a>
                  ) : (
                    s.name
                  )}
                </h3>
                <p className="text-on-surface-variant text-sm">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Change Log */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Registro de Alterações</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            O que mudou nesta página, quando e por quê. A data de «última verificação» no topo só avança quando uma verificação real de fontes é registrada aqui.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Data</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Alteração</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Fonte</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Motivo</th>
                </tr>
              </thead>
              <tbody>
                {[...changeLog].reverse().map((row, i) => (
                  <tr key={i} className="border-b border-outline/10 align-top">
                    <td className="p-3 font-[JetBrains_Mono] text-xs text-primary whitespace-nowrap">{row.date}</td>
                    <td className="p-3 text-on-surface text-xs">{row.change}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.source}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <details key={i} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">expand_more</span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">Guias Relacionados</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/pt/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Walkthrough do Dia 2 →</Link>
            <Link href="/pt/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Todos os finais →</Link>
            <Link href="/pt/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Personagens →</Link>
            <Link href="/pt/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
          </div>
        </div>
      </section>

      {/* Footer note bar */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Verificado em 7 de novembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← INÍCIO (PT)
            </Link>
            <Link
              href="/day-3-release-date"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="pt" />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                mainEntity: faqData.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />

    </main>
  );
}
