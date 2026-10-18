import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import { FR_FOOTER_NOTE, FR_LEGEND } from "@/i18n/fr";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Encyclopédie du lore de The Freak Circus — Histoire, symboles, chronologie et sens cachés | Français",
  description:
    "Ce que nous savons de l'histoire de The Freak Circus, de Neko Bueno. Lore vérifié, connexions entre les personnages, le décor du Circus of Horrors, les éléments narratifs du Day 1 et du Day 2 et la légende de Colombine. Informations officielles et spéculations de la communauté clairement séparées.",
  keywords: [
    "The Freak Circus lore",
    "The Freak Circus histoire",
    "The Freak Circus univers",
    "The Freak Circus chronologie",
    "The Freak Circus symboles",
    "The Freak Circus signification",
    "légende de Colombine",
    "rivalité Pierrot Arlequin",
    "scène des miroirs",
    "quand sort le Day 3",
    "de quoi parle The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/lore" },
  openGraph: {
    title: "Encyclopédie du lore de The Freak Circus — Histoire, symboles, chronologie et sens cachés",
    description:
      "Ce que nous savons de l'histoire de The Freak Circus. Lore vérifié et connexions entre les personnages.",
    type: "website",
    url: "https://freak-circus.com/fr/lore",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Encyclopédie du lore de The Freak Circus — Histoire, symboles, chronologie et sens cachés",
    description: "Le guide ultime de l'histoire et de l'univers de The Freak Circus.",
  },
};

// Localized display names (official EN names come from site-facts)
const FR_CHARACTER_NAMES: Record<string, string> = {
  Pierrot: "Pierrot",
  Harlequin: "Arlequin",
  "The Doctor": "le Docteur",
  Jester: "le Bouffon",
  "Ticket Taker": "le Preneur de billets",
};
const FR_MAIN_CHARACTERS = MAIN_CHARACTERS.map((n) => FR_CHARACTER_NAMES[n]);

const timeline = [
  {
    label: "Day 1 — Rues et première rencontre",
    desc: "Le personnage joueur rencontre d'abord Pierrot puis Arlequin. L'histoire commence dans un café : c'est ici que le joueur reçoit un billet rose. Le Preneur de billets et le Docteur font aussi leurs débuts ce jour-là.",
    verified: true,
  },
  {
    label: "Day 2 — Tentes et routes",
    desc: "L'histoire passe à une structure de routes organisée par tentes. La légende de Colombine est révélée ici et explique pourquoi Pierrot et Arlequin sont rivaux. Le rôle du Bouffon, du Docteur et du Preneur de billets se développe considérablement. La scène des miroirs est un moment narratif central de ce chapitre.",
    verified: true,
  },
  {
    label: "La légende de Colombine",
    desc: "Colombine est un personnage décédé, assassiné par Arlequin. Sa mort est l'événement central qui alimente la rivalité entre Pierrot et Arlequin, et c'est la plus importante information de lore confirmée à ce jour.",
    verified: true,
  },
  {
    label: "Day 3 — Prévu (non publié)",
    desc: "Le Day 3 est confirmé dans les plans de développement. La développeuse a déclaré que le scénario est prêt et que la programmation avance, mais il n'a pas encore été publié.",
    verified: false,
  },
];

const symbols = [
  {
    name: "Le billet rose",
    desc: "Apparaît pour la première fois dans la scène du café du Day 1. Le billet est le catalyseur qui permet au joueur d'entrer dans le cirque. Au-delà de sa fonction narrative, sa couleur et sa signification plus profonde restent inconnues.",
    verified: true,
  },
  {
    name: "Les miroirs",
    desc: "La scène des miroirs du Day 2 a été confirmée par de multiples gameplays sur YouTube et constitue un moment narratif central. La communauté a tendance à l'interpréter comme un symbole d'introspection ou de dualité — ceci est une spéculation.",
    verified: true,
  },
  {
    name: "Les tentes",
    desc: "Le Day 2 introduit une structure de routes par tentes, où chaque tente abrite l'histoire d'un personnage différent. Les tentes sont le squelette de la narration ramifiée.",
    verified: true,
  },
  {
    name: "Les masques (spéculation de la communauté)",
    desc: "Des membres de la communauté ont remarqué que les personnages portent du maquillage facial ou des masques. Que cela ait une signification symbolique au-delà du design des personnages n'est pas confirmé.",
    verified: false,
  },
];

const storyElements = [
  { title: "Le café (Day 1)", desc: "Le point de départ : le joueur reçoit le billet rose ici et entre pour la première fois en contact avec le monde du cirque." },
  { title: "L'entrée du cirque", desc: "Le Preneur de billets accueille le joueur ici. Cette transition marque la chute de la vie quotidienne vers le cirque." },
  { title: "Routes des tentes (Day 2)", desc: "Le contenu ramifié du Day 2 est organisé en différentes tentes, chacune avec l'histoire d'un personnage." },
  { title: "La scène des miroirs (Day 2)", desc: "Moment narratif central confirmé par de multiples gameplays sur YouTube ; sa signification narrative est encore débattue dans la communauté." },
  { title: "La légende de Colombine (Day 2)", desc: "La pièce maîtresse du lore confirmé : elle explique pourquoi Pierrot et Arlequin sont rivaux." },
];

const characterLore = [
  {
    name: "Pierrot",
    role: "Personnage principal (Day 1)",
    desc: "Le clown mélancolique. Un yandere classique : possessif et obsessionnel. Sa rivalité avec Arlequin est alimentée par la légende de Colombine.",
    points: ["Débuts dans la scène du café / de la rue du Day 1", "Figure centrale de la rivalité Pierrot-Arlequin", "Le Day 2 approfondit son histoire dans les routes des tentes"],
    href: "/fr/characters/pierrot",
  },
  {
    name: "Arlequin",
    role: "Personnage principal (Day 1)",
    desc: "Le rival dangereux. Manipulateur et obsessionnel. A tué Colombine et est la source du conflit central de l'histoire.",
    points: ["Débuts au Day 1 comme l'ennemi de Pierrot", "La mauvaise fin « Missing » est associée à sa route", "La légende de Colombine révèle son lien avec sa mort"],
    href: "/fr/characters/harlequin",
  },
  {
    name: "le Docteur",
    role: "Personnage du Day 2",
    desc: "Le médecin du cirque, qui apparaît au Day 2. Surgit aux côtés du Preneur de billets dans les scènes d'horreur des routes des tentes.",
    points: ["Apparaît dans les routes des tentes du Day 2", "L'un des trois personnages ajoutés dans la mise à jour du Day 2", "La communauté soupçonne qu'il connaît des informations cachées — sans confirmation"],
    href: "/fr/characters/doctor",
  },
  {
    name: "le Bouffon",
    role: "Personnage du Day 2",
    desc: "Un personnage narrateur qui apparaît au Day 2, partie du contenu des routes des tentes.",
    points: ["Débuts au Day 2 aux côtés du Docteur et du Preneur de billets", "Décrit comme un narrateur dans les routes des tentes"],
    href: "/fr/characters/jester",
  },
  {
    name: "le Preneur de billets",
    role: "Personnage du Day 1-2",
    desc: "Le premier personnage à apparaître dans la scène du café du Day 1 ; son rôle s'accroît dans les routes des tentes du Day 2.",
    points: ["Le premier personnage que le joueur rencontre au Day 1", "Apparaît à la fois dans le contenu du Day 1 et du Day 2"],
    href: "/fr/characters/ticket-taker",
  },
];

const verifiedFacts = [
  { fact: `Version du jeu : ${CURRENT_VERSION}`, source: "itch.io" },
  { fact: "Day 1 et Day 2 publiés, Day 3 prévu", source: "itch.io" },
  { fact: `${CHARACTERS_COUNT} personnages principaux : ${FR_MAIN_CHARACTERS.join(", ")}`, source: "VNDB" },
  { fact: "Colombine est morte — assassinée par Arlequin", source: "Gameplays YouTube" },
  { fact: `${ENDINGS_CONFIRMED} fin confirmée : « Missing » (mauvaise fin)`, source: "Gameplays YouTube" },
  { fact: `La développeuse liste ${ENDINGS_PLANNED} fins prévues (pas encore implémentées)`, source: "itch.io" },
  { fact: "La légende de Colombine explique la rivalité Pierrot-Arlequin", source: "YouTube, wiki" },
  { fact: "La scène des miroirs existe dans le Day 2", source: "YouTube (240K+ vues) — Rapport communautaire" },
];

const questions = [
  {
    q: "Qu'est-ce que la légende de Colombine ?",
    a: "Colombine est un personnage décédé, assassiné par Arlequin. Sa mort explique la rivalité entre Pierrot et Arlequin, et c'est la plus importante information de lore confirmée à ce jour.",
    verified: true,
  },
  {
    q: "Le cirque est-il un lieu réel ?",
    a: "Le jeu présente le cirque comme un décor réel dans l'histoire. Qu'il ait une signification métaphysique plus profonde relève uniquement de spéculations non confirmées de la communauté.",
    verified: false,
  },
  {
    q: "Quelles sont les 4 fins prévues ?",
    a: "La développeuse a listé 4 fins prévues sur itch.io : la fin de Pierrot, la fin d'Arlequin, la fin du Protagoniste et « All together » (le MC avec Pierrot et Arlequin ensemble). Aucune n'est implémentée dans la version actuelle.",
    verified: true,
  },
  {
    q: "Le Day 3 révélera-t-il plus d'histoire ?",
    a: "Le Day 3 est prévu, mais non publié. La développeuse a déclaré que le scénario est prêt et que la programmation avance. Des détails concrets n'ont pas encore été révélés officiellement.",
    verified: true,
  },
  {
    q: "Les personnages se souviennent-ils des parties précédentes ?",
    a: "C'est une spéculation non confirmée de la communauté. Certains joueurs rapportent des changements de dialogue après des parties répétées, mais aucune mécanique de mémoire cachée n'a été confirmée.",
    verified: false,
  },
  {
    q: "Que signifie la scène des miroirs ?",
    a: "La scène des miroirs du Day 2 est confirmée comme existante. Sa signification narrative plus profonde est encore débattue dans la communauté.",
    verified: false,
  },
];

const exploreLinks = [
  { label: "Personnages", desc: "Rencontrez chaque membre du cirque", href: "/fr/characters" },
  { label: "Fins", desc: "Ce que l'on sait sur les fins", href: "/fr/endings" },
  { label: "Guides", desc: "Guides du Day 1 et du Day 2", href: "/fr/walkthroughs" },
  { label: "Télécharger", desc: "Obtenez le jeu", href: "/fr/download" },
  { label: "FAQ", desc: "FAQ et réponses rapides", href: "/fr/faq" },
  { label: "Le hall des miroirs", desc: "Analyse du lore du hall des miroirs", href: "/fr/lore/mirror-hall" },
];

const archiveIndex = [
  {
    title: "Personnages",
    items: [
      { name: "Pierrot", href: "/fr/characters/pierrot" },
      { name: "Arlequin", href: "/fr/characters/harlequin" },
      { name: "le Docteur", href: "/fr/characters/doctor" },
      { name: "le Bouffon", href: "/fr/characters/jester" },
      { name: "le Preneur de billets", href: "/fr/characters/ticket-taker" },
    ],
  },
  {
    title: "Fins",
    items: [
      { name: "« Missing » (Confirmé)", href: "/fr/endings" },
      { name: "Vue d'ensemble de toutes les fins", href: "/fr/endings" },
    ],
  },
  {
    title: "Lore",
    items: [
      { name: "Mythe de la fondation", href: "/fr/lore" },
      { name: "Le hall des miroirs", href: "/fr/lore/mirror-hall" },
    ],
  },
  {
    title: "Théories",
    items: [
      { name: "Pierrot se souvient", href: "/fr/theories/pierrot-remembers-routes" },
      { name: "Toutes les théories", href: "/fr/theories" },
    ],
  },
];

export default function FrLore() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE ARCHIVE · ARCHIVE DU LORE
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">Encyclopédie du lore</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Ce que nous savons de l'histoire de The Freak Circus — la visual novel
            d'horreur psychologique 18+ de Neko Bueno. Vous incarnez un employé de café
            entraîné dans le Circus of Horrors.
          </p>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{RELEASED_DAYS.length}</div>
              <div className="font-label text-xs text-faint-paper uppercase">Jours publiés</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{CHARACTERS_COUNT}</div>
              <div className="font-label text-xs text-faint-paper uppercase">Personnages principaux</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">◐</div>
              <div className="font-label text-xs text-faint-paper uppercase">Durée approx. {PLAYTIME_VALUE}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Structure de l'histoire : ce que l'on sait</h2>
        <p className="text-faint-paper text-sm mb-8">
          le Freak Circus n'a pas de chronologie officielle publiée dans le jeu. Ce qui
          suit est la structure narrative vérifiée à partir de sources communautaires.
        </p>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.label}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ CONFIRMÉ" : "◐ PRÉVU"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Symboles et motifs</h2>
        <p className="text-faint-paper text-sm mb-8">
          Éléments visuels et narratifs récurrents identifiés par la communauté dans le
          Freak Circus. Sauf indication contraire, les interprétations relèvent de la spéculation.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {symbols.map((s) => (
            <div key={s.name} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{s.name}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    s.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {s.verified ? "✓ CONFIRMÉ" : "🧠 THÉORIE"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Éléments narratifs centraux</h2>
        <p className="text-faint-paper text-sm mb-8">Éléments narratifs centraux confirmés par des sources communautaires.</p>
        <div className="space-y-4">
          {storyElements.map((doc, i) => (
            <div key={doc.title} className="border border-dark-border p-5 flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-archive text-base mb-1">{doc.title}</h3>
                <p className="text-faint-paper text-xs leading-relaxed">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Personnages et lore</h2>
        <p className="text-faint-paper text-sm mb-8">
          Le rôle de chaque personnage dans l'histoire, selon des sources communautaires
          vérifiées. Les fiches complètes des personnages sont sur{" "}
          <Link href="/fr/characters/" className="text-circus-red hover:opacity-80">
            /fr/characters/
          </Link>
          .
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {characterLore.map((c) => (
            <Link key={c.name} href={c.href} className="border border-dark-border p-6 hover:border-circus-red transition-colors flex flex-col">
              <h3 className="font-archive text-lg mb-1">{c.name}</h3>
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red uppercase mb-3">{c.role}</div>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1 mt-auto">
                {c.points.map((item) => (
                  <li key={item} className="text-faint-paper text-xs flex items-start gap-2 leading-relaxed">
                    <span className="text-circus-red mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <h3 className="font-archive text-lg text-faint-paper mb-1">Colombine</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper uppercase mb-3">Décédée · Passé</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Figure centrale du passé du cirque. Confirmé : assassinée par Arlequin avant
              les événements du jeu. Sa mort est l'origine de toute la rivalité Pierrot-Arlequin
              et la plus importante information de lore confirmée.
            </p>
            <p className="text-circus-red text-xs mt-4">✓ CONFIRMÉ</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Faits vérifiés</h2>
        <p className="text-faint-paper text-sm mb-8">Faits sur le Freak Circus vérifiés en croisant plusieurs sources.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {verifiedFacts.map((item) => (
            <div key={item.fact} className="border border-dark-border p-4 flex items-start gap-3">
              <span className="text-circus-red mt-0.5">✓</span>
              <div>
                <span className="text-faint-paper text-sm">{item.fact}</span>
                <div className="font-label text-[0.55rem] tracking-widest text-faint-paper/60 mt-1 uppercase">
                  Source : {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Questions sur le lore</h2>
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.q}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ CONFIRMÉ" : "🧠 THÉORIE"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Explorer plus</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <h3 className="font-archive text-base mb-1">{link.label}</h3>
              <p className="text-faint-paper text-xs">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            INDEX COMPLET
          </p>
          <h2 className="font-archive text-2xl md:text-3xl">Index de l'archive</h2>
        </div>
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
      </section>

      <ContinueExploring lang="fr" />

      <section className="max-w-4xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5">
          <p className="text-faint-paper text-xs leading-relaxed mb-4">
            Légende des preuves :
            {FR_LEGEND.map((l) => (
              <span key={l.label} className="inline-block mr-3">
                {l.icon} {l.label}
              </span>
            ))}
          </p>
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest mt-4">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L'ACCUEIL FR
            </Link>
            <Link href="/lore" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
