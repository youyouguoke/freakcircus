import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  PIERROT_HEIGHT,
  PIERROT_EYES,
  PIERROT_ARCHETYPE,
  PLAYTIME_LABEL,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--pierrot)";

export const metadata: Metadata = {
  title: "Pierrot dans The Freak Circus — Guide du personnage et de la route | Français",
  description:
    "Pierrot est l'un des deux personnages principaux de The Freak Circus. La route du Jour 1–2, faits confirmés, statut des fins et l'histoire derrière la rivalité avec Arlequin.",
  keywords: [
    "The Freak Circus Pierrot",
    "Pierrot",
    "personnage Pierrot",
    "guide route Pierrot",
    "yandere silencieux",
    "198cm",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/characters/pierrot" },
  openGraph: {
    title: "Pierrot dans The Freak Circus — Guide du personnage et de la route",
    description:
      "Pierrot est l'un des deux personnages principaux de The Freak Circus. La route du Jour 1–2, faits confirmés, statut des fins et l'histoire derrière la rivalité avec Arlequin.",
    type: "website",
    url: "https://freak-circus.com/fr/characters/pierrot",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot — Profil du personnage et guide de route | Freak Circus Hub",
    description:
      "Profil de Pierrot dans The Freak Circus. 198cm, yeux dorés, yandere silencieux. L'une des deux routes principales.",
  },
};

const charNavItems = [
  { label: "Profil", href: "#profile" },
  { label: "Route", href: "#route" },
  { label: "Fins", href: "#endings" },
  { label: "Personnalité", href: "#personality" },
  { label: "Théories", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const heroStats = [
  { label: "TAILLE", value: PIERROT_HEIGHT },
  { label: "YEUX", value: PIERROT_EYES === "Golden" ? "Dorés" : PIERROT_EYES },
  { label: "FINS", value: "0 confirmées (1 planifiée)" },
  { label: "ARCHÉTYPE", value: PIERROT_ARCHETYPE === "Silent Yandere" ? "Yandere silencieux" : PIERROT_ARCHETYPE },
  { label: "ANNIVERSAIRE", value: "Non officiellement communiqué" },
];

const personalityTraits = [
  {
    title: "Silencieux et observateur",
    text: 'L\'état par défaut de Pierrot est l\'observation silencieuse. Il observe plutôt que de participer, parle en fragments et réagit aux décisions du joueur avec des réponses émotionnelles tardives. Décrit comme "quiet, watchful, and deeply possessive" (silencieux, observateur et profondément possessif).',
  },
  {
    title: "Attachement possessif",
    text: "Quand le joueur interagit avec d'autres personnages, le dialogue de Pierrot change. Il mentionne l'absence du joueur, questionne sa loyauté et, dans des scènes ultérieures, peut confronter directement le joueur à cause d'autres relations.",
  },
  {
    title: "Tendances yandere",
    text: "L'analyse de la communauté identifie des schémas yandere classiques : une gentillesse initiale qui masque un comportement obsessionnel et une dépendance émotionnelle qui devient contrôlante. C'est une interprétation de la communauté, pas une étiquette officielle.",
  },
  {
    title: "Poussé par la légende de Colombine",
    text: "La légende de Colombine au Jour 2 donne du contexte au comportement de Pierrot. Comme le MC ressemble à Colombine (assassinée par Arlequin), Pierrot a transféré son obsession vers le MC.",
  },
];

const evidenceRows: { fact: string; status: string; statusClass: string; detail: string }[] = [
  {
    fact: "Pierrot est l'une des deux routes principales (avec Arlequin), introduite au Jour 1",
    status: "✓ CONFIRMÉ",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "Deux walkthroughs indépendants du Jour 1 passent par le contenu de Pierrot/Arlequin du Jour 1. Source : guide-day1-missing. Révisé le 2026-09-18.",
  },
  {
    fact: "La légende de Colombine au Jour 2 explique sa rivalité avec Arlequin (Colombine a été assassinée par Arlequin)",
    status: "◐ BASÉ",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "Le contenu de la tente du Jour 2 a été confirmé par le devlog officiel (mise à jour du Jour 2 publiée le 03-12-2025, source : devlog-almost-there) ; le récit de la légende est documenté sur cette page et dans des walkthroughs de la communauté, non cité directement d'une source officielle. Révisé le 2026-09-18.",
  },
  {
    fact: `Le build actuel a ${ENDINGS_CONFIRMED} fin confirmée (« Missing ») plus ${ENDINGS_PLANNED} planifiées ; la fin propre à Pierrot est planifiée, mais non implémentée`,
    status: "✓ CONFIRMÉ",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail: `Page officielle itch.io : ${CURRENT_VERSION} liste 1 fin mauvaise dans les caractéristiques actuelles et 4 fins planifiées ; la fin de Pierrot apparaît dans « What is planned? ». Source : itch-page. Concorde avec ENDINGS_STATUS_SENTENCE dans site-facts. Révisé le 2026-09-18.`,
  },
  {
    fact: `La seule fin confirmée, « Missing » (Jour 1), est associée à la route d'Arlequin, pas à celle de Pierrot`,
    status: "◐ BASÉ",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      'Deux walkthroughs indépendants du Jour 1 confirment que la fin « Missing » est déclenchée par des décisions du Jour 1 et que le Jour 2 n\'a pas de fins. Source : guide-day1-missing. Révisé le 2026-09-18.',
  },
  {
    fact: "Le dialogue de Pierrot peut changer entre des parties répétées (comportement avec mémoire de replay)",
    status: "◐ COMMUNAUTÉ",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "Uniquement des rapports de la communauté — sans vérification indépendante et sans réponse de la développeuse.",
  },
  {
    fact: "Des compteurs cachés ou des mécaniques de fichiers de sauvegarde contrôlent le comportement de Pierrot",
    status: "🧠 THÉORIE",
    statusClass: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail: "Spéculation interprétative (p. ex., des offsets mémoire concrets) sans preuve reproductible ni déclaration officielle dans un sens ou dans l'autre.",
  },
];

const communityTips = [
  "Sauvegardez avant les décisions de dialogue importantes — certaines peuvent vous bloquer dans des routes concrètes",
  "Faites attention à la légende de Colombine au Jour 2 pour comprendre le contexte",
  "Le Jour 1 établit la dynamique Pierrot vs Arlequin — choisissez avec soin",
  "Plusieurs parties peuvent révéler des variations de dialogue différentes (non vérifié)",
];

const theories = [
  {
    title: "Pierrot se souvient des parties précédentes",
    status: "△ NON CONFIRMÉ",
    statusClass: "text-status-unverified border border-status-unverified/30 bg-status-unverified/8",
    desc: 'Certains joueurs rapportent que le dialogue de Pierrot change après des parties répétées. Les affirmations sur des mécaniques concrètes de fichiers de sauvegarde (p. ex., des compteurs cachés à l\'offset 0x4A20) sont spéculation non vérifiée de la communauté. Voir /theories (EN) pour la discussion complète.',
  },
  {
    title: "La mort de Colombine impulse tout",
    status: "◐ PARTIELLEMENT CONFIRMÉ",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "Il est confirmé que la légende de Colombine apparaît au Jour 2. Elle explique la rivalité entre Pierrot et Arlequin : Arlequin a tué Colombine, l'ancienne partenaire de Pierrot. C'est l'événement central qui impulse l'histoire.",
  },
];

const relatedFiles = [
  { label: "Personnage Arlequin", href: "/fr/characters/harlequin" },
  { label: "Colombine (Décédée)", href: "/fr/characters/columbina" },
  { label: "Toutes les fins", href: "/fr/endings" },
  { label: "Théories", href: "/fr/theories" },
  { label: "Walkthrough route Pierrot", href: "/fr/walkthroughs/pierrot-main-route" },
];

const decisionLinks = [
  { label: "Voir les informations de la route", href: "/fr/walkthroughs/pierrot-main-route", note: "Walkthrough pas à pas de la route de Pierrot" },
  { label: "Voir le statut des fins", href: "/fr/guides/endings", note: "Fins confirmées vs planifiées dans tout le jeu" },
  { label: "Walkthrough associé", href: "/fr/walkthroughs/day-2", note: "Routes de la tente du Jour 2 où apparaît la légende de Colombine" },
  { label: "Guide des personnages", href: "/fr/characters", note: "Les 5 personnages principaux en français" },
];

const faqData = [
  {
    question: "Qui est Pierrot dans The Freak Circus ?",
    answer:
      "Pierrot est un artiste de 198cm de hauteur avec des yeux dorés, décrit comme un yandere silencieux. Il s'obsède pour le MC après que le joueur l'a défendu d'un attaquant pendant qu'il distribuait des pamphlets du cirque.",
  },
  {
    question: "Que s'est-il passé entre Pierrot et Arlequin ?",
    answer:
      "Pierrot a poignardé Arlequin 5 fois. Arlequin a tué et dévoré Colombine (l'ancienne partenaire de Pierrot). Comme le MC ressemble à Colombine, Pierrot est devenu obsédé par lui/elle.",
  },
  {
    question: "Pierrot se souvient des parties précédentes ?",
    answer:
      "Certains joueurs rapportent que le dialogue de Pierrot semble changer après des parties répétées, référençant éventuellement des choix antérieurs. Cependant, cela n'a pas été vérifié de manière indépendante, et les affirmations sur des mécaniques concrètes de fichiers de sauvegarde (comme des compteurs cachés) sont spéculation non vérifiée de la communauté.",
  },
  {
    question: "Pierrot a-t-il une fin confirmée ?",
    answer:
      'Non. La seule fin confirmée dans le build actuel est « Missing » (associée à la route d\'Arlequin). La développeuse a listé une fin planifiée pour Pierrot sur itch.io, mais elle n\'est pas encore implémentée.',
  },
  {
    question: "Pierrot est-il yandere ?",
    answer:
      "L'analyse de la communauté suggère que Pierrot affiche des tendances yandere — comportement possessif, protecteur et émotionnellement dépendant qui s'intensifie quand le joueur interagit avec d'autres personnages. C'est une interprétation de la communauté, pas une étiquette officielle.",
  },
];

export default function FrPierrotPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Navigation par ancres (statique) */}
      <nav className="max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-32">
        <div className="flex flex-wrap gap-2 border-b border-dark-border pb-4">
          {charNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[0.55rem] tracking-widest px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pierrot-hero.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              DOSSIER 01
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              PIERROT
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">LE CLOWN</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                STATUT : ACTIF
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ROUTE : DISPONIBLE
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
            {heroStats.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ QUI EST PIERROT ? ═══ */}
      <section id="profile" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                ANALYSE DU SUJET
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Qui est Pierrot ?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  RÉPONSE RAPIDE
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Pierrot</strong> est un artiste de {PIERROT_HEIGHT} de
                  hauteur avec des yeux dorés, décrit comme un yandere silencieux. Il s&apos;obsède pour le MC
                  après que le joueur l&apos;a défendu d&apos;un attaquant. Son ancienne partenaire, Colombine, a été
                  assassinée (empoisonnée et dévorée) par Arlequin. La développeuse a planifié une fin
                  dédiée pour Pierrot, mais elle n&apos;est pas encore implémentée.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Pierrot est l&apos;un des deux personnages principaux de The Freak Circus, introduit au Jour 1.
                Il est décrit comme silencieux, observateur et profondément possessif. La légende de Colombine
                au Jour 2 révèle l&apos;histoire derrière la rivalité avec Arlequin.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Certains membres de la communauté rapportent que le dialogue de Pierrot peut changer entre
                les parties, suggérant un comportement possible avec mémoire de replay. Cependant, des
                mécaniques concrètes comme des compteurs cachés restent spéculation non vérifiée de la communauté.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pierrot-hero.webp" alt="Portrait de Pierrot" className="w-full object-cover img-cinematic" />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">PORTRAIT DU SUJET</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ RÉSUMÉ DE LA ROUTE ═══ */}
      <section id="route" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            DONNÉES DE LA ROUTE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            La route de Pierrot
          </h2>
          <div className="space-y-4 max-w-3xl">
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ✓ VÉRIFIÉ
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Pierrot est l&apos;une des deux routes principales (avec Arlequin)</li>
                <li>• Introduit au Jour 1 ; l&apos;histoire s&apos;approfondit dans les routes de la tente du Jour 2</li>
                <li>• La légende de Colombine au Jour 2 explique sa rivalité avec Arlequin</li>
                <li>• Des joueurs de la communauté rapportent environ {PLAYTIME_LABEL} pour les deux jours combinés</li>
              </ul>
            </div>
            <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                ? NON CONFIRMÉ
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• On ne sait pas si Pierrot a plusieurs chemins de fin dans le build actuel</li>
                <li>• Les déclencheurs de dialogue concrets et les numéros de scène n&apos;ont pas été confirmés de manière indépendante</li>
                <li>• S&apos;il existe un « dialogue avec mémoire de replay » est objet de débat dans la communauté</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FINS ═══ */}
      <section id="endings" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            STATUT DES FINS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Les fins de Pierrot
          </h2>

          <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-3">
              PLANIFIÉE — PAS ENCORE DANS LE JEU
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">La fin de Pierrot</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              La développeuse a listé une fin planifiée pour Pierrot sur la page officielle itch.io
              dans « What is planned? ». Cette fin <strong>n&apos;est pas encore implémentée</strong> dans le
              build actuel ({CURRENT_VERSION}). La développeuse déclare aussi : « the script is still a work
              in progress, so no endings are fully planned yet » (le scénario est encore en cours
              d&apos;élaboration, donc aucune fin n&apos;est encore complètement planifiée).
            </p>
            <p className="text-dim-paper text-xs mt-3">Source : itch.io ({ITCH_IO_URL})</p>
          </div>

          <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
            <div className="font-label text-[0.55rem] mb-2 text-status-unverified">NOTE</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              La seule fin confirmée qui existe dans le build actuel est « Missing » (fin mauvaise),
              associée à la route d&apos;<strong>Arlequin</strong>, pas à celle de Pierrot. Que la route de Pierrot
              ait une fin dans le build actuel n&apos;a pas été vérifié.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ PERSONNALITÉ ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ANALYSE DE COMPORTEMENT
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Analyse de personnalité
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((trait, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{trait.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{trait.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MATRICE DE PREUVES ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MATRICE DE PREUVES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Que savons-nous vraiment ?
          </h2>
          <div className="archive-card">
            <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
              FAIT / STATUT — CLIQUEZ SUR UNE LIGNE POUR VOIR POURQUOI
            </div>
            <div className="divide-y divide-dark-border/50">
              {evidenceRows.map((row) => (
                <details key={row.fact} className="group">
                  <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none group">
                    <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                      {row.fact}
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${row.statusClass}`}>
                        {row.status}
                      </span>
                      <span className="text-faint-paper text-xs group-open:hidden">+</span>
                      <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <div className="pb-4 pl-1">
                    <p
                      className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                      style={{ borderColor: `${accent}55` }}
                    >
                      {row.detail}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CONSEILS DE LA COMMUNAUTÉ ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CONSEILS DE LA COMMUNAUTÉ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            Jouer la route de Pierrot
          </h2>
          <div className="grid md:grid-cols-2 gap-3 max-w-3xl">
            {communityTips.map((step, i) => (
              <div key={i} className="archive-card flex items-start gap-3 py-3 px-4">
                <span className="font-label text-[0.5rem] shrink-0 mt-0.5" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-faint-paper text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ THÉORIES ═══ */}
      <section id="theories" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            THÉORIES DE LA COMMUNAUTÉ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Théories liées
          </h2>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between mb-3 gap-4">
                  <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">
              VOIR TOUTES LES THÉORIES (EN) →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ LIÉS ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            FICHIERS LIÉS
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedFiles.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ LIENS DE DÉCISION ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            QUE PUIS-JE FAIRE À PARTIR D&apos;ICI ?
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            Poursuivez votre investigation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {decisionLinks.map((l) => (
              <Link key={l.href + l.label} href={l.href} className="group block">
                <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                      {l.label}
                    </span>
                    <span className="text-circus-red text-sm">→</span>
                  </div>
                  {l.note && (
                    <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            QUESTIONS FRÉQUENTES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Questions et réponses
          </h2>
          <div className="space-y-3">
            {faqData.map((f, i) => (
              <details key={i} className="group archive-card">
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                  <span className="pr-4">{f.question}</span>
                  <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                    [+]
                  </span>
                  <span
                    className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                    style={{ color: accent }}
                  >
                    [−]
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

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
            <Link href="/characters/pierrot" className="text-faint-paper hover:text-paper">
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
