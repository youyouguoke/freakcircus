import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  CURRENT_VERSION,
  DAY2_RELEASE_DATE,
  LAST_VERIFIED_LABEL,
  PLAYTIME_LABEL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Guide du Jour 2 | The Freak Circus — le Docteur, le Bouffon & nouveaux personnages",
  description:
    "Guide du Jour 2 de The Freak Circus. le Docteur, le Bouffon et l'élargissement du rôle du Preneur de billets. Contenu des stands, scènes du Mirror Hall, le spectacle de marionnettes de la tente violette et le passé de Colombine.",
  keywords: [
    "The Freak Circus jour 2",
    "guide jour 2",
    "apparition du Docteur",
    "apparitions du Bouffon",
    "tente violette",
    "passé de Colombine",
    "Mirror Hall",
  ],
  openGraph: {
    title: "Guide du Jour 2 | The Freak Circus — le Docteur, le Bouffon & nouveaux personnages",
    description:
      "Guide du Jour 2. le Docteur, le Bouffon, élargissement du Preneur de billets. Contenu des stands et le passé de Colombine.",
    type: "article",
    url: "https://freak-circus.com/fr/walkthroughs/day-2",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/fr/walkthroughs/day-2",
  },
};

export default function FrDay2Page() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              PARTIELLEMENT CONFIRMÉ
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              GUIDE
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Guide du Jour 2
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Le Jour 2 introduit trois nouveaux personnages — le Docteur, le Bouffon et un rôle élargi pour le Preneur de billets. Le contenu rapporté par la communauté inclut des scènes dans les stands, des apparitions dans le Mirror Hall et des éléments du passé de Colombine.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">RÉPONSE RAPIDE</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Le Jour 2 ajoute le Docteur et le Bouffon, et élargit le Preneur de billets.
            </p>
            <p className="text-on-surface-variant text-sm">
              Le Jour 2 est la mise à jour de contenu qui a introduit le Docteur (médecin du cirque), le Bouffon (tricheur/observateur) et élargi le rôle du Preneur de billets. Des rapports communautaires décrivent des scènes dans les stands, des apparitions dans le Mirror Hall et un spectacle de marionnettes dans la tente violette censé révéler des éléments du passé de Colombine.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Sources :</strong> Devlog officiel &quot;Almost there!&quot; (Garula, nov. 2025) · Cohérent avec les pages /fr/characters/doctor et /fr/characters/jester · Rapports de playthroughs de la communauté. Le Jour 2 est sorti le {DAY2_RELEASE_DATE}. Dernière vérification : {LAST_VERIFIED_LABEL}. Build actuel : {CURRENT_VERSION} — {RELEASED_DAYS_LABEL} disponibles ; le Jour 3 est planifié.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            L&apos;introduction du Docteur, du Bouffon et du Preneur de billets dans la mise à jour du Jour 2 est confirmée par le devlog officiel du développeur et cohérente sur plusieurs pages de ce site. Les détails spécifiques des scènes proviennent de rapports de la communauté et n&apos;ont pas été vérifiés ligne par ligne dans les fichiers du jeu.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Légende des preuves : ✓ CONFIRMÉ · ◐ SOUTENU · ◐ COMMUNAUTÉ · △ NON VÉRIFIÉ · 🧠 THÉORIE
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ CONFIRMÉ — Nouveaux personnages confirmés
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Personnages ajoutés au Jour 2
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Le devlog officiel du développeur (Garula, nov. 2025 — &quot;Almost there!&quot;) confirme que la mise à jour du Jour 2 introduit officiellement trois personnages, ce qui est cohérent avec les pages de personnages de ce site :
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>le Docteur</strong> — médecin du cirque ; apparaît dans le contenu des stands</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>le Bouffon</strong> — tricheur/observateur ; apparaît dans des scènes en périphérie</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>le Preneur de billets</strong> — officiellement introduit au Jour 2 après être apparu dans la mauvaise fin « Missing » du Jour 1</span>
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Cohérence entre les pages
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Ces informations sont cohérentes sur :
            </p>
            <ul className="space-y-1 text-on-surface-variant text-sm mt-2">
              <li>• Devlog officiel &quot;Almost there!&quot; (nov. 2025) — « this update will properly introduce you to Ticket Taker, Jester, and the Doctor »</li>
              <li>• /fr/characters/doctor — « le Docteur est l&apos;un des trois personnages ajoutés dans la mise à jour du Jour 2 »</li>
              <li>• /fr/characters/jester — « Observations du Jour 2 &amp; scènes connues »</li>
              <li>• /fr/characters/ticket-taker — le Preneur de billets apparaît dans le contenu du Jour 2</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Doctor Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            le Docteur — Contenu du Jour 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Statut : △ NON VÉRIFIÉ — détails de scènes spécifiques en attente de confirmation
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              le Docteur apparaît dans des scènes d&apos;horreur dans les stands dans le contenu du Jour 2. Si le Docteur a une route jouable dédiée avec des fins spécifiques n&apos;est pas vérifié. Des membres de la communauté spéculent sur des mécaniques cachées, mais il n&apos;existe aucune vérification indépendante.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Pour l&apos;analyse complète du personnage, voir la <Link href="/fr/characters/doctor" className="text-primary hover:underline">page du Docteur</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Jester Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            le Bouffon — Observations du Jour 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Statut : ◐ COMMUNAUTÉ — multiples rapports indépendants de joueurs, non vérifiés dans la version actuelle
          </p>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              <strong>✓ CONFIRMÉ</strong> — Devlog officiel &quot;Almost there!&quot; (nov. 2025) : la mise à jour du Jour 2 introduit officiellement le Preneur de billets, le Bouffon et le Docteur, le Bouffon étant listé comme nouveau personnage interactif. Jour 2 sorti le {DAY2_RELEASE_DATE}. Vérifié le 2026-09-18.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Apparition dans le Mirror Hall",
                status: "◐ COMMUNAUTÉ",
                desc: "Des joueurs rapportent que le reflet du Bouffon apparaît dans le Mirror Hall même lorsqu'il n'est pas physiquement présent. Les rapports décrivent un reflet qui bouge indépendamment du personnage du joueur, mais le comportement exact n'est pas vérifié.",
              },
              {
                title: "Corruption du texte de l'interface",
                status: "◐ COMMUNAUTÉ",
                desc: "Des joueurs ont rapporté des dialogues affichant des caractères brouillés ou des images perdues pendant que le Bouffon est à l'écran. Il n'est pas vérifié s'il s'agit d'un design intentionnel ou d'un problème de rendu.",
              },
              {
                title: "Tente violette — Spectacle de marionnettes",
                status: "◐ COMMUNAUTÉ",
                desc: "Des rapports communautaires décrivent un spectacle de marionnettes dans la tente violette qui révèle des éléments du passé liés à Colombine, le Bouffon semblant être le marionnettiste. Certains joueurs rapportent qu'il peut être manqué selon l'heure d'entrée dans la tente. Non vérifié dans la version actuelle.",
              },
            ].map((scene) => (
              <div key={scene.title} className="archive-card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-sm font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {scene.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">{scene.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              ⚠️ Le contenu ci-dessus provient de multiples rapports indépendants de joueurs et n&apos;a pas été vérifié dans la version actuelle du jeu. Pour l&apos;analyse complète du personnage, voir la <Link href="/fr/characters/jester" className="text-primary hover:underline">page du Bouffon</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Columbina Backstory */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Le passé de Colombine — Évoqué au Jour 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Statut : ◐ COMMUNAUTÉ — playthroughs YouTube et rapports de la communauté ; cohérent avec /fr/characters/columbina
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Le contenu du Jour 2 évoquerait le passé de Colombine. Des rapports communautaires et des playthroughs YouTube décrivent les éléments suivants :
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• Colombine était l&apos;ancienne partenaire de Pierrot</li>
              <li>• Arlequin a empoisonné et dévoré Colombine</li>
              <li>• Ses derniers mots étaient &quot;save me&quot;, qu&apos;Arlequin a mal interprétés comme une permission de la dévorer</li>
              <li>• Le MC ressemble à Colombine, c&apos;est pourquoi Pierrot transfère son obsession vers le MC</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              Sources : playthroughs YouTube, rapports communautaires — cohérent avec la page /fr/characters/columbina. Non vérifié ligne par ligne dans les fichiers du jeu.
            </p>
          </div>
        </div>
      </section>

      {/* Ticket Taker */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            le Preneur de billets — Élargissement du Jour 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Statut : △ NON VÉRIFIÉ — mécaniques spécifiques en attente de confirmation
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Le devlog officiel (Garula, nov. 2025) confirme que la mise à jour du Jour 2 introduit officiellement le Preneur de billets aux côtés du Bouffon et du Docteur — un personnage que les joueurs avaient auparavant vu dans la mauvaise fin « Missing » du Jour 1. Les mécaniques et scènes spécifiques du Jour 2 sont en attente de vérification. Des membres de la communauté rapportent des interactions liées aux miroirs, mais les détails exacts ne sont pas vérifiés.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Pour l&apos;analyse complète du personnage, voir la <Link href="/fr/characters/ticket-taker" className="text-primary hover:underline">page du Preneur de billets</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Questions fréquentes
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Que se passe-t-il au Jour 2 ?",
                a: "Le Jour 2 introduit le Docteur, le Bouffon et élargit le rôle du Preneur de billets. Le contenu rapporté par la communauté comprend des scènes liées au Bouffon (reflet dans le Mirror Hall, corruption rapportée du texte de l'interface, spectacle de marionnettes dans la tente violette) et des éléments du passé de Colombine. L'ordre scène par scène est encore en cours de vérification.",
              },
              {
                q: "Combien de temps dure le Jour 2 ?",
                a: `Des rapports de la communauté estiment ${PLAYTIME_LABEL} pour le Jour 1 + le Jour 2 combinés. Il n'existe pas de durée vérifiée séparément pour le Jour 2 seul.`,
              },
              {
                q: "Le Docteur a-t-il une route au Jour 2 ?",
                a: "Si le Docteur a une route jouable dédiée avec des fins spécifiques n'est pas vérifié. Des membres de la communauté spéculent sur des mécaniques cachées, mais il n'existe aucune vérification indépendante. Ceci est cohérent avec la page du personnage du Docteur.",
              },
              {
                q: "Le Bouffon est-il le même que le Preneur de billets ?",
                a: "Le débat de la communauté continue. Certains théoriciens croient qu'il s'agit de la même entité. D'autres soutiennent que ce sont des entités distinctes. Il n'existe aucune confirmation officielle dans un sens ou dans l'autre. Voir les pages du Bouffon et du Preneur de billets pour la discussion complète.",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">
                    expand_more
                  </span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Guides associés
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/fr/characters/doctor" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">le Docteur →</Link>
            <Link href="/fr/characters/jester" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">le Bouffon →</Link>
            <Link href="/fr/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">le Preneur de billets →</Link>
            <Link href="/fr/characters/columbina" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Colombine →</Link>
            <Link href="/fr/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Tous les personnages →</Link>
            <Link href="/fr/walkthroughs/day-1" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jour 1  →</Link>
            <Link href="/fr/day-3/" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jour 3 →</Link>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/fr/" className="text-primary hover:opacity-80">
              ← RETOUR À /FR/
            </Link>
            <Link href="/walkthroughs/day-2" className="text-on-surface-variant hover:text-foreground">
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
