import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Recursos de Freak Circus | Gráficos para incorporar, guias para compartilhar e links",
  description:
    "Recursos incorporáveis gratuitos para criadores de conteúdo de Freak Circus: gráficos de finais, guias de personagens, tier lists e cartões para redes sociais. Link para o arquivo.",
  keywords: [
    "recursos Freak Circus",
    "embed Freak Circus",
    "gráfico Freak Circus",
    "tier list Freak Circus",
    "infográfico Freak Circus",
    "recursos visual novel",
    "guia incorporável",
  ],
  openGraph: {
    title: "Recursos de Freak Circus — Conteúdo incorporável gratuito",
    description:
      "Recursos incorporáveis gratuitos para criadores de conteúdo: gráficos de finais, guias de personagens e cartões para redes sociais.",
    type: "website",
    url: "https://freak-circus.com/pt/resources",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/pt/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "Recursos de Freak Circus — Conteúdo incorporável gratuito | Freak Circus Hub",
    description:
      "Gráficos de finais, guias de personagens e cartões para redes sociais. Link para o arquivo.",
  },
};

const endingsStatusPt = `O build atual tem ${ENDINGS_CONFIRMED} final confirmado («Missing»). A desenvolvedora listou ${ENDINGS_PLANNED} finais planejados no itch.io, mas nenhum está implementado ainda.`;

const embeddableCharts = [
  {
    title: "Visão geral de todos os finais",
    description: `Informação verificada sobre os finais de The Freak Circus. ${ENDINGS_CONFIRMED} final confirmado (Missing) mais ${ENDINGS_PLANNED} finais planejados listados pela desenvolvedora.`,
    url: "https://freak-circus.com/endings",
    pageHref: "/pt/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Endings Guide\">Freak Circus Endings Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["finais", "guia", "verificado"],
  },
  {
    title: "Mapa de rotas de personagens",
    description: "Mapa interativo de relações entre personagens mostrando todas as rotas, dependências e conexões ocultas.",
    url: "https://freak-circus.com/characters",
    pageHref: "/pt/characters",
    embedCode: `<a href=\"https://freak-circus.com/characters\" title=\"Freak Circus Character Guide\">Freak Circus Characters</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["personagens", "rotas", "mapa"],
  },
  {
    title: "Tier list de dificuldade dos finais",
    description: "Informação de finais com status de verificação. Apenas 'Missing' está confirmado — os finais planejados estão claramente rotulados.",
    url: "https://freak-circus.com/endings",
    pageHref: "/pt/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Ending Guide\">Ending Verification Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["finais", "verificação", "guia"],
  },
  {
    title: "Guia de pontos de salvamento",
    description: "Localizações de salvamento essenciais para todas as rotas com explicações de contadores ocultos.",
    url: "https://freak-circus.com/walkthroughs/save-guide",
    pageHref: "/pt/guides/save-resume",
    embedCode: `<a href=\"https://freak-circus.com/walkthroughs/save-guide\" title=\"Freak Circus Save Guide\">Save Points Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["salvamento", "guia", "essencial"],
  },
];

const socialCards = [
  {
    platform: "Reddit",
    title: "Os finais de The Freak Circus — o que está realmente confirmado vs planejado",
    body: `Venho acompanhando a situação dos finais em The Freak Circus. ${endingsStatusPt}\n\nGuia verificado: https://freak-circus.com/endings\n\nEste é um arquivo mantido por fãs, sem afiliação com a desenvolvedora. Correções são bem-vindas!`,
    subreddit: "r/visualnovels",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus rastreia suas jogadas? Observações da comunidade",
    body: "Alguns jogadores relatam que o diálogo parece mudar após jogadas repetidas em The Freak Circus. Debate-se se é design intencional ou percepção do jogador.\n\nObservações da comunidade: https://freak-circus.com/theories/pierrot-remembers-routes\n\nMais alguém notou isso? O jogo é grátis no itch.io.",
    subreddit: "r/horrorgaming",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus — análise da comunidade sobre o comportamento de Pierrot entre jogadas",
    body: "Venho documentando o diálogo de Pierrot ao longo de várias jogadas. Alguns jogadores relatam mudanças que fazem referência a jogadas anteriores, mas isso não foi verificado de forma independente.\n\nAnálise da comunidade: https://freak-circus.com/theories/pierrot-remembers-routes\n\nO jogo é grátis no itch.io se quiser conferir por si mesmo.",
    subreddit: "r/visualnovels",
  },
  {
    platform: "Tumblr",
    title: "Os finais de The Freak Circus — guia verificado com o que está confirmado e o que está planejado",
    body: `Para quem está curioso sobre os finais de The Freak Circus:\n\n✅ 1 final confirmado ('Missing' — final ruim)\n📋 4 finais planejados listados pela desenvolvedora (ainda não no jogo)\n⚠️ O jogo ainda está em ${CURRENT_VERSION}\n\nGuia verificado: https://freak-circus.com/endings\nGuias de personagens: https://freak-circus.com/characters\n\n#freakcircus #the-freak-circus #visualnovel #horrorgame #indiegame`,
    tags: ["freakcircus", "visualnovel", "horrorgame"],
  },
  {
    platform: "Tumblr",
    title: "Análise do personagem Pierrot — por que ele é o protagonista de horror VN mais complexo",
    body: "Pierrot em The Freak Circus não é apenas um palhaço triste — é um personagem que parece LEMBRAR das suas escolhas entre jogadas. A comunidade documentou mudanças de diálogo que fazem referência a jogadas anteriores.\n\nAnálise completa: https://freak-circus.com/characters/pierrot\n\nA metanarrativa deste jogo é genuinamente perturbadora. É grátis no itch.io.\n\n#freakcircus #pierrot #visualnovel #horrorgame #characteranalysis",
    tags: ["freakcircus", "pierrot", "characteranalysis"],
  },
];

const quickLinks = [
  { label: "Guia de finais", href: "/pt/endings", description: `${ENDINGS_CONFIRMED} confirmados + ${ENDINGS_PLANNED} planejados` },
  { label: "Guias de personagens", href: "/pt/characters", description: "Walkthroughs de rota para cada personagem" },
  { label: "Walkthroughs", href: "/pt/walkthroughs", description: "Guias dia a dia para todas as rotas" },
  { label: "Arquivo de lore", href: "/pt/lore", description: "Cronologia, símbolos e significados ocultos" },
  { label: "Teorias da comunidade", href: "/pt/theories", description: "Investigações e análises de fãs" },
  { label: "Guia de salvamento", href: "/pt/guides/save-resume", description: "Localizações-chave de salvamento e contadores ocultos" },
];

export default function PtResourcesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[40vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">INCORPORAR</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">COMPARTILHAR</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">LINK</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Recursos para linkar e compartilhar
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Conteúdo incorporável gratuito para criadores de conteúdo, editores de wikis e membros da comunidade. Link de volta para o arquivo e ajude jogadores a encontrar as informações de que precisam.
          </p>
        </div>
      </section>

      {/* Gráficos e guias incorporáveis */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Gráficos e guias incorporáveis</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Copie o trecho de HTML para incorporar esses recursos na sua wiki, blog ou post de fórum. Os trechos abaixo têm o texto de âncora em inglês para que os links funcionem em sites de terceiros; só pedimos um link de volta para Freak Circus Hub.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {embeddableCharts.map((chart) => (
              <div key={chart.title} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">{chart.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{chart.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {chart.tags.map((tag) => (
                    <span key={tag} className="font-[JetBrains_Mono] text-xs px-2 py-1 border border-outline/30 text-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-surface border border-outline/20 p-3 mb-4">
                  <code className="text-xs text-on-surface-variant break-all">{chart.embedCode}</code>
                </div>
                <Link href={chart.pageHref} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  VER PÁGINA →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Posts prontos para uso */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Posts prontos para uso</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Posts pré-escritos para Reddit, Tumblr e outras plataformas. Copie, personalize e publique — só adicione sua própria experiência.
          </p>
          <div className="space-y-6">
            {socialCards.map((card) => (
              <div key={card.title} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-[JetBrains_Mono] text-xs px-3 py-1 bg-primary text-surface">{card.platform}</span>
                  {card.subreddit && (
                    <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{card.subreddit}</span>
                  )}
                </div>
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <div className="bg-surface border border-outline/20 p-4 mb-4">
                  <pre className="text-sm text-on-surface-variant whitespace-pre-wrap font-sans">{card.body}</pre>
                </div>
                {card.tags && (
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span key={tag} className="font-[JetBrains_Mono] text-xs text-primary">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diretório de links rápidos */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Diretório de links rápidos</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-surface-container border border-outline/20 p-4 hover:border-primary transition-colors group"
              >
                <div className="font-[JetBrains_Mono] text-xs text-primary mb-1">LINK DIRETO</div>
                <div className="font-[Epilogue] text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </div>
                <div className="text-on-surface-variant text-sm mt-1">{link.description}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mt-2 break-all">
                  freak-circus.com{link.href}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Barra de rodapé */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 13 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/pt/" className="text-primary hover:underline">
              ← VOLTAR /PT/
            </Link>
            <Link href="/resources" className="text-on-surface-variant hover:text-primary">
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
