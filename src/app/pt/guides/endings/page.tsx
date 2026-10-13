import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Finais e rotas — The Freak Circus: confirmados vs planejados | Português",
  description:
    "Todos os finais de The Freak Circus com seu status: 1 final confirmado («Missing», Dia 1) e 4 finais planejados da lista oficial da desenvolvedora. Cada cartão mostra o personagem associado, a evidência do gatilho e a fonte.",
  keywords: [
    "finais The Freak Circus",
    "guia de finais The Freak Circus",
    "rotas The Freak Circus",
    "final Missing The Freak Circus",
    "quantos finais tem The Freak Circus",
  ],
  openGraph: {
    title: "Finais e rotas — The Freak Circus: confirmados vs planejados",
    description:
      "1 final confirmado («Missing», Dia 1) + 4 finais planejados. Cada cartão mostra status, personagem, evidência do gatilho e fonte.",
    type: "website",
    url: "https://freak-circus.com/pt/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finais e rotas — The Freak Circus: confirmados vs planejados",
    description:
      "1 final confirmado («Missing», Dia 1) + 4 finais planejados, cada um com status, personagem, evidência do gatilho e fonte.",
  },
  alternates: { canonical: "https://freak-circus.com/pt/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusLabel: Record<string, string> = {
  CONFIRMED: "✓ CONFIRMADO",
  PLANNED: "PLANEJADO",
  UNVERIFIED: "△ NÃO VERIFICADO",
  UNKNOWN: "DESCONHECIDO",
};

const characterLinks: Record<string, string> = {
  pierrot: "/pt/characters/pierrot",
  harlequin: "/pt/characters/harlequin",
  mc: "/pt/characters",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

const endingsStatusSentence = `O build atual tem ${ENDINGS_CONFIRMED} final confirmado («Missing»). A desenvolvedora listou ${ENDINGS_PLANNED} finais planejados no itch.io, mas nenhum está implementado ainda.`;

export default function PtGuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          GUIA DO JOGADOR / FINAIS E ROTAS
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Quais finais existem — e quais são reais?
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">RESPOSTA RÁPIDA</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{endingsStatusSentence}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "Final sem nome"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {statusLabel[e.status] ?? e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">PERSONAGEM ASSOCIADO</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {e.characterId}
                      </Link>
                    ) : (
                      (e.characterId ?? "Sem associação")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">GATILHO</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Walkthroughs da comunidade relatam que ele é desencadeado ao escolher «Do nothing» (não fazer nada) no confronto inicial do Dia 1."
                      : "Sem verificação independente."}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">EVIDÊNCIA</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Devlog oficial (anterior ao Dia 2) + dois walkthroughs independentes do Dia 1. Dia de conteúdo: Dia 1."
                      : "Listado pela desenvolvedora na seção oficial «What is planned?» do itch.io. Ainda não implementado no build atual."}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/pt/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  ARQUIVO COMPLETO DE FINAIS  →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          Nosso{" "}
          <Link href="/endings" className="text-circus-red hover:underline">registro de finais</Link>{" "}
          acompanha {ENDING_REGISTRY.length} finais. Os finais planejados não têm dados de gatilho
          nem de rota porque ainda não existem — não vamos inventá-los.
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            COMO OS FINAIS SE CONECTAM
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            Final → Personagem → Rota → Evidência
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "FINAL", desc: "Quais finais existem e seu status", href: "/pt/guides/endings", current: true },
              { step: "PERSONAGEM", desc: "Quem está ligado a cada final", href: "/pt/characters" },
              { step: "ROTA", desc: "Como alcançá-los no Dia 1 e no Dia 2", href: "/pt/walkthroughs" },
              { step: "EVIDÊNCIA", desc: "Qual fonte sustenta cada afirmação", href: "/pt/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-10">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 12 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/guides" className="text-circus-red hover:opacity-80">
              ← VOLTAR AOS GUIAS (PT)
            </Link>
            <Link href="/guides/endings" className="text-faint-paper hover:text-paper">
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
