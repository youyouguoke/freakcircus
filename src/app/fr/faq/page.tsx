import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  PLAYTIME_VALUE,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "FAQ sur The Freak Circus | Français",
  description:
    "FAQ en français : c'est un jeu (pas un film), où le télécharger gratuitement, plateformes, durée, fins, sauvegarde, traductions et quand sort le Jour 3.",
  keywords: [
    "The Freak Circus questions",
    "The Freak Circus FAQ",
    "The Freak Circus gratuit",
    "The Freak Circus film ou jeu",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/faq" },
};

const faqs = [
  {
    q: "The Freak Circus est-il un film ?",
    a: "Non. C'est un jeu : une visual novel d'horreur psychologique 18+, développée par Neko Bueno. Si vous cherchez « le film », ce que vous cherchez est le jeu officiel sur itch.io.",
  },
  {
    q: "Le jeu est-il gratuit ?",
    a: "Oui. Il se télécharge gratuitement sur la page officielle itch.io, avec une option volontaire pour soutenir la développeuse. Tout site qui le facture ou exige une inscription est inutile — et suspect.",
  },
  {
    q: "Sur quelles plateformes est-il disponible ?",
    a: "Windows, macOS, Linux et Android (APK officiel), tous via itch.io. Il existe aussi une version jouable directement dans le navigateur sur la page itch.io. Guide Android : /fr/android-installation/.",
  },
  {
    q: "Quelle est la version actuelle du jeu ?",
    a: `✓ La build publique actuelle est ${CURRENT_VERSION}, avec ${RELEASED_DAYS_LABEL} disponibles et le Jour 3 planifié (sans date pour le moment).`,
  },
  {
    q: "The Freak Circus est-il 18+ ?",
    a: "✓ Oui. Il est classé 18+ pour horreur psychologique, thèmes matures, images perturbantes et contenu associé.",
  },
  {
    q: "Combien de temps prend-il ?",
    a: `◐ Environ ${PLAYTIME_VALUE} pour le Day 1 + le Day 2 ensemble, selon les retours de la communauté. C'est une estimation, pas une donnée officielle.`,
  },
  {
    q: "Y a-t-il un chapitre 2 (Jour 2) ?",
    a: "Oui. La build publique actuelle inclut le Jour 1 et le Jour 2 en intégralité ; le Jour 3 est en développement. Pour avancer dans le Jour 2, le walkthrough pas à pas en français se trouve sur /fr/walkthroughs/day-2/.",
  },
  {
    q: "Comment fonctionnent les choix ?",
    a: "◐ Le jeu propose des choix de dialogue et de route. Les retours de la communauté indiquent que certains choix affectent des scènes et des issues de route, mais les mécaniques exactes et les déclencheurs cachés n'ont pas été entièrement vérifiés dans la build actuelle.",
  },
  {
    q: "Les choix affectent-ils les fins ?",
    a: `◐ La build actuelle contient ${ENDINGS_CONFIRMED} fin confirmée (« Missing »). Les retours de la communauté suggèrent que les choix peuvent affecter les issues de route, mais les conditions exactes de déclenchement des fins restent non vérifiées.`,
  },
  {
    q: "Combien de fins y a-t-il ?",
    a: `Dans la version actuelle, il y a ${ENDINGS_CONFIRMED} fin implémentée (« Missing », une mauvaise fin du Day 1 obtenue en choisissant « Do nothing » au début). La développeuse a annoncé ${ENDINGS_PLANNED} fins supplémentaires, mais aucune n'est encore dans le jeu.`,
  },
  {
    q: "Quelles fins sont planifiées ?",
    a: `✓ ${ENDINGS_PLANNED} fins sont listées comme planifiées par la développeuse : la fin d'Arlequin ; la fin de Pierrot ; la fin du Protagoniste ; et « tous ensemble » (MC avec Pierrot et Arlequin). Aucune n'est implémentée dans la build actuelle.`,
  },
  {
    q: "Qui est Pierrot ?",
    a: "✓ Silencieux, observateur et profondément possessif. Pierrot ne dit jamais plus que nécessaire, mais sa présence est impossible à ignorer. C'est l'un des deux personnages principaux du jeu.",
  },
  {
    q: "Qui est Arlequin ?",
    a: "✓ Un rival charismatique qui transforme chaque échange en un test dangereux. C'est le rival de scène de Pierrot. Le contenu de sa route est présent dans la build actuelle, bien que certains détails de scènes rapportés par la communauté (◐) n'aient pas encore été vérifiés.",
  },
  {
    q: "Qui est le Bouffon ?",
    a: "△ Le Bouffon est un personnage trompeur/observateur associé à des scènes périphériques du Day 2. Mécaniques spécifiques, statut de route et signification méta-narrative restent non vérifiés.",
  },
  {
    q: "Qui est le Preneur de billets ?",
    a: "✓ Le Preneur de billets est le gardien du portail d'entrée du cirque, introduit au Day 1 et développé au Day 2. S'il possède une route dédiée ou des fins propres, cela n'a pas encore été vérifié (△).",
  },
  {
    q: "Comment fonctionne la sauvegarde ?",
    a: "◐ Rapporté par la communauté : dans le navigateur, le jeu utilise le stockage local ; sur PC, des fichiers de sauvegarde dans le dossier du jeu (moteur Ren'Py). Les détails exacts (nombre d'emplacements, compatibilité entre versions) ne sont pas confirmés. Guide détaillé : /fr/guides/save-resume/.",
  },
  {
    q: "Existe-t-il une traduction française ?",
    a: "△ Non. Le français n'est pas une langue officielle du jeu — les langues officielles sont l'anglais, le portugais (BR) et le chinois. Cette page est une traduction fan. Il existe aussi des traductions fan pour l'espagnol, le russe et l'indonésien.",
  },
  {
    q: "Quand sort le Jour 3 ?",
    a: "Sans date officielle. AMA du 28-08-2026 : la développeuse espère sortir la mise à jour « d'ici la fin de l'année », comme aspiration. Mise à jour hebdomadaire du 18-09-2026 : une route presque fonctionnelle. Statut complet : /fr/day-3/.",
  },
  {
    q: "Est-il sûr de télécharger l'APK depuis d'autres sites ?",
    a: `Non. La seule source officielle est ${ITCH_IO_URL}. Les miroirs d'APK peuvent contenir des versions anciennes ou modifiées. Si vous avez déjà téléchargé ailleurs, comparez le nom du fichier avec celui de la page officielle.`,
  },
  {
    q: "Ce site contient-il des spoilers ?",
    a: "✓ Oui. Cette archive s'adresse à ceux qui ont déjà commencé le jeu ou qui veulent explicitement des spoilers et des analyses de théories.",
  },
];

export default function FrFaq() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            QUESTIONS FRÉQUENTES · RÉVISÉ LE 28 SEPTEMBRE 2026
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">FAQ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Réponses directes, avec étiquettes de preuve : <span className="text-circus-red">✓ confirmé</span>,{" "}
            <span className="text-circus-red">◐ rapporté par la communauté</span>.
          </p>
          <p className="text-faint-paper text-sm max-w-2xl leading-relaxed mt-4">
            <span className="text-circus-red">△ Non confirmé</span> : cette page est une traduction fan. Les langues
            officielles du jeu sont l'anglais, le portugais et le chinois ; seul le texte original fait foi.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-4 mb-12">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">{FR_FOOTER_NOTE} Relu le 18 octobre 2026.</p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← ACCUEIL (FR)
            </Link>
            <Link href="/faq" className="text-faint-paper hover:text-paper">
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
