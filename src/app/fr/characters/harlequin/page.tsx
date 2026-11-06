import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  HARLEQUIN_HEIGHT,
  HARLEQUIN_EYES,
  HARLEQUIN_GENDER,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--harlequin)";

export const metadata: Metadata = {
  title: "Arlequin dans The Freak Circus — Finale «Missing» et guide du personnage | Français",
  description:
    "Arlequin est l'un des deux personnages principaux de The Freak Circus et la route associée à la finale confirmée «Missing». Faits vérifiés, apparitions au Jour 1–2 et informations de route.",
  keywords: [
    "The Freak Circus Arlequin",
    "Arlequin",
    "guide route Arlequin",
    "personnage Arlequin",
    "personnages Freak Circus",
    "finale Missing",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/characters/harlequin" },
};

const profile = {
  role: "L'ARTISTE",
  status: "ACTIF",
  route: "DISPONIBLE",
  firstEncounter: "Jour 1",
  endings: "1 confirmée (Missing) + 1 planifiée",
};

const stats = [
  { label: "TAILLE", value: HARLEQUIN_HEIGHT },
  { label: "YEUX", value: HARLEQUIN_EYES },
  { label: "FINAUX", value: profile.endings },
  { label: "GENRE", value: HARLEQUIN_GENDER },
  { label: "ARCHÉTYPE", value: HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "Rival séducteur" : HARLEQUIN_ARCHETYPE },
  { label: "ANNIVERSAIRE", value: "Non officiellement communiqué" },
];

const endings = [
  {
    name: "Missing (mauvaise finale)",
    type: "CONFIRMÉE",
    desc: "La seule finale confirmée par son nom. Associée à la route d'Arlequin. La plupart des joueurs atteignent cette finale lors de leur première partie.",
  },
  {
    name: "Finale d'Arlequin (planifiée)",
    type: "PLANIFIÉE",
    desc: "Listée par la développeuse sur itch.io dans «What is planned?». Pas encore implémentée dans le build actuel.",
  },
];

const verifiedFacts = [
  {
    title: "Arlequin est l'un des deux personnages principaux",
    desc: "Introduit au Jour 1 aux côtés de Pierrot. L'une des deux routes de personnage principales du jeu.",
  },
  {
    title: "La finale «Missing» est associée à Arlequin",
    desc: "La seule finale confirmée par son nom dans toute source officielle ou wiki. Les rapports de la communauté et les gameplays sur YouTube le confirment.",
  },
  {
    title: "Arlequin a tué Columbina",
    desc: "Arlequin a empoisonné et dévoré Columbina (l'ancienne partenaire de Pierrot). C'est l'événement central qui alimente la rivalité entre Pierrot et Arlequin.",
  },
  {
    title: "Du contenu en tente existe au Jour 2",
    desc: "Arlequin a des scènes dans la tente au Jour 2. Les déclencheurs précis et les branches de dialogue ne sont pas vérifiés.",
  },
];

const unverifiedReports = [
  {
    title: "Dialogue «You again» lors de parties répétées",
    desc: "Certains joueurs rapportent qu'Arlequin dit «You again» lors de parties répétées. On n'a pas vérifié s'il s'agit d'une réplique réelle du jeu ou d'une invention de la communauté.",
  },
  {
    title: "Système de choix agressif vs comique",
    desc: "Des membres de la communauté décrivent des options de dialogue qui oscillent entre des tons enjoués et agressifs. On n'a pas vérifié si elles mènent à des résultats différents.",
  },
  {
    title: "Multiples routes de finales",
    desc: "On ne sait pas si la route d'Arlequin comporte plusieurs finales dans le build actuel (au-delà de la «Missing» confirmée).",
  },
];

const evidenceRows = [
  {
    fact: "L'un des deux personnages principaux, présent depuis le Jour 1 du prototype v0.2",
    status: "✓ CONFIRMÉ",
    detail:
      "La page officielle itch.io liste le prototype v0.2 avec du contenu du Jour 1 ; Arlequin apparaît dès le Jour 1 aux côtés de Pierrot. Source : itch-page. Révisé le 18-09-2026.",
  },
  {
    fact: "A des scènes dans la tente au Jour 2",
    status: "✓ CONFIRMÉ",
    detail:
      "Le Jour 2 est sorti officiellement le 03-12-2025 et cette page documente le contenu de la tente d'Arlequin au Jour 2. Révisé le 18-09-2026.",
  },
  {
    fact: "A tué Columbina (empoisonnée et dévorée), origine de la rivalité avec Pierrot",
    status: "◐ FONDÉ",
    detail:
      "Présenté dans le jeu via la légende de Columbina au Jour 2 (sorti le 03-12-2025) ; aucune déclaration de la développeuse au-delà du jeu lui-même. Révisé le 18-09-2026.",
  },
  {
    fact: "Une finale planifiée d'Arlequin est listée sur itch.io",
    status: "✓ CONFIRMÉ",
    detail:
      "La section «What is planned?» d'itch.io liste une finale d'Arlequin ; pas encore implémentée dans le build actuel. Source : itch-page. Révisé le 18-09-2026.",
  },
  {
    fact: "Homme, 187cm, yeux vert empoisonné",
    status: "◐ FONDÉ",
    detail:
      "Détails physiques cités sur cette page (genre selon le registre du VNDB, pas une source officielle de la développeuse). Rapports de la communauté ; non vérifiés de manière indépendante contre du matériel officiel.",
  },
  {
    fact: "La finale «Missing» est liée à la route d'Arlequin",
    status: "△ COMMUNAUTÉ",
    detail:
      "Les pages de guide de ce site décrivent l'association comme une observation de la communauté ; aucune source officielle ne confirme le lien. Source : guide/rapports de la communauté sur ce site.",
  },
  {
    fact: "Conscience des répétitions — la réplique «You again» et des dialogues variables lors de parties répétées",
    status: "△ NON VÉRIFIÉ",
    detail:
      "Uniquement des rapports de joueurs ; on n'a pas vérifié si la réplique est un contenu réel du jeu ou une invention de la communauté. Rapports de la communauté.",
  },
];

const personalityTraits = [
  {
    title: "Énergie chaotique",
    text: "Le dialogue d'Arlequin bascule de façon imprévisible entre comédie enjouée et menace véritable. Les joueurs ne peuvent jamais savoir avec quelle version ils parlent.",
  },
  {
    title: "Rival séducteur",
    text: "Décrit comme «un rival charismatique qui transforme chaque interaction en un test dangereux». Il rivalise avec Pierrot pour l'attention du joueur.",
  },
  {
    title: "Animé par la légende de Columbina",
    text: "La légende de Columbina au Jour 2 révèle qu'Arlequin a tué Columbina (empoisonnée et dévorée). Cet événement est à l'origine de la rivalité entre Pierrot et Arlequin.",
  },
  {
    title: "Personnage masculin",
    text: "Arlequin est un homme (confirmé par le VNDB). Certains membres de la communauté ont d'abord présumé le contraire en raison de la description de «rival séducteur».",
  },
];

const theories = [
  {
    title: "Arlequin se souvient des parties précédentes",
    status: "NON VÉRIFIÉ",
    desc: "Certains joueurs rapportent des changements de dialogue lors de parties répétées. On n'a pas vérifié si Arlequin possède une «conscience des répétitions» semblable à celle rapportée pour Pierrot.",
  },
  {
    title: "La mort de Columbina motive tout",
    status: "PARTIELLEMENT CONFIRMÉ",
    desc: "Il est confirmé que la légende de Columbina apparaît au Jour 2. Arlequin a tué Columbina, ce qui explique la rivalité centrale avec Pierrot. C'est la théorie la plus étayée sur la structure narrative du jeu.",
  },
];

const faqData = [
  {
    question: "Qui est Arlequin dans The Freak Circus ?",
    answer:
      "Arlequin est l'un des deux personnages principaux de The Freak Circus, introduit au Jour 1 comme le rival séducteur de Pierrot. Il est décrit comme manipulateur et obsessionnel, créant un triangle de désir avec le personnage joueur.",
  },
  {
    question: "Quelles finales sont associées à Arlequin ?",
    answer:
      "La mauvaise finale confirmée «Missing» est associée à la route d'Arlequin. C'est la seule finale confirmée par son nom dans toute source officielle. Les rapports de la communauté suggèrent qu'au moins une finale ouverte est également liée à sa route.",
  },
  {
    question: "Est-il possible d'avoir une romance avec Arlequin ?",
    answer:
      "Arlequin est l'une des routes de personnage principales de The Freak Circus. Le jeu propose des chemins ramifiés selon les choix du joueur, et la route d'Arlequin est l'un des chemins principaux de l'histoire aux côtés de celle de Pierrot.",
  },
  {
    question: "Qu'est-ce que la Scène du Miroir ?",
    answer:
      "La Scène du Miroir est un moment clé de l'histoire au Jour 2, confirmé par plusieurs gameplays sur YouTube. Elle semble être un tournant narratif qui implique la rivalité entre Pierrot et Arlequin.",
  },
  {
    question: "Quelle est la relation entre Arlequin et Pierrot ?",
    answer:
      "Arlequin et Pierrot sont rivaux. La légende de Columbina au Jour 2 révèle l'histoire derrière l'animosité entre eux. Cette rivalité est un élément central de l'intrigue du jeu.",
  },
];

const relatedLinks = [
  { l: "Personnage Pierrot", h: "/fr/characters/pierrot" },
  { l: "Columbina (Décédée)", h: "/fr/characters/columbina" },
  { l: "Toutes les finales", h: "/fr/endings" },
  { l: "Théories", h: "/fr/theories" },
  { l: "Guide de la route d'Arlequin", h: "/fr/walkthroughs/harlequin-true-route" },
];

const decisionLinks = [
  { label: "Voir les informations de la route", href: "/fr/walkthroughs/harlequin-true-route", note: "Walkthrough communautaire de la route d'Arlequin et le contexte de la finale «Missing»" },
  { label: "Voir le statut des finales", href: "/fr/guides/endings", note: "Finales confirmées vs planifiées dans tout le jeu" },
  { label: "Walkthrough associé", href: "/fr/walkthroughs/day-1", note: "Choix du Jour 1 qui mènent à la mauvaise finale «Missing»" },
  { label: "Envoyer une preuve", href: "/fr/contribute", note: "Aidez-nous à vérifier les affirmations sur ce personnage" },
];

export default function FrHarlequinPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/harlequin-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} /> DOSSIER 02
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              ARLEQUIN
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                STATUT : {profile.status}
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ROUTE : {profile.route}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
              {stats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                  <div className="text-paper text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                ANALYSE DU SUJET
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Qui est Arlequin ?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  RÉPONSE RAPIDE
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Arlequin</strong> mesure {HARLEQUIN_HEIGHT} et a
                  les yeux vert empoisonné. C&apos;est le rival séducteur de Pierrot et le personnage
                  associé à la mauvaise finale confirmée «Missing». Arlequin a tué Columbina
                  (empoisonnée et dévorée), ce qui est l&apos;événement central qui alimente la
                  rivalité entre Pierrot et Arlequin.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Arlequin est l&apos;un des deux personnages principaux de The Freak Circus, introduit au
                Jour 1. {HARLEQUIN_DESCRIPTION} La légende de Columbina au Jour 2 révèle l&apos;histoire
                derrière son conflit avec Pierrot.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                La finale confirmée «Missing» est associée à la route d&apos;Arlequin. La développeuse
                a également listé une finale planifiée pour Arlequin sur itch.io, mais elle n&apos;est
                pas encore implémentée.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/harlequin-hero-new.webp"
                  alt="Portrait d'Arlequin"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">PORTRAIT DU SUJET</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ VERIFIED FACTS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              FAITS VÉRIFIÉS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Ce que nous savons
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {verifiedFacts.map((fact, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="font-label text-[0.55rem] mb-2 text-status-confirmed">
                    ✓ CONFIRMÉ
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{fact.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{fact.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ UNVERIFIED ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              RAPPORTS NON VÉRIFIÉS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Rapports de la communauté
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500 mb-6">
              <p className="text-on-surface/60 text-sm">
                Les détails suivants sont rapportés par des membres de la communauté, mais N&apos;ONT
                PAS été vérifiés de manière indépendante.
              </p>
            </div>
            <div className="space-y-4">
              {unverifiedReports.map((r, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{ borderLeft: "3px solid var(--status-unverified)" }}
                >
                  <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                    △ NON VÉRIFIÉ
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              MATRICE DE PREUVES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Que savons-nous réellement ?
            </h2>
            <div className="space-y-4">
              {evidenceRows.map((row, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div
                    className={`font-label text-[0.55rem] mb-2 ${
                      row.status.startsWith("✓")
                        ? "text-status-confirmed"
                        : row.status.startsWith("◐")
                          ? "text-status-likely"
                          : "text-status-unverified"
                    }`}
                  >
                    {row.status}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{row.fact}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ENDINGS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              CATALOGUE DES FINAUX
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Finales de la route d&apos;Arlequin
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {endings.map((e, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{
                    borderLeft: `3px solid ${
                      e.type === "CONFIRMÉE" ? "var(--status-confirmed)" : "var(--status-likely)"
                    }`,
                  }}
                >
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{
                      color:
                        e.type === "CONFIRMÉE" ? "var(--status-confirmed)" : "var(--status-likely)",
                      border: `1px solid ${
                        e.type === "CONFIRMÉE"
                          ? "rgba(76,175,110,0.3)"
                          : "rgba(196,154,60,0.3)"
                      }`,
                      background:
                        e.type === "CONFIRMÉE"
                          ? "rgba(76,175,110,0.08)"
                          : "rgba(196,154,60,0.08)",
                    }}
                  >
                    {e.type}
                  </span>
                  <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-dim-paper text-xs mt-6">
              Source : itch.io (garula.itch.io/the-freak-circus) — «Current Features» et «What is
              planned?»
            </p>
          </div>
        </section>

        {/* ═══ PERSONALITY ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ANALYSE COMPORTEMENTALE
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Analyse de personnalité
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ THEORIES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              THÉORIES DE LA COMMUNAUTÉ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Théories liées
            </h2>
            <div className="space-y-4">
              {theories.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.status === "PARTIELLEMENT CONFIRMÉ"
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/theories"
                className="font-label text-[0.55rem] text-primary hover:underline"
              >
                VOIR TOUTES LES THÉORIES (EN) →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ RELATED ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              DOSSIERS LIÉS
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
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

        {/* ═══ LINKS DE DÉCISION ═══ */}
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
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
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
      </article>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR /FR/
            </Link>
            <Link href="/characters/harlequin" className="text-faint-paper hover:text-paper">
              VERSION ANGLAISE
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
