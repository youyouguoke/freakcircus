import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_TOTAL,
  PLANNED_ENDINGS_LIST,
  CURRENT_VERSION,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const endingsFaqData = [
  {
    question: "Combien de fins The Freak Circus possède-t-il ?",
    answer: `La version actuelle compte ${ENDINGS_TOTAL} fin confirmée : ${ENDINGS_BAD} fin mauvaise («Missing»). La développeuse a planifié ${ENDINGS_PLANNED} fins supplémentaires (${PLANNED_ENDINGS_LIST.join(", ")}), mais elles ne sont PAS encore implémentées. La développeuse déclare : "the script is still a work in progress, so no endings are fully planned yet." (le scénario est toujours en cours de développement, aucune fin n'est encore entièrement planifiée).`,
  },
  {
    question: "Quelle est la vraie fin de The Freak Circus ?",
    answer:
      "Aucune fin n'est universellement reconnue comme la vraie fin. La développeuse n'a pas confirmé de fin canonique.",
  },
  {
    question: "Quelle est la fin mauvaise confirmée ?",
    answer:
      "«Missing» est la seule fin confirmée comme existante dans la version actuelle. C'est une fin mauvaise (Bad Ending). Déclenchement confirmé : choisir « Do nothing » (ne rien faire) lors de la confrontation initiale du Jour 1.",
  },
  {
    question: "Les fins planifiées existent-elles dans la démo ?",
    answer: `Non. Les ${ENDINGS_PLANNED} fins planifiées (Pierrot's, Harlequin's, Protagonist's et "All together") apparaissent dans la section "What is planned?" de la page officielle itch.io. Elles ne sont pas encore implémentées dans la version actuelle ${CURRENT_VERSION}.`,
  },
  {
    question: "Y aura-t-il d'autres fins à l'avenir ?",
    answer:
      'Oui. La développeuse a listé 4 fins planifiées concrètes ainsi que du contenu du Jour 3. Mais elle avertit aussi : "the script is still a work in progress, so no endings are fully planned yet." (le scénario est toujours en cours de développement, aucune fin n\'est encore entièrement planifiée).',
  },
];

const endingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: endingsFaqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "Fins de The Freak Circus — Guide de toutes les fins, routes et conditions | Français",
  description:
    "Guide des fins de The Freak Circus en français : 1 fin confirmée («Missing», fin mauvaise) et 4 fins planifiées par la développeuse qui ne sont pas encore implémentées. Avec analyse des routes, découvertes de la communauté et chronologie.",
  keywords: [
    "The Freak Circus fins",
    "The Freak Circus guide des fins",
    "The Freak Circus fin Missing",
    "fins The Freak Circus",
    "routes The Freak Circus",
    "vraie fin",
    "comment débloquer la fin",
    "fin de Pierrot",
    "fin de Harlequin",
    "fin secrète",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/endings" },
};

const tocSections = [
  { name: "Fins confirmées", href: "#confirmed" },
  { name: "Fins planifiées (non implémentées)", href: "#planned" },
  { name: "Analyse des fins", href: "#explained" },
];

const discoveries = [
  {
    title: "«Missing» confirmée comme fin",
    desc: "La communauté a vérifié que «Missing» est la seule fin nommée dans le jeu.",
    tags: ["✓ CONFIRMÉ", "Fin mauvaise"],
    source: "Gameplays YouTube",
  },
  {
    title: "1 confirmée + 4 planifiées",
    desc: 'La version actuelle compte 1 fin mauvaise confirmée («Missing»). La développeuse prévoit 4 fins supplémentaires (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together), mais elle affirme "the script is still a work in progress, so no endings are fully planned yet."',
    tags: ["✓ CONFIRMÉ", "Déclaration de la développeuse"],
    source: "itch.io",
  },
  {
    title: "Scène du Hall des Miroirs (Jour 2)",
    desc: "Plusieurs gameplays YouTube confirment que le Jour 2 inclut une scène au Hall des Miroirs (Mirror Scene), qui semble être un moment clé de l'intrigue.",
    tags: ["◐ COMMUNAUTÉ", "Jour 2"],
    source: "YouTube (240k+ vues)",
  },
  {
    title: "Columbina est morte",
    desc: "Des sources communautaires confirment que Columbina est un personnage décédé (tuée par Harlequin), et non une route disponible.",
    tags: ["◐ FONDÉ", "Histoire de fond"],
    source: "Gameplays YouTube",
  },
];

const timelineEvents = [
  { date: "2024", event: "Sortie de The Freak Circus — contenu du Jour 1 disponible" },
  { date: "2024–25", event: "Mise à jour du Jour 2 — routes du chapiteau, nouveaux personnages (Jester, le Docteur, Ticket Taker) et l'histoire de Columbina" },
  { date: "2025", event: "La communauté confirme «Missing» comme nom de la fin mauvaise" },
  { date: "2025–26", event: 'La développeuse liste 4 fins planifiées sur itch.io (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together)' },
  { date: "2026", event: "Le Jour 3 est planifié, mais n'a pas encore été publié" },
];

const routeConfirmed = [
  <>«<strong>Missing</strong>» — fin mauvaise, liée à la route de Harlequin</>,
  <>Les <strong>4 fins planifiées</strong> listées par la développeuse (pas encore implémentées)</>,
  <>Les routes principales sont celles de <strong>Pierrot et Harlequin</strong></>,
  <>Le <strong>Jour 1</strong> présente les personnages principaux</>,
  <>Le <strong>Jour 2</strong> inclut les routes du chapiteau et l&apos;histoire de Columbina</>,
];

const routeUnverified = [
  <>Quelle fin concrète correspond à chaque route</>,
  <>S&apos;il existe une «vraie fin» exigeant 100 % de complétion</>,
  <>La combinaison exacte de choix pour chaque fin</>,
  <>Si le Docteur et Jester ont des fins propres</>,
  <>Ce que le Jour 3 ajoutera à la structure des fins</>,
];

const guides = [
  { name: "Guide pour débloquer toutes les fins", href: "/fr/walkthroughs/all-endings-guide" },
  { name: `Les ${ENDINGS_TOTAL} fins en un coup d'œil`, href: "/fr/endings" },
  { name: "Walkthrough du Jour 1", href: "/fr/walkthroughs/pierrot-main-route" },
  { name: "Walkthrough du Jour 2", href: "/fr/walkthroughs/day-2" },
  { name: "Guide de sauvegarde et de données", href: "/fr/guides/save-resume" },
];

const exploreItems = [
  { label: "Personnages", href: "/fr/characters/", icon: "🎭", description: "Découvrez chaque artiste du cirque" },
  { label: "Walkthroughs", href: "/fr/walkthroughs", icon: "🎮", description: "Guides jour par jour, choix par choix" },
  { label: "Guides", href: "/fr/guides", icon: "🧭", description: "Trouvez le guide dont vous avez besoin" },
  { label: "Téléchargement", href: "/fr/download/", icon: "⬇️", description: "Téléchargez la démo officielle sur itch.io" },
  { label: "Statut du Jour 3", href: "/fr/day-3", icon: "📅", description: "Progression officielle et scénario du Jour 3" },
];

export default function FrEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(endingsJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            {ENDINGS_CONFIRMED} fin confirmée + {ENDINGS_PLANNED} planifiées
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            Guide des fins
          </h1>
          <h2 className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Freak Circus Endings — What We Know So Far
          </h2>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            The Freak Circus, de Neko Bueno, compte actuellement {ENDINGS_CONFIRMED} fin confirmée :
            «Missing» (fin mauvaise). La développeuse a planifié {ENDINGS_PLANNED} fins supplémentaires
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s et &quot;All together&quot;),
            mais aucune n&apos;est encore implémentée. La développeuse déclare :
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            (le scénario est toujours en cours de développement, aucune fin n&apos;est encore entièrement planifiée).
          </p>
        </div>
      </section>

      {/* Unverified banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <span className="text-circus-red font-label tracking-widest">⚠ Contenu largement non vérifié · risque élevé</span>
            <span className="mx-2">—</span>
            En dehors de «Missing», les noms de fins qui circulent sur internet ne sont pas officiellement confirmés. Cette page sépare rigoureusement le vérifié de la spéculation.
          </p>
        </div>
      </section>

      {/* Step-by-step guides banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/fr/walkthroughs/all-endings-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">PAS À PAS</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Guide pour débloquer toutes les fins</div>
            <p className="text-faint-paper text-sm mt-1">Walkthrough détaillé de chaque fin, étape par étape</p>
          </Link>
          <Link href="/fr/guides/save-resume" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">ESSENTIEL</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Guide de sauvegarde et de données</div>
            <p className="text-faint-paper text-sm mt-1">Points de sauvegarde clés, compteurs cachés et stratégie multi-parties</p>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <h2 className="font-label text-xs tracking-widest text-faint-paper mb-4">Sur cette page</h2>
        <div className="flex flex-wrap gap-3">
          {tocSections.map((s) => (
            <Link key={s.name} href={s.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 px-3 py-1 border border-dark-border transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Confirmed ending comparison table */}
      <section id="confirmed" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Fins confirmées</h2>
        <p className="text-faint-paper text-sm mb-8">
          Pour l&apos;instant, seule {ENDINGS_CONFIRMED} fin a été vérifiée par plusieurs sources indépendantes.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left p-3 text-paper">Fin</th>
                <th className="text-left p-3 text-paper">Type</th>
                <th className="text-left p-3 text-paper">Conditions</th>
                <th className="text-left p-3 text-paper">Source</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-border">
                <td className="p-3 text-paper font-bold">Missing</td>
                <td className="p-3">
                  <span className="font-label text-[0.6rem] tracking-widest px-2 py-1 border border-circus-red text-circus-red">Fin mauvaise</span>
                </td>
                <td className="p-3 text-faint-paper text-xs">
                  Liée à la route de Harlequin. Le personnage du joueur disparaît. Déclenchement confirmé :
                  choisir « Do nothing » (ne rien faire) lors de la confrontation initiale du Jour 1
                  (devlog officiel &quot;Almost there!&quot;, nov. 2025, + deux walkthroughs communautaires indépendants).
                </td>
                <td className="p-3 text-faint-paper text-xs">YouTube</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 border border-dark-border p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <strong className="text-paper">Note :</strong> la développeuse liste 4 fins planifiées sur itch.io
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s, All together), mais aucune n&apos;est implémentée dans
            la version actuelle. La développeuse déclare
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            Tout nom de fin autre que «Missing» apparaissant sur internet est une spéculation non vérifiée.
          </p>
        </div>
      </section>

      {/* Ending archive grid */}
      <section id="archive" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-8">
          // ARCHIVE DES FINS — {ENDINGS_TOTAL} CONFIRMÉE
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">Fin confirmée</div>
            <h3 className="font-archive text-lg text-paper mb-2">Missing</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">Fin mauvaise</div>
            <p className="text-faint-paper text-sm mb-4">
              Le personnage du joueur disparaît et n&apos;est plus jamais retrouvé. Liée à la route de Harlequin.
              Déclenchement confirmé : choisir « Do nothing » (ne rien faire) lors de la confrontation initiale
              du Jour 1 (devlog officiel + deux walkthroughs communautaires indépendants).
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">Source</div>
              <p className="text-faint-paper text-xs">Gameplays YouTube (vérifié en mai 2026)</p>
            </div>
          </div>
        </div>

        <div id="planned" className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">⚠ {ENDINGS_PLANNED} FINS PLANIFIÉES — PAS ENCORE IMPLÉMENTÉES</div>
          <p className="text-faint-paper text-sm leading-relaxed">
            La développeuse liste 4 fins planifiées sur itch.io : <strong>Pierrot&apos;s ending</strong>, <strong>Harlequin&apos;s ending</strong>,
            <strong> Protagonist&apos;s ending</strong> et <strong>&quot;All together&quot;</strong> (le protagoniste avec Pierrot et Harlequin en même temps).
            Mais la développeuse avertit aussi : &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            <strong>Aucune de ces fins n&apos;existe dans la version actuelle {CURRENT_VERSION}.</strong>
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Statut par personnage : Pierrot — 0 confirmée (1 planifiée) ; Harlequin — 1 confirmée («Missing») + 1 planifiée ; Protagonist — 0 confirmée (1 planifiée) ; «All together» — planifiée.
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Source : itch.io (garula.itch.io/the-freak-circus) — section &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Ending analysis */}
      <section id="explained" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Analyse des fins</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl">
          La version actuelle confirme une seule fin, «Missing», et il y a 4 fins planifiées qui ne sont pas encore implémentées.
        </p>

        <div className="space-y-6 mb-12">
          <div className="border border-dark-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-archive text-lg text-paper">Missing (fin mauvaise)</h3>
              <span className="font-label text-[0.55rem] tracking-widest text-green-500">✓ CONFIRMÉE</span>
            </div>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
              Personnage associé : Harlequin
            </div>
            <p className="text-faint-paper text-sm mb-3">
              C&apos;est la seule fin confirmée comme existante dans la version actuelle. Les récits de la communauté la décrivent comme une issue sombre de l&apos;histoire de Harlequin : le personnage du joueur disparaît. Les détails concrets de l&apos;intrigue n&apos;ont pas encore été vérifiés de manière indépendante.
            </p>
            <p className="text-faint-paper text-xs italic">
              C&apos;est la fin que la plupart des joueurs rencontrent lors du premier run sur la route de Harlequin.
            </p>
          </div>
        </div>

        <div className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">⚠ FINS PLANIFIÉES — PAS ENCORE DANS LE JEU</div>
          <p className="text-faint-paper text-sm mb-4">
            La développeuse liste 4 fins planifiées dans la section &quot;What is planned?&quot; de la page officielle itch.io.
            Elle avertit aussi : &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
          </p>
          <ul className="space-y-2">
            {PLANNED_ENDINGS_LIST.map((name) => (
              <li key={name} className="flex items-center gap-3 text-faint-paper text-sm">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red">PLANIFIÉE</span>
                {name}
              </li>
            ))}
          </ul>
          <p className="text-faint-paper text-xs mt-4">
            Source : itch.io (garula.itch.io/the-freak-circus) — section &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Route graph */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Ce que nous savons des routes de fins</h2>
        <p className="text-faint-paper text-sm mb-8">
          La correspondance exacte entre routes et fins n&apos;est pas encore entièrement vérifiée. Voici ce que les sources communautaires confirment :
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-green-500 mb-3">✓ CONFIRMÉ</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeConfirmed.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-yellow-500 mb-3">△ NON VÉRIFIÉ</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeUnverified.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">?</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-dark-border border-l-circus-red p-6">
          <h3 className="font-archive text-lg text-paper mb-2">Pourquoi nous n&apos;avons pas de carte des routes</h3>
          <p className="text-faint-paper text-sm leading-relaxed">
            Contrairement à beaucoup de visual novels, l&apos;arbre complet des routes de The Freak Circus n&apos;a jamais été
            documenté publiquement. Le jeu est en développement actif (version actuelle {CURRENT_VERSION}) et le
            Jour 3 n&apos;a pas encore été publié. Des membres de la communauté ont partagé des découvertes partielles, mais
            aucun tableau complet «route → fin» n&apos;a été vérifié de manière indépendante.
          </p>
        </div>
      </section>

      {/* Community discoveries */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Découvertes de la communauté</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {discoveries.map((d, i) => (
            <div key={i} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {d.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-green-500 border border-dark-border px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-label text-[0.55rem] text-faint-paper">{d.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Chronologie</h2>
        <div className="space-y-4">
          {timelineEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-20">{e.date}</span>
              <span className="text-faint-paper text-sm">{e.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Questions fréquentes sur les fins</h2>
        <div className="space-y-4">
          {endingsFaqData.map((faq, i) => (
            <details key={i} className="border border-dark-border p-6 group">
              <summary className="font-archive text-lg text-paper cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <span className="text-circus-red text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-faint-paper text-sm leading-relaxed mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Popular guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Guides des fins</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link key={i} href={guide.href} className="border border-dark-border p-4 hover:border-circus-red/60 transition-colors">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">GUIDE</div>
              <div className="text-paper text-sm font-medium">{guide.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Archive index */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            INDEX COMPLET
          </div>
          <h2 className="font-archive text-2xl md:text-3xl text-paper">Index de l&apos;archive</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">PERSONNAGES</h3>
            <ul className="space-y-2">
              <li><Link href="/fr/characters/pierrot" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot</Link></li>
              <li><Link href="/fr/characters/harlequin" className="text-faint-paper text-sm hover:text-paper transition-colors">Harlequin</Link></li>
              <li><Link href="/fr/characters/doctor" className="text-faint-paper text-sm hover:text-paper transition-colors">Le Docteur</Link></li>
              <li><Link href="/fr/characters/jester" className="text-faint-paper text-sm hover:text-paper transition-colors">Jester</Link></li>
              <li><Link href="/fr/characters/ticket-taker" className="text-faint-paper text-sm hover:text-paper transition-colors">Ticket Taker</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">FINS</h3>
            <ul className="space-y-2">
              <li><Link href="/fr/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">«Missing» (confirmée)</Link></li>
              <li><Link href="/fr/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">Vue d&apos;ensemble de toutes les fins</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">LORE</h3>
            <ul className="space-y-2">
              <li><Link href="/fr/lore/mirror-hall" className="text-faint-paper text-sm hover:text-paper transition-colors">Hall des Miroirs</Link></li>
              <li><Link href="/fr/lore" className="text-faint-paper text-sm hover:text-paper transition-colors">Vue d&apos;ensemble du lore</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">THÉORIES</h3>
            <ul className="space-y-2">
              <li><Link href="/fr/theories/pierrot-remembers-routes" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot se souvient</Link></li>
              <li><Link href="/fr/theories" className="text-faint-paper text-sm hover:text-paper transition-colors">Toutes les théories</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Continue exploring */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-6">Continuer l&apos;exploration</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors group">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors">{item.label}</h3>
                  <p className="text-faint-paper text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L&apos;ACCUEIL EN FRANÇAIS /FR/
            </Link>
            <Link href="/endings" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
