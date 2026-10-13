import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Cena do Espelho — Momento-chave do Dia 2 | The Freak Circus em Português",
  description:
    "A cena do espelho em The Freak Circus Dia 2 — o que sabemos sobre este momento confirmado da história e as interpretações da comunidade.",
  keywords: [
    "The Freak Circus cena do espelho",
    "espelho Dia 2 The Freak Circus",
    "lore The Freak Circus",
    "Mirror Scene The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/pt/lore/mirror-hall" },
  openGraph: {
    title: "Cena do Espelho — Momento-chave do Dia 2 | The Freak Circus em Português",
    description:
      "A cena do espelho em The Freak Circus Dia 2 — o que sabemos sobre este momento confirmado da história e as interpretações da comunidade.",
    type: "article",
    url: "https://freak-circus.com/pt/lore/mirror-hall",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cena do Espelho — Momento-chave do Dia 2 | The Freak Circus em Português",
    description:
      "A cena do espelho em The Freak Circus Dia 2 — o que sabemos sobre este momento confirmado da história e as interpretações da comunidade.",
  },
};

const confirmedFacts = [
  <>A cena do espelho existe no Dia 2 — confirmada por múltiplos gameplays no YouTube (mais de 240 mil visualizações)</>,
  <>Ela parece ser um ponto de virada central na narrativa</>,
  <>Faz parte do conteúdo da rota da tenda do Dia 2</>,
];

const communityReads = [
  <>Alguns membros da comunidade interpretam o espelho como uma representação da autorreflexão ou da dualidade</>,
  <>Outros o conectam à rivalidade Pierrot-Harlequin e ao tema da identidade</>,
  <>Se o espelho possui mecânicas ocultas (por exemplo, mostrar reflexos diferentes conforme as escolhas) não está verificado</>,
  <>Os números específicos de cena e os detalhes técnicos relatados por membros da comunidade não foram confirmados de forma independente</>,
];

export default function PtMirrorHallPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE // CENA_DO_ESPELHO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            A Cena do Espelho
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Mirror Scene — Momento-chave do Dia 2
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Um momento-chave da história no Dia 2 de The Freak Circus.
          </p>
        </div>
      </section>

      {/* Aviso de verificação */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            △ Esta página contém fatos confirmados e interpretações da comunidade, claramente separados. A classificação segue a versão em inglês, sem mudanças de categoria.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-12">
          {/* Confirmado */}
          <div>
            <h2 className="font-archive text-2xl mb-4">O que sabemos (verificado)</h2>
            <ul className="space-y-3">
              {confirmedFacts.map((fact, i) => (
                <li key={i} className="flex items-start gap-2 text-faint-paper text-sm leading-relaxed">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interpretações da comunidade */}
          <div>
            <h2 className="font-archive text-2xl mb-4">Interpretações da comunidade (não verificado)</h2>
            <div className="border border-dark-border border-l-4 border-l-yellow-500 p-6">
              <ul className="space-y-3 text-faint-paper text-sm leading-relaxed">
                {communityReads.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-0.5">△</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Fontes */}
          <div>
            <h2 className="font-label text-faint-paper text-xs tracking-widest uppercase mb-4">
              Fontes
            </h2>
            <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
              <p>• YouTube — Tiffany L. &quot;The Freak Circus (Day 1 &amp; 2) Full Walkthrough&quot; (240 mil visualizações)</p>
              <p>• YouTube — MrClockWorks &quot;The Freak Circus Day 2 All Routes&quot; (170 mil visualizações)</p>
              <p>• Verificado pela última vez: agosto de 2026</p>
            </div>
          </div>
        </div>

        {/* Barra de rodapé */}
        <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisado em 13 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/pt/lore" className="text-circus-red hover:opacity-80">
              ← VOLTAR A LORE
            </Link>
            <Link href="/pt/theories" className="text-faint-paper hover:text-paper">
              TEORIAS DA COMUNIDADE →
            </Link>
            <Link href="/lore/mirror-hall" className="text-faint-paper hover:text-paper">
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
