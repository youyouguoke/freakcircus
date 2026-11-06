import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import { ENDINGS_BAD, ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL, LAST_VERIFIED_LABEL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guide de toutes les fins — Infos sur les fins de The Freak Circus (2026) | Français",
  description: `Ce que nous savons des fins de The Freak Circus. ${ENDINGS_TOTAL} fin rapportée : ${ENDINGS_BAD} fin mauvaise confirmée (« Missing ») et ${ENDINGS_PLANNED} fins prévues. Seule « Missing » a été vérifiée par son nom.`,
  keywords: [
    "The Freak Circus toutes les fins",
    "The Freak Circus guide des fins",
    "The Freak Circus fin Missing",
    "The Freak Circus walkthrough des fins",
  ],
  openGraph: {
    title: "Guide de toutes les fins — Infos sur les fins de The Freak Circus",
    description: "Ce que nous savons des fins de The Freak Circus. Seule « Missing » confirmée par son nom.",
    type: "article",
    url: "https://freak-circus.com/fr/walkthroughs/all-endings-guide",
  },
  alternates: {
    canonical: "https://freak-circus.com/fr/walkthroughs/all-endings-guide",
  },
};

export default function FrAllEndingsGuidePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-endings.webp" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-4 block">
            Guide des fins
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Guide de toutes les fins
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-6 leading-relaxed">
            Ce que nous savons de chaque fin de The Freak Circus. Le build actuel compte{" "}
            {ENDINGS_CONFIRMED} fin confirmée (« Missing ») ; la développeuse a listé {ENDINGS_PLANNED} fins
            prévues sur itch.io, mais aucune n&apos;est encore implémentée. Aucune étape de déblocage n&apos;existe
            pour les fins prévues.
          </p>
        </div>
      </section>

      {/* Unverified Banner */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="high" />
      </div>

      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Summary */}
          <section>
            <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
              Résumé des fins
            </h2>
            <div className="glass-card p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-display text-3xl text-primary">{ENDINGS_TOTAL}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Fins dans le build actuel</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-green-500">{ENDINGS_BAD}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Fin mauvaise (avec nom)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-yellow-500">{ENDINGS_PLANNED}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Fins prévues (non implémentées)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-on-surface/30">—</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Fin vraie/secrète</div>
                </div>
              </div>
              <p className="text-on-surface/50 text-xs mt-4 text-center">
                Source : déclarations officielles de la développeuse — {ENDINGS_BAD} fin mauvaise (actuelle) et {ENDINGS_PLANNED} fins prévues
              </p>
            </div>
          </section>

          {/* Confirmed Ending */}
          <section>
            <h2 className="font-display text-2xl text-green-500 uppercase tracking-widest mb-4">
              ✓ Fin confirmée
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <h3 className="font-display text-xl text-on-surface mb-2">« Missing » — Fin mauvaise</h3>
              <div className="space-y-3 text-on-surface/70 text-sm">
                <p>
                  YouTube héberge plusieurs vidéos de la scène de la « fin mauvaise ».
                </p>
                <p>
                  <strong>Comment l&apos;atteindre :</strong> selon le registre des fins, « Missing » est une
                  mauvaise fin du Jour 1, déclenchée en choisissant « ne rien faire » (do nothing) lors de la
                  confrontation initiale du Jour 1.
                </p>
                <p>
                  <strong>Route associée :</strong> route d&apos;Harlequin — c&apos;est la fin que la plupart des
                  joueurs rencontrent en première partie.
                </p>
                <p>
                  <strong>Ce qui se passe :</strong> les détails narratifs de cette fin n&apos;ont pas été
                  vérifiés de manière indépendante par notre équipe. Des témoignages de la communauté la décrivent
                  comme une conclusion sombre pour l&apos;histoire d&apos;Harlequin.
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href="/fr/endings" className="font-mono text-xs text-primary uppercase hover:underline">
                  Voir la page des fins  →
                </Link>
              </div>
            </div>
          </section>

          {/* Planned Endings */}
          <section>
            <h2 className="font-display text-2xl text-yellow-500 uppercase tracking-widest mb-4">
              Fins prévues (pas encore implémentées)
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500">
              <p className="text-on-surface/70 text-sm mb-4">
                La développeuse a listé <strong>{ENDINGS_PLANNED} fins prévues</strong> sur itch.io (celle de Pierrot, celle
                d&apos;Harlequin, celle du Protagoniste et &quot;All together&quot;), mais <strong>aucune n&apos;est implémentée
                dans le build actuel</strong>. La développeuse déclare : &quot;the script is still a work in
                progress, so no endings are fully planned yet&quot; (le scénario est encore en cours,
                donc aucune fin n&apos;est encore totalement planifiée).
                Tout nom de fin spécifique que vous verrez ailleurs n&apos;est pas vérifié et peut
                être de la spéculation ou une invention de la communauté.
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Pierrot's ending (fin de Pierrot)",
                    status: "Prévue (pas dans le jeu)",
                    note: "Listée dans « What is planned? » sur itch.io.",
                  },
                  {
                    label: "Harlequin's ending (fin d'Harlequin)",
                    status: "Prévue (pas dans le jeu)",
                    note: "Listée dans « What is planned? » sur itch.io.",
                  },
                  {
                    label: "Protagonist's ending (fin du Protagoniste)",
                    status: "Prévue (pas dans le jeu)",
                    note: "Listée dans « What is planned? » sur itch.io.",
                  },
                  {
                    label: "All together",
                    status: "Prévue (pas dans le jeu)",
                    note: "MC avec Pierrot et Harlequin ensemble. Listée sur itch.io.",
                  },
                ].map((ending) => (
                  <div key={ending.label} className="bg-surface/50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-on-surface">{ending.label}</span>
                      <span className="font-mono text-[9px] text-yellow-500 uppercase">{ending.status}</span>
                    </div>
                    <p className="text-on-surface/50 text-xs">{ending.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What We Don't Know */}
          <section>
            <h2 className="font-display text-2xl text-on-surface/60 uppercase tracking-widest mb-4">
              Ce que nous ne savons pas encore
            </h2>
            <div className="glass-card p-6">
              <ul className="space-y-3 text-on-surface/60 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Les détails spécifiques des {ENDINGS_PLANNED} fins prévues (aucune n&apos;est implémentée, donc il n&apos;existe pas d&apos;étapes de déblocage pour elles)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Les combinaisons exactes de choix nécessaires pour chaque fin prévue (une fois implémentées)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>S&apos;il existe une fin « vraie » qui exige de compléter 100 %</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Combien de fins seront ajoutées dans le Day 3 lors de sa sortie</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Si le contenu extrait des fichiers du jeu (datamined) est réellement accessible dans le jeu normal</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Sources */}
          <section>
            <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
              Sources
            </h2>
            <div className="text-on-surface/40 text-xs space-y-1">
              <p>• itch.io (garula) — Téléchargement et infos officielles du jeu</p>
              <p>• YouTube — Playthroughs de la communauté et vérification des fins</p>
              <p>• YouTube — Plusieurs vidéos de scènes de « fin mauvaise » et « fin bonne » confirment que les fins existent</p>
              <p>• Dernière vérification : {LAST_VERIFIED_LABEL}</p>
            </div>
          </section>
        </div>
      </article>

      {/* ═══ BARRE DE PIED DE PAGE ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L&apos;ACCUEIL EN FRANÇAIS /FR/
            </Link>
            <Link href="/walkthroughs/all-endings-guide" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring
        title="Continuer l'exploration"
        items={[
          { label: "Personnages", href: "/fr/characters", icon: "🎭", description: "Rencontrez tous les artistes du cirque" },
          { label: "Guides", href: "/fr/walkthroughs", icon: "🎮", description: "Solutions jour par jour pour chaque route" },
          { label: "Fins", href: "/fr/endings", icon: "🎪", description: "Toutes les fins expliquées avec leurs conditions de déblocage" },
          { label: "Archive lore", href: "/fr/lore", icon: "📖", description: "Chronologie, symboles et sens cachés" },
          { label: "Théories", href: "/fr/theories", icon: "🧩", description: "Enquêtes communautaires et théories de fans" },
          { label: "Télécharger", href: "/fr/download", icon: "⬇️", description: "Obtenez la démo officielle sur itch.io" },
          { label: "Contribuer", href: "/fr/contribute", icon: "✏️", description: "Soumettez théories, corrections et découvertes" },
          { label: "Ressources", href: "/fr/resources", icon: "🔗", description: "Graphiques intégrables, posts réseaux et assets de liens" },
          { label: "Statut du Day 3", href: "/fr/day-3", icon: "📅", description: "Statut officiel, feuille de route et calendrier du Day 3" },
        ]}
      />

      <Footer />
    </main>
  );
}
