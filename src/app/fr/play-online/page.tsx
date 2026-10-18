import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import QuickPeek from "@/components/QuickPeek";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  LAST_VERIFIED_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Où jouer à The Freak Circus — Source officielle sur itch.io | Freak Circus Hub",
  description:
    "Jouez à The Freak Circus via la source officielle sur itch.io. Build actuel, plateforme, état du contenu, notes de sécurité et guide de démarrage avec précautions contre les spoilers.",
  keywords: [
    "The Freak Circus",
    "jouer en ligne",
    "source officielle",
    "itch.io",
    "visual novel d'horreur",
    "jeu navigateur",
  ],
  openGraph: {
    title: "Où jouer à The Freak Circus — Source officielle sur itch.io",
    description:
      "Build actuel, plateforme, état du contenu, notes de sécurité et guide de démarrage pour The Freak Circus.",
    type: "website",
    url: "https://freak-circus.com/fr/play-online",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Où jouer à The Freak Circus — Source officielle sur itch.io",
    description: "Build actuel, plateforme, état du contenu et notes de sécurité.",
  },
  alternates: {
    canonical: "https://freak-circus.com/fr/play-online",
  },
};

export default function FrPlayOnline() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[60vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Dernière vérification : {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            Jouez à The Freak Circus en ligne
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Découvrez la démo officielle directement dans votre navigateur. Sans téléchargement. Classé 18+ pour horreur psychologique et contenu narratif perturbant.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ITCH_IO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
            >
              Jouer à la démo officielle →
            </a>
            <Link
              href="/fr/download"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Télécharger le jeu
            </Link>
            <Link
              href="/android-installation"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Installation Android (EN)
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            À propos du jeu
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            The Freak Circus est un visual novel d'horreur psychologique 18+ qui cache plus qu'il ne révèle. Le contenu actuellement publié couvre {RELEASED_DAYS.join(" et ")} ; le Jour 3 est planifié. Le jeu repose sur des scènes dirigées par les choix, et les retours de la communauté suggèrent un comportement conscient des relectures — mais les mécaniques techniques spécifiques n'ont pas encore été vérifiées.
          </p>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            Le build actuel est classé 18+ pour des thèmes matures, notamment l'horreur psychologique et un contenu narratif perturbant. La structure des routes est encore en cours de documentation ; considérez les affirmations spécifiques sur la complétion des routes comme des retours de la communauté, sauf si elles sont confirmées sur la page du guide correspondante.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Gratuit</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Prix</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">{PLAYTIME_VALUE}</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Durée de la démo (communauté)</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Navigateur</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Plateforme</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">18+</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Classification</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Comment jouer
          </h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                1. Choisissez votre route
              </h3>
              <p className="text-on-surface-variant text-sm">
                Commencez par la route de Pierrot — c'est la plus accessible pour les nouveaux joueurs et elle introduit les mécaniques centrales, dont le système de choix de dialogue et la dynamique comfort/confess (confort/confession). La démo donne aussi un accès partiel à la route de Harlequin.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                2. Faites des choix de dialogue
              </h3>
              <p className="text-on-surface-variant text-sm">
                Le jeu propose des choix de dialogue qui influencent les relations entre personnages et les fins des routes. Certaines options n'apparaissent qu'après plusieurs parties. Le jeu semble enregistrer l'historique de jeu, mais les détails techniques spécifiques n'ont pas été vérifiés de manière indépendante.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                3. Découvrez le contenu caché
              </h3>
              <p className="text-on-surface-variant text-sm">
                The Freak Circus récompense les parties répétées. Les retours de la communauté suggèrent que les personnages peuvent faire référence à des choix antérieurs. La démo contient le contenu du Jour 1 et du Jour 2, avec {ENDINGS_CONFIRMED} fin confirmée.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Contrôles
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Clavier
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Faire avancer le texte</span>
                  <span className="font-[JetBrains_Mono] text-primary">Space / Enter</span>
                </div>
                <div className="flex justify-between">
                  <span>Faire un choix</span>
                  <span className="font-[JetBrains_Mono] text-primary">1 / 2 / 3 / 4</span>
                </div>
                <div className="flex justify-between">
                  <span>Mode automatique</span>
                  <span className="font-[JetBrains_Mono] text-primary">A</span>
                </div>
                <div className="flex justify-between">
                  <span>Mode avance rapide</span>
                  <span className="font-[JetBrains_Mono] text-primary">Ctrl</span>
                </div>
                <div className="flex justify-between">
                  <span>Sauvegarder / Charger</span>
                  <span className="font-[JetBrains_Mono] text-primary">S / L</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Souris / Tactile
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Faire avancer le texte</span>
                  <span className="font-[JetBrains_Mono] text-primary">Clic / Toucher</span>
                </div>
                <div className="flex justify-between">
                  <span>Faire un choix</span>
                  <span className="font-[JetBrains_Mono] text-primary">Cliquer sur l'option</span>
                </div>
                <div className="flex justify-between">
                  <span>Ouvrir le menu</span>
                  <span className="font-[JetBrains_Mono] text-primary">Clic droit</span>
                </div>
                <div className="flex justify-between">
                  <span>Faire défiler l'historique</span>
                  <span className="font-[JetBrains_Mono] text-primary">Molette de la souris</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Durée de la démo
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            Les joueurs de la communauté rapportent environ {PLAYTIME_VALUE} pour {RELEASED_DAYS.join(" et ")} combinés. Le build actuel compte {ENDINGS_CONFIRMED} fin confirmée (&quot;Missing&quot;). La développeuse a listé {ENDINGS_PLANNED} fins planifiées, mais elles ne sont pas encore implémentées.
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">CONTENU DE LA DÉMO</div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• Contenu du Jour 1 et du Jour 2</li>
              <li>• Routes de Pierrot et de Harlequin</li>
              <li>• {ENDINGS_CONFIRMED} fin confirmée (&quot;Missing&quot;)</li>
              <li>• Légende de Columbina (histoire de fond, non jouable)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Jouer ou télécharger
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Choisissez comment découvrir la démo. La version navigateur fonctionne instantanément, tandis que la version téléchargeable permet de jouer hors ligne sur PC, Mac, Linux et Android. Les deux ne sont disponibles que via le canal officiel itch.io : il n'existe aucun miroir tiers, et tout site proposant une « version complète » ou un APK tiers peut contenir des builds obsolètes, modifiés ou des malwares.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Jouer dans le navigateur
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Sans téléchargement. Votre progression est sauvegardée automatiquement dans le navigateur.
              </p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline"
              >
                Jouer en ligne →
              </a>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Téléchargement
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Obtenez la démo pour Windows, macOS ou Linux sur la page officielle itch.io.
              </p>
              <Link href="/fr/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Guide de téléchargement →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Android
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Installez l'APK sur Android. Inclut la configuration pas à pas et les problèmes connus.
              </p>
              <Link href="/android-installation" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Installer sur Android (EN) →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Guides connexes
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Après avoir joué la démo, explorez ces guides pour découvrir le contenu caché et vous préparer à l'expérience complète.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Fins
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Toutes les fins confirmées avec leurs conditions de déblocage. La démo contient des aperçus de fins qui se débloquent en totalité dans la version finale.
              </p>
              <Link href="/fr/endings" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Voir les fins →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Personnages
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Découvrez les 5 personnages principaux : Pierrot, Harlequin, The Doctor, Jester et Ticket Taker. Columbina est un personnage décédé dans l'histoire de fond.
              </p>
              <Link href="/fr/characters" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Explorer les personnages →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Walkthroughs
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Guides de route pas à pas pour chaque personnage. Alignements parfaits, emplacements des déclencheurs cachés et cartographie des choix.
              </p>
              <Link href="/fr/walkthroughs" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Voir les walkthroughs →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Prêt à entrer dans le cirque ?
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            La démo est gratuite et fonctionne directement dans votre navigateur. Aucun compte requis. Votre progression est sauvegardée automatiquement. Jouez uniquement via le canal officiel itch.io.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Jouer à la démo officielle →
          </a>
        </div>
      </section>

      <section className="bg-surface py-10 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 bg-surface-container p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/fr/" className="text-primary hover:opacity-80">
              ← RETOUR À L'ACCUEIL FR
            </Link>
            <Link href="/play-online" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <QuickPeek theme="surface" />

      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
