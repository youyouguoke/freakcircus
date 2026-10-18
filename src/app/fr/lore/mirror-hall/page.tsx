import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Scène du Hall des Miroirs — Moment clé du Jour 2 | The Freak Circus en Français",
  description:
    "La scène du Hall des Miroirs dans The Freak Circus Jour 2 — ce que nous savons de ce moment confirmé de l'intrigue et les interprétations de la communauté.",
  keywords: [
    "The Freak Circus scène du Hall des Miroirs",
    "miroir Jour 2 The Freak Circus",
    "lore The Freak Circus",
    "Mirror Scene The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/lore/mirror-hall" },
  openGraph: {
    title: "Scène du Hall des Miroirs — Moment clé du Jour 2 | The Freak Circus en Français",
    description:
      "La scène du Hall des Miroirs dans The Freak Circus Jour 2 — ce que nous savons de ce moment confirmé de l'intrigue et les interprétations de la communauté.",
    type: "article",
    url: "https://freak-circus.com/fr/lore/mirror-hall",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scène du Hall des Miroirs — Moment clé du Jour 2 | The Freak Circus en Français",
    description:
      "La scène du Hall des Miroirs dans The Freak Circus Jour 2 — ce que nous savons de ce moment confirmé de l'intrigue et les interprétations de la communauté.",
  },
};

const confirmedFacts = [
  <>La scène du Hall des Miroirs existe au Jour 2 — confirmée par plusieurs gameplays YouTube (plus de 240 000 vues)</>,
  <>Elle semble être un tournant central du récit</>,
  <>Elle fait partie du contenu de la route du stand du Jour 2</>,
];

const communityReads = [
  <>Certains membres de la communauté interprètent le miroir comme une représentation de l'introspection ou de la dualité</>,
  <>D'autres le relient à la rivalité Pierrot–Arlequin et au thème de l'identité</>,
  <>Que le miroir possède des mécaniques cachées (par exemple, afficher des reflets différents selon les choix) n'est pas vérifié</>,
  <>Les numéros de scène précis et les détails techniques rapportés par des membres de la communauté n'ont pas été confirmés de manière indépendante</>,
];

export default function FrMirrorHallPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE // SCENE_DU_HALL_DES_MIROIRS
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            La Scène du Hall des Miroirs
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Mirror Scene — Moment clé du Jour 2
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Un moment clé de l'intrigue au Jour 2 de The Freak Circus.
          </p>
        </div>
      </section>

      {/* Avertissement de vérification */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            △ Cette page contient des faits confirmés et des interprétations de la communauté, clairement séparés. Le classement suit la version anglaise, sans changement de catégorie.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-12">
          {/* Confirmé */}
          <div>
            <h2 className="font-archive text-2xl mb-4">Ce que nous savons (vérifié)</h2>
            <ul className="space-y-3">
              {confirmedFacts.map((fact, i) => (
                <li key={i} className="flex items-start gap-2 text-faint-paper text-sm leading-relaxed">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interprétations de la communauté */}
          <div>
            <h2 className="font-archive text-2xl mb-4">Interprétations de la communauté (non vérifié)</h2>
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

          {/* Sources */}
          <div>
            <h2 className="font-label text-faint-paper text-xs tracking-widest uppercase mb-4">
              Sources
            </h2>
            <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
              <p>• YouTube — Tiffany L. &quot;The Freak Circus (Day 1 &amp; 2) Full Walkthrough&quot; (240 000 vues)</p>
              <p>• YouTube — MrClockWorks &quot;The Freak Circus Day 2 All Routes&quot; (170 000 vues)</p>
              <p>• Dernière vérification : août 2026</p>
            </div>
          </div>
        </div>

        {/* Barre de pied de page */}
        <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/lore" className="text-circus-red hover:opacity-80">
              ← RETOUR AU LORE
            </Link>
            <Link href="/fr/theories" className="text-faint-paper hover:text-paper">
              THÉORIES DE LA COMMUNAUTÉ →
            </Link>
            <Link href="/lore/mirror-hall" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
