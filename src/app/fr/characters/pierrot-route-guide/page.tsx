import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guide de la route de Pierrot — Walkthrough communautaire | The Freak Circus Français",
  description:
    "Guide communautaire de la route de Pierrot dans The Freak Circus. Couvre la présentation au Jour 1, le développement au Jour 2 et ce que la communauté a découvert sur l'histoire de Pierrot.",
  keywords: [
    "Pierrot route The Freak Circus",
    "Pierrot walkthrough",
    "The Freak Circus Pierrot",
    "guide Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/fr/characters/pierrot-route-guide",
  },
};

export default function FrPierrotRouteGuidePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Guide de la route de Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Guide communautaire de la route de Pierrot dans The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Aperçu
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot est l'un des deux personnages principaux de The Freak Circus, présenté
                au Jour 1 comme une figure silencieuse et mélancolique. Sa route est l'une des
                deux lignes narratives principales (l'autre est celle d'Arlequin). Le Jour 2
                approfondit son personnage via les routes des stands et la légende de Colombine.
              </p>
              <p className="text-on-surface-variant text-sm">
                Le jeu comporte plusieurs fins — {ENDINGS_CONFIRMED} mauvaise fin confirmée
                (&quot;Missing&quot;). La développeuse a planifié {ENDINGS_PLANNED} fins
                supplémentaires (celle de Pierrot, celle d'Arlequin, celle du protagoniste et
                une fin groupée), mais aucune n'est encore implémentée. On pense que la route
                de Pierrot est associée à au moins l'une des fins en attente, bien que les
                conditions spécifiques n'aient pas été vérifiées de manière indépendante.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Ce que nous savons (vérifié)
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot est présenté au Jour 1 aux côtés d'Arlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Il est décrit comme un personnage &quot;yandere&quot; — obsessionnel et possessif</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Le Jour 2 révèle la légende de Colombine, qui explique sa rivalité avec Arlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Le Jour 2 inclut des scènes dans les stands mettant en scène Pierrot</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Plusieurs fins sont associées à sa route (les noms spécifiques ne sont pas confirmés)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Astuces de la communauté (non vérifié)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Sauvegardez avant les choix de dialogue importants — certains peuvent vous bloquer dans des routes spécifiques</li>
                  <li>• Les membres de la communauté décrivent des options type &quot;comfort&quot; (réconforter) vs &quot;confess&quot; (avouer) au Jour 1</li>
                  <li>• Le contenu des stands au Jour 2 semble être la clé du développement de l'histoire de Pierrot</li>
                  <li>• Plusieurs parties peuvent être nécessaires pour voir tout le contenu lié à Pierrot</li>
                  <li>• La légende de Colombine fournit un contexte important pour comprendre Pierrot</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Sources
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Gameplays YouTube (Tiffany L., MrClockWorks) — confirmation du contenu du Jour 1 et 2</p>
                <p>• Dernière vérification : août 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/fr/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Centre des walkthroughs (EN)
            </Link>
            <Link href="/fr/characters/pierrot/" className="font-mono text-xs text-secondary uppercase hover:underline">
              Personnage Pierrot (EN) →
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
              <Link href="/characters/pierrot-route-guide" className="text-faint-paper hover:text-paper">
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
