import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  CURRENT_VERSION,
  RELEASED_DAYS_LABEL,
  PLAYTIME_VALUE,
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "Central de walkthroughs de The Freak Circus — Guias por dia, rotas e finais | Português",
  description:
    "Guias de The Freak Circus por Neko Bueno em português: walkthroughs do Dia 1 e do Dia 2, informações de rotas de personagens, detalhes confirmados do final \"Missing\" e dicas da comunidade.",
  keywords: [
    "The Freak Circus walkthrough",
    "The Freak Circus guia",
    "guia do Dia 1",
    "guia do Dia 2",
    "guia de rotas",
    "guia de finais",
  ],
  alternates: {
    canonical: "https://freak-circus.com/pt/walkthroughs",
  },
  openGraph: {
    title:
      "Central de walkthroughs de The Freak Circus — Guias por dia, rotas e finais",
    description:
      "Guias de The Freak Circus — walkthroughs do Dia 1 e do Dia 2, informações de rotas de personagens e detalhes confirmados dos finais.",
    type: "website",
    url: "https://freak-circus.com/pt/walkthroughs",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Central de walkthroughs de The Freak Circus — Guias por dia, rotas e finais",
    description:
      "Guias de The Freak Circus — walkthroughs do Dia 1 e do Dia 2, informações de rotas de personagens e detalhes confirmados dos finais.",
  },
};

export default function PtWalkthroughsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero-walkthroughs.webp" alt="" className="w-full h-full object-cover opacity-40" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-surface/30 to-surface" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-6">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
              Central de Walkthroughs
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Central de Walkthroughs de The Freak Circus
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            Guias da comunidade para The Freak Circus — uma novela visual de
            terror psicológico 18+ de Neko Bueno. Versão atual{" "}
            {CURRENT_VERSION} — {RELEASED_DAYS_LABEL} disponíveis. Dia 3
            planejado.
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Versão
              </span>
              <span className="font-display text-primary">{CURRENT_VERSION}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Dias publicados
              </span>
              <span className="font-display text-primary">{RELEASED_DAYS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Duração estimada
              </span>
              <span className="font-display text-primary">
                {PLAYTIME_VALUE} (relatado pela comunidade)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Unverified Content Banner */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="medium" />
      </div>

      {/* Quick Navigation */}
      <section className="py-12 px-4 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Guias por dia",
              desc: "Guias da comunidade para o Dia 1 e o Dia 2 (publicados)",
              href: "#day-guides",
              icon: "calendar_today",
            },
            {
              title: "Guias de rotas",
              desc: "Rotas de Pierrot e Harlequin — a rota do Doctor está em desenvolvimento",
              href: "#route-guides",
              icon: "route",
            },
            {
              title: "Informações de finais",
              desc: "O final confirmado \"Missing\" e o que sabemos sobre os finais planejados",
              href: "#ending-guides",
              icon: "flag",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass-card p-8 hover:border-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </span>
              <h3 className="font-display text-xl text-on-surface mb-2">
                {card.title}
              </h3>
              <p className="text-on-surface/60 text-sm">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Day Guides — Only Day 1 & 2 */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="day-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Guias por dia
            </h2>
            <span className="text-primary">★★★★★</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                day: "DAY 1",
                title: "A rua e o primeiro encontro",
                image: "/ticket-taker-cafe.png",
                chars: ["Ticket Taker", "Doctor", "Pierrot"],
                events: ["Cena no café", "Bilhete rosa", "Primeiro encontro com Pierrot e Harlequin", "Apresentação de Ticket Taker"],
                href: "/pt/walkthroughs/day-1",
                cta: "Começar guia →",
                verified: true,
              },
              {
                day: "DAY 2",
                title: "Barracas e rotas",
                image: "/ticket-taker-mirror-scene.png",
                chars: ["Pierrot", "Harlequin", "Jester", "Doctor", "Ticket Taker"],
                events: ["Rotas das barracas", "A lenda de Columbina", "A cena do espelho", "Histórias de Jester / Doctor / Ticket Taker"],
                href: "/pt/walkthroughs/day-2",
                cta: "Continuar →",
                verified: true,
              },
              {
                day: "DAY 3",
                title: "Planejado — ainda não publicado",
                image: "/ticket-taker-entrance.png",
                chars: ["A definir"],
                events: ["Apostas maiores", "Travamentos de rota", "Desfechos dos finais"],
                href: "/pt/day-3",
                cta: "Disponível após o lançamento",
                verified: false,
              },
            ].map((d) => (
              <Link
                key={d.day}
                href={d.href}
                className={`glass-card overflow-hidden hover:border-primary transition-colors group ${!d.verified ? 'opacity-60' : ''}`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.day} — ${d.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-surface/90 px-3 py-1">
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                      {d.day}
                    </span>
                  </div>
                  {!d.verified && (
                    <div className="absolute top-3 right-3 bg-red-900/80 px-2 py-1">
                      <span className="font-mono text-[9px] text-red-300 uppercase">
                        Não publicado
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-on-surface mb-2">
                    {d.title}
                  </h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Personagens
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.chars.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Eventos-chave
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.events.join(", ")}
                      </span>
                    </div>
                  </div>
                  <span className="text-primary font-mono text-xs uppercase hover:underline">
                    {d.cta}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Route Guides — Only confirmed routes */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="route-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Guias de rotas
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            The Freak Circus tem rotas baseadas em personagens que se ramificam
            conforme suas escolhas. Pierrot e Harlequin são as duas rotas
            principais. Doctor e Jester aparecem no conteúdo do Dia 2. As
            mecânicas de rota específicas indicadas abaixo vêm de relatos da
            comunidade e podem não ser totalmente precisas.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Rota de Pierrot",
                desc: "O palhaço melancólico. O Dia 1 apresenta sua vulnerabilidade; o Dia 2 aprofunda o relacionamento. Relatos da comunidade sugerem múltiplos caminhos de final.",
                href: "/pt/walkthroughs/pierrot-main-route",
                verified: true,
              },
              {
                name: "Rota de Harlequin",
                desc: "O rival sedutor. Apresenta ramificações de diálogo agressivas e cômicas. O final ruim \"Missing\" está associado a esta rota.",
                href: "/pt/walkthroughs/harlequin-true-route",
                verified: true,
              },
            ].map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="glass-card p-6 hover:border-primary transition-colors"
              >
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {route.name}
                </h3>
                <p className="text-on-surface/60 text-sm mb-3">{route.desc}</p>
                <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                  ◐ COMUNIDADE · Guia disponível
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Info */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="ending-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Informações de finais
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/pt/endings"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                &quot;Missing&quot; — Final ruim confirmado (EN)
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                O único final confirmado por nome. Associado à rota de
                Harlequin. É o final que a maioria dos jogadores encontra na
                primeira jogada.
              </p>
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                ✓ CONFIRMADO
              </span>
            </Link>
            <Link
              href="/pt/walkthroughs/all-endings-guide"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                Guia de todos os finais
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                {ENDINGS_BAD} confirmado · {ENDINGS_PLANNED} planejados (ainda
                não no jogo) — O que sabemos sobre cada final e como
                encontrá-lo.
              </p>
              <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                Ver guia
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Tips — Only verified tips */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-on-surface uppercase tracking-widest">
              Dicas da comunidade
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Salve com frequência",
                desc: "Salve antes das escolhas de diálogo importantes. Algumas ramificações bloqueiam outros caminhos.",
              },
              {
                title: "Fale com todos",
                desc: "O Dia 2 apresenta Jester, Doctor e Ticket Taker — fale com todos eles para ver o conteúdo de cada um.",
              },
              {
                title: "Múltiplas jogadas",
                desc: `O build atual tem ${ENDINGS_CONFIRMED} final confirmado ("Missing"). A desenvolvedora listou ${ENDINGS_PLANNED} finais planejados no itch.io, mas nenhum está implementado ainda. Talvez você queira jogar várias vezes para explorar rotas diferentes.`,
              },
            ].map((tip) => (
              <div key={tip.title} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {tip.title}
                </h3>
                <p className="text-on-surface/60 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            Guias relacionados
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "Personagens", href: "/pt/characters" },
              { label: "Finais", href: "/pt/endings" },
              { label: "Teorias", href: "/pt/theories" },
              { label: "Arquivo de lore", href: "/pt/lore" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Barra de rodapé */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 18 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← VOLTAR AO INÍCIO EM PORTUGUÊS /PT/
            </Link>
            <Link href="/walkthroughs" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring
        title="Continue explorando"
        items={[
          { label: "Personagens", href: "/pt/characters", icon: "🎭", description: "Conheça todos os artistas do circo" },
          { label: "Walkthroughs", href: "/pt/walkthroughs", icon: "🎮", description: "Guias dia a dia para cada rota" },
          { label: "Finais", href: "/pt/endings", icon: "🎪", description: "Todos os finais explicados com condições de desbloqueio" },
          { label: "Arquivo de lore", href: "/pt/lore", icon: "📖", description: "Linha do tempo, símbolos e significados ocultos" },
          { label: "Teorias", href: "/pt/theories", icon: "🧩", description: "Investigações da comunidade e teorias de fãs" },
          { label: "Baixar", href: "/pt/download", icon: "⬇️", description: "Obtenha a demo oficial no itch.io" },
          { label: "Contribuir", href: "/pt/contribute", icon: "✏️", description: "Envie teorias, correções e descobertas" },
          { label: "Recursos", href: "/pt/resources", icon: "🔗", description: "Gráficos incorporáveis, posts sociais e assets de link" },
          { label: "Status do Dia 3", href: "/pt/day-3-release-date", icon: "📅", description: "Status oficial, roteiro e cronograma do Dia 3" },
        ]}
      />

      <Footer />
    </main>
  );
}
