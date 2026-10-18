import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guide de la route de Pierrot — Walkthrough communautaire | The Freak Circus Français",
  description:
    "Guide communautaire de la route de Pierrot dans The Freak Circus. Couvre la présentation au Jour 1, le développement au Jour 2 et ce que la communauté a découvert sur l'histoire de Pierrot.",
  keywords: [
    "guide route Pierrot",
    "walkthrough Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/fr/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Guide de la route de Pierrot — Walkthrough communautaire | The Freak Circus Français",
    description:
      "Guide communautaire de la route de Pierrot dans The Freak Circus. Couvre la présentation au Jour 1, le développement au Jour 2 et ce que la communauté a découvert sur l'histoire de Pierrot.",
    type: "website",
    url: "https://freak-circus.com/fr/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guide de la route de Pierrot — Walkthrough communautaire | The Freak Circus Français",
    description:
      "Guide communautaire de la route de Pierrot dans The Freak Circus. Couvre la présentation au Jour 1, le développement au Jour 2 et les découvertes de la communauté.",
  },
};

export default function FrPierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Route de Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Le clown mélancolique — l'une des deux routes principales de personnages dans The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Aperçu</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot est présenté au Jour 1 comme une figure silencieuse et mélancolique. Sa route
                est l'une des deux lignes narratives principales du jeu (l'autre est celle d'Arlequin).
                Le Jour 2 approfondit son personnage via les routes des stands et la légende de
                Colombine, qui révèle l'histoire derrière la rivalité entre Pierrot et Arlequin.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Ce que nous savons (vérifié)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot est l'un des deux personnages principaux présentés au Jour 1</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Il est décrit comme un personnage &quot;yandere&quot; — obsessionnel et possessif</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Le Jour 2 révèle la légende de Colombine, qui explique la rivalité entre Pierrot et Arlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Plusieurs fins sont associées à sa route (les noms spécifiques ne sont pas confirmés)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Il apparaît aux côtés d'Arlequin dans l'histoire du Jour 1</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Rapports de la communauté (non vérifié)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Les détails suivants ont été rapportés par des membres de la communauté, mais n'ont pas
                  été vérifiés de manière indépendante. Les options de dialogue spécifiques, les noms
                  des scènes et les mécaniques peuvent être imprécis.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Des membres de la communauté décrivent des options de dialogue qui affectent les issues de la relation</li>
                  <li>• Certains joueurs rapportent des options type &quot;comfort&quot; (réconforter) vs &quot;confess&quot; (avouer) au Jour 1</li>
                  <li>• Selon des rapports, le Jour 2 propose des scènes dans les stands mettant en scène Pierrot</li>
                  <li>• Le nombre exact de points de décision et de chemins ramifiés est inconnu</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Astuces</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Sauvegardez avant les principaux choix de dialogue — certains peuvent bloquer d'autres routes</li>
                  <li>• Terminez d'abord le Jour 1 pour débloquer le contenu des stands du Jour 2</li>
                  <li>• Portez attention à la légende de Colombine au Jour 2 — elle donne du contexte au comportement de Pierrot</li>
                  <li>• Plusieurs parties peuvent être nécessaires pour voir tout le contenu lié à Pierrot</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Sources</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Gameplays YouTube (Tiffany L., MrClockWorks) — confirmation du contenu du Jour 1 et 2</p>
                <p>• Dernière vérification : août 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/fr/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Centre des walkthroughs
            </Link>
            <Link href="/fr/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Page du personnage Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {FR_FOOTER_NOTE} Révisé le 12 octobre 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/fr/" className="text-circus-red hover:opacity-80">
                ← RETOUR À L'ACCUEIL (FR)
              </Link>
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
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
