import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import QuickPeek from "@/components/QuickPeek";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  LAST_VERIFIED_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Onde jogar The Freak Circus — Fonte oficial no itch.io | Freak Circus Hub",
  description:
    "Jogue The Freak Circus através da fonte oficial no itch.io. Build atual, plataforma, estado do conteúdo, notas de segurança e guia de início com cuidado contra spoilers.",
  keywords: [
    "The Freak Circus",
    "jogar online",
    "fonte oficial",
    "itch.io",
    "novel visual de terror",
    "jogo de navegador",
  ],
  openGraph: {
    title: "Onde jogar The Freak Circus — Fonte oficial no itch.io",
    description:
      "Build atual, plataforma, estado do conteúdo, notas de segurança e guia de início para The Freak Circus.",
    type: "website",
    url: "https://freak-circus.com/pt/play-online",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Onde jogar The Freak Circus — Fonte oficial no itch.io",
    description: "Build atual, plataforma, estado do conteúdo e notas de segurança.",
  },
  alternates: {
    canonical: "https://freak-circus.com/pt/play-online",
  },
};

export default function PtPlayOnline() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[60vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Última verificação: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            Jogue The Freak Circus Online
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Experimente a demo oficial diretamente no seu navegador. Sem downloads. Classificação 18+ por terror psicológico e conteúdo narrativo perturbador.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ITCH_IO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
            >
              Jogar a Demo Oficial →
            </a>
            <Link
              href="/pt/download"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Baixar o Jogo
            </Link>
            <Link
              href="/android-installation"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Instalação no Android (EN)
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Sobre o jogo
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            The Freak Circus é uma novel visual de terror psicológico 18+ que esconde mais do que revela. O conteúdo lançado atualmente cobre {RELEASED_DAYS.join(" e ")}; o Dia 3 está planejado. O jogo usa cenas dirigidas por escolhas, e relatos da comunidade sugerem certo comportamento consciente de replays — mas as mecânicas técnicas específicas ainda não foram verificadas.
          </p>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            O build atual é classificado como 18+ por temas maduros, incluindo terror psicológico e conteúdo narrativo perturbador. A estrutura de rotas ainda está sendo documentada; trate afirmações específicas sobre conclusão de rotas como relatos da comunidade, a menos que estejam confirmadas na página de guia correspondente.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Grátis</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Preço</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">{PLAYTIME_VALUE}</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Duração da demo (comunidade)</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Navegador</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Plataforma</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">18+</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Classificação</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Como jogar
          </h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                1. Escolha sua rota
              </h3>
              <p className="text-on-surface-variant text-sm">
                Comece pela rota de Pierrot — é a mais acessível para novos jogadores e introduz as mecânicas centrais, incluindo o sistema de escolhas de diálogo e a dinâmica comfort/confess (conforto/confissão). A demo também inclui acesso parcial à rota de Harlequin.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                2. Faça escolhas de diálogo
              </h3>
              <p className="text-on-surface-variant text-sm">
                O jogo apresenta escolhas de diálogo que afetam os relacionamentos entre personagens e os desfechos das rotas. Algumas opções só aparecem após várias jogadas. O jogo parece registrar o histórico de jogo, mas os detalhes técnicos específicos não foram verificados de forma independente.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                3. Descubra conteúdo oculto
              </h3>
              <p className="text-on-surface-variant text-sm">
                The Freak Circus recompensa jogadas repetidas. Relatos da comunidade sugerem que os personagens podem fazer referência a escolhas anteriores. A demo contém o conteúdo do Dia 1 e do Dia 2, com {ENDINGS_CONFIRMED} final confirmado.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Controles
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Teclado
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Avançar texto</span>
                  <span className="font-[JetBrains_Mono] text-primary">Space / Enter</span>
                </div>
                <div className="flex justify-between">
                  <span>Fazer uma escolha</span>
                  <span className="font-[JetBrains_Mono] text-primary">1 / 2 / 3 / 4</span>
                </div>
                <div className="flex justify-between">
                  <span>Modo automático</span>
                  <span className="font-[JetBrains_Mono] text-primary">A</span>
                </div>
                <div className="flex justify-between">
                  <span>Modo avanço rápido</span>
                  <span className="font-[JetBrains_Mono] text-primary">Ctrl</span>
                </div>
                <div className="flex justify-between">
                  <span>Salvar / Carregar</span>
                  <span className="font-[JetBrains_Mono] text-primary">S / L</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Mouse / Toque
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Avançar texto</span>
                  <span className="font-[JetBrains_Mono] text-primary">Clique / Toque</span>
                </div>
                <div className="flex justify-between">
                  <span>Fazer uma escolha</span>
                  <span className="font-[JetBrains_Mono] text-primary">Clique na opção</span>
                </div>
                <div className="flex justify-between">
                  <span>Abrir menu</span>
                  <span className="font-[JetBrains_Mono] text-primary">Clique direito</span>
                </div>
                <div className="flex justify-between">
                  <span>Rolar o histórico</span>
                  <span className="font-[JetBrains_Mono] text-primary">Roda do mouse</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Duração da demo
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            Jogadores da comunidade relatam cerca de {PLAYTIME_VALUE} para {RELEASED_DAYS.join(" e ")} combinados. O build atual tem {ENDINGS_CONFIRMED} final confirmado (&quot;Missing&quot;). A desenvolvedora listou {ENDINGS_PLANNED} finais planejados, mas eles ainda não foram implementados.
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">CONTEÚDO DA DEMO</div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• Conteúdo do Dia 1 e do Dia 2</li>
              <li>• Rotas de Pierrot e Harlequin</li>
              <li>• {ENDINGS_CONFIRMED} final confirmado (&quot;Missing&quot;)</li>
              <li>• Lenda de Columbina (história de fundo, não jogável)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Jogar ou baixar
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Escolha como quer experimentar a demo. A versão de navegador funciona instantaneamente, enquanto a versão para download permite jogar offline no PC, Mac, Linux e Android. Ambas estão disponíveis apenas pelo canal oficial do itch.io: não existem mirrors de terceiros, e qualquer site que ofereça uma «versão completa» ou um APK de terceiros pode conter builds antigas, modificadas ou malware.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Jogar no navegador
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Sem download. Seu progresso é salvo automaticamente no navegador.
              </p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline"
              >
                Jogar Online →
              </a>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Download
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Obtenha a demo para Windows, macOS ou Linux na página oficial do itch.io.
              </p>
              <Link href="/pt/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Guia de Download →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Android
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Instale o APK no Android. Inclui configuração passo a passo e problemas conhecidos.
              </p>
              <Link href="/android-installation" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Instalar no Android (EN) →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Guias relacionados
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Depois de jogar a demo, explore estes guias para descobrir conteúdo oculto e se preparar para a experiência completa.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Finais
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Todos os finais confirmados com condições de desbloqueio. A demo contém prévias de finais que se desbloqueiam por completo na versão final.
              </p>
              <Link href="/pt/endings" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Ver Finais →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Personagens
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Conheça os 5 personagens principais: Pierrot, Harlequin, The Doctor, Jester e Ticket Taker. Columbina é um personagem falecido na história de fundo.
              </p>
              <Link href="/pt/characters" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Explorar Personagens →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Walkthroughs
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Guias de rota passo a passo para cada personagem. Guias de alinhamento perfeito, localizações de gatilhos ocultos e mapeamento de escolhas.
              </p>
              <Link href="/pt/walkthroughs" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Ver Walkthroughs →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Pronto para entrar no circo?
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            A demo é gratuita e funciona diretamente no seu navegador. Não é necessária conta. Seu progresso é salvo automaticamente. Jogue apenas pelo canal oficial do itch.io.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Jogar a Demo Oficial →
          </a>
        </div>
      </section>

      <section className="bg-surface py-10 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 bg-surface-container p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 13 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/pt/" className="text-primary hover:opacity-80">
              ← VOLTAR AO INÍCIO EM PORTUGUÊS /PT/
            </Link>
            <Link href="/play-online" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <QuickPeek theme="surface" />

      <ContinueExploring lang="pt" />
      <Footer />
    </main>
  );
}
