import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { CURRENT_VERSION } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Salvar e continuar — Arquivos de salvamento, backup e transferência de The Freak Circus | Português",
  description:
    "Como funciona o salvamento em The Freak Circus: salvamento no navegador e backup com Export Saves, pastas padrão do Ren'Py no desktop e local de salvamento no Android. Cada afirmação marcada como confirmada, relatada pela comunidade ou desconhecida.",
  keywords: [
    "The Freak Circus salvar",
    "The Freak Circus local do arquivo de salvamento",
    "The Freak Circus backup de saves",
    "The Freak Circus exportar saves",
    "The Freak Circus continuar",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/guides/save-resume" },
  openGraph: {
    title: "Salvar e continuar — Arquivos de salvamento, backup e transferência de The Freak Circus",
    description:
      "Saves no navegador, pastas de salvamento no desktop e local no Android — com rótulos de evidência em cada afirmação e desconhecidos declarados sem rodeios.",
    type: "website",
    url: "https://freak-circus.com/pt/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salvar e continuar — Arquivos de salvamento, backup e transferência de The Freak Circus",
    description:
      "Saves no navegador, pastas de salvamento no desktop e local no Android — com rótulos de evidência em cada afirmação.",
  },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusKeyByLabel: Record<string, string> = {
  Confirmado: "VERIFIED",
  "Com base": "SUPPORTED",
  "Relatado pela comunidade": "COMMUNITY",
  "Não verificado": "UNKNOWN",
};

function StatusTag({ label }: { label: string }) {
  const key = statusKeyByLabel[label] ?? "UNKNOWN";
  return (
    <span className={`font-label text-[0.55rem] px-2 py-0.5 border ${statusBadge[key] ?? statusBadge.UNKNOWN}`}>
      {label}
    </span>
  );
}

const confirmed = [
  {
    claim: "O jogo é distribuído como versão de navegador (HTML5) mais downloads independentes para Windows, macOS, Linux e Android na página oficial do itch.io.",
    status: "Confirmado",
    source: "Página oficial do itch.io",
  },
  {
    claim: "O jogo usa o motor Ren'Py, então o comportamento de salvamento segue as convenções do Ren'Py (menus de salvar/carregar dentro do jogo e um arquivo de dados persistent junto aos saves).",
    status: "Com base",
    source: "Consistente em múltiplas fontes da comunidade; não declarado na página oficial",
  },
];

const browser = [
  "Seu progresso fica no armazenamento do navegador — não há conta nem sincronização na nuvem. Limpar os dados do site ou trocar de navegador faz você perder os saves, a menos que os exporte.",
  "Use o menu Save (salvar) do jogo para gravar slots de salvamento a qualquer momento.",
  "Para fazer backup: abra o menu lateral no canto superior esquerdo na versão de navegador e escolha Export Saves. Isso baixa um savegames.zip contendo seus arquivos .save mais o arquivo persistent (texto já visto e estado de desbloqueios).",
  "Para restaurar ou trocar de navegador: use Import Saves com o seu savegames.zip.",
];

const desktop = [
  "As versões independentes armazenam os saves na pasta padrão do Ren'Py do seu sistema operacional: Windows — %APPDATA%/RenPy/<pasta do jogo>/; macOS — ~/Library/Application Support/RenPy/<pasta do jogo>/; Linux — ~/.local/share/RenPy/<pasta do jogo>/.",
  "O nome exato da subpasta varia conforme a build — procure a pasta modificada mais recentemente dentro de RenPy/.",
  "Faça backup copiando a pasta inteira (incluindo o arquivo persistent) para um local seguro. Restaure copiando-a de volta e usando o menu Load (carregar) do jogo.",
  "Para transferir saves do navegador para a versão de desktop: exporte o savegames.zip do navegador, coloque os arquivos .save e persistent na pasta de saves do Ren'Py no desktop e depois carregue pelo menu Load.",
];

const android = [
  "Os saves de Android são relatados em /Android/data/garula.thefreakcircus/files/saves/ (o nome do pacote corresponde ao APK oficial do itch.io).",
  "Nota: no Android 11 ou superior, esse caminho é difícil de alcançar sem soluções alternativas devido ao armazenamento por escopo (scoped storage). Exportar/fazer backup no Android não está verificado.",
];

const unknowns = [
  "O número oficial de slots de salvamento manual e automático (não documentado pela desenvolvedora).",
  "Se os saves do navegador são transferidos de forma confiável para as versões de desktop entre versões do jogo.",
  `Se uma futura build do Dia 3 lerá os saves da build atual (${CURRENT_VERSION}).`,
];

export default function PtSaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          GUIA DO JOGADOR / SALVAR E CONTINUAR
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Como manter meu progresso seguro?
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">RESPOSTA RÁPIDA</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            Na versão de navegador, seus saves ficam no armazenamento do navegador — use{" "}
            <strong>Export Saves</strong> (menu lateral no canto superior esquerdo) para baixar uma
            cópia de backup. Nas versões de desktop, os saves ficam na pasta padrão do
            Ren&rsquo;Py do seu sistema operacional. Os caminhos de Android e o número de slots são
            relatados pela comunidade, não documentados oficialmente.
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          Nota de correção: uma versão anterior de um guia de saves feito por fãs (incluindo uma
          versão anterior do nosso) descrevia um «contador oculto no offset 0x4A20 do arquivo» e
          números específicos de slots de salvamento. Não conseguimos verificar essas afirmações em
          nenhuma fonte, então elas foram removidas segundo nossa política de evidência.
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            O que está confirmado
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">Fonte: {f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Navegador (HTML5)</h2>
            <StatusTag label="Relatado pela comunidade" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {browser.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Desktop */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Desktop (Windows / macOS / Linux)</h2>
            <StatusTag label="Relatado pela comunidade" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {desktop.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
            <p className="text-faint-paper text-xs mt-5 leading-relaxed">
              Base: comportamento padrão do motor Ren&rsquo;Py, observado pela comunidade para este jogo
              (verificado em 2026-06). A desenvolvedora não publicou documentação oficial.
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="Relatado pela comunidade" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {android.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Unknowns */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">O que não sabemos</h2>
            <StatusTag label="Não verificado" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {unknowns.map((u) => (
                <li key={u} className="flex items-start gap-2 text-paper/70 text-sm leading-relaxed">
                  <span className="text-faint-paper mt-0.5">—</span>
                  <span>{u}</span>
                </li>
              ))}
            </ul>
            <p className="text-faint-paper text-xs mt-5">
              Não preenchemos essas lacunas com palpites. Se você tem evidência verificável,{" "}
              <Link href="/contribute" className="text-circus-red hover:underline">envie-a (EN) →</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">FONTES E REVISÃO</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• Página oficial do itch.io (builds e plataformas) — verificado</p>
            <p>• thefreakcircus.my guia de save e backup (comunidade, 2026-05) — passos de exportação/importação no navegador</p>
            <p>• freakcircusguide.click referência de local de saves (observado pela comunidade, verificado em 2026-06) — caminhos padrão do Ren&rsquo;Py</p>
            <p>• freakcircus.online guia de download (comunidade) — caminho de Android</p>
            <p>• Última revisão: 2026-09-21</p>
          </div>
        </section>

        {/* PT footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 21 de setembro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/guides/" className="text-circus-red hover:opacity-80">
              ← VOLTAR AOS GUIAS (PT)
            </Link>
            <Link href="/guides/save-resume" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </article>

      <ContinueExploring lang="pt" />
      <Footer />
    </main>
  );
}
