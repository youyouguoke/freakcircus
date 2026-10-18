import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guides de The Freak Circus — soluces, fins et sauvegarde | Français",
  description:
    "Guides de The Freak Circus en français : soluces du Jour 1 et du Jour 2, comment obtenir la fin « Missing », comment fonctionne la sauvegarde et guides des personnages. Avec niveaux de preuve.",
  keywords: [
    "The Freak Circus guide",
    "The Freak Circus soluce",
    "The Freak Circus walkthrough",
    "The Freak Circus fins",
    "The Freak Circus fin Missing",
    "The Freak Circus sauvegarde",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/guides" },
};

const intents = [
  {
    title: "JE VEUX JOUER",
    desc: "Téléchargement officiel pour Windows, macOS, Linux et Android, avec notes de sécurité.",
    href: "/fr/download/",
    cta: "Télécharger",
    lang: null,
  },
  {
    title: "JE SUIS EN TRAIN DE JOUER",
    desc: "Soluces complètes du Jour 1 et du Jour 2, choix par choix.",
    href: "/fr/walkthroughs/",
    cta: "Ouvrir les soluces",
    lang: null,
  },
  {
    title: "JE VEUX UNE FIN",
    desc: "Comment obtenir la fin confirmée « Missing » et quelles fins sont prévues.",
    href: "/fr/guides/endings",
    cta: "Guide des fins",
    lang: null,
  },
  {
    title: "JE VEUX CONNAÎTRE UN PERSONNAGE",
    desc: "Pierrot, Harlequin, le Docteur, Jester et le Ticket Taker : le confirmé et le spéculé.",
    href: "/fr/characters/",
    cta: "Voir les personnages",
    lang: null,
  },
  {
    title: "JE VEUX SAVOIR CE QUI VIENT ENSUITE",
    desc: "Statut réel du Jour 3 : pas de date officielle, avec les dernières déclarations de la développeuse.",
    href: "/fr/day-3/",
    cta: "Statut du Jour 3",
    lang: null,
  },
];

export default function FrGuides() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            GUIDES · PAR DES FANS · AVEC SOURCES
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">GUIDES DE JEU</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            De quoi as-tu besoin ? Chaque guide sépare le vérifié de ce que seule la communauté
            rapporte.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {intents.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors flex items-center gap-2">
                {card.title}
                {card.lang && (
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5">
                    {card.lang}
                  </span>
                )}
              </h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="border border-dark-border p-5 mb-12">
          <p className="font-label text-circus-red text-xs tracking-widest mb-3">LA FIN « MISSING » — RÉSUMÉ RAPIDE</p>
          <p className="text-faint-paper text-sm leading-relaxed">
            C&apos;est la seule fin implémentée dans la version actuelle. Elle se produit au{" "}
            <strong className="text-paper">Jour 1</strong> : dans la confrontation initiale, choisissez{" "}
            <strong className="text-paper">« Do nothing »</strong> (ne rien faire). C&apos;est une
            mauvaise fin. Les 4 autres fins (celles de Pierrot, Harlequin, du protagoniste et une fin
            commune) ont été annoncées par la développeuse, mais{" "}
            <strong className="text-paper">ne sont pas encore dans le jeu</strong>.{" "}
            <Link href="/fr/guides/endings" className="text-circus-red hover:opacity-80">
              Guide complet des fins →
            </Link>
          </p>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Dernière vérification le 28 septembre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← ACCUEIL (FR)
            </Link>
            <Link href="/guides/" className="text-faint-paper hover:text-paper">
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
