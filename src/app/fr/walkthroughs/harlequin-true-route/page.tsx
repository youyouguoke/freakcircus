import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guide de la route d'Arlequin — Walkthrough de la communauté | The Freak Circus Français",
  description:
    "Guide communautaire de la route d'Arlequin dans The Freak Circus. Couvre la présentation au Jour 1, la mauvaise finale confirmée « Missing » et ce que la communauté a découvert sur l'histoire d'Arlequin.",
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
      "Guide communautaire de la route d'Arlequin dans The Freak Circus. Couvre la présentation au Jour 1, la mauvaise finale « Missing » et ce que la communauté a découvert sur l'histoire d'Arlequin.",
    type: "website",
    url: "https://freak-circus.com/fr/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guide de la route d'Arlequin — Walkthrough de la communauté | The Freak Circus Français",
    description:
      "Guide communautaire de la route d'Arlequin dans The Freak Circus. Couvre le Jour 1, la mauvaise finale « Missing » et les découvertes de la communauté.",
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
            Route d&apos;Arlequin
          </h1>
          <p className="text-on-surface-variant text-lg mb-4">
            Le rival séducteur — le rival de scène de Pierrot, introduit au Jour 1.
            Héberge la mauvaise finale confirmée « Missing ».
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            Build actuel : {CURRENT_VERSION} — {RELEASED_DAYS_LABEL} disponibles ; le Jour 3 est planifié.
            Le build actuel compte {ENDINGS_CONFIRMED} fin confirmée (« Missing ») ; la développeuse a listé{" "}
            {ENDINGS_PLANNED} fins prévues sur itch.io, mais aucune n&apos;est encore implémentée. Il n&apos;existe
            pas de « route vraie » ni de finale vraie dans {CURRENT_VERSION} : la propre finale d&apos;Arlequin est
            listée par la développeuse comme PRÉVUE (l&apos;une des {ENDINGS_PLANNED} fins prévues :{" "}
            {PLANNED_ENDINGS_LIST.join(", ")}), et aucune n&apos;est implémentée dans le build actuel. La seule
            fin qui existe est « Missing », une mauvaise fin du Jour 1.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Vue d&apos;ensemble</h2>
              <p className="text-on-surface-variant text-sm">
                Arlequin est introduit au Jour 1 comme le rival de Pierrot. {HARLEQUIN_DESCRIPTION}
                {" "}La légende de Colombine du Jour 2 éclaire l&apos;histoire de son conflit avec
                Pierrot. Note : « Missing » est une fin du Jour 1 — elle est associée à la route
                d&apos;Arlequin dans le registre des fins, mais elle se déclenche à la confrontation initiale
                du Jour 1, avant toute séparation de route.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Ce que nous savons (vérifié)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Arlequin est l&apos;un des deux personnages principaux, introduit au Jour 1 ({HARLEQUIN_ARCHETYPE})</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>« Missing » est la {ENDINGS_CONFIRMED} fin confirmée — une mauvaise fin du Jour 1 associée à la route d&apos;Arlequin dans le registre des fins</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>« Missing » se déclenche en choisissant « Do nothing » (ne rien faire) à la confrontation initiale du Jour 1 (devlog officiel + deux walkthroughs indépendants)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>La page officielle itch.io liste {ENDINGS_PLANNED} fins prévues — dont la fin d&apos;Arlequin — et aucune n&apos;est implémentée dans {CURRENT_VERSION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>La légende de Colombine du Jour 2 révèle l&apos;histoire de son conflit avec Pierrot</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">« Missing » — la mauvaise finale confirmée</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Finale : « Missing »</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Statut :</strong> <span className="text-green-500">CONFIRMÉE</span> — la seule
                    finale implémentée dans le build actuel ({ENDINGS_CONFIRMED} sur{" "}
                    {ENDINGS_CONFIRMED + ENDINGS_PLANNED} au total prévues).
                  </p>
                  <p>
                    <strong>Type :</strong> mauvaise finale, Jour 1.
                  </p>
                  <p>
                    <strong>Comment l&apos;obtenir :</strong> choisissez « Do nothing » (ne rien faire) à la
                    confrontation initiale du Jour 1. La finale se résout au cirque ; le Docteur, le Bouffon
                    et le Preneur de billets y apparaissent — confirmé par le devlog de la développeuse
                    « Almost there! » avant le Jour 2, corroboré par deux walkthroughs de fans indépendants.
                  </p>
                  <p>
                    <strong>Sources :</strong> page officielle itch.io (« 1 bad ending ») · devlog
                    &quot;Almost there!&quot; (nov. 2025) · walkthroughs indépendants du Jour 1.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Rapports de la communauté (non vérifié)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Les détails suivants ont été rapportés par des membres de la communauté (◐ RAPPORT
                  COMMUNAUTAIRE), mais n&apos;ont pas été vérifiés contre des sources officielles ou le build
                  actuel. Considérez-les comme des pistes, pas comme des faits :
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ Les joueurs rapportent des options de dialogue agressives (aggressive) et comiques (comedic) dans les scènes d&apos;Arlequin</li>
                  <li>◐ Certains joueurs décrivent un système de choix « comédie vs agression » — aucune source officielle ne confirme cette mécanique</li>
                  <li>◐ Des scènes de tente mettant en scène Arlequin au Jour 2 sont décrites dans des playthroughs de la communauté</li>
                  <li>◐ On ne sait pas si la finale PRÉVUE d&apos;Arlequin a des données de déclenchement dans le build actuel</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Astuces</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Sauvegardez avant la confrontation initiale du Jour 1 — choisir « ne rien faire » y mène à la mauvaise finale « Missing »</li>
                  <li>• Le Jour 1 et le Jour 2 sont sortis ; le Jour 3 (et toutes les finales prévues, dont celle d&apos;Arlequin) ne sont pas encore disponibles — aucun guide ne peut les débloquer dans {CURRENT_VERSION}</li>
                  <li>• Pour éviter « Missing » lors d&apos;une première partie, engagez-vous dans la confrontation au lieu de ne rien faire</li>
                  <li>◐ Rapport communautaire : sauvegardez avant les principaux choix de dialogue d&apos;Arlequin, au cas où les variantes de scène compteraient plus tard — non vérifié</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Sources</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Page officielle itch.io (Garula) — « 1 bad ending », {ENDINGS_PLANNED} fins prévues</p>
                <p>• Devlog &quot;Almost there!&quot; (nov. 2025) — « Missing » est antérieur au Jour 2 ; le Docteur, le Bouffon et le Preneur de billets y apparaissent</p>
                <p>• Deux walkthroughs de fans indépendants — corroboration du déclencheur « do nothing »</p>
                <p>• Dernière vérification : {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/fr/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Centre des walkthroughs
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
                ← RETOUR À L&apos;ACCUEIL (FR)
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
