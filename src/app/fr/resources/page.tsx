import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Ressources Freak Circus | Graphiques à intégrer, guides à partager et liens",
  description:
    "Ressources intégrables gratuites pour les créateurs de contenu Freak Circus : graphiques de fins, guides de personnages, tier lists et cartes pour réseaux sociaux. Liez vers l'archive.",
  keywords: [
    "ressources Freak Circus",
    "embed Freak Circus",
    "graphique Freak Circus",
    "tier list Freak Circus",
    "infographie Freak Circus",
    "ressources visual novel",
    "guide intégrable",
  ],
  openGraph: {
    title: "Ressources Freak Circus — Contenu intégrable gratuit",
    description:
      "Ressources intégrables gratuites pour les créateurs de contenu : graphiques de fins, guides de personnages et cartes pour réseaux sociaux.",
    type: "website",
    url: "https://freak-circus.com/fr/resources",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/fr/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ressources Freak Circus — Contenu intégrable gratuit | Freak Circus Hub",
    description:
      "Graphiques de fins, guides de personnages et cartes pour réseaux sociaux. Liez vers l'archive.",
  },
};

const endingsStatusFr = `La build actuelle contient ${ENDINGS_CONFIRMED} fin confirmée («Missing»). La développeuse a listé ${ENDINGS_PLANNED} fins planifiées sur itch.io, mais aucune n'est encore implémentée.`;

const embeddableCharts = [
  {
    title: "Vue d'ensemble de toutes les fins",
    description: `Informations vérifiées sur les fins de The Freak Circus. ${ENDINGS_CONFIRMED} fin confirmée (Missing) plus ${ENDINGS_PLANNED} fins planifiées listées par la développeuse.`,
    url: "https://freak-circus.com/endings",
    pageHref: "/fr/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Endings Guide\">Freak Circus Endings Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["fins", "guide", "vérifié"],
  },
  {
    title: "Carte des routes des personnages",
    description: "Carte interactive des relations entre personnages montrant toutes les routes, dépendances et connexions cachées.",
    url: "https://freak-circus.com/characters",
    pageHref: "/fr/characters",
    embedCode: `<a href=\"https://freak-circus.com/characters\" title=\"Freak Circus Character Guide\">Freak Circus Characters</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["personnages", "routes", "carte"],
  },
  {
    title: "Tier list de difficulté des fins",
    description: "Informations sur les fins avec statut de vérification. Seul «Missing» est confirmé — les fins planifiées sont clairement étiquetées.",
    url: "https://freak-circus.com/endings",
    pageHref: "/fr/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Ending Guide\">Ending Verification Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["fins", "vérification", "guide"],
  },
  {
    title: "Guide des points de sauvegarde",
    description: "Emplacements de sauvegarde essentiels pour toutes les routes avec explications des compteurs cachés.",
    url: "https://freak-circus.com/walkthroughs/save-guide",
    pageHref: "/fr/guides/save-resume",
    embedCode: `<a href=\"https://freak-circus.com/walkthroughs/save-guide\" title=\"Freak Circus Save Guide\">Save Points Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["sauvegarde", "guide", "essentiel"],
  },
];

const socialCards = [
  {
    platform: "Reddit",
    title: "Les fins de The Freak Circus — ce qui est vraiment confirmé vs planifié",
    body: `Je suis la situation des fins dans The Freak Circus de près. ${endingsStatusFr}\n\nGuide vérifié : https://freak-circus.com/endings\n\nCeci est une archive maintenue par des fans, sans affiliation avec la développeuse. Les corrections sont les bienvenues !`,
    subreddit: "r/visualnovels",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus suit-il vos parties ? Observations de la communauté",
    body: "Certains joueurs rapportent que le dialogue semble changer après des parties répétées dans The Freak Circus. On débat pour savoir s'il s'agit d'un design intentionnel ou d'une perception du joueur.\n\nObservations de la communauté : https://freak-circus.com/theories/pierrot-remembers-routes\n\nQuelqu'un d'autre a remarqué ? Le jeu est gratuit sur itch.io.",
    subreddit: "r/horrorgaming",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus — analyse communautaire du comportement de Pierrot entre les parties",
    body: "Je documente le dialogue de Pierrot au fil de plusieurs parties. Certains joueurs rapportent des changements qui font référence à des parties antérieures, mais cela n'a pas été vérifié de manière indépendante.\n\nAnalyse communautaire : https://freak-circus.com/theories/pierrot-remembers-routes\n\nLe jeu est gratuit sur itch.io si vous voulez vérifier par vous-même.",
    subreddit: "r/visualnovels",
  },
  {
    platform: "Tumblr",
    title: "Les fins de The Freak Circus — guide vérifié avec ce qui est confirmé et ce qui est planifié",
    body: `Pour celles et ceux qui sont curieux des fins de The Freak Circus :\n\n✅ 1 fin confirmée ('Missing' — mauvaise fin)\n📋 4 fins planifiées listées par la développeuse (pas encore dans le jeu)\n⚠️ Le jeu est encore en ${CURRENT_VERSION}\n\nGuide vérifié : https://freak-circus.com/endings\nGuides des personnages : https://freak-circus.com/characters\n\n#freakcircus #the-freak-circus #visualnovel #horrorgame #indiegame`,
    tags: ["freakcircus", "visualnovel", "horrorgame"],
  },
  {
    platform: "Tumblr",
    title: "Analyse du personnage Pierrot — pourquoi c'est le protagoniste de horror VN le plus complexe",
    body: "Pierrot dans The Freak Circus n'est pas qu'un triste clown — c'est un personnage qui semble SE SOUVENIR de vos choix entre les parties. La communauté a documenté des changements de dialogue qui font référence à des parties antérieures.\n\nAnalyse complète : https://freak-circus.com/characters/pierrot\n\nLa métanarrative de ce jeu est vraiment troublante. Il est gratuit sur itch.io.\n\n#freakcircus #pierrot #visualnovel #horrorgame #characteranalysis",
    tags: ["freakcircus", "pierrot", "characteranalysis"],
  },
];

const quickLinks = [
  { label: "Guide des fins", href: "/fr/endings", description: `${ENDINGS_CONFIRMED} confirmée + ${ENDINGS_PLANNED} planifiées` },
  { label: "Guides des personnages", href: "/fr/characters", description: "Walkthroughs de route pour chaque personnage" },
  { label: "Walkthroughs", href: "/fr/walkthroughs", description: "Guides jour par jour pour toutes les routes" },
  { label: "Archive du lore", href: "/fr/lore", description: "Chronologie, symboles et significations cachées" },
  { label: "Théories de la communauté", href: "/fr/theories", description: "Enquêtes et analyses de fans" },
  { label: "Guide de sauvegarde", href: "/fr/guides/save-resume", description: "Emplacements clés de sauvegarde et compteurs cachés" },
];

export default function FrResourcesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[40vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">INTÉGRER</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">PARTAGER</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">LIEN</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Ressources à lier et à partager
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Contenu intégrable gratuit pour les créateurs de contenu, éditeurs de wikis et membres de la communauté. Liez vers l'archive et aidez les joueurs à trouver les informations dont ils ont besoin.
          </p>
        </div>
      </section>

      {/* Graphiques et guides intégrables */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Graphiques et guides intégrables</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Copiez l'extrait HTML pour intégrer ces ressources dans votre wiki, blog ou post de forum. Les extraits ci-dessous ont le texte d'ancrage en anglais pour que les liens fonctionnent sur des sites tiers ; nous ne demandons qu'un lien retour vers Freak Circus Hub.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {embeddableCharts.map((chart) => (
              <div key={chart.title} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">{chart.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{chart.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {chart.tags.map((tag) => (
                    <span key={tag} className="font-[JetBrains_Mono] text-xs px-2 py-1 border border-outline/30 text-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-surface border border-outline/20 p-3 mb-4">
                  <code className="text-xs text-on-surface-variant break-all">{chart.embedCode}</code>
                </div>
                <Link href={chart.pageHref} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  VOIR LA PAGE →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Posts prêts à l'emploi */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Posts prêts à l'emploi</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Posts pré-écrits pour Reddit, Tumblr et d'autres plateformes. Copiez, personnalisez et publiez — ajoutez simplement votre propre expérience.
          </p>
          <div className="space-y-6">
            {socialCards.map((card) => (
              <div key={card.title} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-[JetBrains_Mono] text-xs px-3 py-1 bg-primary text-surface">{card.platform}</span>
                  {card.subreddit && (
                    <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{card.subreddit}</span>
                  )}
                </div>
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <div className="bg-surface border border-outline/20 p-4 mb-4">
                  <pre className="text-sm text-on-surface-variant whitespace-pre-wrap font-sans">{card.body}</pre>
                </div>
                {card.tags && (
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span key={tag} className="font-[JetBrains_Mono] text-xs text-primary">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annuaire de liens rapides */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Annuaire de liens rapides</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-surface-container border border-outline/20 p-4 hover:border-primary transition-colors group"
              >
                <div className="font-[JetBrains_Mono] text-xs text-primary mb-1">LIEN DIRECT</div>
                <div className="font-[Epilogue] text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </div>
                <div className="text-on-surface-variant text-sm mt-1">{link.description}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mt-2 break-all">
                  freak-circus.com{link.href}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Barre de pied de page */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/fr/" className="text-primary hover:underline">
              ← RETOUR /FR/
            </Link>
            <Link href="/resources" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
