import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import QuickPeek from "@/components/QuickPeek";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { ITCH_IO_URL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Baixar The Freak Circus — Windows, macOS, Linux e Android | Guia em Português",
  description:
    "Como baixar The Freak Circus com segurança: página oficial do itch.io, versões para Windows, macOS, Linux e Android (APK), instalação passo a passo e avisos sobre espelhos não oficiais.",
  keywords: [
    "The Freak Circus download",
    "The Freak Circus APK",
    "The Freak Circus Android",
    "The Freak Circus itch.io",
    "The Freak Circus grátis",
    "The Freak Circus Brasil",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/download" },
};

const platforms = [
  {
    name: "Windows",
    note: "Baixe o build para Windows na página oficial do itch.io. Se o Windows Defender mostrar aviso do SmartScreen, verifique se o arquivo vem de garula.itch.io.",
  },
  {
    name: "macOS",
    note: "Build para macOS disponível no itch.io. Se o macOS avisar sobre desenvolvedor não identificado, verifique a origem antes de abrir.",
  },
  {
    name: "Linux",
    note: "Build para Linux disponível no itch.io. Verifique as permissões de execução após baixar.",
  },
  {
    name: "Android (APK)",
    note: "APK oficial no itch.io. Para instalar: ative «instalar apps de fontes desconhecidas» apenas para este arquivo, instale e desative novamente. Nunca use APKs de terceiros.",
  },
];

const steps = [
  "Entre na página oficial do jogo no itch.io (link abaixo). É a única fonte oficial.",
  "Clique em «Download» e escolha sua plataforma: Windows, macOS, Linux ou Android.",
  "O jogo é gratuito (com opção de apoiar a desenvolvedora). Não é preciso conta para baixar.",
  "Execute o arquivo baixado. No Windows/macOS pode aparecer um aviso de segurança — comum em jogos indie, mas verifique sempre se a fonte é o itch.io.",
  "No Android, habilite temporariamente «fontes desconhecidas» para instalar o APK oficial e desabilite depois.",
];

const warnings = [
  "Não existem espelhos oficiais. Qualquer site oferecendo «The Freak Circus APK» ou instaladores pode conter versões antigas, modificadas ou malware.",
  "O jogo é 18+ por terror psicológico.",
  "A versão atual é v0.2 (Prototype): Dia 1 e Dia 2. O Dia 3 ainda não saiu — desconfie de qualquer site que prometa «Day 3 completo».",
];

export default function PtDownload() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            FONTE OFICIAL ÚNICA · ITCH.IO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">BAIXAR THE FREAK CIRCUS</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            Windows, macOS, Linux e Android (APK oficial). Grátis. Somente pelo{" "}
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-circus-red hover:opacity-80">
              garula.itch.io
            </a>{" "}
            — página oficial da desenvolvedora Neko Bueno.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="btn-archive btn-archive--filled">
              ABRIR ITCH.IO OFICIAL
            </a>
            <Link href="/pt/faq/" className="btn-archive btn-archive--ghost">
              PERGUNTAS FREQUENTES
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red mb-8">PLATAFORMAS</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {platforms.map((p) => (
            <div key={p.name} className="border border-dark-border p-6">
              <h2 className="font-archive text-xl mb-3">{p.name}</h2>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">{p.note}</p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
              >
                BAIXAR NO ITCH.IO ↗
              </a>
            </div>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">INSTALAÇÃO PASSO A PASSO</p>
        <ol className="max-w-3xl space-y-4 mb-12">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4 border border-dark-border p-5">
              <span className="font-archive text-circus-red text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-faint-paper text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <p className="font-label text-circus-red mb-8">ANTES DE BAIXAR — LEIA</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {warnings.map((w) => (
            <p key={w} className="border border-circus-red/40 bg-circus-red/5 p-4 text-sm text-faint-paper leading-relaxed">
              ⚠ {w}
            </p>
          ))}
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/" className="text-circus-red hover:opacity-80">
              ← INÍCIO (PT)
            </Link>
            <Link href="/download" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
