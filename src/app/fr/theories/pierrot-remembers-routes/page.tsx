import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Analyse du personnage Pierrot — Discussion communautaire | Freak Circus Hub",
  description:
    "Analyse communautaire du personnage Pierrot dans The Freak Circus. Nous examinons sa nature yandere, sa relation avec Arlequin et la légende de Colombine.",
  keywords: [
    "théorie Pierrot",
    "analyse du personnage Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/fr/theories/pierrot-remembers-routes",
  },
  openGraph: {
    title: "Analyse du personnage Pierrot — Discussion communautaire | Freak Circus Hub",
    description:
      "Analyse communautaire du personnage Pierrot dans The Freak Circus. Nous examinons sa nature yandere, sa relation avec Arlequin et la légende de Colombine.",
    type: "article",
    url: "https://freak-circus.com/fr/theories/pierrot-remembers-routes",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Analyse du personnage Pierrot — Discussion communautaire | Freak Circus Hub",
    description:
      "Analyse communautaire du personnage Pierrot dans The Freak Circus. Nous examinons sa nature yandere, sa relation avec Arlequin et la légende de Colombine.",
  },
};

export default function FrPierrotAnalysisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            COMMUNITY_ANALYSIS // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot — Analyse communautaire
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Discussion et analyse communautaire du personnage Pierrot dans The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Qui est Pierrot ?
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot est l&apos;un des deux personnages principaux de The Freak Circus, introduit
                au Jour 1 comme une figure silencieuse et mélancolique. Il est décrit comme un
                personnage &quot;yandere&quot; — obsessionnel et possessif envers le personnage du
                joueur. Son rival est Arlequin, et son conflit est expliqué par la légende de
                Colombine au Jour 2.
              </p>
              <p className="text-on-surface-variant text-sm">
                Ce sont des faits vérifiés à partir de sources officielles et de gameplays YouTube.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Traits de personnage vérifiés
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Personnalité yandere — obsessionnelle, possessive, initialement douce</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Rivalité avec Arlequin alimentée par la légende de Colombine</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Introduit au Jour 1 ; l&apos;histoire s&apos;approfondit dans les routes de la tente du Jour 2</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>L&apos;une des deux routes de personnage principales (avec Arlequin)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Théories de la communauté (non vérifiées)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Ce qui suit relève de spéculations de la communauté qui n&apos;ont PAS été vérifiées :
                </p>
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Certains joueurs rapportent que le dialogue de Pierrot change après plusieurs parties répétées, suggérant une possible &quot;conscience de replay&quot; — mais aucun compteur caché ni mécanique de mémoire n&apos;a été vérifié de manière indépendante</li>
                  <li>• Des membres de la communauté spéculent sur des mécaniques de &quot;loop&quot; dans lesquelles le jeu suit le comportement du joueur entre les sauvegardes — cela reste sans vérification</li>
                  <li>• Les allégations concernant des offsets spécifiques de fichiers de sauvegarde (par exemple, &quot;0x4A20&quot;) et des comportements propres à chaque build sont des rapports non confirmés de la communauté</li>
                  <li>• On ignore si Pierrot a une fin &quot;vraie&quot; ou une route secrète</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Sources
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• Gameplays YouTube — contenu du Jour 1 et 2</p>
                <p>• Dernière vérification : août 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/theories" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Retour aux Théories (EN)
            </Link>
            <Link href="/fr/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Personnage Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {FR_FOOTER_NOTE} Révisé le 18 octobre 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/fr/" className="text-circus-red hover:opacity-80">
                ← RETOUR À L&apos;ACCUEIL EN FRANÇAIS /FR/
              </Link>
              <Link href="/theories/pierrot-remembers-routes" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
