import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--doctor)";

const ptEndingsSentence = `A versão atual tem ${ENDINGS_CONFIRMED} final confirmado («Missing»). A desenvolvedora listou ${ENDINGS_PLANNED} finais planejados no itch.io, mas nenhum está implementado ainda.`;

export const metadata: Metadata = {
  title: "The Doctor em The Freak Circus — Guia do personagem & status da rota",
  description:
    "The Doctor é o médico do circo em The Freak Circus, presente no conteúdo do Dia 2. Veja suas aparições conhecidas, informações do personagem e o status atual da rota e dos finais.",
  keywords: [
    "The Freak Circus Doctor",
    "personagem The Doctor",
    "personagens Freak Circus",
    "personagem do Dia 2",
    "guia The Doctor",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/characters/doctor" },
};

const statGrid = [
  { label: "FUNÇÃO", value: "Médico do circo" },
  { label: "STATUS", value: "Ativo" },
  { label: "FINAIS", value: "Nenhum confirmado" },
  { label: "PERCEPÇÃO", value: "★★★★★" },
];

const classificationRows = [
  { l: "DESIGNAÇÃO", v: "The Doctor" },
  { l: "CLASSIFICAÇÃO", v: "Entidade do circo" },
  { l: "FUNÇÃO", v: "Médico do circo" },
  { l: "FINAIS CONFIRMADOS", v: "Nenhum" },
  { l: "APARIÇÕES CONHECIDAS", v: "Final «Missing» do Dia 1; rotas da tenda do Dia 2" },
];

const evidenceRows = [
  {
    fact: "Médico do circo; introduzido de fato no conteúdo da tenda do Dia 2",
    status: "VERIFICADO",
    detail:
      "Devlog oficial «Almost there!» (nov 2025): a atualização do Dia 2 «vai apresentar você a ... the Doctor». Fonte: devlog-almost-there. Verificado em 2026-09-18.",
  },
  {
    fact: "Aparece na cena do final ruim «Missing» do Dia 1",
    status: "SUPORTADO",
    detail:
      "O devlog menciona jogadores que se lembram dele «do final ruim Missing»; o final Missing é anterior ao Dia 2, segundo dois guias independentes do Dia 1. Verificado em 2026-09-18.",
  },
  {
    fact: "Nenhum final confirmado ligado a uma rota dedicada de The Doctor",
    status: "VERIFICADO",
    detail:
      "«Current Features» do itch.io lista exatamente 1 final ruim; nenhum final da rota de The Doctor está implementado na v0.2. Verificado em 2026-09-18.",
  },
  {
    fact: "Padrões de diálogo incomuns / possível previsão",
    status: "COMUNIDADE",
    detail:
      "Relatos de jogadores em playthroughs do Dia 2. Não verificado de forma independente; não comentado pela desenvolvedora.",
  },
  {
    fact: "Consciência meta do jogador ou da estrutura do jogo",
    status: "TEORIA",
    detail: "Especulação interpretativa. Não há declaração oficial em nenhum sentido.",
  },
  {
    fact: "Arquivos ou itens ocultos ligados a The Doctor",
    status: "NÃO VERIFICADO",
    detail:
      "Especulado por membros da comunidade; sem evidência reproduzível de nenhum local ou conteúdo específico.",
  },
];

const hiddenTriggers = [
  {
    title: "Comportamento observado pela comunidade",
    desc: "Jogadores relataram padrões de diálogo incomuns de The Doctor no conteúdo do Dia 2. Se essas observações representam design intencional ou interpretação dos jogadores, não está verificado.",
  },
  {
    title: "Conteúdo oculto relatado",
    desc: "Membros da comunidade especulam sobre arquivos ou itens ocultos ligados a The Doctor. Não existe verificação independente de locais ou conteúdos específicos.",
  },
];

const personalityTraits = [
  {
    title: "Postura clínica",
    text: "The Doctor se apresenta distante e clínico nas interações. Se isso esconde uma consciência mais profunda ou é apenas o arquétipo do personagem, não está verificado.",
  },
  {
    title: "Papel de observador",
    text: "Membros da comunidade notaram que The Doctor parece observar outros personagens e eventos. Se isso constitui consciência meta ou é função narrativa padrão, não está verificado.",
  },
  {
    title: "Conexão com Ticket Taker",
    text: "Os dois personagens aparecem no conteúdo da tenda do Dia 2. Se há uma conexão narrativa mais profunda é especulação não verificada da comunidade.",
  },
];

const relatedLinks = [
  { l: "Todos os personagens", h: "/pt/characters" },
  { l: "Ticket Taker", h: "/pt/characters/ticket-taker" },
  { l: "Todas as teorias", h: "/pt/theories" },
  { l: "Todos os finais", h: "/pt/endings" },
];

const decisionLinks = [
  {
    label: "Ver informações de rota (EN)",
    href: "/walkthroughs/day-2",
    note: "Rotas da tenda do Dia 2 onde The Doctor aparece",
  },
  {
    label: "Ver status dos finais (EN)",
    href: "/guides/endings",
    note: "Finais confirmados vs planejados em todo o jogo",
  },
  {
    label: "Guia do Dia 1 (EN)",
    href: "/walkthroughs/day-1",
    note: "O contexto do final ruim «Missing»",
  },
  {
    label: "Enviar evidência (EN)",
    href: "/contribute",
    note: "Ajude a verificar afirmações sobre este personagem",
  },
];

const faqData = [
  {
    question: "Quem é The Doctor em The Freak Circus?",
    answer:
      "The Doctor é o médico do circo introduzido no Dia 2. Aparece em cenas de horror na tenda ao lado de Ticket Taker. Seu comportamento é clínico e distante.",
  },
  {
    question: "The Doctor tem uma rota?",
    answer:
      "The Doctor aparece nas rotas da tenda do Dia 2. Se ele tem uma rota jogável dedicada com finais específicos, não está verificado. Membros da comunidade especulam sobre mecânicas ocultas, mas não existe verificação independente.",
  },
  {
    question: "The Doctor está ligado a Ticket Taker?",
    answer:
      "Os dois aparecem nas rotas da tenda do Dia 2. Se há uma conexão mais profunda entre eles é especulação não verificada da comunidade.",
  },
  {
    question: "The Doctor tem finais?",
    answer: `${ptEndingsSentence} Se algum está ligado a The Doctor, não está verificado.`,
  },
  {
    question: "Qual é o papel de The Doctor na história?",
    answer:
      "The Doctor é um dos três personagens adicionados na atualização do Dia 2. Aparece em conteúdo da tenda ao lado de Jester e Ticket Taker.",
  },
];

export default function PtDoctorPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article>
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/doctor-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div>
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span className="inline-block w-8 h-px" style={{ background: accent }} />
                FICHA 03
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                THE DOCTOR
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                O MÉDICO
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  STATUS: ATIVO
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  PRIMEIRO ENCONTRO: Dia 1 (cena do final «Missing»); Dia 2 (rotas da tenda)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {statGrid.map((i) => (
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
                Quem é The Doctor?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  RESPOSTA RÁPIDA
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">The Doctor</strong> é o médico do circo que
                  aparece no conteúdo da tenda do Dia 2. Apresenta-se clínico e distante. Se tem
                  significância narrativa mais profunda ou consciência meta é especulação não
                  verificada da comunidade.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Relatos da comunidade sugerem que The Doctor pode referenciar eventos antes de
                acontecerem. Se isso é design intencional ou interpretação dos jogadores permanece
                não verificado.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/doctor-hero-new.webp"
                  alt="Retrato de The Doctor"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    RETRATO DO SUJEITO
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
              PERFIL DO SUJEITO
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Perfil do personagem
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  AVALIAÇÃO DA COMUNIDADE
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      NÍVEL DE AMEAÇA
                    </div>
                    <p className="text-faint-paper text-sm">
                      O nível de ameaça de The Doctor não está claro — sua postura clínica
                      incomoda alguns jogadores, mas se isso indica perigo não está verificado.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">PERCEPÇÃO</div>
                    <p className="text-faint-paper text-sm">
                      Alguns jogadores interpretam os diálogos de The Doctor como consciência
                      meta, mas isso permanece como especulação não verificada.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  DADOS DE CLASSIFICAÇÃO
                </div>
                <div className="space-y-4">
                  {classificationRows.map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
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
              MATRIZ DE EVIDÊNCIAS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              O que sabemos de fato?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                FATO / STATUS — CLIQUE NUMA LINHA PARA VER O PORQUÊ
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r, i) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${evidenceStatusStyle(r.status)}`}
                        >
                          {r.status}
                        </span>
                        <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                          [+]
                        </span>
                        <span
                          className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                          style={{ color: accent }}
                        >
                          [−]
                        </span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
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
              MECÂNICAS OCULTAS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Gatilhos de diálogo ocultos
            </h2>
            <div className="space-y-4">
              {hiddenTriggers.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{ color: accent, border: `1px solid ${accent}33`, background: `${accent}0D` }}
                  >
                    EVIDÊNCIA {String(i + 1).padStart(3, "0")}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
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
              CATÁLOGO DE FINAIS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Finais da rota de The Doctor
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  NENHUM FINAL CONFIRMADO
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                The Doctor não tem finais confirmados associados a uma rota dedicada. Se algum
                final está ligado especificamente a The Doctor, não está verificado.
              </p>
              <p className="text-muted-paper text-xs mt-3">{ptEndingsSentence}</p>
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
              ANÁLISE COMPORTAMENTAL
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Análise de personalidade
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
                </div>
              ))}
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
              CONEXÕES DE TEORIAS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Teorias dos fãs
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Membros da comunidade especulam sobre o papel de The Doctor na narrativa, incluindo
                teorias sobre consciência meta e conexões com a natureza do circo. Se alguma dessas
                teorias está correta, não está verificado.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Para a lista completa de teorias da comunidade, veja a{" "}
                <Link
                  href="/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Central de teorias (EN)
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              ARQUIVOS RELACIONADOS
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
                <Link
                  key={lnk.h}
                  href={lnk.h}
                  className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
                >
                  {lnk.l}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              O QUE POSSO FAZER A PARTIR DAQUI?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Continue sua investigação
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {decisionLinks.map((l) => (
                <Link key={l.href + l.label} href={l.href} className="group block">
                  <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                        {l.label}
                      </span>
                      <span className="text-circus-red text-sm">→</span>
                    </div>
                    {l.note && (
                      <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                    )}
                  </div>
                </Link>
              ))}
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
              Perguntas e respostas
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
                      [−]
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
                ← VOLTAR /PT/CHARACTERS
              </Link>
              <Link href="/characters/doctor" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </section>
      </article>
      <ContinueExploring lang="pt" />
      <Footer />
    </main>
  );
}

function evidenceStatusStyle(status: string): string {
  switch (status) {
    case "VERIFICADO":
      return "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8";
    case "SUPORTADO":
      return "text-status-likely border-status-likely/30 bg-status-likely/8";
    case "COMUNIDADE":
    case "NÃO VERIFICADO":
      return "text-status-unverified border-status-unverified/30 bg-status-unverified/8";
    case "TEORIA":
      return "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8";
    default:
      return "text-faint-paper border-dark-border bg-dark-border/20";
  }
}
