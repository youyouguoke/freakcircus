import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ENDINGS_CONFIRMED, ENDINGS_TOTAL } from "@/lib/site-facts";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--jester)";

export const metadata: Metadata = {
  title: "Jester dans The Freak Circus — Guide du personnage & statut de la route | Français",
  description:
    "Jester est un personnage du Jour 2 dans The Freak Circus, sans route jouable ni fin confirmée. Découvrez ses apparitions connues, son statut vérifié et les rapports de la communauté.",
  keywords: [
    "The Freak Circus Jester",
    "personnage Jester",
    "guide Jester",
    "personnages Freak Circus",
  ],
  openGraph: {
    title: "Jester dans The Freak Circus — Guide du personnage & statut de la route",
    description:
      "Jester est un personnage du Jour 2 dans The Freak Circus, sans route jouable ni fin confirmée. Découvrez ses apparitions connues, son statut vérifié et les rapports de la communauté.",
    type: "article",
    url: "https://freak-circus.com/fr/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/fr/characters/jester" },
};

/* ─── Niveau de confiance (labels en FR, classes identiques à l'EN) ─── */
const CONFIDENCE: Record<string, { label: string; cls: string }> = {
  verified: { label: "VÉRIFIÉ", cls: "text-status-verified border-status-verified/30 bg-status-verified/8" },
  "multi-source": { label: "MULTI-SOURCES", cls: "text-gold-accent border-gold-accent/30 bg-gold-accent/8" },
  unverified: { label: "NON VÉRIFIÉ", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
  "single-source": { label: "SOURCE UNIQUE", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
};

function ConfidenceBadge({ level }: { level: string }) {
  const info = CONFIDENCE[level] || CONFIDENCE.unverified;
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border ${info.cls}`}>
      {info.label}
    </span>
  );
}

/* ─── Tags de la matrice de preuves (classes identiques à l'EN) ─── */
const EVIDENCE_STYLES: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNVERIFIED: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  THEORY: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const EVIDENCE_LABELS: Record<string, string> = {
  VERIFIED: "VÉRIFIÉ",
  SUPPORTED: "ÉTAYÉ",
  COMMUNITY: "COMMUNAUTÉ",
  UNVERIFIED: "NON VÉRIFIÉ",
  THEORY: "THÉORIE",
  UNKNOWN: "INCONNU",
};

/* ─── Observations du Jour 2 ─── */
const day2Sightings = [
  {
    scene: "Observations rapportées par la communauté",
    detail:
      "Des joueurs rapportent avoir rencontré le Bouffon dans plusieurs scènes du Jour 2, dont des reflets dans le Mirror Hall et des apparitions en périphérie. Les détails de scène et les mécaniques spécifiques n'ont pas encore été vérifiés dans la version actuelle du jeu.",
    confidence: "unverified",
  },
  {
    scene: "Présence narrative",
    detail:
      "Le Bouffon semble exister en marge des histoires des autres personnages, offrant des commentaires plutôt qu'une action directe. Que cela constitue une route distincte ou fasse partie de la structure narrative plus large n'est pas confirmé.",
    confidence: "unverified",
  },
];

/* ─── Connexions entre personnages ─── */
const connections = [
  {
    name: "le Preneur de billets",
    href: "/characters/ticket-taker",
    relation: "Lien spéculé",
    detail:
      "Des membres de la communauté spéculent sur un lien possible entre le Bouffon et le Preneur de billets, car tous deux apparaissent en marge des routes des autres personnages. Qu'ils soient la même entité, liés ou totalement distincts n'est pas vérifié.",
    confidence: "unverified",
  },
  {
    name: "le Docteur",
    href: "/characters/doctor",
    relation: "Interaction non vérifiée",
    detail:
      "Certains rapports de la communauté suggèrent que le Bouffon et le Docteur pourraient interagir dans le contenu du Jour 2. La nature et la signification de tout lien ne sont pas vérifiées.",
    confidence: "unverified",
  },
  {
    name: "Colombine",
    href: "/characters/columbina",
    relation: "Référence au passé",
    detail:
      "Le Bouffon pourrait référencer ou être lié au passé de Colombine. Que cela constitue un lien narratif significatif ou anodin n'est pas vérifié.",
    confidence: "unverified",
  },
  {
    name: "Arlequin",
    href: "/characters/harlequin",
    relation: "Dynamique non vérifiée",
    detail:
      "Des membres de la communauté spéculent sur la relation du Bouffon avec Arlequin. Qu'il y ait peur, déférence, rivalité ou aucune dynamique particulière n'est pas vérifié.",
    confidence: "unverified",
  },
];

/* ─── Matrice de preuves ─── */
const evidenceRows = [
  {
    fact: "Le Bouffon a été introduit comme nouveau personnage interactif dans la mise à jour du Jour 2",
    status: "VERIFIED",
    detail:
      "Devlog officiel « Almost there! » (nov. 2025) : la mise à jour du Jour 2 introduit officiellement le Preneur de billets, le Bouffon et le Docteur, le Bouffon étant listé comme nouveau personnage interactif. Jour 2 sorti le 2025-12-03. Vérifié le 18/09/2026.",
  },
  {
    fact: "Le Bouffon apparaît dans la scène de la mauvaise fin « Missing » du Jour 1",
    status: "SUPPORTED",
    detail:
      "Le devlog affirme que les joueurs peuvent se souvenir des trois « de la mauvaise fin Missing » au Jour 1 ; la fin Missing est antérieure au Jour 2 selon deux guides indépendants du Jour 1. Vérifié le 18/09/2026.",
  },
  {
    fact: "Le Bouffon n'a pas de fin confirmée liée à une route dédiée",
    status: "VERIFIED",
    detail:
      "La section « Current Features » d'itch.io liste exactement 1 mauvaise fin dans la v0.2 (la fin « Missing » du Jour 1), avec 4 fins planifiées ; aucune fin de route du Bouffon n'est implémentée. Vérifié le 18/09/2026.",
  },
  {
    fact: "Observations du Jour 2 rapportées par la communauté (reflets dans le Mirror Hall, apparitions en périphérie)",
    status: "COMMUNITY",
    detail:
      "Multiples rapports indépendants de joueurs, mais non vérifiés dans la version actuelle du jeu. Rapports de la communauté.",
  },
  {
    fact: "Des fichiers de dialogue placeholder étiquetés 'JESTER_ROUTE' existent dans les données du jeu, mais sont vides",
    status: "COMMUNITY",
    detail:
      "Tel que déclaré dans ce cas, basé sur le datamining de la communauté ; la développeuse a seulement listé la route comme « planifiée », sans date cible. Rapports de la communauté.",
  },
  {
    fact: "Le Bouffon pourrait être l'orchestrateur central du cirque / avoir conscience de cycles répétés",
    status: "THEORY",
    detail:
      "Spéculation interprétative de dialogues cryptiques ; il n'existe aucune déclaration officielle en ce sens.",
  },
];

/* ─── Théories liées ─── */
// Base locale de théories supprimée — les théories sont maintenues sur la page /theories
const relatedTheories: { title: string; href: string; tag: string; connection: string }[] = [];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Qui est le Bouffon dans The Freak Circus ?",
    answer:
      "Le Bouffon agit en marge du récit — observant, commentant et délivrant des répliques chargées de doubles sens qui alimentent la théorisation. Contrairement aux autres personnages, le Bouffon n'a pas de route confirmée et apparaît en périphérie des histoires des autres. Certains membres de la communauté théorisent que le Bouffon pourrait être l'orchestrateur central du cirque, mais cela reste sans confirmation.",
  },
  {
    question: "Le Bouffon a-t-il une route ?",
    answer:
      "Aucune route confirmée n'existe pour le Bouffon dans la version actuelle. Des datamineurs de la communauté ont trouvé des fichiers de dialogue placeholder étiquetés 'JESTER_ROUTE', mais ils sont vides. La développeuse a listé le Bouffon comme actuellement non romançable, aux côtés du Preneur de billets, du Docteur et de Boss.",
  },
  {
    question: "Le Bouffon est-il le même que le Preneur de billets ?",
    answer:
      "Le débat de la communauté continue. Certains théoriciens croient que le Bouffon et le Preneur de billets sont la même entité sous des formes différentes — pointant des motifs de dialogue qui se chevauchent et le fait que tous deux apparaissent en marge des routes des autres personnages. D'autres soutiennent qu'il s'agit d'entités distinctes aux rôles séparés. Aucune confirmation officielle n'existe dans un sens ou dans l'autre. Voir le profil complet du Preneur de billets (EN) pour comparaison.",
  },
  {
    question: "Que se passe-t-il avec le Bouffon au Jour 2 ?",
    answer:
      "Plusieurs scènes du Jour 2 mettent en scène le Bouffon de manière périphérique mais notable. Les rapports de la communauté décrivent le Bouffon apparaissant dans les reflets du Mirror Hall, une corruption du texte de l'interface pendant que le Bouffon est à l'écran, et un spectacle de marionnettes dans la tente violette qui révèle des éléments du passé de Colombine. ⚠️ Ces détails proviennent de multiples rapports de la communauté et n'ont pas été vérifiés de manière indépendante dans la version actuelle du jeu.",
  },
  {
    question: "Le Bouffon est-il un méchant ou un antagoniste ?",
    answer:
      "Les preuves sont insuffisantes pour classer le Bouffon comme un antagoniste simple. Bien que certaines sources de la communauté décrivent le Bouffon comme le « chef » ou le « méchant principal » du cirque, ces allégations proviennent de wikis tiers non vérifiés qui se contredisent sur des détails fondamentaux comme le genre et l'apparence. Le dialogue du Bouffon contient bien des sous-entendus manipulateurs, mais il en va de même pour chaque personnage de The Freak Circus. L'étiquette « antagoniste » est une interprétation de la communauté, pas un fait narratif confirmé.",
  },
  {
    question: "À quoi ressemble le Bouffon physiquement ?",
    answer:
      "Aucune description visuelle officiellement confirmée n'a été publiée par la développeuse. Les sources de la communauté donnent des récits contradictoires — certains décrivent des yeux violets et de longs cheveux sombres, d'autres une apparence complètement différente. Le sprite en jeu montre une figure masquée, mais les détails au-delà ne sont fiables que vérifiés contre l'art officiel du personnage ou des déclarations de la développeuse.",
  },
  {
    question: "Quelle est la relation du Bouffon avec les autres personnages ?",
    answer:
      "Les interactions confirmées du Bouffon sont limitées. Le Bouffon apparaît de manière périphérique dans les scènes des autres personnages, offrant des commentaires plutôt qu'une action directe. Les théories de la communauté suggèrent des liens spécifiques avec le Docteur (alignement stratégique), Arlequin (Arlequin pourrait craindre le Bouffon ou lui témoigner déférence) et le Preneur de billets (identité possiblement partagée). ⚠️ La plupart des détails de relation sont spéculatifs et proviennent de 1 à 2 rapports de la communauté.",
  },
  {
    question: "Le Bouffon brise-t-il le quatrième mur ?",
    answer:
      "Certains joueurs interprètent le dialogue du Bouffon comme une conscience méta — des répliques comme « celui qui regarde » et « tu as choisi de venir ici » pourraient s'adresser au joueur plutôt qu'au protagoniste. Que cela constitue une vraie rupture du quatrième mur ou simplement la persona de farceur du Bouffon parlant par énigmes est débattu et non vérifié.",
  },
  {
    question: "Le Bouffon a-t-il conscience de la boucle temporelle ?",
    answer:
      "Des membres de la communauté ont noté que le dialogue du Bouffon inclut des répliques comme « encore ? » et « tu commences toujours ici » qui pourraient suggérer une conscience de cycles répétés. Cependant, que cela représente une vraie conscience de la boucle ou fasse partie de la persona de farceur du Bouffon n'est pas vérifié. Contrairement à Pierrot, le Bouffon ne déclare jamais explicitement se souvenir de parties précédentes.",
  },
  {
    question: "Quand la route du Bouffon sera-t-elle ajoutée au jeu ?",
    answer:
      "Aucun calendrier officiel n'a été annoncé. La page de statut du Jour 3 liste la route du Bouffon comme « planifiée », sans date cible. Les fichiers placeholder suggèrent que la développeuse a commencé un travail préliminaire, mais des arbres de dialogue vides indiquent qu'elle n'est pas en développement actif. Nous mettrons cette page à jour lorsque des informations officielles seront publiées.",
  },
  {
    question: "Que symbolise le masque du Bouffon ?",
    answer:
      "Les masques sont un symbole récurrent dans The Freak Circus, liés à la théorie « Masks Hide The Same Face » — l'idée que tous les personnages pourraient être des fragments de la même entité. Le masque du Bouffon est le plus dissimulant de tous les personnages, ce que les théoriciens interprètent comme cachant l'identité la plus importante ou ayant le moins à cacher. Voir l'analyse des symboles de l'Archive du lore (EN) pour le détail complet.",
  },
  {
    question: "Combien de fins The Freak Circus a-t-il ?",
    answer: `The Freak Circus a ${ENDINGS_TOTAL} fins documentées — ${ENDINGS_CONFIRMED} confirmée et ${ENDINGS_TOTAL - ENDINGS_CONFIRMED} non vérifiée. Le Bouffon n'a pas de fin confirmée associée à une route dédiée. Pour la liste complète des fins, voir l'Archive des fins (EN).`,
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://freak-circus.com/fr" },
        { "@type": "ListItem", position: 2, name: "Personnages", item: "https://freak-circus.com/fr/characters" },
        { "@type": "ListItem", position: 3, name: "Jester", item: "https://freak-circus.com/fr/characters/jester" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function FrJesterPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/jester-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="transition-all duration-1000 opacity-100 translate-y-0">
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                CASE FILE 05
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                JESTER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                LE FARCEUR
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-unverified border border-status-unverified/30 bg-status-unverified/8">
                  STATUT : INCONNU
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  ROUTE : NON CONFIRMÉE
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
              {[
                { label: "RÔLE", value: "Farceur" },
                { label: "PRÉSENCE", value: "Périphérique" },
                { label: "ROUTE", value: "Non confirmée" },
                { label: "CONSCIENCE", value: "★★★★☆" },
              ].map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {i.label}
                  </div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ QUI EST LE BOUFFON ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span
                  className="inline-block w-6 h-px"
                  style={{ background: accent }}
                />
                ANALYSE DU SUJET
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Qui est le Bouffon ?
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  RÉPONSE RAPIDE
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Le Bouffon</strong> agit en
                  marge du récit — observant, commentant et délivrant des
                  répliques chargées de doubles sens qui alimentent la
                  théorisation. Contrairement aux autres personnages, le
                  Bouffon n&apos;a pas de route confirmée et apparaît en périphérie
                  des histoires des autres.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Le Bouffon est la figure la plus énigmatique de The Freak
                Circus. Alors que les autres personnages ont des routes et des
                fins définies, le Bouffon existe dans les marges — apparaissant
                brièvement dans les scènes des autres personnages, délivrant
                des commentaires cryptiques et disparaissant avant que le
                joueur puisse vraiment s&apos;impliquer. Certains membres de la
                communauté théorisent que le Bouffon pourrait être
                l&apos;orchestrateur central du cirque, mais cela reste sans
                confirmation.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/jester-hero-new.webp"
                  alt="Portrait du Bouffon"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    PORTRAIT DU SUJET
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ OBSERVATIONS DU JOUR 2 ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              RAPPORTS DE TERRAIN
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Observations du Jour 2 &amp; scènes connues
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Scènes rapportées par la communauté mettant en scène le Bouffon
              au Jour 2. Elles proviennent de multiples rapports indépendants
              de joueurs, mais n&apos;ont pas été vérifiées de manière indépendante
              dans la version actuelle du jeu.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {day2Sightings.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <ConfidenceBadge level={s.confidence} />
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ PROFIL DU PERSONNAGE ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              PROFIL DU SUJET
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Profil du personnage
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  ÉVALUATION DE LA COMMUNAUTÉ
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">CONSCIENCE DE LA BOUCLE</div>
                    <p className="text-faint-paper text-sm">
                      Des membres de la communauté rapportent que le Bouffon pourrait manifester une conscience de cycles répétés, mais cela n&apos;est pas vérifié.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">NIVEAU DE MENACE</div>
                    <p className="text-faint-paper text-sm">
                      Le niveau de menace du Bouffon est incertain — certains le voient comme inoffensif, d&apos;autres comme potentiellement dangereux.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">CONSCIENCE DU 4ᵉ MUR</div>
                    <p className="text-faint-paper text-sm">
                      Certains joueurs interprètent le dialogue du Bouffon comme une conscience méta, mais cela reste une spéculation non vérifiée.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  DONNÉES DE CLASSIFICATION
                </div>
                <div className="space-y-4">
                  {[
                    { l: "DÉSIGNATION", v: "le Bouffon" },
                    { l: "CLASSIFICATION", v: "Inconnue" },
                    { l: "RÔLE", v: "Farceur / Observateur" },
                    { l: "STATUT DE LA ROUTE", v: "Non confirmée" },
                    {
                      l: "ASSOCIATIONS CONNUES",
                      v: "Tous les personnages (périphérie)",
                    },
                  ].map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CONNEXIONS ENTRE PERSONNAGES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              CARTE DU RÉSEAU
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Connexions entre personnages
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Relations connues et théorisées entre le Bouffon et les autres
              personnages. Les niveaux de confiance reflètent le nombre de
              sources indépendantes qui corroborent le lien.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {connections.map((c) => (
                <Link
                  key={c.name}
                  href={c.href}
                  className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                      {c.name}
                    </div>
                    <ConfidenceBadge level={c.confidence} />
                  </div>
                  <div className="font-label text-[0.55rem] text-faint-paper">
                    {c.relation}
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {c.detail}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    VOIR LE PROFIL (EN) →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ MATRICE DE PREUVES ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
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
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${EVIDENCE_STYLES[r.status]}`}
                          data-evidence-status={r.status}
                        >
                          {EVIDENCE_LABELS[r.status]}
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
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ THÉORIES LIÉES ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              CONNEXIONS DE THÉORIES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Théories liées
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Théories de la communauté qui référencent ou dépendent du
              comportement et de la présence du Bouffon. Les théories sont
              maintenues sur la page des théories.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedTheories.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                      {t.title}
                    </div>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                      {t.tag}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {t.connection}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    VOIR LA THÉORIE →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TOUTES LES FINS ═══ */}
        <section className="bg-archive-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              STATUT DES FINS
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              Toutes les fins
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  AUCUNE FIN CONFIRMÉE
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Le Bouffon n&apos;a pas de fin confirmée associée à une route
                dédiée. Des fichiers de dialogue placeholder étiquetés
                &apos;JESTER_ROUTE&apos; existent dans les données du jeu, mais
                sont vides. La développeuse a listé la route du Bouffon comme
                « planifiée », sans date cible.
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circus a {ENDINGS_TOTAL} fin documentée dans
                l&apos;ensemble des personnages ({ENDINGS_CONFIRMED} confirmée).
                Voir l&apos;{" "}
                <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                  Archive des fins (EN)
                </Link>{" "}
                pour la liste complète.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ DOSSIERS LIÉS ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              DOSSIERS LIÉS
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { l: "Tous les personnages (FR)", h: "/fr/characters" },
                { l: "le Preneur de billets", h: "/fr/characters/ticket-taker" },
                { l: "Toutes les théories", h: "/fr/theories" },
                { l: "Archive des fins", h: "/fr/endings" },
                { l: "Archive du lore", h: "/fr/lore" },
                { l: "Guides", h: "/fr/walkthroughs" },
              ].map((lnk) => (
                <Link
                  key={lnk.h}
                  href={lnk.h}
                  className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
                >
                  {lnk.l}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ QUE FAIRE ENSUITE ? ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              QUE FAIRE ENSUITE ?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Poursuivre votre enquête
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Tous les personnages (FR)", href: "/fr/characters", note: "Vue d'ensemble vérifiée des cinq personnages principaux" },
                { label: "Guide du Jour 2", href: "/fr/walkthroughs/day-2", note: "Contenu du Jour 2 où le Bouffon a été introduit comme interactif" },
                { label: "Statut des fins", href: "/fr/guides/endings", note: "Fins confirmées vs planifiées dans tout le jeu" },
                { label: "Guide du Jour 1", href: "/fr/walkthroughs/day-1", note: "Le contexte de la mauvaise fin « Missing » où le Bouffon est apparu pour la première fois" },
              ].map((l) => (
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
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              QUESTIONS FRÉQUENTES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Questions &amp; réponses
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
      </article>

      {/* ═══ BARRE DE PIED DE PAGE FR ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/fr/" className="text-circus-red hover:opacity-80">
                ← RETOUR (FR)
              </Link>
              <Link href="/characters/jester" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="fr" />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }} />
    </main>
  );
}
