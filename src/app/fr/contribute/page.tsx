import { Metadata } from "next";
import Link from "next/link";
import { CURRENT_VERSION, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contribuer au Freak Circus Hub | Théories, guides et corrections de la communauté",
  description:
    "Aidez à développer l'archive de The Freak Circus. Proposez des théories, corrigez des guides, partagez des découvertes cachées ou contribuez des walkthroughs. La communauté maintient le cirque en vie.",
  keywords: [
    "The Freak Circus contribuer",
    "communauté The Freak Circus",
    "proposer une théorie",
    "théories de fans",
    "wiki The Freak Circus",
    "corrections The Freak Circus",
    "guide de la communauté",
  ],
  openGraph: {
    title: "Contribuer au Freak Circus Hub",
    description:
      "Proposez des théories, corrigez des guides, partagez des découvertes cachées. La communauté maintient le cirque en vie.",
    type: "website",
    url: "https://freak-circus.com/fr/contribute",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/fr/contribute",
  },
};

const contributionTypes = [
  {
    icon: "🧩",
    title: "Proposez une théorie",
    description:
      "Vous avez une théorie sur le lore du cirque, les liens entre les personnages ou des significations cachées ? Nous publions les théories de fans bien documentées avec crédit complet.",
    examples: [
      "Le lien entre Columbina et le Premier Incendie du Cirque",
      "La théorie sur la véritable identité de The Doctor",
      "Pourquoi Pierrot se souvient entre les cycles",
    ],
    link: "/fr/theories",
  },
  {
    icon: "📝",
    title: "Corrigez un guide",
    description:
      "Vous avez trouvé une erreur dans nos walkthroughs, conditions de fins ou analyses de personnages ? Aidez-nous à garder l'archive précise.",
    examples: [
      "Choix de dialogue incorrect dans la liste",
      "Condition de déblocage d'une fin mise à jour",
      "Déclencheur caché manquant",
    ],
    link: "/fr/walkthroughs",
  },
  {
    icon: "🔍",
    title: "Partagez une découverte",
    description:
      "Vous avez trouvé quelque chose de caché dans les fichiers du jeu, un nouveau secret ou une interaction non documentée ? Nous vérifions et ajoutons avec crédit.",
    examples: [
      "Nouveau dialogue caché dans la version actuelle",
      "Sprite inutilisé trouvé dans les fichiers du jeu",
      "Nouvelle condition de fin découverte",
    ],
    link: "/fr/lore",
  },
  {
    icon: "📖",
    title: "Écrivez un walkthrough",
    description:
      "Vous connaissez en détail une route spécifique ? Contribuez un walkthrough jour par jour pour des routes de personnages que nous ne couvrons pas encore.",
    examples: [
      "Documentation de la légende de Columbina",
      "Guide des fichiers cachés de The Doctor",
      "Spéculation sur la route de Ticket Taker",
    ],
    link: "/fr/walkthroughs",
  },
];

const communityStats = [
  { label: "Théories de la communauté", value: "25+" },
  { label: "Variantes de fins", value: "14" },
  { label: "Routes de personnages", value: "8+" },
  { label: "Secrets cachés", value: "40+" },
];

export default function FrContributePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ENVOYER</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">VÉRIFIER</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">CRÉDIT</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Le cirque a besoin de vous
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Le Freak Circus Hub est maintenu par la communauté. Chaque théorie, correction et découverte vient de joueurs comme vous. Envoyez vos trouvailles et recevez du crédit dans l'archive.
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {communityStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[Creepster] text-2xl text-primary">{stat.value}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Types */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Comment contribuer</h2>
          <p className="text-on-surface-variant text-sm mb-10 max-w-2xl">
            Choisissez votre type de contribution. Toutes les propositions sont revues et reçoivent du crédit.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contributionTypes.map((type) => (
              <div key={type.title} className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <div>
                    <h3 className="font-[Epilogue] text-xl font-bold text-foreground">{type.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{type.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">EXEMPLES</div>
                  <ul className="space-y-1">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-on-surface-variant text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">›</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={type.link} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  VOIR LES PAGES CONNEXES →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Guidelines */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Directives d'envoi</h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Preuves nécessaires</h3>
              <p className="text-on-surface-variant text-sm">
                Toutes les propositions doivent inclure des preuves : captures d'écran, données des fichiers du jeu, horodatages vidéo ou étapes reproductibles. Les affirmations non vérifiées sont marquées « Sous investigation », avec crédit complet à qui les a découvertes.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Crédit et attribution</h3>
              <p className="text-on-surface-variant text-sm">
                Les contributeurs reçoivent un crédit avec nom (ou pseudo) sur la page correspondante. Les découvertes importantes sont mises en avant dans notre section Découvertes de la Communauté. Vous conservez la pleine propriété de vos découvertes.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Pas de spoilers sans avertissement</h3>
              <p className="text-on-surface-variant text-sm">
                Tous les détails de fins, conditions secrètes et révélations de l'intrigue doivent être accompagnés d'un avertissement de spoiler. Nous protégeons ceux qui jouent pour la première fois tout en documentant tout pour les collectionneurs.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Version du jeu</h3>
              <p className="text-on-surface-variant text-sm">
                Indiquez toujours la version du jeu lorsque vous rapportez des découvertes. Le contenu peut changer entre les mises à jour. Version actuelle connue : {CURRENT_VERSION} (vérifiée pour la dernière fois le {LAST_VERIFIED_LABEL}).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Prêt à envoyer ?</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">
            Envoyez votre découverte, théorie ou correction à notre équipe. Nous examinons chaque proposition dans un délai de 48 heures.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@freak-circus.com?subject=Community Submission: [Your Topic]"
              className="px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors border-2 border-primary shadow-[4px_4px_0px_#000]"
            >
              Envoyez votre proposition par e-mail
            </a>
            <Link
              href="/fr/faq"
              className="px-8 py-4 border border-outline/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-[JetBrains_Mono] text-sm uppercase"
            >
              Lire la FAQ
            </Link>
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Rejoignez la communauté</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Reddit</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Participez aux discussions sur r/visualnovels et r/horrorgaming. Partagez vos théories et découvertes avec la communauté.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">r/visualnovels · r/horrorgaming</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tumblr</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Suivez #freakcircus et #the-freak-circus pour du fan art, des théories et du contenu de la communauté.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">#freakcircus · #visualnovel</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">YouTube</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Regardez des gameplays, vidéos de théories et compilations de fins. Créez les vôtres et liez-les vers l'archive.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">Let&apos;s Plays · Vidéos de théories</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
            </p>
            <div className="flex gap-5 font-[JetBrains_Mono] text-xs tracking-widest">
              <Link href="/fr/" className="text-primary hover:underline">
                ← RETOUR À /FR/
              </Link>
              <Link href="/contribute" className="text-on-surface-variant hover:text-primary">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
