import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guide de la route d'Arlequin — Walkthrough de la communauté | The Freak Circus Français",
  description:
    "Guide communautaire de la route d'Arlequin dans The Freak Circus. Couvre la présentation au Day 1, la mauvaise finale « Missing » et ce que la communauté a découvert sur l'histoire d'Arlequin.",
  keywords: [
    "guide route Arlequin",
    "walkthrough Arlequin",
    "The Freak Circus Arlequin",
    "finale Missing",
  ],
  alternates: {
    canonical: "https://freak-circus.com/fr/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "Guide de la route d'Arlequin — Walkthrough de la communauté | The Freak Circus Français",
    description:
      "Guide communautaire de la route d'Arlequin dans The Freak Circus. Couvre la présentation au Day 1, la mauvaise finale « Missing » et ce que la communauté a découvert sur l'histoire d'Arlequin.",
    type: "website",
    url: "https://freak-circus.com/fr/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guide de la route d'Arlequin — Walkthrough de la communauté | The Freak Circus Français",
    description:
      "Guide communautaire de la route d'Arlequin dans The Freak Circus. Couvre le Day 1, la mauvaise finale « Missing » et les découvertes de la communauté.",
  },
};

export default function FrHarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // ARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Route d'Arlequin
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Le rival séducteur — l'une des deux routes principales de personnage
            dans The Freak Circus. Héberge la mauvaise finale confirmée
            « Missing ».
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Vue d'ensemble</h2>
              <p className="text-on-surface-variant text-sm">
                Arlequin est présenté au Day 1 comme le rival séducteur de
                Pierrot. Il entre dans l'histoire comme une force concurrente,
                créant un triangle de désir, de manipulation et de tension
                psychologique. Sa route est l'une des deux lignes narratives
                principales (l'autre est celle de Pierrot). La mauvaise finale
                confirmée « Missing » est associée à la route d'Arlequin.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Ce que nous savons (vérifié)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Arlequin est l'un des deux personnages principaux présentés au Day 1</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Il est décrit comme séducteur, manipulateur et obsessionnel</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>La mauvaise finale « Missing » est confirmée comme associée à sa route</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>YouTube contient des vidéos de la scène « Bad End » confirmant que la finale existe</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Sa rivalité avec Pierrot est un élément central de l'intrigue, portée par la légende de Colombine</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">« Missing » — la mauvaise finale confirmée</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Finale : « Missing »</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Statut :</strong> <span className="text-green-500">CONFIRMÉ</span> — la seule finale
                    confirmée par son nom dans toute source officielle ou wiki.
                  </p>
                  <p>
                    <strong>Comment l'obtenir :</strong> les rapports de la communauté suggèrent qu'il
                    s'agit de la finale par défaut que la plupart des joueurs
                    rencontrent lors d'un premier run de la route d'Arlequin. Les
                    exigences de choix spécifiques n'ont pas été vérifiées de
                    manière indépendante.
                  </p>
                  <p>
                    <strong>Source :</strong> des gameplays YouTube confirment « Missing » comme la seule finale portant un nom.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Rapports de la communauté (non vérifié)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Les détails suivants ont été rapportés par des membres de la
                  communauté, mais n'ont pas été vérifiés de manière indépendante :
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Les joueurs rapportent des options de dialogue agressives (aggressive) et comiques (comedic) dans les scènes d'Arlequin</li>
                  <li>• Selon les rapports, le Day 2 présente des scènes situées dans la tente qui impliquent Arlequin</li>
                  <li>• Certains joueurs décrivent un système de choix « comédie vs agression »</li>
                  <li>• Le nombre exact de finales liées à Arlequin est inconnu au-delà de « Missing »</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Astuces</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Sauvegardez avant les choix de dialogue importants — les options agressives (aggressive) et comiques (comedic) peuvent mener à des résultats différents</li>
                  <li>• La finale « Missing » semble être celle par défaut — essayez des choix différents pour trouver des alternatives</li>
                  <li>• Terminez d'abord le Day 1 pour débloquer le contenu de la tente au Day 2</li>
                  <li>• Comprendre la légende de Colombine du Day 2 donne du contexte aux motivations d'Arlequin</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Sources</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Gameplays YouTube — confirmation de la scène « Bad End »</p>
                <p>• Dernière vérification : août 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Hub des walkthroughs (EN)
            </Link>
            <Link href="/fr/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              Page du personnage Arlequin →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/fr/" className="text-circus-red hover:opacity-80">
                ← RETOUR À L'ACCUEIL (FR)
              </Link>
              <Link href="/walkthroughs/harlequin-true-route" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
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
