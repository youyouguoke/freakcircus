import { Metadata } from "next";
import Link from "next/link";
import { CURRENT_VERSION, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contribua com o Freak Circus Hub | Teorias, guias e correções da comunidade",
  description:
    "Ajude a expandir o arquivo de The Freak Circus. Envie teorias, corrija guias, compartilhe descobertas ocultas ou contribua com walkthroughs. A comunidade mantém o circo vivo.",
  keywords: [
    "The Freak Circus contribuir",
    "comunidade The Freak Circus",
    "enviar teoria",
    "teorias de fãs",
    "wiki The Freak Circus",
    "correções The Freak Circus",
    "guia da comunidade",
  ],
  openGraph: {
    title: "Contribua com o Freak Circus Hub",
    description:
      "Envie teorias, corrija guias, compartilhe descobertas ocultas. A comunidade mantém o circo vivo.",
    type: "website",
    url: "https://freak-circus.com/pt/contribute",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/pt/contribute",
  },
};

const contributionTypes = [
  {
    icon: "🧩",
    title: "Envie uma teoria",
    description:
      "Tem uma teoria sobre o lore do circo, as conexões entre personagens ou significados ocultos? Publicamos teorias de fãs bem pesquisadas com crédito completo.",
    examples: [
      "A conexão de Columbina com o Primeiro Incêndio do Circo",
      "A teoria sobre a verdadeira identidade de The Doctor",
      "Por que Pierrot lembra entre os ciclos",
    ],
    link: "/pt/theories",
  },
  {
    icon: "📝",
    title: "Corrija um guia",
    description:
      "Encontrou um erro em nossos walkthroughs, condições de finais ou análises de personagens? Ajude-nos a manter o arquivo preciso.",
    examples: [
      "Escolha de diálogo incorreta na lista",
      "Condição de desbloqueio de um final atualizada",
      "Gatilho oculto faltando",
    ],
    link: "/pt/walkthroughs",
  },
  {
    icon: "🔍",
    title: "Compartilhe uma descoberta",
    description:
      "Encontrou algo oculto nos arquivos do jogo, um segredo novo ou uma interação não documentada? Nós verificamos e adicionamos com crédito.",
    examples: [
      "Novo diálogo oculto na versão atual",
      "Sprite não utilizado encontrado nos arquivos do jogo",
      "Nova condição de final descoberta",
    ],
    link: "/pt/lore",
  },
  {
    icon: "📖",
    title: "Escreva um walkthrough",
    description:
      "Conhece em detalhe uma rota específica? Contribua com um walkthrough dia a dia para rotas de personagens que ainda não cobrimos.",
    examples: [
      "Documentação da lenda de Columbina",
      "Guia dos arquivos ocultos de The Doctor",
      "Especulação sobre a rota de Ticket Taker",
    ],
    link: "/pt/walkthroughs",
  },
];

const communityStats = [
  { label: "Teorias da comunidade", value: "25+" },
  { label: "Variações de finais", value: "14" },
  { label: "Rotas de personagens", value: "8+" },
  { label: "Segredos ocultos", value: "40+" },
];

export default function PtContributePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ENVIAR</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">VERIFICAR</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">CRÉDITO</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            O circo precisa de você
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            O Freak Circus Hub é mantido pela comunidade. Cada teoria, correção e descoberta vem de jogadores como você. Envie suas descobertas e receba crédito no arquivo.
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {communityStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[Creepster] text-2xl text-primary">{stat.value}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Types */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Como contribuir</h2>
          <p className="text-on-surface-variant text-sm mb-10 max-w-2xl">
            Escolha o seu tipo de contribuição. Todas as propostas são revisadas e recebem crédito.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contributionTypes.map((type) => (
              <div key={type.title} className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <div>
                    <h3 className="font-[Epilogue] text-xl font-bold text-foreground">{type.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{type.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">EXEMPLOS</div>
                  <ul className="space-y-1">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-on-surface-variant text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">›</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={type.link} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  VER PÁGINAS RELACIONADAS →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Guidelines */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Diretrizes de envio</h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Evidência necessária</h3>
              <p className="text-on-surface-variant text-sm">
                Todas as propostas devem incluir evidências: capturas de tela, dados de arquivos do jogo, marcações de tempo de vídeo ou passos reproduzíveis. Afirmações não verificadas são marcadas como &quot;Sob investigação&quot;, com crédito completo a quem as descobriu.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Crédito e atribuição</h3>
              <p className="text-on-surface-variant text-sm">
                Os contribuidores recebem crédito com nome (ou apelido) na página correspondente. Descobertas importantes são destacadas na nossa seção de Descobertas da Comunidade. Você mantém a propriedade total das suas descobertas.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Sem spoilers sem aviso</h3>
              <p className="text-on-surface-variant text-sm">
                Todos os detalhes de finais, condições secretas e revelações da trama devem vir com aviso de spoiler. Protegemos quem joga pela primeira vez enquanto documentamos tudo para os completistas.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Versão do jogo</h3>
              <p className="text-on-surface-variant text-sm">
                Indique sempre a versão do jogo ao relatar descobertas. O conteúdo pode mudar entre atualizações. Versão atual conhecida: {CURRENT_VERSION} (verificada pela última vez em {LAST_VERIFIED_LABEL}).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Pronto para enviar?</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">
            Envie sua descoberta, teoria ou correção para a nossa equipe. Revisamos cada proposta em até 48 horas.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@freak-circus.com?subject=Community Submission: [Your Topic]"
              className="px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors border-2 border-primary shadow-[4px_4px_0px_#000]"
            >
              Envie sua proposta por e-mail
            </a>
            <Link
              href="/pt/faq"
              className="px-8 py-4 border border-outline/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-[JetBrains_Mono] text-sm uppercase"
            >
              Ler FAQ
            </Link>
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Participe da comunidade</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Reddit</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Participe das discussões em r/visualnovels e r/horrorgaming. Compartilhe suas teorias e descobertas com a comunidade.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">r/visualnovels · r/horrorgaming</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tumblr</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Siga #freakcircus e #the-freak-circus para fan art, teorias e conteúdo da comunidade.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">#freakcircus · #visualnovel</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">YouTube</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Assista a gameplays, vídeos de teorias e compilações de finais. Crie os seus próprios e linke de volta para o arquivo.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">Let&apos;s Plays · Vídeos de teorias</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {PT_FOOTER_NOTE} Revisado em 13 de outubro de 2026.
            </p>
            <div className="flex gap-5 font-[JetBrains_Mono] text-xs tracking-widest">
              <Link href="/pt/" className="text-primary hover:underline">
                ← VOLTAR A /PT/
              </Link>
              <Link href="/contribute" className="text-on-surface-variant hover:text-primary">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="pt" />
      <Footer />
    </main>
  );
}
