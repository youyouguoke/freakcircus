import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { FR_FOOTER_NOTE, FR_STATUS_LABELS } from "@/i18n/fr";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Tracker de sortie du Jour 3 de The Freak Circus — Pas de date annoncée (vérifié) | Français",
  description:
    "Tracker vérifié pour The Freak Circus Jour 3 : aucune date de sortie officielle annoncée, aucun build public. Dernière vérification contre les sources officielles — mises à jour confirmées, rumeurs démystifiées et où consulter les nouvelles officielles.",
  keywords: [
    "The Freak Circus Jour 3 date de sortie",
    "Freak Circus v0.3",
    "sortie du Jour 3",
    "mise à jour Freak Circus",
    "Jour 3 confirmé",
    "développement Freak Circus",
    "statut du Jour 3",
    "roadmap Freak Circus",
  ],
  openGraph: {
    title: "Tracker de sortie du Jour 3 de The Freak Circus — Pas de date annoncée (vérifié)",
    description:
      "Tracker vérifié pour The Freak Circus Jour 3 : aucune date de sortie officielle annoncée, aucun build public. Mises à jour confirmées, rumeurs démystifiées et sources officielles.",
    type: "article",
    url: "https://freak-circus.com/fr/day-3",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tracker de sortie du Jour 3 de The Freak Circus — Pas de date annoncée (vérifié)",
    description:
      "Tracker vérifié pour The Freak Circus Jour 3 : aucune date de sortie officielle annoncée, aucun build public. Mises à jour confirmées, rumeurs démystifiées et sources officielles.",
  },
  alternates: {
    canonical: "https://freak-circus.com/fr/day-3",
  },
};

const LAST_VERIFIED = "2026-12-30";

/* Badge de statut de vérification : quatre couleurs, libellés français
   (alignés sur FR_STATUS_LABELS de src/i18n/fr.ts) */
const badge = {
  confirmed: "bg-primary/15 text-primary border-primary/40",
  unknown: "bg-surface-container text-on-surface-variant border-outline/30",
  unverified: "bg-blood/10 text-blood border-blood/40",
  theory: "bg-tertiary/10 text-tertiary border-tertiary/40",
} as const;

type BadgeKind = keyof typeof badge;

const badgeLabels: Record<BadgeKind, string> = {
  confirmed: FR_STATUS_LABELS.confirmed, // « Confirmé »
  unknown: "Non annoncé",
  unverified: FR_STATUS_LABELS.unverified, // « Non confirmé »
  theory: FR_STATUS_LABELS.theory, // « Théorie »
};

function StatusBadge({ kind, children }: { kind: BadgeKind; children?: React.ReactNode }) {
  return (
    <span className={`font-[JetBrains_Mono] text-[11px] px-2 py-0.5 border whitespace-nowrap ${badge[kind]}`}>
      {children ?? badgeLabels[kind]}
    </span>
  );
}

const faqData = [
  {
    q: "Quelle est la date de sortie du Jour 3 de The Freak Circus ?",
    a: "Aucune date de sortie officielle n'a été annoncée. La développeuse n'a fourni ni date précise, ni fenêtre d'accès bêta, ni build jouable pour le Jour 3.",
  },
  {
    q: "Le Jour 3 est-il confirmé ?",
    a: "Le Jour 3 est en développement actif — confirmé par la roadmap publique de la développeuse et ses mises à jour hebdomadaires. Mais « en développement » n'est pas équivalent à « sorti » ou à « date annoncée ».",
  },
  {
    q: "Le Jour 3 est-il en bêta ?",
    a: "Un bêta fermé est en cours : la développeuse a confirmé le 29 octobre 2026 que les premiers tests bêta étaient en cours, et la mise à jour hebdomadaire du 30 octobre décrit la correction de parties du bêta. Il n'existe ni inscription publique, ni fenêtre, ni build de bêta publique.",
  },
  {
    q: "Puis-je jouer au Jour 3 maintenant ?",
    a: `Non. Il n'existe aucun build, bêta ou accès anticipé public du Jour 3. La version publique actuelle est ${CURRENT_VERSION}. Tout site proposant un téléchargement du Jour 3, un APK ou une version fuitée est non vérifié et potentiellement dangereux.`,
  },
  {
    q: "Mes sauvegardes seront-elles compatibles avec le Jour 3 ?",
    a: "La développeuse n'a pas confirmé les détails de compatibilité des sauvegardes. Selon les pratiques typiques des visual novels, les sauvegardes peuvent être reprises, mais rien n'est garanti.",
  },
  {
    q: "Quel contenu le Jour 3 inclura-t-il ?",
    a: "Aucune liste de contenu officielle n'a été publiée. Les spéculations de la communauté incluent de nouvelles fins, des routes de personnages étendues et l'histoire du Preneur de billets — mais rien de tout cela n'est confirmé.",
  },
  {
    q: "Les vidéos YouTube du Jour 3 sont-elles réelles ?",
    a: "Non. À la dernière vérification, aucun build public du Jour 3 n'existe. Les vidéos YouTube prétendant montrer du contenu du Jour 3, des fuites ou des scènes débloquées utilisent du contenu fabriqué, moddé ou spéculatif.",
  },
  {
    q: "Que faire en attendant le Jour 3 ?",
    a: `Jouez au build actuel ${CURRENT_VERSION}. Le build actuel contient 1 fin confirmée (« Missing »). La développeuse a prévu ${ENDINGS_PLANNED} fins supplémentaires, mais aucune n'est encore implémentée. Lisez les archives du lore et sauvegardez avant chaque choix important.`,
  },
];

/* Tableau de statut de sortie : élément / statut / base */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "Date de sortie du Jour 3", kind: "unknown", status: "Non annoncée", note: "Aucune date n'a jamais été communiquée par la développeuse" },
  { item: "Build jouable public", kind: "unknown", status: "Aucun", note: `itch.io sert toujours ${CURRENT_VERSION} (${RELEASED_DAYS_LABEL})` },
  { item: "Annonce officielle de sortie", kind: "unknown", status: "Non faite", note: "Aucun article de sortie sur les canaux officiels" },
  { item: "Avancement du développement", kind: "confirmed", status: "Tests bêta du Jour 3 en cours (depuis octobre 2026)", note: "Publication de la développeuse du 29-10-2026 + mise à jour hebdomadaire du 27-11-2026 (images, dialogues et son d'une route enfin synchronisés ; une fin ajoutée terminée à 100 %) + mise à jour programmation du 2026-12-11 (programmation uniquement proche de la moitié) + mise à jour de progrès global du 2026-12-19 (mise à jour « réellement à moitié terminée » — tout fonctionne, quelques artworks restants ; deux fins mauvaises incluses)" },
  { item: "Bêta publique", kind: "unknown", status: "Non disponible", note: "Bêta fermé uniquement ; aucune inscription ni fenêtre annoncée" },
  { item: "Disponibilité du « Chapitre 3 »", kind: "unknown", status: "Non confirmée", note: "« Chapitre 3 » est le nom donné par la communauté à la même mise à jour du Jour 3" },
];

const officiallyConfirmed = [
  "La mise à jour est en développement actif par la créatrice unique (publication de clarification du canon, 2026-10-05).",
  "Le scénario de la mise à jour est terminé ; la programmation et l'art restent à faire (roadmap + mises à jour hebdomadaires depuis mi-2026).",
  "Un bêta fermé est en cours : les premiers tests bêta ont commencé avant le 2026-10-29 ; la semaine du 2026-10-30 a été consacrée à corriger des parties du bêta pour la justesse et la présentation (publications officielles, 2026-10-29 / 2026-10-30).",
  "Le bêta du Jour 3 couvre environ 30 à 40 % de ce que la mise à jour inclura — l'estimation de portée de la développeuse elle-même, pas un calendrier (mise à jour hebdomadaire, 2026-10-16).",
  "La développeuse souhaite sortir la mise à jour d'ici la fin de l'année mais ne peut explicitement pas promettre de date (AMA officiel, 2026-08-28).",
  `Le build public actuel est ${CURRENT_VERSION} avec une fin confirmée (« Missing ») ; ${ENDINGS_PLANNED} fins supplémentaires sont prévues mais pas encore implémentées (planification de la FAQ officielle + vérification en jeu).`,
  "Seuls les blogs officiels et les réseaux sociaux officiels comptent comme confirmation du canon ; les blogs personnels des modérateurs ne comptent pas (déclaration de la développeuse, 2026-10-05).",
];

/* Veille sur la désinformation : on répond aux affirmations, on ne nomme aucun site */
const misinformationWatch = [
  {
    claim: "« Téléchargement complet du Jour 3 » ou fichiers APK du Jour 3",
    evidence: `Aucun build public du Jour 3 n'existe ; la seule distribution légitime est la page itch.io officielle, qui sert toujours ${CURRENT_VERSION} (vérifié le ${LAST_VERIFIED}). Les copies non autorisées sont souvent accompagnées d'adware.`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "FAUX / DANGEREUX",
  },
  {
    claim: "Gameplay fuité du Jour 3 ou vidéos de scènes débloquées",
    evidence: "Sans build public ni fuite disponible, des images présentées comme le Jour 3 ne peuvent pas provenir du vrai jeu. Les contenus fabriqués, moddés ou spéculatifs sont courants dans ce créneau.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "PAS UN VRAI GAMEPLAY",
  },
  {
    claim: "Dates de sortie précises du Jour 3 partagées sur les réseaux sociaux",
    evidence: "La développeuse a déclaré qu'il n'y a pas de calendrier fixe et qu'elle ne peut promettre de date (AMA officiel, 2026-08-28). Toute date précise non publiée via les canaux officiels ne provient pas de la développeuse.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "PAS OFFICIEL",
  },
  {
    claim: "Guides détaillés des mécaniques, statistiques et fins du Jour 3",
    evidence: "Le bêta fermé ne couvre qu'environ 30 à 40 % de la mise à jour (estimation de la développeuse, 2026-10-16) et les dialogues sont encore en cours de finalisation (2026-10-30). Des guides de mécaniques complètes avant la sortie relèvent de la spéculation, pas de la vérification.",
    verdict: "theory" as BadgeKind,
    verdictLabel: "SPÉCULATION",
  },
  {
    claim: "« Le Jour 3 est annulé / abandonné »",
    evidence: "Contredit par les mises à jour hebdomadaires de développement jusqu'au 2026-12-19 et par le bêta fermé en cours (publications officielles).",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "CONTREDIT",
  },
];

const officialSources = [
  {
    name: "Page itch.io officielle",
    url: "https://garula.itch.io/the-freak-circus",
    note: "Build public actuel, fichiers, et seul téléchargement légitime.",
  },
  {
    name: "Devlog itch.io officiel",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "Articles de sortie et annonces de version, directement de la développeuse.",
  },
  {
    name: "Blog officiel TFC",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "Mises à jour hebdomadaires de développement du Jour 3 et déclarations de la développeuse, publiées sur le Tumblr officiel de la créatrice (@freakcircusofhorrors).",
  },
  {
    name: "Comptes sociaux de la développeuse",
    url: null,
    note: "Roadmap Tumblr de la créatrice et comptes X officiels. Selon la développeuse (2026-10-05), ce sont les canaux de confirmation du canon.",
  },
];

const changeLog = [
  {
    date: "2026-12-30",
    change: "Sources vérifiées : ajout de la note du 2026-12-23 « Quick note about Lolja! » (Lolja vérifie une à une les commandes internationales par e-mail ; promo 2 pour 1 avec poster jusqu'au 2027-01-07), du post de fêtes du 2026-12-25 (vœux de l'équipe — aucune info de développement), du post Patreon de la créatrice du 2026-12-26 (« Sorry guys » : mise à jour hebdomadaire reportée au mercredi 30 décembre, « beaucoup à montrer » promis) et du post du 2026-12-29 « Last call before the curtain falls~ » (la campagne officielle de deskmats avec EpicDesk et SnowDay Media se termine le 31-12-2026). Sitemap Patreon également vérifié : l'activité la plus récente est l'extra « Echoes of the past - Doctor » du 24-12-2026 et le vote « Echoes of the Past - vote » du 29-12-2026 — aucun post de développement. L'itch.io officiel sert toujours v0.2 (quatre fichiers) ; devlog inchangé ; dernier post Bluesky de la créatrice le 2026-12-16. Statut inchangé : aucune date de sortie, aucun build public.",
    source: "Blog officiel TFC (2026-12-23, 2026-12-25, 2026-12-29), Patreon de la créatrice (2026-12-26), sitemap Patreon, page et devlog officiels itch.io",
    reason: "Vérification hebdomadaire programmée des canaux officiels.",
  },
  {
    date: "2026-12-23",
    change: "Sources vérifiées : ajout de la mise à jour hebdomadaire du blog officiel du 2026-12-19 (« More update - Day 3 » : la mise à jour est « réellement à moitié terminée » dans son ensemble — tout fonctionne, quelques artworks restants ; deux fins mauvaises, nouvelles transitions et effets de texte ; au moins 2 314 lignes de code et plus de 30 nouvelles images ; AMA suspendue jusqu'à la résolution des problèmes de boutique), de l'extra « Echoes of the past » de Harlequin du 2026-12-18 (gagnant du vote Patreon), de « Official translators results #2 » du 2026-12-21 (bengali, coréen, espagnol et turc — 17 langues avec traducteur officiel ; candidatures ouvertes) et du post « Prorrogação! » du 2026-12-21 (promotion Lolja prolongée jusqu'au 2027-01-07). L'itch.io officiel sert toujours v0.2 (quatre fichiers) ; devlog inchangé ; dernier post Bluesky de la créatrice le 2026-12-16. Statut inchangé : aucune date de sortie, aucun build public.",
    source: "Blog officiel TFC (2026-12-18, 2026-12-19, 2026-12-21 ×2), Bluesky de la créatrice (2026-12-16), page et devlog officiels itch.io",
    reason: "Vérification hebdomadaire programmée des canaux officiels.",
  },
  {
    date: "2026-12-16",
    change: "Sources vérifiées : ajout de la mise à jour hebdomadaire du blog officiel du 2026-11-27 (images, dialogues et son d'une route fonctionnant enfin ensemble ; une fin ajoutée au scénario terminée à 100 % ; passage à une autre route ; introduction façon Jour 2 et saisie du nom fonctionnelles), du post du 2026-12-04 (rythme bimensuel confirmé, boutique en phase de test, Harlequin remporte le sondage Patreon pour le prochain « Echoes of the Past », giveaways EpicDesk/SnowDay en préparation) et de la brève mise à jour du 2026-12-11 (programmation très proche de la moitié du jeu en termes de programmation uniquement ; dialogues programmés avant les artworks, donc surtout des écrans noirs pour l'instant), ainsi que du giveaway Bluesky de la créatrice du 2026-12-13 avec EpicDesk/SnowDay (6 gagnants, participation gratuite, fin le 20 décembre à 23h59 heure de Brasília). L'itch.io officiel sert toujours les quatre fichiers en v0.2 ; devlog inchangé. Statut inchangé : aucune date de sortie, aucun build public.",
    source: "Blog officiel TFC (2026-11-27, 2026-12-04, 2026-12-11), Bluesky de la créatrice (2026-12-13), page et devlog officiels itch.io",
    reason: "Vérification hebdomadaire programmée des canaux officiels.",
  },
  {
    date: "2026-11-25",
    change: "Sources vérifiées : ajout de la mise à jour rapide du blog officiel du 2026-11-20 (progrès significatifs sur la mise à jour ; intégration du paiement de la boutique de merch défaillante et en test ; mise à jour détaillée avec images promise pour la semaine suivante) et du retour du Bluesky du créateur le 2026-11-24 (desk mats officiels The Freak Circus annoncés en collaboration avec EpicDesk et SnowDay Media — deux designs, disponibles jusqu'au 31 décembre, 20 % de réduction pour l'achat des deux ; posts réguliers le vendredi repris). Statut inchangé : pas de date de sortie, pas de build public.",
    source: "Blog officiel TFC (mise à jour rapide 2026-11-20), Bluesky du créateur (2026-11-24)",
    reason: "Vérification hebdomadaire programmée des canaux officiels.",
  },
  {
    date: "2026-11-18",
    change: "Sources vérifiées : ajout des entrées de rythme du blog officiel — 2026-11-13 (avis de retard lié à la coupure de courant/connexion) et 2026-11-17 (extra « Echoes of the Past » issu du vote Patreon, comblant le retard ; hebdo de progression toujours en attente). Statut inchangé : pas de date de sortie, pas de build public.",
    source: "Blog officiel TFC (avis du 2026-11-13, post du 2026-11-17)",
    reason: "Vérification hebdomadaire programmée des canaux officiels.",
  },
  {
    date: "2026-11-05",
    change: "Page restructurée en Tracker de sortie : en-tête de statut de vérification, tableau de statut de sortie, mises à jour vérifiées en ordre chronologique inverse, veille sur la désinformation, et ce journal des modifications.",
    source: "Éditorial (ce site)",
    reason: "Rendre le statut de vérification et l'historique des mises à jour explicites ; aucun fait officiel nouveau depuis la dernière vérification des sources.",
  },
  {
    date: "2026-11-04",
    change: "Sources vérifiées ; statut inchangé : pas de date de sortie, pas de build public. Ajout de la déclaration du bêta fermé du 2026-10-29 et de la mise à jour hebdomadaire du 2026-10-30.",
    source: "Blog officiel TFC (publication du 2026-10-29, mise à jour hebdomadaire du 2026-10-30)",
    reason: "Vérification hebdomadaire planifiée des canaux officiels.",
  },
  {
    date: "2026-11-07",
    change: "Sources vérifiées contre les canaux officiels ; 4 entrées vérifiées ajoutées à la chronologie (2026-11-06, 2026-10-30, 2026-10-23, 2026-10-16, toutes du Weekly Update du blog officiel TFC) ; avancement du développement mis à jour : tests bêta du Jour 3 en cours (depuis octobre 2026).",
    source: "Blog officiel TFC (Weekly Update, vérifié via le RSS du blog officiel)",
    reason: "Vérification hebdomadaire programmée contre les canaux officiels.",
  },
];

const timelineEvents = [
  {
    date: "Début 2025",
    signal: "La page itch.io officielle indique que l'histoire se poursuit pour un jour de jeu supplémentaire, toujours en développement",
    source: "Page itch.io officielle",
    status: "Officiel — confirme l'orientation du développement",
  },
  {
    date: "Mi-2025",
    signal: "Les discussions communautaires s'intensifient ; les joueurs commencent à poser des questions sur le Jour 3 dans les commentaires itch.io et sur les réseaux sociaux",
    source: "Commentaires itch.io, Reddit, Tumblr",
    status: "Observation communautaire — pas un signal de sortie",
  },
  {
    date: "Fin 2025",
    signal: "Des notes liées à la créatrice mentionnent des progrès sur le scénario de la nouvelle mise à jour",
    source: "Tumblr de la créatrice",
    status: "Signal de progrès — pas de build public ni de date",
  },
  {
    date: "Début 2026",
    signal: "La créatrice confirme que le scénario de la nouvelle mise à jour est terminé ; la correction du code et l'élimination des bugs mineurs sont en cours",
    source: "Tumblr de la créatrice / rapport communautaire",
    status: "Signal de progrès — plus fort qu'une absence de nouvelles, mais pas une date de sortie",
  },
  {
    date: "Mi-2026",
    signal: "Des vidéos et Shorts YouTube utilisent des titres de type « fuite du Jour 3 » ou « scène débloquée »",
    source: "YouTube",
    status: "Contenu communautaire non vérifié — ne prouve pas l'existence d'un build jouable",
  },
  {
    date: "2026-07-08",
    signal: `Page itch.io officielle, devlog et Tumblr de la créatrice vérifiés. itch.io affiche toujours les fichiers publics ${CURRENT_VERSION} ; le dernier élément visible du devlog est une mise à jour de langue chinoise, pas un avis de sortie du Jour 3`,
    source: "itch.io officiel + devlog + Tumblr de la créatrice",
    status: "Aucun build public officiel du Jour 3 confirmé",
  },
  {
    date: "2026-07-10",
    signal: "Le blog officiel TFC annonce que le développement de la prochaine mise à jour est en cours après le nettoyage du code ; le premier bulletin hebdomadaire de développement du Jour 3 est disponible sur Patreon",
    source: "Blog officiel TFC",
    status: "Progrès de développement confirmé — pas une annonce de build jouable",
  },
  {
    date: "2026-07-17",
    signal: "Le bulletin hebdomadaire public indique que le travail en est encore au début du scénario du Jour 3, avec plusieurs nouveaux sprites ajoutés, deux arrière-plans mis à jour et une longue scène de café en cours",
    source: "Blog officiel TFC",
    status: "Détail de développement public confirmé — pas une annonce de build jouable",
  },
  {
    date: "2026-07-24",
    signal: "Le bulletin hebdomadaire public indique qu'une bonne partie de la scène du café est déjà programmée ; il manque encore quelques sprites simples, des placeholders temporaires pourraient être utilisés, et ces sprites pourraient être terminés après les tests bêta",
    source: "Blog officiel TFC",
    status: "Progrès de programmation confirmé — pas une bêta publique ni une date de sortie",
  },
  {
    date: "Vérifié le 2026-08-03",
    signal: "La checklist de la roadmap de la créatrice marque comme terminés l'écriture du scénario, sa révision et les corrections de l'ancien code et des bugs ; « Commencer à programmer la mise à jour » est la prochaine étape non cochée",
    source: "Roadmap Tumblr de la créatrice",
    status: "Checklist de jalons confirmée — progrès seulement, pas une sortie ni une date",
  },
  {
    date: "2026-08-07",
    signal: "Bulletin hebdomadaire : une autre petite section ajoutée ; des builds de test rudimentaires servent à vérifier que les scènes à embranchements fonctionnent ; la carte floutée des chemins branchés s'agrandit — les choix peuvent changer les scènes et parfois le dialogue lui-même ; plusieurs variantes de la scène du café existent",
    source: "Blog officiel TFC",
    status: "Progrès de programmation confirmé — pas une annonce de build jouable",
  },
  {
    date: "2026-08-14",
    signal: "Bulletin hebdomadaire : bons progrès dans la programmation des dialogues ; la prochaine étape est l'identification des nouveaux assets — au moins deux nouvelles illustrations plus des modifications d'arrière-plans ; une scène à venir préférée de la développeuse a été teasée, avec des captures d'écran promises",
    source: "Blog officiel TFC",
    status: "Progrès de programmation confirmé — pas une annonce de build jouable",
  },
  {
    date: "2026-08-22",
    signal: "Bulletin hebdomadaire : tous les dialogues du café ajustés et les scènes peaufinées pour le rythme ; les branches de choix cassées reconstruites pour fonctionner sans affecter les autres choix ; la développeuse note qu'elle n'a pas encore atteint « la partie la plus intéressante du café »",
    source: "Blog officiel TFC",
    status: "Progrès de polish/restructuration confirmé — pas une annonce de build jouable",
  },
  {
    date: "2026-08-28",
    signal: "Publication AMA : la développeuse déclare que les tests bêta de la mise à jour prennent beaucoup de temps ; elle souhaite sortir la mise à jour d'ici la fin de l'année mais précise explicitement qu'elle ne peut rien promettre",
    source: "Blog officiel TFC (AMA 2, partie 24)",
    status: "Déclaration officielle sur la fenêtre de sortie — une aspiration, pas une date ni une garantie",
  },
  {
    date: "2026-08-29",
    signal: "Bulletin hebdomadaire : la développeuse a travaillé exclusivement sur la boutique et le jeu, avec de bons progrès sur la partie initiale ; traduction et configuration lourdes des dialogues ; nouveaux sprites décidés pour Arlequin, Pierrot et le Bouffon, avec des captures d'écran partagées",
    source: "Blog officiel TFC",
    status: "Progrès artistique/programmation confirmé — pas une annonce de build jouable",
  },
  {
    date: "2026-09-04",
    signal: "Avis du blog : pas d'AMA ni de bulletin hebdomadaire cette semaine-là (annonce de l'équipe du blog, pas un jalon de développement)",
    source: "Avis du blog officiel TFC",
    status: "Simple note de rythme — aucun signal dans un sens ou dans l'autre",
  },
  {
    date: "2026-09-12",
    signal: "Bulletin hebdomadaire : de retour après quelques jours de repos ; bons progrès sur le code, les ajustements et les corrections ; travail en cours sur une section compliquée avec de nombreux choix et embranchements, les tests pourraient donc prendre plus de temps ; atteinte l'une des parties préférées de la développeuse (capture promise pour la semaine suivante) ; arrière-plans et sprites corrigés ; corrections du sprite du Docteur prévues une fois ses scènes atteintes",
    source: "Blog officiel TFC",
    status: "Progrès de programmation confirmé — pas une annonce de build jouable",
  },
  {
    date: "2026-09-18",
    signal: "Bulletin hebdomadaire : l'une des routes est déjà presque entièrement fonctionnelle ; bugs visuels et erreurs de dialogue corrigés ; au moins 3 ou 4 nouveaux croquis placeholder lancés, avec des variantes pour certaines scènes ; la développeuse explique pourquoi un bug unique (par exemple un sprite de boss qui refuse d'apparaître) peut prendre des jours à corriger",
    source: "Blog officiel TFC",
    status: "Progrès de programmation/art confirmé — pas une annonce de build jouable ni de date de sortie",
  },
  {
    date: "2026-09-25",
    signal: "Bulletin hebdomadaire : les choix de la scène du café nécessitaient plus de polish, la programmation a donc avancé vers la scène suivante ; plus de croquis et de nouveaux arrière-plans prévus, les arrière-plans étant possiblement gérés par un collaborateur pendant que la développeuse travaille sur les sprites et le code ; la développeuse dit être presque à mi-chemin du contenu prévu pour le test bêta (estimation auto-déclarée, pas un calendrier) ; semaine retardée par un autre upload illégal sur Google Play — la développeuse prévoit une sortie mobile Google Play officielle payante et l'annoncera quand elle sera en ligne",
    source: "Blog officiel TFC",
    status: "Progrès confirmé + déclaration sur la portée du bêta — l'estimation à mi-chemin n'est ni une bêta ni une date de sortie",
  },
  {
    date: "2026-10-03",
    signal: "Note de la développeuse en lieu et place du bulletin hebdomadaire : mise à jour de la semaine sautée à cause d'une surcharge de travail ; la programmation avance bien malgré les nouveaux assets nécessaires aux nouvelles scènes ; nouveau compte X officiel Japon & Corée (@FreakCircusJPKR) annoncé ; un arrangement possible pour les fans brésiliens mentionné comme incertain ; nouveau comic canon publié (décrit par la développeuse comme triste)",
    source: "Blog officiel TFC (« Just a Hi! »)",
    status: "Note de rythme + déclaration de progrès — pas une annonce de build jouable ni de date de sortie",
  },
  {
    date: "2026-10-05",
    signal: "Déclaration de la développeuse : elle confirme être toujours la seule créatrice et développeuse de TFC ; clarification des limites du canon — seuls les blogs officiels et les réseaux sociaux officiels comptent comme confirmation canonique, les blogs personnels des modérateurs ne sont pas officiels ; les membres du cirque se traitent comme une famille, ne sont pas liés par le sang, et il n'y a pas de couples entre personnages n'impliquant pas le MC ; e-mail de support fourni (support@garulastudio.com)",
    source: "Blog officiel TFC (« Neko here »)",
    status: "Déclaration officielle de clarification du canon — confirme un développement actif par une seule personne, pas un signal de sortie",
  },
  {
    date: "2026-10-09",
    signal: "Bulletin hebdomadaire : la développeuse a passé la semaine sur le code et la boutique, donc pas de nouvel art à montrer (placeholders en cours d'utilisation) ; elle explique le workflow de programmation « d'abord rudimentaire » (scènes programmées comme des croquis, l'art et le polish viennent après les décisions sur les scènes) ; décision d'ajouter une nouvelle scène très courte qui mentionne brièvement Colombine ; Colombine sera bientôt dessinée pour que les scènes de flashback aient des silhouettes correctement définies sans trop révéler de détails ; préparation également d'une surprise pour la communauté fan brésilienne",
    source: "Blog officiel TFC (« Weekly Quick Update - Day3 »)",
    status: "Progrès de programmation/contenu confirmé — pas une annonce de build jouable ni de date de sortie",
  },
  {
    date: "2026-10-16",
    signal: "Bulletin hebdomadaire (plus court) : la développeuse a pris quelques jours de repos pour sa santé après une période stressante ; une partie du test bêta du Jour 3 est terminée — il ne reste qu'un autre chemin de choix et l'activation de la saisie du nom du joueur avant qu'il soit prêt pour les tests ; le bêta couvre environ 30 à 40 % de ce que la mise à jour inclura ; contrefaçons de la peluche Pierrot signalées, la boutique officielle reste Gimme Swag",
    source: "Blog officiel TFC (« Weekly Update! - Day3 »)",
    status: "Déclaration de progrès du bêta confirmée — une partie du bêta presque prête pour les testeurs, pas une bêta publique ni une date de sortie",
  },
  {
    date: "2026-10-23",
    signal: "Bulletin hebdomadaire : le bug de saisie du nom du joueur reste non résolu mais contourné en sautant cette partie pour l'instant ; la majeure partie de ce qui sera inclus dans le bêta est déjà terminée et fonctionnelle ; il ne reste que quelques ajustements, puis les variables des choix précédents des Jours 2 et 3 seront ajoutées plus tard ; la développeuse souligne que la préparation du bêta (faire fonctionner les choix avant que tout soit prêt) est l'une des parties les plus chronophages ; interactions d'arrière-plan ajoutées pour l'atmosphère",
    source: "Blog officiel TFC (« Weekly Update! - Day3 »)",
    status: "Déclaration de progrès du bêta confirmée — la plupart du contenu du bêta fonctionne, pas une bêta publique ni une date de sortie",
  },
  {
    date: "2026-10-29",
    signal: "Publication communautaire de la développeuse (« Hellu! ») : les premiers tests bêta sont déjà en cours, et elle dit pouvoir bientôt passer au reste du jeu — décrit comme une autre grande étape vers la mise à jour ; la publication inclut aussi une déclaration sur la conduite communautaire contre l'intimidation",
    source: "Blog officiel TFC (publication de la créatrice)",
    status: "Déclaration de bêta fermé confirmée — des tests en cours ne sont pas une bêta publique ni une date de sortie",
  },
  {
    date: "2026-10-30",
    signal: "Bulletin hebdomadaire : la semaine a été consacrée à corriger différentes parties du bêta pour que tout fonctionne correctement et soit présenté clairement ; certains placeholders seront conservés pour plus tard, mais avec la base du bêta en place, la développeuse s'attend à ce que le travail restant avance beaucoup plus vite ; certains dialogues de personnages ne sont pas encore totalement finalisés et pourraient changer",
    source: "Blog officiel TFC (« Weekly Update! - Day3 »)",
    status: "Déclaration de polish du bêta confirmée — bêta fermé en cours, pas une bêta publique ni une date de sortie",
  },
  {
    date: "2026-11-06",
    signal: "Développeuse : les tests bêta du Jour 3 ont commencé ; les problèmes trouvés dans les premiers builds bêta sont en cours de correction ; une nouvelle scène de Columbina a été ajoutée ; l'animation de transition de la nouvelle scène contient un fort effet de secousse (sera atténué).",
    source: "Blog officiel TFC (Weekly Update)",
    status: "Vérifié",
  },
  {
    date: "2026-11-13",
    signal: "Avis sur le blog (équipe de modération) : la développeuse rencontre des problèmes de connexion (coupure de courant), donc les publications de la semaine — y compris la mise à jour hebdomadaire — sont retardées",
    source: "Blog officiel TFC (avis)",
    status: "Simple note de rythme — aucun signal de développement",
  },
  {
    date: "2026-11-17",
    signal: "Le blog officiel a publié un extra de souvenir de personnage (« Echoes of the Past », issu de la série de votes de personnages sur Patreon) pour combler le retard dû à la coupure ; le post indique que les publications retardées sont attendues le jour suivant ; la mise à jour hebdomadaire de progression de novembre est toujours en attente",
    source: "Blog officiel TFC",
    status: "Contenu bonus + note de rythme — ni hebdo de progression, ni signal de sortie",
  },
  {
    date: "2026-11-20",
    signal: "Mise à jour rapide sur le blog officiel : les progrès sur la mise à jour sont importants ; l'intégration du paiement de la boutique de merch rencontre des problèmes et est en test ; un message pour le fandom brésilien a été annoncé ; un autre hors-série « Echoes of the Past » était prévu le week-end ; une mise à jour détaillée avec images a été promise « pour la semaine prochaine »",
    source: "Blog officiel TFC (« Quick Update ! »)",
    status: "Note rapide de rythme/progression — hebdo détaillé toujours en attente ; pas un signal de sortie",
  },
  {
    date: "2026-11-24",
    signal: "Le Bluesky du créateur a repris après ~5 mois d'absence (3 posts) : desk mats officiels The Freak Circus annoncés en collaboration avec EpicDesk et SnowDay Media — deux designs, disponibles jusqu'au 31 décembre, 20 % de réduction pour l'achat des deux ; premier échantillon physique reçu ; le créateur annonce la reprise de posts réguliers le vendredi",
    source: "Bluesky du créateur (@nekoblackcat)",
    status: "Actu merch officielle + retour sur les réseaux — aucun signal de sortie du Jour 3",
  },
  {
    date: "2026-11-27",
    signal: "Mise à jour hebdomadaire (reprise sur Bluesky le 2026-11-28 UTC) : semaine passée à finir une des routes en urgence ; images, dialogues et son fonctionnent enfin ensemble ; scénario enrichi d'une fin supplémentaire déjà terminée à 100 % ; passage à une autre route ; introduction façon Jour 2 et saisie du nom fonctionnelles ; aperçu de la carte des routes promis prochainement",
    source: "Blog officiel TFC (« Weekly Update 💚 »)",
    status: "Progrès de route/fin confirmé — une fin terminée n'équivaut pas à la fin de toute la mise à jour, à un build public ou à une date de sortie",
  },
  {
    date: "2026-12-04",
    signal: "Post du blog officiel (« Hello again everyone! ») : mises à jour publiées toutes les deux semaines, nouvelles promesses pour la semaine suivante ; la boutique de merch est déjà en phase de test avec des problèmes en cours de résolution ; Harlequin a gagné le sondage Patreon pour le prochain « Echoes of the Past » ; giveaways EpicDesk/SnowDay en préparation",
    source: "Blog officiel TFC",
    status: "Rythme de publication + notes communauté/merch — aucun signal de sortie du Jour 3",
  },
  {
    date: "2026-12-11",
    signal: "Brève mise à jour (« Small update ») : contretemps et semaine plus chargée que d'habitude ; aucune image à montrer car les dialogues sont programmés avant les artworks (surtout des écrans noirs avec du texte pour le moment) ; davantage à montrer la semaine suivante ; « très proche de la moitié du jeu en termes de programmation » ; quelque chose de prévu pour dimanche",
    source: "Blog officiel TFC (« Small update »)",
    status: "Progrès de programmation confirmé — l'estimation de la moitié ne concerne que la programmation, pas l'avancement global, un build public ou une date de sortie",
  },
  {
    date: "2026-12-13",
    signal: "Bluesky de la créatrice (3 posts) : giveaway EpicDesk × SnowDay Media annoncé — six gagnants choisissent chacun un deskmat/playmat officiel (« Welcome to the Show » ou « Double Trouble ») ; participation gratuite via Gleam, clôture le 20 décembre à 23h59 heure de Brasília (réalise la promesse du dimanche du post du 11-12)",
    source: "Bluesky de la créatrice (@nekoblackcat)",
    status: "Activité merch/communauté officielle — aucun progrès Jour 3 ni signal de sortie",
  },
  {
    date: "2026-12-18",
    signal: "Le blog officiel a publié l'extra « Echoes of the past - Harlequin » choisi par le vote Patreon (le gagnant annoncé le 2026-12-05), poursuivant la série des passés des personnages qui n'affecte pas l'histoire principale",
    source: "Blog officiel TFC",
    status: "Contenu additionnel — pas un progrès du Jour 3 ni un signal de sortie",
  },
  {
    date: "2026-12-19",
    signal: "Mise à jour hebdomadaire (« More update - Day 3 ») : la développeuse déclare pour la première fois que la mise à jour est « réellement à moitié terminée » dans son ensemble — tout fonctionne et il ne reste que quelques artworks à finir ; la mise à jour compte désormais deux fins mauvaises, de nouvelles transitions et de nouveaux effets de texte ; elle atteint déjà au moins 2 314 lignes de code et plus de 30 nouvelles images ; chaque route et chaque choix a ses propres conséquences ; l'AMA reste suspendue jusqu'à la résolution des problèmes de boutique (première mention « à moitié dans l'ensemble » — celle du 2026-12-11 ne concernait que la programmation)",
    source: "Blog officiel TFC (« More update - Day 3 »)",
    status: "Progrès global confirmé — être à moitié terminé n'est pas l'achèvement total, un build public ou une date de sortie",
  },
  {
    date: "2026-12-21",
    signal: "Le blog officiel a annoncé « Official translators results #2 » : nouveaux traducteurs officiels pour le bengali, le coréen, l'espagnol et le turc, portant la couverture à 17 langues avec traducteur officiel ; les candidatures pour les autres langues restent ouvertes (élargissement de l'équipe de traduction, sans doute en préparation d'un Jour 3 multilingue — pas un signal de date)",
    source: "Blog officiel TFC (mod yucu)",
    status: "Nouvelle officielle d'équipe/communauté — pas un progrès du Jour 3 ni un signal de sortie",
  },
  {
    date: "2026-12-21",
    signal: "Post du blog officiel (« Prorrogação! ») : la promotion officielle Lolja (2 t-shirts achetés, 1 offert + poster) prolongée jusqu'au 7 janvier 2027 (opération merch)",
    source: "Blog officiel TFC",
    status: "Nouvelle officielle merch — aucun progrès du Jour 3 ni signal de sortie",
  },
  {
    date: "2026-12-23",
    signal: "Note du blog officiel (« Quick note about Lolja! ») : Lolja vérifie individuellement par e-mail toutes les commandes internationales (nom, adresse de livraison, documents) avant expédition ; la promo 2 t-shirts pour 1 (code GANHECAMISETA) avec poster offert se poursuit jusqu'au 7 janvier 2027 (logistique merch)",
    source: "Blog officiel TFC",
    status: "Nouvelle officielle merch — aucun progrès du Jour 3 ni signal de sortie",
  },
  {
    date: "2026-12-25",
    signal: "Post de fêtes du blog officiel (« As the year draws to a close… ») : vœux de l'équipe et remerciements à la communauté ; aucune information de développement ou de sortie (post d'équipe, mod darth)",
    source: "Blog officiel TFC (mod darth)",
    status: "Post de fêtes/communauté — aucun signal de développement ou de sortie",
  },
  {
    date: "2026-12-26",
    signal: "Post Patreon de la créatrice (« Sorry guys ») : la mise à jour hebdomadaire prévue est reportée — la créatrice était débordée et n'a pas pu la préparer ce jour-là ; elle passe au mercredi 30 décembre, avec « beaucoup de choses à montrer » promis (un report de publication, pas un retard de la mise à jour du jeu elle-même)",
    source: "Patreon de la créatrice (Neko Bueno)",
    status: "Note de cadence — mise à jour hebdo reportée au 30-12 ; pas un signal de sortie ni de retard",
  },
  {
    date: "2026-12-29",
    signal: "Post du blog officiel (« Last call before the curtain falls~ ») : dernier rappel que la campagne officielle de deskmats/playmats avec EpicDesk et SnowDay Media (designs « Welcome to the Show » / « Double Trouble ») se termine le 31 décembre 2026 — après, les designs ne reviendront pas (échéance merch)",
    source: "Blog officiel TFC",
    status: "Nouvelle officielle merch — aucun progrès du Jour 3 ni signal de sortie",
  },
];

export default function FrDay3ReleaseTrackerPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + Statut de vérification */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">VÉRIFICATION DE STATUT</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">MAINTENU PAR DES FANS</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">LA VÉRIFICATION D&apos;ABORD</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Tracker de sortie du Jour 3
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            The Freak Circus Day 3 est-il sorti ? Y a-t-il une date de sortie ? Quelles sont les dernières nouvelles vérifiées ? Trois réponses, une seule page — les faits confirmés, séparés des spéculations de la communauté.
          </p>

          {/* Carte de statut de vérification */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">STATUT DE VÉRIFICATION</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                Dernière vérification : {LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              Pas de date officiellement annoncée.
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              Pas de date de sortie, pas de bêta publique, pas de build jouable du Jour 3. La version publique actuelle reste {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}). Un bêta fermé est en cours.
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              Nous suivons les annonces officielles et séparons les informations confirmées des spéculations de la communauté. La date ci-dessus ne change que lorsque nous menons une vraie vérification des sources officielles — jamais pour simuler de la fraîcheur.
            </p>
          </div>
        </div>
      </section>

      {/* S'abonner pour une notification du Jour 3 */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* Statut de sortie */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Statut de sortie</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Chaque ligne répond à une question précise. Tout ce qui n&apos;est pas étayé par une source officielle est marqué <StatusBadge kind="unknown" /> ou <StatusBadge kind="theory" /> — nous ne comblons pas les lacunes avec des suppositions.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Élément</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Statut</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Base</th>
                </tr>
              </thead>
              <tbody>
                {releaseStatusRows.map((row) => (
                  <tr key={row.item} className="border-b border-outline/10">
                    <td className="p-4 text-foreground font-bold">{row.item}</td>
                    <td className="p-4">
                      <StatusBadge kind={row.kind}>{row.status}</StatusBadge>
                    </td>
                    <td className="p-4 text-on-surface-variant text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pas de date ? Choisissez quoi faire ensuite */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Pas encore de date ? Choisissez quoi faire ensuite</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            La plupart des visiteurs ne cherchent qu&apos;une réponse : le Jour 3 n&apos;est pas encore officiellement confirmé comme jouable. Arrêtez de courir après les pages de rumeurs — choisissez l&apos;action qui correspond à votre objectif.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/fr/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">JOUER MAINTENANT</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Jouer au build actuel</h3>
              <p className="text-on-surface-variant text-sm">Jouez au build officiel {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}) via la voie officielle. Évitez les APK, les miroirs et les téléchargements republiés.</p>
            </Link>
            <Link href="/fr/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">COMPLÉTER</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Débloquer toutes les fins</h3>
              <p className="text-on-surface-variant text-sm">1 fin confirmée (« Missing »). La développeuse a prévu {ENDINGS_PLANNED} fins supplémentaires, mais aucune n&apos;est encore implémentée. Sauvegardez avant chaque choix important pour préparer les futures mises à jour.</p>
            </Link>
            <Link href="/fr/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">PRÉPARER</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Préparer vos sauvegardes</h3>
              <p className="text-on-surface-variant text-sm">Créez des sauvegardes séparées pour chaque route. Des membres de la communauté spéculent sur un compteur caché qui suivrait l&apos;historique du joueur, mais cela n&apos;est pas vérifié.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Qu'est-ce qui est officiellement confirmé ? */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Qu&apos;est-ce qui est officiellement confirmé ?</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Uniquement des déclarations traçables jusqu&apos;à une source officielle. Chaque élément nomme sa base.
          </p>
          <ul className="space-y-3">
            {officiallyConfirmed.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 bg-surface-container border border-outline/20 p-4">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-on-surface text-sm leading-relaxed">{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dernières mises à jour vérifiées（ordre chronologique inverse） */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Dernières mises à jour vérifiées</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Ordre chronologique inverse — les plus récentes d&apos;abord. Chaque entrée consigne la date, le signal, sa source et le poids qu&apos;il mérite.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[...timelineEvents].reverse().map((event, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {event.date}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">{event.signal}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-on-surface-variant text-xs">Source : {event.source}</span>
                  <span className="text-on-surface-variant text-xs">Statut : {event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Veille sur la désinformation */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Veille sur la désinformation</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Des affirmations courantes en circulation, vérifiées contre des preuves vérifiables. Nous répondons aux affirmations, pas aux autres sites.
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">PREUVES</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Où vérifier les nouvelles officielles */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Où vérifier les nouvelles officielles</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Voici les seuls canaux dont nous traitons les déclarations comme confirmées. Si une affirmation ne peut pas être tracée jusqu&apos;ici, elle reste non vérifiée.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {officialSources.map((s) => (
              <div key={s.name} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-foreground font-bold mb-2">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {s.name} ↗
                    </a>
                  ) : (
                    s.name
                  )}
                </h3>
                <p className="text-on-surface-variant text-sm">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journal des modifications */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Journal des modifications</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Ce qui a changé sur cette page, quand, et pourquoi. La date de « dernière vérification » en haut ne bouge que lorsqu&apos;une vraie vérification des sources est consignée ici.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Date</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Modification</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Source</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Raison</th>
                </tr>
              </thead>
              <tbody>
                {[...changeLog].reverse().map((row, i) => (
                  <tr key={i} className="border-b border-outline/10 align-top">
                    <td className="p-3 font-[JetBrains_Mono] text-xs text-primary whitespace-nowrap">{row.date}</td>
                    <td className="p-3 text-on-surface text-xs">{row.change}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.source}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">FAQ</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <details key={i} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">expand_more</span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Guides liés */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">Guides liés</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/fr/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Walkthrough du Jour 2 →</Link>
            <Link href="/fr/play-online" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jouer en ligne →</Link>
            <Link href="/fr/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Toutes les fins →</Link>
            <Link href="/fr/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Personnages →</Link>
            <Link href="/fr/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Preneur de billets →</Link>
          </div>
        </div>
      </section>

      {/* Barre de note de pied de page */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 7 novembre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L&apos;ACCUEIL FR
            </Link>
            <Link href="/day-3-release-date" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="fr" />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                mainEntity: faqData.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />

    </main>
  );
}
