import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Fins de Pierrot — Ce que nous savons | The Freak Circus en Français",
  description:
    "Ce que nous savons des fins associées à Pierrot dans The Freak Circus. Seule « Missing » est confirmée (mauvaise fin du Jour 1). Quatre fins sont listées comme planifiées, mais aucune n'est encore implémentée — il n'existe pas de catégorie « fins ouvertes sans nom ».",
  keywords: [
    "fins de Pierrot",
    "The Freak Circus fins de Pierrot",
    "fins de la route de Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/fr/characters/pierrot-endings",
  },
  openGraph: {
    title: "Fins de Pierrot — Ce que nous savons | The Freak Circus en Français",
    description:
      "Ce que nous savons des fins associées à Pierrot dans The Freak Circus. Seule « Missing » est confirmée (mauvaise fin du Jour 1). Quatre fins sont listées comme planifiées, mais aucune n'est encore implémentée — il n'existe pas de catégorie « fins ouvertes sans nom ».",
    type: "website",
    url: "https://freak-circus.com/fr/characters/pierrot-endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fins de Pierrot — Ce que nous savons | The Freak Circus en Français",
    description:
      "Ce que nous savons des fins associées à Pierrot dans The Freak Circus. Seule « Missing » est confirmée (mauvaise fin du Jour 1). Quatre fins sont listées comme planifiées, mais aucune n'est encore implémentée — il n'existe pas de catégorie « fins ouvertes sans nom ».",
  },
};

export default function FrPierrotEndingsPage() {
  const plannedEndings = ENDING_REGISTRY.filter((e) => e.status === "PLANNED");

  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            FINS_DE_PERSONNAGE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Fins de Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Ce que nous savons des fins associées à Pierrot dans The Freak Circus.
          </p>

          <div className="bg-red-950/30 border-circus-red/40 border rounded-lg px-4 py-3 mb-6">
            <p className="font-[JetBrains_Mono] text-xs font-bold text-paper mb-1">
              🔴 Contenu non vérifié
            </p>
            <p className="text-paper/70 text-xs leading-relaxed">
              Cette page contient des données du jeu non confirmées par des sources officielles ni par des bases de données croisées. Les noms de fins, les détails des routes et les informations sur les personnages présentés ci-dessous peuvent relever de spéculations, de rapports de la communauté ou contenir des erreurs. Pour l&apos;instant, seule la fin mauvaise « Missing » (Jour 1) a été vérifiée de manière indépendante.
            </p>
            <p className="text-paper/50 text-[10px] mt-2 font-[JetBrains_Mono]">
              Sources : VNDB · itch.io · YouTube · Dernière vérification : août 2026
            </p>
          </div>

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Ce que nous savons</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      La version actuelle a {ENDINGS_CONFIRMED} fin confirmée (« Missing », mauvaise fin du Jour 1, déclenchée en ne faisant rien lors de la confrontation d&apos;ouverture — source : devlog « Almost there! »). La développeuse a publié {ENDINGS_PLANNED} fins planifiées sur itch.io, dont « Pierrot&apos;s ending », mais aucune n&apos;est encore implémentée.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>Aucune condition de déblocage ni date n&apos;a été publiée pour les fins planifiées</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>On ne sait pas si d&apos;autres fins de Pierrot sont planifiées — il n&apos;existe pas de catégorie « fins ouvertes sans nom »</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">✗</span>
                    <span>Des noms de fins précédemment listés (&quot;Open Ending B&quot;, &quot;Open Ending C&quot;) et la formulation « fins ouvertes sans nom » n&apos;étaient pas vérifiés et ont été supprimés</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fins planifiées (registre officiel)</h2>
              <div className="glass-card p-6">
                <p className="text-on-surface/60 text-sm leading-relaxed mb-4">
                  La développeuse a listé les fins suivantes sur la page officielle itch.io. Elles ne sont pas encore implémentées dans le build actuel. Les noms de fins restent en anglais, tels qu&apos;ils figurent dans le registre.
                </p>
                <ul className="space-y-2 text-on-surface/60 text-sm">
                  {plannedEndings.map((e) => (
                    <li key={e.id} className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">◌</span>
                      <span>
                        <strong className="text-paper/80">{e.name}</strong>
                        <span className="text-on-surface/40"> — planifiée, pas encore dans le jeu</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Rapports de la communauté (non vérifiés)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Certains joueurs rapportent que différents choix de dialogue dans la route de Pierrot mènent à des résultats différents</li>
                  <li>• Des membres de la communauté décrivent des choix de type « réconforter » vs « avouer », mais les détails ne sont pas vérifiés</li>
                  <li>• On ne sait pas s&apos;il existe une fin « secrète » liée à des conditions spécifiques</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">Sources</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Dernière vérification : août 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/fr/characters/pierrot" className="font-mono text-xs text-primary uppercase hover:underline">← Personnage Pierrot</Link>
            <Link href="/endings" className="font-mono text-xs text-secondary uppercase hover:underline">Toutes les fins (EN) →</Link>
          </div>

          <div className="mt-12 border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {FR_FOOTER_NOTE} Révisé le 18 octobre 2026.
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/fr/" className="text-primary hover:underline">
                ← RETOUR /FR/
              </Link>
              <Link href="/characters/pierrot-endings" className="text-on-surface/40 hover:text-paper">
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
