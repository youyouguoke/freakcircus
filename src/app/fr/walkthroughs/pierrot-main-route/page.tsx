import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  LAST_VERIFIED_LABEL,
  MAIN_CHARACTERS,
  PIERROT_ARCHETYPE,
  PIERROT_DESCRIPTION,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guide de la route de Pierrot — Walkthrough communautaire | The Freak Circus Français",
  description:
    `Guide communautaire de la route de Pierrot dans The Freak Circus (${CURRENT_VERSION}). La fin propre à Pierrot est listée par la développeuse comme prévue mais PAS encore implémentée — le build actuel n'a que ${ENDINGS_CONFIRMED} fin confirmée (« Missing »).`,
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
      `Guide communautaire de la route de Pierrot dans The Freak Circus. La fin de Pierrot est prévue mais non implémentée dans ${CURRENT_VERSION} ; seule « Missing » est confirmée.`,
    type: "website",
    url: "https://freak-circus.com/fr/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guide de la route de Pierrot — Walkthrough communautaire | The Freak Circus Français",
    description:
      "Guide communautaire de la route de Pierrot. La fin de Pierrot est prévue, pas encore implémentée — seule « Missing » est confirmée.",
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
          <p className="text-on-surface-variant text-lg mb-4">
            Le clown mélancolique — l&apos;un des {CHARACTERS_COUNT} personnages principaux de The Freak Circus.
          </p>

          {/* Statut du build actuel — selon ENDING_REGISTRY */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">Build actuel ({CURRENT_VERSION}) :</strong> seule{" "}
              {ENDINGS_CONFIRMED} fin existe dans le jeu — « {missingEnding?.name} » (Jour 1,
              mauvaise fin). La fin propre à Pierrot est listée par la développeuse comme{" "}
              <strong>prévue mais pas encore implémentée</strong>. Voir{" "}
              <Link href="/fr/endings" className="text-primary hover:underline">
                la page des fins
              </Link>{" "}
              ou{" "}
              <Link href="/fr/day-3" className="text-primary hover:underline">
                ce qui arrive ensuite
              </Link>{" "}
              pour plus de détails.
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Aperçu</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot est l&apos;un des {CHARACTERS_COUNT} personnages principaux de The Freak Circus (
                {MAIN_CHARACTERS.join(", ")}). Son archétype est « {PIERROT_ARCHETYPE} » —{" "}
                {PIERROT_DESCRIPTION} La développeuse a listé « {pierrotEnding?.name} » parmi{" "}
                {ENDINGS_PLANNED} fins prévues sur la page officielle itch.io, c&apos;est pourquoi les guides
                de la communauté traitent Pierrot comme l&apos;une des deux voies de personnage principales
                (l&apos;autre étant Arlequin). Notez que la structure de route par jour avec des branches de
                personnages est officielle, mais la disposition exacte des branches n&apos;a pas été
                détaillée formellement par la développeuse.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Ce que nous savons (vérifié)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Pierrot est l&apos;un des {CHARACTERS_COUNT} personnages principaux du jeu (source :
                    site officiel/itch.io)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Son archétype officiel est « {PIERROT_ARCHETYPE} » — &quot;quiet, watchful, and deeply
                    possessive&quot; (silencieux, observateur et profondément possessif) (source : thefreakcircus.my)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    La développeuse a listé « {pierrotEnding?.name} » comme PRÉVUE sur la page officielle
                    itch.io — elle N&apos;EST PAS implémentée dans le build actuel
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    La seule fin confirmée dans {CURRENT_VERSION} est « {missingEnding?.name} » ({
                      missingEnding?.day}, mauvaise fin) — et le registre des fins l&apos;associe à Arlequin,
                    pas à Pierrot
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Il apparaît aux côtés d&apos;Arlequin dans l&apos;histoire du Jour 1 (source : devlog
                    officiel &quot;Almost there!&quot;, nov. 2025)
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Fins prévues (pas encore implémentées)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  La page officielle itch.io liste {ENDINGS_PLANNED} fins prévues sous « What is planned? ».
                  Aucune n&apos;est dans le build {CURRENT_VERSION} actuel — la développeuse précise que le
                  scénario est encore en cours d&apos;écriture.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} — PRÉVUE</li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Rapports de la communauté (non vérifié)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Les détails suivants ont été rapportés par des membres de la communauté, mais n&apos;ont pas
                  été vérifiés de manière indépendante. Les options de dialogue spécifiques, les noms
                  des scènes et les mécaniques peuvent être imprécis.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Des membres de la communauté décrivent des scènes du Jour 2 mettant en scène une légende de Colombine qui donne du contexte à la dynamique entre Pierrot et Arlequin — non officiellement confirmé</li>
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
                  <li>• Gardez vos fichiers de sauvegarde — la développeuse a listé la fin de Pierrot comme prévue, donc les builds futurs pourraient diverger différemment</li>
                  <li>• Le build actuel ne contient que le contenu du Jour 1 et du Jour 2 ; tout ce qui va au-delà est prévu, pas jouable</li>
                  <li>• Si vous voulez la seule fin confirmée (« Missing », Jour 1), consultez la page des fins pour le déclencheur rapporté par la communauté</li>
                  <li>• Traitez les walkthroughs détaillés choix par choix avec prudence — les mécaniques de route au-delà de la structure par jour relèvent de rapports communautaires</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Sources</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Page officielle itch.io (Garula) — statut du build {CURRENT_VERSION}, {ENDINGS_CONFIRMED} fin confirmée, {ENDINGS_PLANNED} fins prévues</p>
                <p>• Devlog officiel &quot;Almost there!&quot; (nov. 2025) — présence de Pierrot et d&apos;Arlequin dans l&apos;histoire du Jour 1</p>
                <p>• Rapports de joueurs de la communauté — détails de route non vérifiés (choix de dialogue, scènes de stands)</p>
                <p>• Dernière vérification : {LAST_VERIFIED_LABEL}</p>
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
              {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/fr/" className="text-circus-red hover:opacity-80">
                ← RETOUR À L&apos;ACCUEIL (FR)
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
