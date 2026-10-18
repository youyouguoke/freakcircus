import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL, DAY2_RELEASE_DATE } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "le Preneur de billets dans The Freak Circus — Guide du personnage & statut de la route",
  description:
    "le Preneur de billets est le mystérieux gardien rencontré pour la première fois à l'entrée de The Freak Circus. Consultez ses apparitions confirmées, les informations du Jour 1–2 et le statut actuel de la route.",
  keywords: [
    "The Freak Circus Preneur de billets",
    "guide du Preneur de billets",
    "personnages du Freak Circus",
    "gardien",
    "analyse de personnage",
  ],
  openGraph: {
    title: "le Preneur de billets dans The Freak Circus — Guide du personnage & statut de la route",
    description:
      "le Preneur de billets est le mystérieux gardien rencontré pour la première fois à l'entrée de The Freak Circus. Consultez ses apparitions confirmées, les informations du Jour 1–2 et le statut actuel de la route.",
    type: "article",
    url: "https://freak-circus.com/fr/characters/ticket-taker",
  },
  alternates: { canonical: "https://freak-circus.com/fr/characters/ticket-taker" },
};

const accent = "var(--ticket-taker)";

/* ─── Field Reports ─── */
const fieldReports = [
  {
    scene: "Observations rapportées par la communauté",
    detail:
      "Des joueurs ont rapporté avoir rencontré le Preneur de billets à l'entrée du cirque et dans des scènes liées aux miroirs. Que cela représente une route dédiée ou fasse partie de la structure narrative plus large n'est pas vérifié.",
    confidence: "NON VÉRIFIÉ",
  },
  {
    scene: "Scène du miroir",
    detail:
      "Des membres de la communauté ont décrit une scène où le joueur se voit porter le masque du Preneur de billets. Que ce soit une mécanique confirmée du jeu ou une interprétation des joueurs n'est pas vérifié dans la version actuelle.",
    confidence: "NON VÉRIFIÉ",
  },
];

/* ─── Character connections ─── */
const connections = [
  {
    name: "le Docteur",
    href: "/fr/characters/doctor",
    relation: "Lien non vérifié",
    detail:
      "Les deux personnages apparaissent dans le contenu du Jour 2. S'ils partagent un lien narratif plus profond, c'est une spéculation non vérifiée de la communauté.",
    confidence: "NON VÉRIFIÉ",
  },
  {
    name: "le Bouffon",
    href: "/fr/characters/jester",
    relation: "Lien spéculé",
    detail:
      "Des membres de la communauté ont spéculé sur un lien possible entre le Preneur de billets et le Bouffon, car tous deux apparaissent en périphérie des routes des autres personnages. Qu'ils soient la même entité, liés ou totalement distincts n'est pas vérifié.",
    confidence: "NON VÉRIFIÉ",
  },
  {
    name: "Tous les personnages",
    href: "/fr/characters",
    relation: "Présence narrative",
    detail:
      "Le Preneur de billets semble exister à la frontière du récit du cirque. Que cela constitue un lien avec tous les personnages ou une fonction narrative séparée n'est pas vérifié.",
    confidence: "NON VÉRIFIÉ",
  },
];

/* ─── Evidence matrix rows ─── */
const evidenceRows = [
  {
    fact: `Formellement introduit dans la mise à jour du Jour 2 (sortie le ${DAY2_RELEASE_DATE})`,
    status: "VÉRIFIÉ",
    detail:
      "Devlog officiel « Almost there! » (nov. 2025) : la mise à jour du Jour 2 présente formellement le Preneur de billets aux côtés du Bouffon et du Docteur. Date de sortie du Jour 2 selon les faits du site. Sources : devlog-almost-there, site-facts. Vérifié le 2026-09-18.",
  },
  {
    fact: "Apparaît dans la scène de la fin mauvaise « Missing » du Jour 1",
    status: "SOUTENU",
    detail:
      "Le même devlog mentionne des joueurs qui s'en souviennent « probablement » dans la fin mauvaise Missing ; la fin Missing est la seule fin du Jour 1 confirmée par deux guides indépendants. Sources : devlog-almost-there, guide-day1-missing. Vérifié le 2026-09-18.",
  },
  {
    fact: "Aucune fin confirmée liée à une route dédiée du Preneur de billets",
    status: "VÉRIFIÉ",
    detail: `La page itch.io (« Current Features ») liste exactement 1 fin mauvaise dans la v0.2 ; le statut des fins du site est ${ENDINGS_CONFIRMED} confirmée (« Missing », Jour 1) + ${ENDINGS_PLANNED} planifiées. Aucune fin de la route du Preneur de billets n'est implémentée. Source : itch-page. Vérifié le 2026-09-18.`,
  },
  {
    fact: "Rencontré à l'entrée du cirque et dans des scènes liées aux miroirs",
    status: "COMMUNAUTÉ",
    detail:
      "Rapports de joueurs sur cette page (section Rapports de terrain). Non vérifié de manière indépendante dans la version actuelle du jeu ; pas commenté par la développeuse. Rapports de la communauté.",
  },
  {
    fact: "Identité partagée ou lien plus profond avec le Bouffon ou le Docteur",
    status: "THÉORIE",
    detail:
      "Spéculation de la communauté documentée dans la section Connexions de cette page. Aucune déclaration officielle dans un sens ou dans l'autre.",
  },
  {
    fact: "Conscience méta du joueur ou de la structure du jeu",
    status: "THÉORIE",
    detail:
      "Spéculation interprétative basée sur le positionnement en frontière du personnage. Aucune déclaration officielle dans un sens ou dans l'autre.",
  },
  {
    fact: "Si le Preneur de billets a une route dédiée",
    status: "INCONNU",
    detail:
      "Le profil indique ROUTE : NON CONFIRMÉE ; aucune source officielle ne confirme ni n'infirme une route dédiée dans la v0.2. Vérifié le 2026-09-18.",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Qui est le Preneur de billets dans The Freak Circus ?",
    answer:
      "le Preneur de billets est un personnage qui apparaît à la frontière du récit de The Freak Circus. Des membres de la communauté ont rapporté l'avoir rencontré à l'entrée du cirque et dans des scènes liées aux miroirs. S'il a une route dédiée, des fins spécifiques ou une signification narrative plus profonde, ce n'est pas vérifié.",
  },
  {
    question: "Le Preneur de billets a-t-il une route ?",
    answer:
      "S'il possède une route jouable dédiée avec des fins spécifiques, ce n'est pas vérifié. Des membres de la communauté spéculent sur des mécaniques cachées, mais aucune vérification indépendante n'existe. La développeuse n'a pas confirmé de route du Preneur de billets.",
  },
  {
    question: "Le Preneur de billets est-il lié au Docteur ?",
    answer:
      "Les deux personnages apparaissent dans le contenu du Jour 2. S'ils partagent un lien plus profond, c'est une spéculation non vérifiée de la communauté. Les affirmations sur des traits physiques partagés ou des schémas vocaux ne sont pas vérifiées.",
  },
  {
    question: "Le Preneur de billets est-il le même que le Bouffon ?",
    answer:
      "Le débat continue dans la communauté. Certains théoriciens croient que le Preneur de billets et le Bouffon sont la même entité sous des formes différentes. D'autres soutiennent qu'il s'agit d'entités distinctes avec des rôles séparés. Aucune confirmation officielle dans un sens ou dans l'autre.",
  },
  {
    question: "Qu'est-ce que la scène du miroir ?",
    answer:
      "Des membres de la communauté ont décrit une scène où le joueur se voit porter le masque du Preneur de billets. Que ce soit une mécanique confirmée du jeu ou une interprétation des joueurs n'est pas vérifié dans la version actuelle. Certains joueurs l'ont reliée à des théories sur des boucles temporelles, mais ce lien est spéculatif.",
  },
  {
    question: "Le Preneur de billets a-t-il des fins ?",
    answer: `Le build actuel compte ${ENDINGS_CONFIRMED} fin confirmée (« Missing »). La développeuse a listé ${ENDINGS_PLANNED} fins planifiées sur itch.io, mais aucune n'est encore implémentée. Si l'une d'elles est liée spécifiquement au Preneur de billets, ce n'est pas vérifié. Pour la liste complète des fins, voir les Archives des fins.`,
  },
  {
    question: "À quoi ressemble physiquement le Preneur de billets ?",
    answer:
      "Aucune description visuelle officiellement confirmée n'a été publiée par la développeuse. Le sprite du jeu montre une figure associée à l'entrée du cirque, mais les détails spécifiques au-delà ne sont pas vérifiés.",
  },
  {
    question: "Quel est le rôle du Preneur de billets dans l'histoire ?",
    answer:
      "le Preneur de billets semble fonctionner comme un personnage de frontière ou de seuil dans le récit. Si ce rôle a une signification plus profonde, un sens méta-narratif ou des liens avec d'autres personnages, c'est une spéculation non vérifiée de la communauté.",
  },
];

export default function FrTicketTakerPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tickettaker-hero-new.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px" style={{ background: accent }} />
            DOSSIER 06
          </div>
          <h1
            className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
            style={{ color: accent }}
          >
            LE PRENEUR DE BILLETS
          </h1>
          <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
            LE GARDIEN
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
              STATUT : ACTIF
            </span>
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
              ROUTE : NON CONFIRMÉE
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
            {[
              { label: "RÔLE", value: "Preneur de billets" },
              { label: "PRÉSENCE", value: "Frontière" },
              { label: "ROUTE", value: "Non confirmée" },
              { label: "CONSCIENCE", value: "★★★★☆" },
            ].map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ QUI EST LE PRENEUR DE BILLETS ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ANALYSE DU SUJET
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              Qui est le Preneur de billets ?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                RÉPONSE RAPIDE
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">le Preneur de billets</strong> est un personnage qui
                apparaît à la frontière du récit de The Freak Circus. Des membres de la communauté
                ont rapporté l'avoir rencontré à l'entrée du cirque et dans des scènes liées aux
                miroirs. S'il a une route dédiée, des fins spécifiques ou une signification
                narrative plus profonde, ce n'est pas vérifié.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              le Preneur de billets existe aux marges du récit — apparaissant lors de moments de
              seuil plutôt que dans des séquences dédiées de l'histoire. Certains membres de la
              communauté théorisent un lien avec le Bouffon ou le Docteur, mais ces liens restent
              des spéculations non vérifiées.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/tickettaker-hero-new.webp"
                alt="Portrait du Preneur de billets"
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

      {/* ═══ RAPPORTS DE TERRAIN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            RAPPORTS DE TERRAIN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            Scènes observées par la communauté
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Scènes rapportées par la communauté avec le Preneur de billets. Elles proviennent de
            rapports de joueurs, mais n'ont pas été vérifiées de manière indépendante dans la
            version actuelle du jeu.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {fieldReports.map((s) => (
              <div key={s.scene} className="archive-card flex flex-col gap-3" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.6rem] text-paper">{s.scene}</div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {s.confidence}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PROFIL DU PERSONNAGE ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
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
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">RÔLE NARRATIF</div>
                  <p className="text-faint-paper text-sm">
                    le Preneur de billets semble fonctionner comme un personnage de frontière ou de
                    seuil. Si ce rôle a une signification plus profonde, ce n'est pas vérifié.
                  </p>
                </div>
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">CONSCIENCE</div>
                  <p className="text-faint-paper text-sm">
                    Certains joueurs interprètent le positionnement du Preneur de billets comme une
                    conscience méta du joueur, mais cela reste une spéculation non vérifiée.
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
                  { l: "DÉSIGNATION", v: "le Preneur de billets" },
                  { l: "CLASSIFICATION", v: "Entité du cirque" },
                  { l: "RÔLE", v: "Preneur de billets" },
                  { l: "FINS CONFIRMÉES", v: "Aucune" },
                  { l: "APPARITIONS CONNUES", v: "Entrée du Jour 1, contenu du Jour 2" },
                ].map((i) => (
                  <div key={i.l} className="flex items-baseline gap-4">
                    <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">{i.l}</span>
                    <span className="text-paper text-sm">{i.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CONNEXIONS ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CARTE DU RÉSEAU
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            Connexions entre personnages
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Relations théorisées entre le Preneur de billets et les autres personnages. Toutes les
            connexions sont des spéculations non vérifiées de la communauté.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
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
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {c.confidence}
                  </span>
                </div>
                <div className="font-label text-[0.55rem] text-faint-paper">{c.relation}</div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.detail}</p>
                <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                  VOIR LE PROFIL →
                </div>
              </Link>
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
            Que savons-nous de fait ?
          </h2>
          <div className="space-y-3">
            {evidenceRows.map((r) => (
              <details key={r.fact} className="group archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none gap-4">
                  <span className="pr-4">{r.fact}</span>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8 shrink-0">
                    {r.status}
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {r.detail}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TOUTES LES FINS ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            STATUT DES FINS
          </div>
          <h2 className="font-heading text-2xl font-bold text-paper mb-4">Toutes les fins</h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                AUCUNE FIN CONFIRMÉE
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              le Preneur de billets n'a pas de fin confirmée associée à une route dédiée. Si une fin
              est spécifiquement liée au Preneur de billets, ce n'est pas vérifié.
            </p>
            <p className="text-muted-paper text-xs mt-3">
              The Freak Circus compte {ENDINGS_TOTAL} fin documentée entre tous les personnages ({ENDINGS_CONFIRMED}{" "}
              confirmée). Voir les{" "}
              <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                Archives des fins
              </Link>{" "}
              pour la liste complète.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ THÉORIES ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            LIENS DE THÉORIES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Théories des fans
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Des membres de la communauté ont spéculé sur le rôle du Preneur de billets dans le
              récit, y compris des théories sur des boucles temporelles, des identités partagées
              avec d'autres personnages et une signification méta-narrative. Si l'une de ces
              théories est correcte, ce n'est pas vérifié.
            </p>
            <p className="text-faint-paper text-sm leading-relaxed">
              Pour la liste complète des théories de la communauté, voir le{" "}
              <Link href="/theories" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                Centre des théories (EN)
              </Link>
              .
            </p>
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
            {[
              { l: "Tous les personnages", h: "/fr/characters" },
              { l: "le Docteur", h: "/fr/characters/doctor" },
              { l: "le Bouffon", h: "/fr/characters/jester" },
              { l: "Toutes les théories (EN)", h: "/theories" },
              { l: "Toutes les fins (EN)", h: "/endings" },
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

      {/* ═══ QUE PUIS-JE FAIRE À PARTIR D'ICI ? ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            QUE PUIS-JE FAIRE À PARTIR D'ICI ?
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            Poursuivez votre investigation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Voir les infos de route (EN)",
                href: "/walkthroughs/day-2",
                note: "Contenu du Jour 2 où le Preneur de billets est formellement introduit",
              },
              {
                label: "Guide du Jour 1 (EN)",
                href: "/walkthroughs/day-1",
                note: "Le contexte de la fin mauvaise « Missing »",
              },
              {
                label: "Voir le statut des fins (EN)",
                href: "/guides/endings",
                note: "Fins confirmées vs planifiées dans tout le jeu",
              },
              {
                label: "Envoyer une preuve (EN)",
                href: "/contribute",
                note: "Aidez à vérifier les affirmations sur ce personnage",
              },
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

      {/* ═══ FOOTER BAR ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L'ACCUEIL FR
            </Link>
            <Link href="/characters/ticket-taker" className="text-faint-paper hover:text-paper">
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
