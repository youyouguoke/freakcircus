import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { DAY2_RELEASE_DATE, PLAYTIME_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guia do Dia 2 | The Freak Circus — Doctor, Jester & Novos Personagens",
  description:
    "Guia do Dia 2 de The Freak Circus. Doctor, Jester e a expansão do papel de Ticket Taker. Conteúdo nas tendas, cenas do Mirror Hall, o espetáculo de marionetes da tenda roxa e o passado de Columbina.",
  keywords: [
    "The Freak Circus dia 2",
    "guia dia 2",
    "aparição de Doctor",
    "avistamentos de Jester",
    "tenda roxa",
    "passado de Columbina",
    "Mirror Hall",
  ],
  openGraph: {
    title: "Guia do Dia 2 | The Freak Circus — Doctor, Jester & Novos Personagens",
    description:
      "Guia do Dia 2. Doctor, Jester, expansão de Ticket Taker. Conteúdo nas tendas e o passado de Columbina.",
    type: "article",
    url: "https://freak-circus.com/pt/walkthroughs/day-2",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/pt/walkthroughs/day-2",
  },
};

export default function PtDay2Page() {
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
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              PARCIALMENTE VERIFICADO
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              GUIA
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Guia do Dia 2
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            O Dia 2 introduz três novos personagens — Doctor, Jester e um papel ampliado para Ticket Taker. Conteúdo nas tendas, cenas do Mirror Hall e a revelação do passado de Columbina.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">RESPOSTA RÁPIDA</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              O Dia 2 adiciona Doctor e Jester, e expande Ticket Taker.
            </p>
            <p className="text-on-surface-variant text-sm">
              O Dia 2 é a atualização de conteúdo que introduziu Doctor (médico do circo), Jester (trapaceiro/observador) e expandiu o papel de Ticket Taker. O conteúdo principal inclui cenas nas tendas, aparições no Mirror Hall e o espetáculo de marionetes da tenda roxa que revela o passado de Columbina.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Fontes:</strong> Consistente com as páginas /pt/characters/doctor e /pt/characters/jester · Múltiplos relatos independentes de jogadores · Cotejado com playthroughs da comunidade. O Dia 2 foi lançado em {DAY2_RELEASE_DATE}. Última verificação: agosto de 2026.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            O fato de o Dia 2 introduzir Doctor, Jester e a expansão de Ticket Taker está confirmado em várias páginas deste site e em fontes independentes. Os detalhes específicos das cenas vêm de relatos da comunidade e não foram verificados linha por linha contra os arquivos do jogo.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Legenda de evidência: ✓ CONFIRMADO · ◐ COM BASE · ◐ COMUNIDADE · △ NÃO VERIFICADO · 🧠 TEORIA
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ CONFIRMADO — Novos personagens confirmados
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Personagens adicionados no Dia 2
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Múltiplas fontes independentes confirmam que o Dia 2 introduziu três personagens:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Doctor</strong> — médico do circo; aparece em conteúdo nas tendas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Jester</strong> — trapaceiro/observador; aparece em cenas periféricas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Ticket Taker</strong> — papel ampliado em relação ao guardião do Dia 1</span>
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Consistência entre páginas
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Esta informação é consistente em:
            </p>
            <ul className="space-y-1 text-on-surface-variant text-sm mt-2">
              <li>• /pt/characters/doctor — «Doctor é um dos três personagens adicionados na atualização do Dia 2»</li>
              <li>• /pt/characters/jester — «Avistamentos do Dia 2 &amp; Cenas Conhecidas»</li>
              <li>• /pt/characters/ticket-taker — Ticket Taker aparece no conteúdo do Dia 2</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Doctor Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Doctor — Conteúdo do Dia 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Status: △ NÃO VERIFICADO — detalhes específicos de cenas pendentes de confirmação
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Doctor aparece em cenas de terror nas tendas no conteúdo do Dia 2. Se Doctor tem uma rota jogável dedicada com finais específicos está não verificado. Membros da comunidade especulam sobre mecânicas ocultas, mas não existe verificação independente.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Para a análise completa do personagem, veja a <Link href="/pt/characters/doctor" className="text-primary hover:underline">página de Doctor</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Jester Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Jester — Avistamentos do Dia 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Status: ◐ COMUNIDADE — múltiplos relatos independentes de jogadores
          </p>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              <strong>✓ CONFIRMADO</strong> — Devlog oficial &quot;Almost there!&quot; (nov/2025): a atualização do Dia 2 introduz formalmente Ticket Taker, Jester e Doctor, com Jester listado como novo personagem interativo. Dia 2 lançado em {DAY2_RELEASE_DATE}. Conferido em 2026-09-18.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Aparição no Mirror Hall",
                status: "◐ COMUNIDADE",
                desc: "O reflexo de Jester aparece no Mirror Hall de forma independente de Jester estar fisicamente presente. O reflexo se move com um leve atraso em relação ao personagem do jogador.",
              },
              {
                title: "Corrupção do texto da interface",
                status: "◐ COMUNIDADE",
                desc: "Enquanto Jester está na tela, o texto dos diálogos ocasionalmente exibe caracteres embaralhados ou perde quadros. Isso não ocorre com outros personagens.",
              },
              {
                title: "Tenda roxa — Espetáculo de marionetes",
                status: "◐ COMUNIDADE",
                desc: "Um espetáculo de marionetes na tenda roxa revela elementos do passado conectados a Columbina. Jester parece ser o marionetista. Pode ser perdido se a entrada acontecer em um horário específico.",
              },
            ].map((scene) => (
              <div key={scene.title} className="archive-card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-sm font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {scene.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">{scene.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              ⚠️ O conteúdo acima vem de múltiplos relatos independentes de jogadores e não foi verificado na build atual do jogo. Para a análise completa do personagem, veja a <Link href="/pt/characters/jester" className="text-primary hover:underline">página de Jester</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Columbina Backstory */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            O passado de Columbina — Revelado no Dia 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Status: ◐ COM BASE — confirmado em múltiplas fontes independentes
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              O espetáculo de marionetes da tenda roxa no Dia 2 revela elementos-chave do passado de Columbina:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• Columbina era a antiga parceira de Pierrot</li>
              <li>• Harlequin envenenou e matou Columbina</li>
              <li>• Suas últimas palavras foram &quot;save me&quot;, que Harlequin interpretou mal</li>
              <li>• O MC se parece com Columbina, e é por isso que Pierrot transfere sua obsessão</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              Fontes: Múltiplos relatos independentes de jogadores, playthroughs da comunidade, consistente com a página /pt/characters/columbina
            </p>
          </div>
        </div>
      </section>

      {/* Ticket Taker */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Ticket Taker — Expansão do Dia 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Status: △ NÃO VERIFICADO — mecânicas específicas pendentes de confirmação
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              O papel de Ticket Taker se expande no conteúdo do Dia 2. Mecânicas e cenas específicas estão pendentes de verificação. Membros da comunidade especulam sobre interações relacionadas a espelhos, mas os detalhes exatos estão não verificados.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Para a análise completa do personagem, veja a <Link href="/pt/characters/ticket-taker" className="text-primary hover:underline">página de Ticket Taker</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Perguntas frequentes
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "O que acontece no Dia 2?",
                a: "O Dia 2 introduz Doctor, Jester e expande o papel de Ticket Taker. O conteúdo conhecido inclui cenas relacionadas a Jester (reflexo no Mirror Hall, corrupção do texto da interface, espetáculo de marionetes da tenda roxa) e a revelação do passado de Columbina. A ordem cena por cena ainda está sendo verificada.",
              },
              {
                q: "Quanto tempo leva o Dia 2?",
                a: `Relatos da comunidade estimam ${PLAYTIME_LABEL} para o Dia 1 + Dia 2 combinados. Não existe um tempo verificado separado apenas para o Dia 2.`,
              },
              {
                q: "Doctor tem uma rota no Dia 2?",
                a: "Se Doctor tem uma rota jogável dedicada com finais específicos está não verificado. Membros da comunidade especulam sobre mecânicas ocultas, mas não existe verificação independente. Isso é consistente com a página do personagem Doctor.",
              },
              {
                q: "Jester é o mesmo que Ticket Taker?",
                a: "O debate da comunidade continua. Alguns teóricos acreditam que são a mesma entidade. Outros argumentam que são entidades distintas. Não existe confirmação oficial em nenhum sentido. Veja as páginas de Jester e de Ticket Taker para a discussão completa.",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">
                    expand_more
                  </span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Guias relacionados
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/pt/characters/doctor" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Doctor →</Link>
            <Link href="/pt/characters/jester" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jester →</Link>
            <Link href="/pt/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/pt/characters/columbina" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Columbina →</Link>
            <Link href="/pt/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Todos os personagens →</Link>
            <Link href="/pt/walkthroughs/day-1" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Dia 1  →</Link>
            <Link href="/pt/day-3/" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Dia 3 →</Link>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 12 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/pt/" className="text-primary hover:opacity-80">
              ← VOLTAR A /PT/
            </Link>
            <Link href="/walkthroughs/day-2" className="text-on-surface-variant hover:text-foreground">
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
