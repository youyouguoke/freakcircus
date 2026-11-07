import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  DEVELOPER,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--circus-red)";

export const metadata: Metadata = {
  title: "Théories de The Freak Circus — Analyse de la chronologie et lore caché | Français",
  description:
    "Guide complet des théories de The Freak Circus. Explorez la théorie de la boucle de Pierrot, la théorie de la conscience du Docteur, la corruption de la chronologie, le lore caché, les bugs de mémoire et les enquêtes de la communauté. Toutes les théories de fans expliquées avec des preuves et une analyse.",
  keywords: [
    "The Freak Circus théories",
    "The Freak Circus lore",
    "The Freak Circus chronologie",
    "The Freak Circus signification cachée",
    "théorie Pierrot",
    "théorie Docteur",
    "corruption de la chronologie",
    "bug de mémoire",
    "lore caché",
    "théories de fans",
    "théorie de la boucle",
    "anomalie de replay",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/theories" },
  openGraph: {
    title: "Théories de The Freak Circus — Analyse de la chronologie et lore caché",
    description:
      "Guide complet des théories de The Freak Circus. Théorie de la boucle de Pierrot, conscience du Docteur, corruption de la chronologie, lore caché et enquêtes de la communauté.",
    type: "website",
    url: "https://freak-circus.com/fr/theories",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Théories de The Freak Circus — Guide du lore et des théories de fans | Freak Circus Hub",
    description:
      "Guide complet des théories de The Freak Circus. Toutes les théories de fans expliquées avec des preuves et une analyse.",
  },
};

const heroStats = [
  { label: "THÉORIES DE LA COMMUNAUTÉ", value: "6" },
  { label: "PARTIELLEMENT CONFIRMÉES", value: "1" },
  { label: "CONFIRMÉES PAR LA DÉVELOPPEUSE", value: "0" },
];

const evidenceWall = [
  { id: "T_04", title: "La boucle de Pierrot", href: "#theories" },
  { id: "T_11", title: "Le Docteur sait-il ?", href: "#theories" },
  { id: "T_07", title: "Bug de mémoire", href: "#theories" },
  { id: "T_15", title: "Guide de toutes les fins", href: "/fr/walkthroughs/all-endings-guide" },
  { id: "T_22", title: "Théorie du masque", href: "#theories" },
  { id: "T_??", title: "Corrompu", href: "#theories" },
];

const theories = [
  {
    id: "T_01",
    title: "Pierrot et Arlequin sont des miroirs",
    status: "🧠 THÉORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Pierrot / Arlequin",
    desc: "Certains fans théorisent que Pierrot et Arlequin représentent deux facettes de la même personnalité : l'une internalise la douleur, l'autre l'extériorise. La légende de Colombine au Jour 2 lui donne un certain soutien, mais cela reste une spéculation non vérifiée de la communauté.",
    tags: ["Théorie de personnage", "Non vérifié"],
  },
  {
    id: "T_02",
    title: "Le cirque est une boucle",
    status: "🧠 THÉORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Tous",
    desc: "Certains joueurs pensent que la structure du jeu (Jour 1 → Jour 2 → fins → replay) suggère une boucle narrative. On ne sait pas si c'est une mécanique de jeu ou un phénomène dans l'univers. Aucune source officielle ne l'a ni confirmé ni démenti.",
    tags: ["Théorie meta", "Non vérifié"],
  },
  {
    id: "T_03",
    title: "La mort de Colombine impulse tout",
    status: "◐ PARTIELLEMENT CONFIRMÉ",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    character: "Colombine",
    desc: "Il est confirmé que la légende de Colombine existe au Jour 2 et explique la rivalité entre Pierrot et Arlequin. En revanche, les détails concrets de sa mort et sa signification narrative au-delà de la rivalité n'ont pas été vérifiés de manière indépendante.",
    tags: ["Théorie de lore", "Partiellement confirmé"],
  },
  {
    id: "T_04",
    title: "Le Docteur en sait plus qu'il ne le montre",
    status: "🧠 THÉORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "le Docteur",
    desc: "Des membres de la communauté spéculent que le Docteur a une conscience méta des événements du jeu. Cela repose sur son rôle d'observateur dans le contenu du Jour 2. Aucun dialogue concret ni donnée du jeu n'a vérifié un comportement de rupture du quatrième mur.",
    tags: ["Théorie de personnage", "Non vérifié"],
  },
  {
    id: "T_05",
    title: "Les 4 fins planifiées formeront un motif (spéculation non vérifiée)",
    status: "🧠 THÉORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Tous",
    desc: `Avec ${ENDINGS_PLANNED} fins planifiées listées par la développeuse (pas encore dans le jeu), certains fans théorisent qu'elles pourraient représenter différentes réponses thématiques au cirque (acceptation, rejet, transcendance). C'est de la pure spéculation : aucune source officielle n'a nommé ni décrit les fins.`,
    tags: ["Théorie des fins", "Non vérifié"],
  },
  {
    id: "T_06",
    title: "Le Jour 3 révélera la vérité",
    status: "🧠 THÉORIE",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Tous",
    desc: "Le Jour 3 est confirmé comme planifié, mais non publié. Certains fans espèrent qu'il résoudra les questions sans réponse du Jour 1 et du Jour 2. La développeuse a déclaré que le scénario est terminé et que la programmation est en cours. Les détails concrets du contenu n'ont pas été révélés officiellement.",
    tags: ["Contenu futur", "Non vérifié"],
  },
];

const relatedEndings = [
  { name: "Missing (mauvaise fin)", status: "CONFIRMÉ", statusClass: "text-status-confirmed" },
  { name: "Fin de Pierrot", status: "PLANIFIÉ", statusClass: "text-amber-400" },
  { name: "Fin d'Arlequin", status: "PLANIFIÉ", statusClass: "text-amber-400" },
  { name: "Fin du Protagoniste", status: "PLANIFIÉ", statusClass: "text-amber-400" },
  { name: "Tous ensemble", status: "PLANIFIÉ", statusClass: "text-amber-400" },
];

const relatedFiles = [
  { label: "Colombine (FR)", href: "/fr/characters/columbina" },
  { label: "Tous les personnages (FR)", href: "/fr/characters" },
  { label: "Toutes les fins (FR)", href: "/fr/endings" },
  { label: "Walkthroughs (FR)", href: "/fr/walkthroughs" },
  { label: "Pierrot se souvient des routes", href: "/fr/theories/pierrot-remembers-routes" },
  { label: "Lore", href: "/fr/lore" },
];

const faqData = [
  {
    question: "La développeuse a-t-elle confirmé une théorie ?",
    answer: `Non. La développeuse n'a directement ni confirmé ni démenti aucune théorie de la communauté. Le jeu reste en développement actif (${CURRENT_VERSION}) avec le Jour 3 planifié, mais non publié.`,
  },
  {
    question: "Pierrot se souvient-il des parties précédentes ?",
    answer:
      "C'est une théorie de la communauté non vérifiée. Certains joueurs rapportent que le dialogue de Pierrot change après plusieurs parties, mais aucun compteur caché ni mécanique de mémoire n'a été vérifié de manière indépendante. Les affirmations sur des offsets concrets des fichiers de sauvegarde ne sont pas confirmées.",
  },
  {
    question: "Qu'est-ce que la légende de Colombine ?",
    answer:
      "Il est confirmé que la légende de Colombine apparaît au Jour 2. Elle explique l'histoire derrière la rivalité entre Pierrot et Arlequin. Colombine est un personnage décédé, assassiné par Arlequin. Vérifié via des playthroughs YouTube.",
  },
  {
    question: "Le Jour 3 répondra-t-il aux questions sans réponse ?",
    answer:
      "Le Jour 3 est confirmé comme planifié, mais pas encore publié. La développeuse a déclaré que le scénario est terminé et que la programmation est en cours. Les détails concrets du contenu n'ont pas été révélés officiellement. On ne sait pas s'il résoudra les questions ouvertes de la communauté.",
  },
  {
    question: "Combien de fins existent ?",
    answer: `Le build actuel contient ${ENDINGS_CONFIRMED} fin confirmée : « Missing » (mauvaise fin). La développeuse a listé ${ENDINGS_PLANNED} fins planifiées sur itch.io (celle de Pierrot, celle d'Arlequin, celle du Protagoniste et Tous ensemble), mais aucune n'est encore implémentée. La développeuse déclare : « the script is still a work in progress, so no endings are fully planned yet » (le scénario est encore en cours d'élaboration, donc aucune fin n'est encore complètement planifiée).`,
  },
];

export default function FrTheoriesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-theories.webp"
            alt=""
            className="w-full h-full object-cover opacity-30 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void-black/60 via-void-black/70 to-void-black" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              THÉORIES DE LA COMMUNAUTÉ
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              THÉORIES
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              SPÉCULATION ET ANALYSE DE FANS
            </p>
            <p className="text-faint-paper text-sm leading-relaxed max-w-2xl mb-8">
              Théories de la communauté sur The Freak Circus — une visual novel d&apos;horreur
              psychologique 18+ de {DEVELOPER}. Aucune de ces théories n&apos;a été confirmée. Le Jour 3
              est planifié, mais non publié.
            </p>
            <div className="grid grid-cols-3 gap-px bg-dark-border max-w-2xl">
              {heroStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-display text-3xl mb-1" style={{ color: accent }}>
                    {item.value}
                  </div>
                  <div className="font-label text-[0.5rem] text-faint-paper">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MUR DE PREUVES ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MUR DE PREUVES // ULTRA-SECRET
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {evidenceWall.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="block bg-archive-black border border-dark-border p-6 hover:border-circus-red transition-colors group"
              >
                <div className="font-label text-xs text-faint-paper mb-2">search</div>
                <div className="font-label text-2xl mb-1" style={{ color: accent }}>
                  {t.id}
                </div>
                <div className="font-heading text-sm font-bold text-paper">{t.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ THÉORIE EN VEDETTE ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            THÉORIE EN VEDETTE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            La mort de Colombine est la clé
          </h2>
          <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-6">
            ◐ PARTIELLEMENT CONFIRMÉ
          </div>
          <p className="text-faint-paper text-sm leading-relaxed mb-6">
            La seule théorie avec un certain soutien vérifié : la légende de Colombine au Jour 2 est
            confirmée comme l&apos;explication de la rivalité entre Pierrot et Arlequin. Colombine a été
            assassinée par Arlequin, et cet événement impulse le conflit central du jeu.
          </p>
          <div className="archive-card">
            <h3 className="font-heading text-lg font-bold text-paper mb-3">Ce que nous savons</h3>
            <ul className="space-y-2 text-faint-paper text-sm">
              <li>• Colombine est un personnage décédé — confirmé par la développeuse</li>
              <li>• La légende de Colombine apparaît au Jour 2 — confirmé par des playthroughs YouTube</li>
              <li>• Elle explique pourquoi Pierrot et Arlequin sont rivaux — confirmé par plusieurs sources</li>
              <li>• Les détails concrets de sa mort et sa signification plus large restent sans vérification</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ ARCHIVE DES THÉORIES ═══ */}
      <section id="theories" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ARCHIVE DES THÉORIES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Les 6 théories de la communauté
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Théories de fans sur The Freak Circus. Aucune n&apos;a été confirmée par la développeuse.
            Ce sont des spéculations de la communauté basées sur des observations de gameplay. Les étiquettes{" "}
            <strong className="text-paper">🧠 THÉORIE</strong> sont des interprétations de la communauté :
            <strong className="text-paper"> elles ne doivent jamais être traitées comme des faits</strong>.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {theories.map((t) => (
              <div key={t.id} className="archive-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-label text-xs" style={{ color: accent }}>
                    {t.id}
                  </span>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                <div className="font-label text-[0.55rem] text-faint-paper mb-3">
                  CIBLE : {t.character}
                </div>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[0.5rem] text-faint-paper border border-dark-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONNEXIONS ENTRE THÉORIES ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CARTE DES CONNEXIONS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Connexions entre théories
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Comment les principales théories de la communauté se relient entre elles. Toutes les connexions sont
            spéculatives, sauf quand elles sont indiquées comme vérifiées.
          </p>
          <div className="archive-card">
            <div className="space-y-4">
              {[
                { from: "La mort de Colombine", to: "Rivalité Pierrot–Arlequin", relation: "explique", verified: true },
                { from: "Rivalité Pierrot–Arlequin", to: "Théorie des fins multiples", relation: "suggère", verified: false },
                { from: "Routes des tentes au Jour 2", to: "Fins spécifiques par personnage", relation: "soutient", verified: false },
                { from: `${ENDINGS_PLANNED} fins planifiées (pas encore dans le jeu)`, to: "Théorie des fins par route", relation: "implique", verified: false },
                { from: "Jour 3 planifié", to: "D'autres fins à venir", relation: "confirmé par la développeuse", verified: true },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-faint-paper flex-1 text-right">{c.from}</span>
                  <span
                    className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${
                      c.verified
                        ? "text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8"
                        : "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                    }`}
                  >
                    {c.verified ? "✓ CONFIRMÉ" : "◐ FONDÉ"}
                  </span>
                  <span className="text-faint-paper flex-1">{c.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CE QUE NOUS SAVONS DE FAIT ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TABLEAU DES FAITS VÉRIFIÉS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Ce que nous savons de fait
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Faits vérifiés sur The Freak Circus qui servent de base aux théories de la communauté.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { category: "Personnages", fact: "Pierrot et Arlequin sont les deux personnages principaux (Jour 1)" },
              { category: "Personnages", fact: "le Bouffon, le Docteur et le Preneur de billets apparaissent au Jour 2" },
              { category: "Lore", fact: "Colombine est morte — assassinée par Arlequin" },
              { category: "Lore", fact: "La légende de Colombine explique la rivalité entre Pierrot et Arlequin" },
              { category: "Fins", fact: `${ENDINGS_CONFIRMED} fin confirmée : « Missing » (mauvaise fin)` },
              { category: "Fins", fact: `${ENDINGS_PLANNED} fins planifiées listées sur itch.io (celle de Pierrot, celle d'Arlequin, celle du Protagoniste et Tous ensemble) — pas encore implémentées` },
              { category: "Structure", fact: `${RELEASED_DAYS_LABEL} publiés, Jour 3 planifié` },
              { category: "Structure", fact: `Le jeu est en version ${CURRENT_VERSION}, en développement actif` },
            ].map((item, i) => (
              <div key={i} className="archive-card flex items-start gap-3">
                <span className="font-label text-[0.5rem] text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8 px-2 py-0.5 uppercase shrink-0">
                  ✓ {item.category}
                </span>
                <span className="text-faint-paper text-sm">{item.fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ALLÉGATIONS NON VÉRIFIÉES ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ARCHIVE CORROMPUE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Allégations non vérifiées
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Allégations qui circulent dans la communauté, mais qui N&apos;ONT PAS été vérifiées de manière indépendante.
            Traitez-les avec scepticisme.
          </p>
          <div className="space-y-4">
            {[
              {
                claim: "Mécaniques cachées des fichiers de sauvegarde",
                desc: "Certains joueurs affirment que le jeu suit des données entre les parties à l'aide de compteurs cachés dans les fichiers de sauvegarde. Les affirmations sur des offsets concrets (par exemple, un compteur à l'offset 0x4A20) relèvent d'une spéculation non vérifiée de la communauté — aucune vérification indépendante n'existe.",
              },
              {
                claim: "Dialogue avec rupture du quatrième mur",
                desc: "Des récits de personnages se référant au joueur (pas au protagoniste) ou à des parties précédentes. Il peut s'agir de dialogues mal retenus ou de mythes communautaires.",
              },
              {
                claim: "Contenu inutilisé extrait des fichiers",
                desc: "Allégations sur des fichiers inutilisés du jeu contenant des fins coupées, des routes cachées ou des messages de la développeuse. Aucun résultat de data mining vérifié n'a été publié.",
              },
              {
                claim: "Changements d'architecture entre les parties",
                desc: "Certains joueurs rapportent que les environnements du jeu changent après plusieurs parties. Cela peut être un biais de confirmation ou de véritables mécaniques cachées — sans vérification indépendante.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card border-l-4" style={{ borderLeftColor: "rgba(245,158,11,0.3)" }}>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-heading text-lg font-bold text-paper">{item.claim}</h3>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 text-faint-paper border border-dark-border">
                    △ NON VÉRIFIÉ
                  </span>
                </div>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ANALYSE DES SYMBOLES ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            LECTURE SYMBOLIQUE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Analyse des symboles
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Symboles récurrents dans The Freak Circus identifiés par la communauté. Les interprétations
            sont spéculatives (△ NON VÉRIFIÉ), sauf quand le moment narratif lui-même est confirmé.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Le Miroir",
                desc: "La scène du miroir au Jour 2 est un moment d'histoire confirmé. Des membres de la communauté interprètent les miroirs comme une autoréflexion, une dualité d'identité et la rivalité Pierrot–Arlequin — interprétation △ NON VÉRIFIÉE.",
              },
              {
                title: "Le Billet Rose",
                desc: "Le billet rose apparaît au Jour 1, dans la scène du café. Sa signification au-delà de son rôle d'élément d'intrigue est inconnue. La spéculation de la communauté sur la symbolique des couleurs n'a pas été vérifiée.",
              },
              {
                title: "Les Tentes de Cirque",
                desc: "Le Jour 2 introduit des routes basées sur les tentes. Chaque tente semble contenir du contenu de personnages différents. Si les tentes ont une signification symbolique au-delà de leur fonction narrative, cela reste inconnu.",
              },
              {
                title: "La Légende de Colombine",
                desc: "L'histoire de Colombine est l'élément symboliquement le plus riche confirmé dans le jeu. Sa mort par les mains d'Arlequin impulse le conflit central et a déjà été interprétée comme une représentation de l'innocence perdue — interprétation △ NON VÉRIFIÉE.",
              },
            ].map((s, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{s.title}</h3>
                <p className="text-faint-paper text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ QUESTIONS OUVERTES ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CAS OUVERTS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Questions ouvertes
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Questions sans réponse sur The Freak Circus que la communauté enquête encore.
          </p>
          <div className="space-y-4">
            {[
              `Quelles sont les ${ENDINGS_PLANNED} fins planifiées ?`,
              "Le jeu suit-il le comportement du joueur entre les parties ?",
              "Qu'ajoutera le Jour 3 à l'histoire ?",
              "Existe-t-il une fin « véritable » qui exige de compléter toutes les routes ?",
              "Quelle est la signification de la scène du miroir au Jour 2 ?",
              "Existe-t-il des mécaniques cachées qui n'ont pas encore été découvertes ?",
            ].map((q, i) => (
              <div key={i} className="archive-card p-4 flex items-center gap-3">
                <span className="font-label text-xs text-faint-paper shrink-0">Q{i + 1}</span>
                <span className="text-faint-paper text-sm">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CHRONOLOGIE VÉRIFIÉE ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            LIGNE DU TEMPS // VÉRIFIÉE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Chronologie vérifiée
          </h2>
          <div className="space-y-4">
            {[
              { year: "2024", event: "Lancement initial de The Freak Circus — contenu du Jour 1 disponible avec Pierrot et Arlequin" },
              { year: "2024-25", event: "Mise à jour du Jour 2 — ajoute les routes des tentes, la légende de Colombine et les personnages le Bouffon/le Docteur/le Preneur de billets" },
              { year: "2025", event: "La communauté confirme « Missing » comme la seule fin nommée" },
              { year: "2025-26", event: `La développeuse liste ${ENDINGS_PLANNED} fins planifiées sur itch.io — aucune implémentée pour l'instant` },
              { year: "2026", event: "Jour 3 planifié, mais pas encore sorti — la développeuse déclare le scénario terminé et la programmation en cours" },
            ].map((e, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-label text-xs shrink-0 w-16" style={{ color: accent }}>
                  {e.year}
                </span>
                <span className="text-faint-paper text-sm">{e.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DISCUSSION DE LA COMMUNAUTÉ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            SALLE D&apos;ENQUÊTE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Discussion de la communauté
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            La communauté de The Freak Circus est active sur Reddit (r/TheFreakCircus), sur YouTube et sur
            Discord. Voici les principaux sujets de discussion :
          </p>
          <div className="space-y-4">
            {[
              {
                topic: `Quelles sont les ${ENDINGS_PLANNED} fins planifiées ?`,
                desc: `La question la plus discutée. La développeuse a listé ${ENDINGS_PLANNED} fins planifiées sur itch.io (celle de Pierrot, celle d'Arlequin, celle du Protagoniste et Tous ensemble). Aucune n'est implémentée dans le build actuel.`,
              },
              {
                topic: "Signification de la scène du miroir",
                desc: "La scène du miroir au Jour 2 est confirmée comme existante. La communauté débat de sa signification narrative et de la question de savoir si elle cache des mécaniques cachées.",
              },
              {
                topic: "Attentes pour le Jour 3",
                desc: "Avec le Jour 3 confirmé comme planifié, la communauté spécule sur les contenus, les fins et les révélations qu'il apportera.",
              },
              {
                topic: "L'histoire complète de Colombine",
                desc: "Bien que la mort de Colombine soit confirmée, les détails complets de son histoire et son impact sur la narration restent l'objet d'enquêtes de la communauté.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{item.topic}</h3>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINS LIÉES ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            FINS LIÉES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Statut des fins
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {relatedEndings.map((e) => (
              <Link
                key={e.name}
                href="/fr/endings"
                className="archive-card flex items-center justify-between hover:border-circus-red transition-colors"
              >
                <span className="font-heading text-sm font-bold text-paper">{e.name}</span>
                <span className={`font-label text-[0.55rem] ${e.statusClass}`}>{e.status}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FICHIERS LIÉS ═══ */}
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

      {/* ═══ SOUMETTRE UNE NOUVELLE ENQUÊTE ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            NOUVELLE ENTRÉE DANS L&apos;ARCHIVE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Soumettre une nouvelle enquête
          </h2>

          <div className="border border-dark-border bg-void-black p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  TITRE DE LA THÉORIE
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Écrivez le titre de la théorie..."
                />
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  PERSONNAGE CENTRAL
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Quel personnage ?"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  NIVEAU DE CONFIANCE
                </label>
                <select className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none">
                  <option>Acceptée par la communauté</option>
                  <option>Controversée</option>
                  <option>Non vérifiée</option>
                  <option>Corrompue</option>
                </select>
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  CONDITIONS DE REPRODUCTION (SI APPLICABLE)
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Nombre de boucles, exigences de route..."
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                RÉSUMÉ DES PREUVES
              </label>
              <textarea
                className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none h-32 resize-none"
                placeholder="Décrivez vos preuves et observations..."
              ></textarea>
            </div>

            <button className="px-6 py-3 border border-circus-red text-circus-red hover:bg-circus-red hover:text-void-black transition-colors font-label text-[0.6rem] tracking-widest">
              SOUMETTRE L&apos;ENQUÊTE
            </button>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            QUESTIONS FRÉQUENTES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            FAQ des théories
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
          <p className="text-dim-paper text-xs mt-6">
            Source des données sur les fins et la version : itch.io ({ITCH_IO_URL}).
          </p>
        </div>
      </section>

      {/* ═══ CLÔTURE ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              BRANCH_09
            </span>
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              LOOP_FAILED
            </span>
          </div>
          <h2
            className="font-archive text-3xl md:text-5xl mb-4"
            style={{ color: accent }}
          >
            Certaines théories expliquent trop
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl mx-auto">
            Enquêtez sur des routes cachées, des anomalies de replay et des schémas psychologiques
            enterrés dans l&apos;archive de The Freak Circus.
          </p>
          <Link
            href="/lore"
            className="inline-block px-6 py-3 border border-circus-red font-label text-[0.6rem] tracking-widest hover:bg-circus-red hover:text-void-black transition-colors"
          >
            CONTINUER L&apos;ENQUÊTE →
          </Link>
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
              ← RETOUR À L&apos;ACCUEIL FR /FR/
            </Link>
            <Link href="/theories" className="text-faint-paper hover:text-paper">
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
