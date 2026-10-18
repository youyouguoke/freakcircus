import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--doctor)";

const frEndingsSentence = `La version actuelle compte ${ENDINGS_CONFIRMED} fin confirmée (« Missing »). La développeuse a listé ${ENDINGS_PLANNED} fins planifiées sur itch.io, mais aucune n'est encore implémentée.`;

export const metadata: Metadata = {
  title: "le Docteur dans The Freak Circus — Guide du personnage & statut de la route",
  description:
    "le Docteur est le médecin du cirque dans The Freak Circus, présent dans le contenu du Jour 2. Consultez ses apparitions connues, les informations du personnage et le statut actuel de la route et des fins.",
  keywords: [
    "The Freak Circus le Docteur",
    "personnage le Docteur",
    "personnages du Freak Circus",
    "personnage du Jour 2",
    "guide du Docteur",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/characters/doctor" },
};

const statGrid = [
  { label: "FONCTION", value: "Médecin du cirque" },
  { label: "STATUT", value: "Actif" },
  { label: "FINS", value: "Aucune confirmée" },
  { label: "PERCEPTION", value: "★★★★★" },
];

const classificationRows = [
  { l: "DÉSIGNATION", v: "le Docteur" },
  { l: "CLASSIFICATION", v: "Entité du cirque" },
  { l: "FONCTION", v: "Médecin du cirque" },
  { l: "FINS CONFIRMÉES", v: "Aucune" },
  { l: "APPARITIONS CONNUES", v: "Fin « Missing » du Jour 1 ; routes de la tente du Jour 2" },
];

const evidenceRows = [
  {
    fact: "Médecin du cirque ; introduit de fait dans le contenu de la tente du Jour 2",
    status: "VÉRIFIÉ",
    detail:
      "Devlog officiel « Almost there! » (nov. 2025) : la mise à jour du Jour 2 « va vous présenter ... the Doctor ». Source : devlog-almost-there. Vérifié le 2026-09-18.",
  },
  {
    fact: "Apparaît dans la scène de la fin mauvaise « Missing » du Jour 1",
    status: "SOUTENU",
    detail:
      "Le devlog mentionne des joueurs qui se souviennent de lui « de la fin mauvaise Missing » ; la fin Missing est antérieure au Jour 2, selon deux guides indépendants du Jour 1. Vérifié le 2026-09-18.",
  },
  {
    fact: "Aucune fin confirmée liée à une route dédiée du Docteur",
    status: "VÉRIFIÉ",
    detail:
      "« Current Features » d'itch.io liste exactement 1 fin mauvaise ; aucune fin de la route du Docteur n'est implémentée dans la v0.2. Vérifié le 2026-09-18.",
  },
  {
    fact: "Schémas de dialogue inhabituels / possible prescience",
    status: "COMMUNAUTÉ",
    detail:
      "Rapports de joueurs lors de playthroughs du Jour 2. Non vérifié de manière indépendante ; pas commenté par la développeuse.",
  },
  {
    fact: "Conscience méta du joueur ou de la structure du jeu",
    status: "THÉORIE",
    detail: "Spéculation interprétative. Aucune déclaration officielle dans un sens ou dans l'autre.",
  },
  {
    fact: "Fichiers ou objets cachés liés au Docteur",
    status: "NON VÉRIFIÉ",
    detail:
      "Spéculé par des membres de la communauté ; aucune preuve reproductible d'emplacement ou de contenu spécifique.",
  },
];

const hiddenTriggers = [
  {
    title: "Comportement observé par la communauté",
    desc: "Des joueurs ont rapporté des schémas de dialogue inhabituels du Docteur dans le contenu du Jour 2. Si ces observations représentent un design intentionnel ou une interprétation des joueurs, ce n'est pas vérifié.",
  },
  {
    title: "Contenu caché rapporté",
    desc: "Des membres de la communauté spéculent sur des fichiers ou objets cachés liés au Docteur. Il n'existe aucune vérification indépendante d'emplacements ou de contenus spécifiques.",
  },
];

const personalityTraits = [
  {
    title: "Posture clinique",
    text: "le Docteur se présente comme distant et clinique dans les interactions. Si cela cache une conscience plus profonde ou s'il s'agit simplement de l'archétype du personnage, ce n'est pas vérifié.",
  },
  {
    title: "Rôle d'observateur",
    text: "Des membres de la communauté ont noté que le Docteur semble observer les autres personnages et les événements. Si cela constitue une conscience méta ou une fonction narrative standard, ce n'est pas vérifié.",
  },
  {
    title: "Lien avec le Preneur de billets",
    text: "Les deux personnages apparaissent dans le contenu de la tente du Jour 2. S'il existe un lien narratif plus profond, c'est une spéculation non vérifiée de la communauté.",
  },
];

const relatedLinks = [
  { l: "Tous les personnages", h: "/fr/characters" },
  { l: "le Preneur de billets", h: "/fr/characters/ticket-taker" },
  { l: "Toutes les théories", h: "/fr/theories" },
  { l: "Toutes les fins", h: "/fr/endings" },
];

const decisionLinks = [
  {
    label: "Voir les infos de route (EN)",
    href: "/walkthroughs/day-2",
    note: "Routes de la tente du Jour 2 où le Docteur apparaît",
  },
  {
    label: "Voir le statut des fins (EN)",
    href: "/guides/endings",
    note: "Fins confirmées vs planifiées dans tout le jeu",
  },
  {
    label: "Guide du Jour 1 (EN)",
    href: "/walkthroughs/day-1",
    note: "Le contexte de la fin mauvaise « Missing »",
  },
  {
    label: "Envoyer une preuve (EN)",
    href: "/contribute",
    note: "Aidez à vérifier les affirmations sur ce personnage",
  },
];

const faqData = [
  {
    question: "Qui est le Docteur dans The Freak Circus ?",
    answer:
      "le Docteur est le médecin du cirque introduit dans le Jour 2. Il apparaît dans des scènes d'horreur de la tente aux côtés du Preneur de billets. Son comportement est clinique et distant.",
  },
  {
    question: "le Docteur a-t-il une route ?",
    answer:
      "le Docteur apparaît dans les routes de la tente du Jour 2. S'il possède une route jouable dédiée avec des fins spécifiques, ce n'est pas vérifié. Des membres de la communauté spéculent sur des mécaniques cachées, mais aucune vérification indépendante n'existe.",
  },
  {
    question: "le Docteur est-il lié au Preneur de billets ?",
    answer:
      "Tous deux apparaissent dans les routes de la tente du Jour 2. S'il existe un lien plus profond entre eux, c'est une spéculation non vérifiée de la communauté.",
  },
  {
    question: "le Docteur a-t-il des fins ?",
    answer: `${frEndingsSentence} Si l'une d'elles est liée au Docteur, ce n'est pas vérifié.`,
  },
  {
    question: "Quel est le rôle du Docteur dans l'histoire ?",
    answer:
      "le Docteur est l'un des trois personnages ajoutés dans la mise à jour du Jour 2. Il apparaît dans le contenu de la tente aux côtés du Bouffon et du Preneur de billets.",
  },
];

export default function FrDoctorPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article>
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/doctor-hero-new.webp"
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
                DOSSIER 03
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                LE DOCTEUR
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                LE MÉDECIN
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  STATUT : ACTIF
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  PREMIÈRE RENCONTRE : Jour 1 (scène de la fin « Missing ») ; Jour 2 (routes de la tente)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {statGrid.map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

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
                Qui est le Docteur ?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  RÉPONSE RAPIDE
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">le Docteur</strong> est le médecin du cirque qui
                  apparaît dans le contenu de la tente du Jour 2. Il se présente comme clinique et
                  distant. S'il a une signification narrative plus profonde ou une conscience méta,
                  c'est une spéculation non vérifiée de la communauté.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Les rapports de la communauté suggèrent que le Docteur peut référencer des
                événements avant qu'ils ne se produisent. Si cela relève d'un design intentionnel
                ou d'une interprétation des joueurs reste non vérifié.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/doctor-hero-new.webp"
                  alt="Portrait du Docteur"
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

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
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
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      NIVEAU DE MENACE
                    </div>
                    <p className="text-faint-paper text-sm">
                      Le niveau de menace du Docteur n'est pas clair — sa posture clinique dérange
                      certains joueurs, mais si cela indique un danger, ce n'est pas vérifié.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">PERCEPTION</div>
                    <p className="text-faint-paper text-sm">
                      Certains joueurs interprètent les dialogues du Docteur comme une conscience
                      méta, mais cela reste une spéculation non vérifiée.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  DONNÉES DE CLASSIFICATION
                </div>
                <div className="space-y-4">
                  {classificationRows.map((i) => (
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

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              MATRICE DE PREUVES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Que savons-nous de fait ?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                FAIT / STATUT — CLIQUEZ SUR UNE LIGNE POUR VOIR POURQUOI
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r, i) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${evidenceStatusStyle(r.status)}`}
                        >
                          {r.status}
                        </span>
                        <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                          [+]
                        </span>
                        <span
                          className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                          style={{ color: accent }}
                        >
                          [−]
                        </span>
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

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              MÉCANIQUES CACHÉES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Déclencheurs de dialogue cachés
            </h2>
            <div className="space-y-4">
              {hiddenTriggers.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{ color: accent, border: `1px solid ${accent}33`, background: `${accent}0D` }}
                  >
                    PREUVE {String(i + 1).padStart(3, "0")}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              CATALOGUE DES FINS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Fins de la route du Docteur
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  AUCUNE FIN CONFIRMÉE
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                le Docteur n'a pas de fin confirmée associée à une route dédiée. Si une fin est
                spécifiquement liée au Docteur, ce n'est pas vérifié.
              </p>
              <p className="text-muted-paper text-xs mt-3">{frEndingsSentence}</p>
            </div>
          </div>
        </section>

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

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              LIENS DE THÉORIES
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Théories des fans
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Des membres de la communauté spéculent sur le rôle du Docteur dans la narration,
                y compris des théories sur la conscience méta et des liens avec la nature du
                cirque. Si l'une de ces théories est correcte, ce n'est pas vérifié.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Pour la liste complète des théories de la communauté, voir le{" "}
                <Link
                  href="/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Centre des théories (EN)
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              FICHIERS LIÉS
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

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              QUE PUIS-JE FAIRE À PARTIR D'ICI ?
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

        <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {FR_FOOTER_NOTE} Révisé le 28 septembre 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/fr/characters" className="text-circus-red hover:opacity-80">
                ← RETOUR /FR/CHARACTERS
              </Link>
              <Link href="/characters/doctor" className="text-faint-paper hover:text-paper">
                VERSION ANGLAISE
              </Link>
            </div>
          </div>
        </section>
      </article>
      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}

function evidenceStatusStyle(status: string): string {
  switch (status) {
    case "VÉRIFIÉ":
      return "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8";
    case "SOUTENU":
      return "text-status-likely border-status-likely/30 bg-status-likely/8";
    case "COMMUNAUTÉ":
    case "NON VÉRIFIÉ":
      return "text-status-unverified border-status-unverified/30 bg-status-unverified/8";
    case "THÉORIE":
      return "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8";
    default:
      return "text-faint-paper border-dark-border bg-dark-border/20";
  }
}
