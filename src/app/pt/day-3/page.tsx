import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { PT_FOOTER_NOTE } from "@/i18n/pt";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Quando sai o Dia 3 de The Freak Circus? Status real do desenvolvimento | Português",
  description:
    "O Dia 3 de The Freak Circus ainda não tem data oficial. Status real: AMA de 28-08-2026 (a desenvolvedora espera lançar «este ano», sem compromisso), atualização semanal de 18-09-2026, sem beta aberta nem build jogável.",
  keywords: [
    "The Freak Circus Dia 3",
    "The Freak Circus Day 3 data",
    "The Freak Circus quando sai",
    "The Freak Circus atualização",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/day-3/" },
};

const confirmed = [
  "O desenvolvimento está ativo. O blog oficial publica atualizações semanais de progresso.",
  "Atualização de 18 de setembro de 2026: uma rota já está quase totalmente funcional; bugs visuais e erros de diálogo corrigidos; pelo menos 3-4 novos esboços placeholder com variações de cena.",
  "Numa AMA de 28 de agosto de 2026, a desenvolvedora disse que o teste beta está levando bastante tempo e que ela espera lançar a atualização «ainda este ano».",
];

const unconfirmed = [
  "Data de lançamento exata — não existe.",
  "Janela de beta aberta — não anunciada.",
  "Build jogável do Dia 3 — não existe nenhuma versão pública.",
  "Mudanças concretas de rotas ou finais do Dia 3.",
  "Qualquer APK ou espelho que prometa «Day 3 completo».",
];

export default function PtDay3() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            STATUS DO DESENVOLVIMENTO · REVISADO EM 2026-09-28
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            O DIA 3 SAIU?
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">NÃO — SEM DATA OFICIAL</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            A versão atual do jogo (<strong className="text-paper">v0.2 Prototype</strong>) inclui o Dia 1 e o Dia 2.
            O Dia 3 está em desenvolvimento. Não existe data de lançamento, beta aberta nem build jogável. Tudo que
            prometer o contrário é falso.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-circus-red tracking-widest mb-5">✓ CONFIRMADO</p>
            <ul className="space-y-4">
              {confirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="text-circus-red shrink-0">✓</span>
                  {item}
                </li>
              ))}
              <li className="text-faint-paper text-sm leading-relaxed flex gap-3">
                <span className="text-circus-red shrink-0">✓</span>
                A afirmação «ainda este ano» foi feita como aspiração, não como compromisso.
              </li>
            </ul>
          </div>
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-faint-paper tracking-widest mb-5">✗ NÃO CONFIRMADO / NÃO EXISTE</p>
            <ul className="space-y-4">
              {unconfirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="shrink-0">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-circus-red/40 bg-circus-red/5 p-5 mb-12">
          <p className="text-sm text-faint-paper leading-relaxed">
            ⚠ <strong className="text-paper">Cuidado com spoilers falsos.</strong> Não há screenshots oficiais do Dia 3
            nem data confirmada. «Trailers do Dia 3» e «vazamentos» que circulam nas redes são conteúdo de fãs ou
            especulação, não material oficial.
          </p>
        </div>

        <div className="max-w-3xl mb-12">
          <p className="font-label text-circus-red mb-6">PERGUNTAS FREQUENTES SOBRE O DIA 3</p>
          <div className="space-y-4">
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Posso jogar o Dia 3 agora?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                Não. O build público atual termina no final do Dia 2. Não há beta aberta nem acesso antecipado.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                O que exatamente a desenvolvedora disse sobre a data?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                Na AMA de 28 de agosto de 2026 (blog oficial TFC, AMA 2, Parte 24): o teste beta está levando bastante
                tempo e ela gostaria de lançar a atualização «ainda este ano», mas deixou claro que não pode prometer
                nada. Não é uma data.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Onde o lançamento será anunciado?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                Nos canais oficiais: a página do jogo no itch.io e o blog oficial da TFC. Qualquer outra fonte é
                secundária até que o anúncio apareça lá.
              </p>
            </details>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026 · Fonte: blog oficial TFC (atualizações semanais e AMA).
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← INÍCIO (PT)
            </Link>
            <Link href="/day-3-release-date" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <LanguageSwitcher current="pt" />
    </main>
  );
}
