import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--columbina)";

export const metadata: Metadata = {
  title: "Columbina — Personagem falecida do lore (não jogável) | Português",
  description:
    "Columbina está FALECIDA em The Freak Circus: Harlequin a matou. NÃO tem rota jogável nem finais. Esta página cobre seu papel na história e corrige desinformação anterior.",
  keywords: [
    "Columbina The Freak Circus",
    "Columbina falecida",
    "Columbina não jogável",
    "Columbina lore",
  ],
  openGraph: {
    title: "Columbina — Personagem falecida e análise do lore",
    description:
      "Columbina está falecida (morta por Harlequin). Teorias da comunidade e análise do lore.",
    type: "article",
    url: "https://freak-circus.com/pt/characters/columbina",
  },
  alternates: { canonical: "https://freak-circus.com/pt/characters/columbina" },
};

const stats = [
  { label: "PAPEL", value: "Bailarina (lore)" },
  { label: "ESTADO", value: "Falecida" },
  { label: "ROTA", value: "Nenhuma" },
  { label: "FINAIS", value: "0" },
];

const legend = [
  "Columbina era a parceira anterior de Pierrot",
  "Harlequin envenenou e devorou Columbina",
  "Suas últimas palavras foram «save me», que Harlequin interpretou erroneamente como permissão para consumi-la",
  "O MC se parece com Columbina; por isso Pierrot transfere sua obsessão para o MC",
  "Essa história de fundo é mencionada no conteúdo do Dia 2",
];

const corrections = [
  "«Rota de alinhamento de três loops» — Columbina não tem rota jogável",
  "«Final «A Verdade de Columbina»» — Não existe esse final",
  "«A quarta porta aparece após três loops» — Mecânica inventada",
  "«Consciência entre rotas» — Não é um recurso verificado do jogo",
  "Status exibido como «ACTIVE» com rota «AVAILABLE» — Columbina está falecida",
];

const faqData = [
  {
    question: "Quem é Columbina em The Freak Circus?",
    answer:
      "Columbina é uma personagem FALECIDA em The Freak Circus. Era a parceira anterior de Pierrot e foi morta (envenenada e devorada) por Harlequin. NÃO é uma personagem jogável — aparece apenas na história de fundo e em memórias.",
  },
  {
    question: "Columbina é uma personagem jogável?",
    answer:
      "Não. Columbina está falecida. Harlequin a matou antes dos eventos do jogo. Ela aparece apenas na história de fundo, em memórias e na «lenda de Columbina» mencionada no Dia 2.",
  },
  {
    question: "O que aconteceu com Columbina?",
    answer:
      "Segundo o AMA da desenvolvedora e várias fontes: Harlequin envenenou e devorou Columbina. Suas últimas palavras foram «save me», que Harlequin interpretou erroneamente como permissão para consumi-la.",
  },
  {
    question: "Por que Pierrot se importa com o MC?",
    answer:
      "Porque o MC se parece com Columbina. Pierrot transferiu sua obsessão de Columbina para o MC.",
  },
];

export default function PtColumbina() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/columbina-hero-new.png"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className="transition-all duration-1000 opacity-100 translate-y-0">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              DOSSIÊ 04
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              COLUMBINA
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              A BAILARINA
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-corrupted border border-status-corrupted/30 bg-status-corrupted/8">
                ESTADO: FALECIDA
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                ROTA: NENHUMA
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
            {stats.map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ANÁLISE DO SUJEITO
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              Quem é Columbina?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ⚠️ PERSONAGEM FALECIDA — NÃO JOGÁVEL
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Columbina</strong> é uma personagem falecida de The
                Freak Circus. Era a parceira anterior de Pierrot e foi morta (envenenada e
                devorada) por Harlequin. NÃO tem rota jogável, NÃO aparece como personagem
                interativa e NÃO tem finais associados. Só existe na história de fundo e na «lenda
                de Columbina» mencionada no Dia 2.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Anteriormente, este site apresentou erroneamente Columbina como uma personagem
              jogável com uma «rota de três loops» e finais. Isso foi corrigido. Columbina é uma
              personagem exclusiva do lore, que dá contexto à história de fundo de Pierrot e à
              rivalidade com Harlequin.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/columbina-hero-new.png"
                alt="Retrato de Columbina"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">
                  RETRATO DO SUJEITO (somente lore)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div
            className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
            style={{ color: accent }}
          >
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            O QUE ACONTECEU COM COLUMBINA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            A Lenda de Columbina
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Segundo fontes da comunidade e gameplays de YouTube:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {legend.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Fontes: gameplays de YouTube, relatos da comunidade
            </p>
          </div>
        </div>
      </section>

      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div
            className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
            style={{ color: accent }}
          >
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            AVISO DE CORREÇÃO
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Erros Anteriores Deste Site
          </h2>
          <div className="archive-card border border-red-500/30">
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Esta página continha anteriormente conteúdo inventado, incluindo:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {corrections.map((item) => (
                <li key={item}>❌ {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Esses erros foram corrigidos. Columbina é uma personagem falecida, exclusiva do
              lore, sem rota jogável nem finais.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div
            className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
            style={{ color: accent }}
          >
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            PERGUNTAS FREQUENTES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Perguntas e Respostas
          </h2>
          <div className="space-y-3">
            {faqData.map((f, i) => (
              <details key={i} className="group archive-card">
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                  <span className="pr-4">{f.question}</span>
                  <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                    [+]
                  </span>
                  <span
                    className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                    style={{ color: accent }}
                  >
                    [-]
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 28 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/characters" className="text-circus-red hover:opacity-80">
              ← VOLTAR (PT)
            </Link>
            <Link href="/characters/columbina" className="text-faint-paper hover:text-paper">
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
