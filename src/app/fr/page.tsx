import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_LEGEND, FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_HEIGHT,
  ITCH_IO_URL,
  PLAYTIME_LABEL,
  PLAYTIME_VALUE,
  PIERROT_HEIGHT,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus en français — guide, personnages et téléchargement",
  description:
    "Guide en français de The Freak Circus (c'est un jeu, pas un film) : ce que c'est, où le télécharger sur Windows, macOS, Linux et Android, les personnages, les fins et le statut réel du Day 3. Fait par des fans, avec des sources officielles.",
  keywords: [
    "The Freak Circus français",
    "The Freak Circus guide",
    "The Freak Circus téléchargement",
    "The Freak Circus Day 3",
    "The Freak Circus France",
    "visual novel horreur",
  ],
  openGraph: {
    title: "The Freak Circus en français — guide, personnages et téléchargement",
    description:
      "Guide en français de The Freak Circus : téléchargement officiel, personnages, fins et statut du Day 3. Fait par des fans, avec des sources officielles.",
    type: "website",
    url: "https://freak-circus.com/fr",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — guide en français" }],
  },
  alternates: { canonical: "https://freak-circus.com/fr" },
};

const taskCards = [
  {
    title: "TÉLÉCHARGER ET JOUER",
    desc: "Windows, macOS, Linux et Android (APK officiel). Uniquement via itch.io — aucun miroir tiers.",
    href: "/fr/download/",
    cta: "Aller au téléchargement",
  },
  {
    title: "GUIDES",
    desc: "Walkthroughs du Day 1 et du Day 2, fins et fonctionnement des sauvegardes.",
    href: "/fr/guides/",
    cta: "Voir les guides",
  },
  {
    title: "PERSONNAGES",
    desc: "Pierrot, Arlequin, le Docteur, le Bouffon, le Preneur de billets et Colombine — ce qui est confirmé et ce qui reste de la théorie.",
    href: "/fr/characters/",
    cta: "Voir les personnages",
  },
  {
    title: "DAY 3",
    desc: "Quand sort-il ? Le statut réel du développement, avec les déclarations officielles — sans rumeurs.",
    href: "/fr/day-3/",
    cta: "Statut du Day 3",
  },
];

const spoilerQuestions = [
  "Quel type de jeu ?",
  "Quelle route jouer en premier ?",
  "Combien de temps dure une partie ?",
  "C'est gratuit ?",
  "À quoi s'attendre (sans spoilers)",
];

const latestUpdates = [
  {
    date: "Sept. 2026",
    tag: "MERCH",
    tagColor: "var(--status-info, #60a5fa)",
    title: "Merch officiel — peluche de Pierrot et partenariat",
    desc: "Garula a annoncé des produits dérivés officiels de The Freak Circus, dont une peluche de Pierrot en édition limitée. Disponible via la page itch.io.",
    href: "https://garula.itch.io/the-freak-circus/devlog/1585532/official-merch-plush-and-partnership",
    source: "devlog itch.io",
  },
  {
    date: "Août 2026",
    tag: "MISE À JOUR",
    tagColor: "var(--status-confirmed)",
    title: "Vérification du contenu terminée sur tout le site",
    desc: "Les pages de personnages, théories, lore et fins ont été revues contre les données officielles de l'itch.io. Le contenu inventé a été retiré. Toutes les pages utilisent désormais une information cohérente et vérifiée.",
    href: "/fr/endings/",
    source: "Mise à jour du site",
  },
];

const popularPages = [
  {
    num: "01",
    title: "Guide du personnage Pierrot",
    desc: "Analyse complète de Pierrot — le clown mélancolique et l'une des deux routes principales.",
    href: "/fr/characters/pierrot/",
    tag: "PERSONNAGE",
  },
  {
    num: "02",
    title: "Guide du personnage Arlequin",
    desc: "Le rival séducteur de Pierrot. C'est là que se trouve la mauvaise fin confirmée « Missing ».",
    href: "/fr/characters/harlequin/",
    tag: "PERSONNAGE",
  },
  {
    num: "03",
    title: "Guide de la fin « Missing »",
    desc: "La seule fin confirmée dans le build actuel. Conditions de déclenchement et détails de l'histoire.",
    href: "/fr/endings/",
    tag: "FIN",
  },
  {
    num: "04",
    title: "Walkthrough du Day 1",
    desc: "Guide communautaire du Day 1 — présentations, la scène du café et les premières rencontres.",
    href: "/fr/walkthroughs/day-1/",
    tag: "WALKTHROUGH",
  },
  {
    num: "05",
    title: "Colombine — personnage de lore décédée",
    desc: "Non jouable. Tuée par Arlequin. Son histoire est racontée par la légende de Colombine dans le Day 2.",
    href: "/fr/characters/columbina/",
    tag: "LORE",
  },
  {
    num: "06",
    title: "Théories de la communauté",
    desc: "Analyses de fans sur des dialogues qui répondent aux rejouements, théories de boucle et motivations. La plupart restent non vérifiées.",
    href: "/fr/theories/",
    tag: "THÉORIES",
  },
];

const endingsList = [
  {
    name: "Missing",
    type: "MAUVAISE FIN",
    desc: "La seule fin confirmée dans le build actuel. Le personnage joueur disparaît et n'est jamais retrouvé. Associée à la route d'Arlequin.",
    href: "/fr/endings/",
  },
];

const plannedEndings = [
  "Fin de Pierrot",
  "Fin d'Arlequin",
  "Fin du Protagoniste",
  "Tous ensemble (MC avec Pierrot et Arlequin)",
];

const cast = [
  {
    name: "Pierrot",
    role: "LE CLOWN",
    caseFile: "01",
    image: "/Pierrot.jpg",
    accent: "var(--pierrot)",
    status: "ACTIF",
    desc: `${PIERROT_HEIGHT}, yeux dorés. Yandere silencieux et possessif. Généralement la première route des joueurs. Une fin planifiée existe, mais n'a pas encore été implémentée.`,
    href: "/fr/characters/pierrot/",
  },
  {
    name: "Arlequin",
    role: "L'ARTISTE",
    caseFile: "02",
    image: "/Harlequin.jpg",
    accent: "var(--harlequin)",
    status: "ACTIF",
    desc: `${HARLEQUIN_HEIGHT}, yeux vert-toxique. Le rival séducteur de Pierrot. A tué Colombine. C'est là que se trouve la mauvaise fin confirmée « Missing ».`,
    href: "/fr/characters/harlequin/",
  },
  {
    name: "le Docteur",
    role: "LE MÉDECIN",
    caseFile: "03",
    image: "/Doctor.jpg",
    accent: "var(--doctor)",
    status: "INCONNU",
    desc: "Personnage du Day 2. Médecin du cirque, avec des dossiers médicaux. S'il a une route ou des fins propres : △ non vérifié.",
    href: "/fr/characters/doctor/",
  },
  {
    name: "le Bouffon",
    role: "LE FOU",
    caseFile: "04",
    image: "/Jester2.png",
    accent: "var(--jester)",
    status: "INCONNU",
    desc: "Personnage du Day 2. Agit en bordure du récit — observant, commentant et lâchant des répliques à double sens.",
    href: "/fr/characters/jester/",
  },
  {
    name: "le Preneur de billets",
    role: "LE GARDIEN",
    caseFile: "05",
    image: "/tickettaker.jpg",
    accent: "var(--ticket-taker)",
    status: "ACTIF",
    desc: "Le premier personnage que le joueur rencontre dans le Day 1. L'énigmatique sentinelle du seuil du cirque.",
    href: "/fr/characters/ticket-taker/",
  },
];

const relationships = [
  {
    from: "Pierrot",
    to: "Arlequin",
    label: "RIVAUX",
    desc: "La légende de Colombine révèle l'origine de la rivalité : Arlequin a tué Colombine, ancienne partenaire de Pierrot. C'est le conflit central de l'histoire.",
    source: "Légende de Colombine du Day 2 (vérifié)",
    href: "/fr/characters/",
  },
];

const aboutCards = [
  {
    title: "Qu'est-ce que The Freak Circus ?",
    content:
      "The Freak Circus est une visual novel d'horreur psychologique 18+, de Neko Bueno. Un employé de café est entraîné dans un cirque itinérant — le Circus of Horrors — où obsession, rivalité et survie entrent en collision. Le jeu n'utilise pas de jump scares traditionnels : il construit l'horreur par le silence, la répétition et la perception croissante que les personnages en savent plus qu'ils ne devraient.",
    extra: "Cette archive de fans rassemble tout ce qui a été vérifié par plusieurs sources, en séparant les faits confirmés de la spéculation.",
  },
  {
    title: "Pourquoi ce jeu fonctionne-t-il ?",
    content:
      "Contrairement à la plupart des visual novels d'horreur, The Freak Circus utilise la répétition et le silence pour construire une tension psychologique. La communauté débat de la question de savoir si le jeu suit le comportement du joueur entre les parties — certains rapportent des changements de dialogue après plusieurs runs, mais cela reste △ non vérifié.",
    extra: "🧠 THÉORIE — que le jeu « se souvienne » réellement de vos choix antérieurs ou qu'il s'agisse de la perception des joueurs est l'un des débats les plus actifs de la communauté.",
  },
  {
    title: "Combien de fins ?",
    content: `Le build actuel (${CURRENT_VERSION}) compte ${ENDINGS_CONFIRMED} fin confirmée : « Missing » (mauvaise fin). La développeuse a listé ${ENDINGS_PLANNED} fins planifiées sur itch.io, mais aucune n'a encore été implémentée.`,
    link: { label: "Voir toutes les fins", href: "/fr/endings/" },
  },
  {
    title: "Où jouer",
    content: `La source officielle est l'itch.io (${ITCH_IO_URL}). Les joueurs de la communauté rapportent ${PLAYTIME_LABEL} pour un total de ${RELEASED_DAYS_LABEL}. Classé 18+ pour horreur psychologique.`,
    link: { label: "Télécharger / Jouer", href: "/fr/download/" },
  },
];

const theories = [
  {
    id: "T_03",
    title: "La mort de Colombine est le moteur de tout",
    status: "◐ PARTIELLEMENT VÉRIFIÉ",
    desc: "La légende de Colombine est confirmée dans le Day 2 et explique la rivalité entre Pierrot et Arlequin. Colombine a été tuée par Arlequin — c'est l'événement central de l'histoire.",
    href: "/fr/theories/",
  },
  {
    id: "T_05",
    title: "Pierrot se souvient des parties précédentes",
    status: "△ NON VÉRIFIÉ",
    desc: "Certains joueurs rapportent des changements dans les dialogues de Pierrot après plusieurs parties. Les allégations sur des mécaniques de sauvegarde spécifiques (ex. : compteurs cachés) sont des spéculations communautaires non confirmées.",
    href: "/fr/theories/pierrot-remembers-routes/",
  },
  {
    id: "T_06",
    title: "Le cirque est une boucle",
    status: "🧠 THÉORIE",
    desc: "La théorie selon laquelle le cirque entier fonctionne comme une boucle répétitive, les personnages conservant des fragments de mémoire entre les cycles. Sans confirmation officielle.",
    href: "/fr/theories/",
  },
];

const archiveIndex = [
  {
    title: "Personnages",
    items: [
      { name: "Pierrot", href: "/fr/characters/pierrot/" },
      { name: "Arlequin", href: "/fr/characters/harlequin/" },
      { name: "le Docteur", href: "/fr/characters/doctor/" },
      { name: "le Bouffon", href: "/fr/characters/jester/" },
      { name: "le Preneur de billets", href: "/fr/characters/ticket-taker/" },
    ],
  },
  {
    title: "Fins",
    items: [
      { name: "« Missing » (confirmée)", href: "/fr/endings/" },
      { name: "Vue d'ensemble des fins", href: "/fr/guides/endings/" },
    ],
  },
  {
    title: "Lore",
    items: [
      { name: "Archive de lore", href: "/fr/lore/" },
      { name: "Mirror Hall", href: "/fr/lore/mirror-hall/" },
    ],
  },
  {
    title: "Théories",
    items: [
      { name: "Pierrot se souvient des routes", href: "/fr/theories/pierrot-remembers-routes/" },
      { name: "Toutes les théories", href: "/fr/theories/" },
    ],
  },
];

const faqs = [
  {
    q: "The Freak Circus est-il un film ?",
    a: "Non. C'est un jeu : une visual novel d'horreur psychologique 18+, développée par Neko Bueno. Si vous cherchez « le film », ce que vous voulez c'est le jeu officiel sur itch.io.",
  },
  {
    q: "Où le télécharger ?",
    a: `Uniquement sur la page officielle itch.io (${ITCH_IO_URL}). Tout autre site proposant des APK ou des installateurs est un miroir non officiel — il peut s'agir de versions anciennes ou modifiées.`,
  },
  {
    q: "Quand sort le Day 3 ?",
    a: "Il n'y a pas de date officielle. Lors de l'AMA du 28 août 2026, la développeuse a dit espérer sortir la mise à jour « d'ici la fin de l'année », mais elle l'a présenté comme une aspiration, pas un engagement. Dans la mise à jour hebdomadaire du blog officiel (18 septembre 2026), une route est quasiment fonctionnelle.",
  },
];

export default function FrLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            GUIDE NON OFFICIEL · FAIT PAR DES FANS · SOURCE OFFICIELLE : ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">GUIDE EN FRANÇAIS</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus est une visual novel d'horreur psychologique 18+, développée par{" "}
            <strong className="text-paper">Neko Bueno</strong>. Ce n'est ni un film ni une série : c'est un jeu
            distribué via itch.io. La version actuelle est <strong className="text-paper">{CURRENT_VERSION}</strong>{" "}
            et inclut le Day 1 et le Day 2. Le Day 3 n'est pas encore sorti.
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ DAY 1 + DAY 2", `◐ ≈${PLAYTIME_VALUE} (communauté)`, "18+ · GRATUIT"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/fr/download/" className="btn-archive btn-archive--filled">
              TÉLÉCHARGER LE JEU
            </Link>
            <Link href="/fr/guides/" className="btn-archive btn-archive--ghost">
              VOIR LES GUIDES
            </Link>
          </div>
        </div>
      </section>

      {/* SpoilerFreeGuide — EN ordre #2 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <div className="border border-dark-border bg-archive-black p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="font-label text-[0.6rem] text-circus-red mb-4">BRIEFING POUR LES NOUVEAUX JOUEURS</p>
              <h2 className="font-archive text-2xl md:text-3xl mb-4">Commencez ici sans spoilers</h2>
              <p className="text-faint-paper text-sm mb-6 leading-relaxed">
                Nouveau sur The Freak Circus ? Ce guide de démarrage rapide couvre ce qu'est le jeu, quelle route
                jouer en premier, combien de temps ça prend et à quoi s'attendre — sans révéler de détails de
                l'histoire ni les conditions de fin.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/fr/characters/pierrot/" className="btn-archive btn-archive--filled">
                  COMMENCEZ AVEC PIERROT
                </Link>
                <Link href="/fr/characters/" className="btn-archive btn-archive--ghost">
                  DÉCOUVRIR LA TROUPE
                </Link>
              </div>
              <p className="text-dim-paper text-xs mt-4">
                Attention : le reste de cette archive contient des spoilers complets. Terminez au moins une route
                avant d'aller plus loin.
              </p>
            </div>
            <div className="md:w-56 shrink-0">
              <div className="space-y-2.5">
                {spoilerQuestions.map((q) => (
                  <div key={q} className="flex items-center gap-2.5">
                    <span className="text-circus-red text-xs">▸</span>
                    <span className="text-faint-paper text-sm">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LatestDiscoveries — EN ordre #3 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">MISES À JOUR RÉCENTES</span>
          Dernières mises à jour
        </h2>
        <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
          {latestUpdates.map((d, i) => (
            <Link key={i} href={d.href} className="border border-dark-border bg-archive-black p-6 hover:border-circus-red/50 transition-colors block">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[9px] text-faint-paper/60">{d.date}</span>
                <span
                  className="font-mono text-[9px] px-2 py-0.5 uppercase"
                  style={{ color: d.tagColor, background: "var(--surface-container)" }}
                >
                  {d.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm leading-relaxed">{d.desc}</p>
              <p className="text-dim-paper text-[10px] mt-3 font-mono">Source : {d.source}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* PopularPages — EN ordre #4 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">LES PLUS CONSULTÉES</span>
          Pages populaires
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPages.map((page) => (
            <Link
              key={page.num}
              href={page.href}
              className="group border border-dark-border bg-archive-black p-5 hover:border-circus-red/60 transition-colors block"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-faint-paper/50">{page.num}</span>
                <span className="font-mono text-[9px] px-2 py-0.5 border border-dark-border text-faint-paper">
                  {page.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2 group-hover:text-circus-red transition-colors">{page.title}</h3>
              <p className="text-faint-paper text-xs leading-relaxed">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* EndingHubPreview — EN ordre #5 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            CATALOGUE DES FINS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">Fins</h2>
          <p className="text-faint-paper text-sm max-w-lg mb-10">
            {ENDINGS_CONFIRMED} fin confirmée. {ENDINGS_PLANNED} fins planifiées listées par la développeuse (pas
            encore implémentées).
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {endingsList.map((ending, i) => (
              <Link key={i} href={ending.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-blood-red/30 text-blood-red bg-blood-red/10">
                      {ending.type}
                    </span>
                    <span className="ml-auto font-label text-[0.5rem] px-1.5 py-0.5 border border-status-confirmed/30 text-status-confirmed bg-status-confirmed/5">
                      ✓ CONFIRMÉE
                    </span>
                  </div>
                  <h3 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors duration-300">
                    {ending.name}
                  </h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{ending.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    EN SAVOIR PLUS{" "}
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </div>
              </Link>
            ))}

            <div className="border border-dark-border bg-void-black p-6">
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/10 inline-block mb-4">
                PLANIFIÉ — PAS DANS LE JEU
              </div>
              <ul className="space-y-2">
                {plannedEndings.map((name) => (
                  <li key={name} className="text-faint-paper text-sm flex items-center gap-2">
                    <span className="text-amber-400">📋</span> {name}
                  </li>
                ))}
              </ul>
              <p className="text-dim-paper text-xs mt-4">Source : itch.io « Ce qui est planifié ? »</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/fr/endings/" className="btn-archive">
              VOIR LE DÉTAIL DES FINS
            </Link>
          </div>
        </div>
      </section>

      {/* MainCharacters — EN ordre #6 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          DOSSIERS DES PERSONNAGES
        </p>
        <h2 className="font-archive text-2xl md:text-3xl mb-3">Découvrez la troupe</h2>
        <p className="text-faint-paper text-sm max-w-lg mb-10">
          Les 5 personnages principaux de The Freak Circus. Colombine est un personnage de lore décédée, non jouable.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cast.map((char) => (
            <Link key={char.name} href={char.href} className="group block">
              <div
                className="border border-dark-border bg-archive-black relative overflow-hidden transition-all duration-300 h-full"
                style={{ borderLeft: `3px solid ${char.accent}` }}
              >
                <div className="flex items-center justify-between mb-4 p-5 pb-0">
                  <span className="font-label text-[0.55rem] text-faint-paper">DOSSIER {char.caseFile}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5"
                    style={
                      char.status === "ACTIF"
                        ? {
                            color: "var(--status-confirmed)",
                            border: "1px solid rgba(76,175,110,0.3)",
                            background: "rgba(76,175,110,0.08)",
                          }
                        : {
                            color: "var(--status-unverified)",
                            border: "1px solid rgba(138,128,120,0.3)",
                            background: "rgba(138,128,120,0.08)",
                          }
                    }
                  >
                    {char.status}
                  </span>
                </div>
                <div className="relative mb-4 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={char.image} alt={char.name} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-archive-black via-transparent to-transparent" />
                </div>
                <div className="p-5 pt-0">
                  <h3 className="font-archive text-xl mb-0.5" style={{ color: char.accent }}>
                    {char.name}
                  </h3>
                  <p className="font-label text-[0.6rem] text-faint-paper mb-3">{char.role}</p>
                  <p className="text-faint-paper text-xs leading-relaxed mb-4">{char.desc}</p>
                  <div className="font-label text-[0.6rem] flex items-center gap-2" style={{ color: char.accent }}>
                    VOIR LE DOSSIER
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CharacterRelationshipMap — EN ordre #7 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Relations entre personnages</h2>
          <p className="text-faint-paper text-sm mb-8">Connexions vérifiées de l'histoire du jeu</p>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((rel, i) => (
              <Link key={i} href={rel.href} className="group block">
                <div className="border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-xs text-circus-red">{rel.from}</span>
                    <span className="text-faint-paper">↔️</span>
                    <span className="font-mono text-xs text-circus-red">{rel.to}</span>
                    <span className="ml-auto font-mono text-[10px] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {rel.label}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm mb-2 leading-relaxed">{rel.desc}</p>
                  <span className="font-mono text-[10px] text-status-confirmed">✓ {rel.source}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-faint-paper/50 text-xs mt-6">
            Les autres relations (le Docteur, le Bouffon, le Preneur de billets) n'ont pas été vérifiées de manière
            indépendante et ne sont pas listées ici.
          </p>
        </div>
      </section>

      {/* AboutTheGame — EN ordre #8 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">À PROPOS DU JEU</span>
          Ce que vous devez savoir
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {aboutCards.map((card, i) => (
            <div key={i} className="border border-dark-border bg-archive-black p-6">
              <h3 className="font-archive text-lg mb-3">{card.title}</h3>
              <p className="text-faint-paper text-sm mb-3 leading-relaxed">{card.content}</p>
              {card.extra && <p className="text-faint-paper/60 text-xs leading-relaxed">{card.extra}</p>}
              {card.link && (
                <Link href={card.link.href} className="text-circus-red font-mono text-xs hover:underline mt-3 inline-block">
                  {card.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* QuickNav équivalent — taskCards existants (EN ordre #9) */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">DE QUOI AVEZ-VOUS BESOIN ?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TrendingTheories — EN ordre #10 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            BANQUE DE THÉORIES
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">Théories de la communauté</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {theories.map((t) => (
              <Link key={t.id} href={t.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-label text-[0.55rem] text-faint-paper">{t.id}</span>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {t.status}
                    </span>
                  </div>
                  <h3 className="font-archive text-base mb-3 group-hover:text-circus-red transition-colors">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    VOIR LA THÉORIE <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/fr/theories/" className="btn-archive">
              VOIR TOUTES LES THÉORIES
            </Link>
          </div>
        </div>
      </section>

      {/* TrustSection équivalent — STATUT ACTUEL (EN ordre #11, déjà traduit) */}
      <section className="border-b border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">STATUT ACTUEL DU JEU</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">VERSION</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ Source officielle : itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">JOURS DISPONIBLES</p>
              <p className="font-archive text-2xl">Day 1 et Day 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ Confirmé (le Day 2 est sorti le 3 décembre 2025)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">DURÉE</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ Rapporté par la communauté (Day 1 + Day 2)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">FINS</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} confirmée · {ENDINGS_PLANNED} planifiées
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ « Missing » existe dans le jeu ; les {ENDINGS_PLANNED} autres ne sont pas encore implémentées
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">DAY 3</span>
              Pas de date officielle. AMA du 28-08-2026 : la développeuse espère sortir la mise à jour « d'ici la fin
              de l'année » (aspiration, pas engagement). Mise à jour hebdomadaire du 18-09-2026 : une route quasiment
              fonctionnelle. Il n'existe ni build public ni bêta ouverte.
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ Langues officielles du jeu : anglais, portugais (BR) et chinois. Des traductions fan existent en
            espagnol, russe et indonésien. Jouer en français : △ Non confirmé (aucune traduction française n'est
            officiellement confirmée).
          </p>
        </div>
      </section>

      {/* Légende des preuves (section FR déjà existante) */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">COMMENT NOUS ÉVALUONS LES PREUVES</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          Chaque affirmation de ce guide porte une étiquette. Si quelque chose n'est pas confirmé, nous le disons —
          nous ne le présentons pas comme un fait.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {FR_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQSection équivalent — déjà traduit */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">QUESTIONS FRÉQUENTES</p>
        <div className="space-y-4 max-w-3xl">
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
      </section>

      {/* ArchiveIndex — EN ordre #13 */}
      <section className="border-t border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            INDEX COMPLET
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">Index de l'archive</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {archiveIndex.map((section) => (
              <div key={section.title}>
                <h3 className="font-archive text-sm mb-4 pb-2 border-b border-dark-border">
                  {section.title.toUpperCase()}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-faint-paper text-sm hover:text-paper transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L'ACCUEIL FR
            </Link>
            <Link href="/" className="text-circus-red hover:opacity-80">
              ENGLISH VERSION →
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              ITCH.IO OFFICIEL
            </a>
            <Link href="/fr/contribute/" className="text-faint-paper hover:text-paper">
              CORRIGER CETTE PAGE
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
