import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import { ITCH_IO_URL, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Walkthrough du Jour 1 | Freak Circus — Rencontre avec Pierrot, café et cirque",
  description:
    "Walkthrough du Jour 1 de The Freak Circus : rencontre dans la rue avec Pierrot, scène au café, entrée au cirque et fin du Jour 1. Basé sur des sources officielles et des rapports de la communauté.",
  keywords: [
    "The Freak Circus jour 1",
    "walkthrough jour 1",
    "rencontre avec Pierrot",
    "scène au café",
    "entrée au cirque",
    "guide du premier jour",
  ],
  openGraph: {
    title: "Walkthrough du Jour 1 | Freak Circus — Rencontre avec Pierrot, café et cirque",
    description:
      "Walkthrough du Jour 1 de The Freak Circus : rencontre dans la rue avec Pierrot, scène au café, entrée au cirque.",
    type: "article",
    url: "https://freak-circus.com/fr/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/fr/walkthroughs/day-1",
  },
};

export default function FrDay1Page() {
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
              PARTIELLEMENT VÉRIFIÉ
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              WALKTHROUGH
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Walkthrough du Jour 1
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Le Jour 1 de The Freak Circus — la première rencontre du joueur avec Pierrot, la scène au café et le début de son obsession. Basé sur la description officielle d&apos;itch.io et sur des rapports de la communauté.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">RÉPONSE RAPIDE</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Le Jour 1 consiste à rencontrer Pierrot.
            </p>
            <p className="text-on-surface-variant text-sm">
              Le cœur du Jour 1 est la première rencontre du joueur avec Pierrot — témoigner du harcèlement qu&apos;il subit, choisir de l&apos;aider et devenir la cible de son obsession. Le Jour 1 se termine quand le joueur est enlevé par Pierrot ou quitte le cirque pour la première fois.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Sources :</strong> {ITCH_IO_URL} (officiel) · Divers rapports indépendants de joueurs · Vérification croisée avec des playthroughs de la communauté. Dernière vérification : {LAST_VERIFIED_LABEL}.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Le déroulement général du Jour 1 est confirmé par la description officielle d&apos;itch.io. Les détails spécifiques des scènes et les options de dialogue proviennent de plusieurs rapports indépendants de joueurs et n&apos;ont pas été vérifiés ligne par ligne dans les fichiers du jeu.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ CONFIRMÉ — Cœur officiel
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Description officielle d&apos;itch.io
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Traduction : « Vous travaillez dans un café et, un jour, en chemin vers le travail, le destin fait que vous croisez Pierrot. C&apos;est là que son obsession commence. Mais il n&apos;est pas seul : son rival de scène décide de rejoindre le jeu… »
            </p>
            <p className="text-on-surface-variant text-xs">
              Source : {ITCH_IO_URL}
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Commentaire officiel — fin du Jour 1
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Day 1 ends when you are kidnapped by Pierrot or leave the circus for the first time.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Traduction : « Le Jour 1 se termine quand vous êtes enlevé par Pierrot ou quittez le cirque pour la première fois. »
            </p>
            <p className="text-on-surface-variant text-xs">
              Source : commentaires officiels sur itch.io
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Faits confirmés :</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Cœur du Jour 1 = le joueur rencontre Pierrot et son obsession commence</li>
              <li>Arlequin entre en scène comme « rival de scène » de Pierrot</li>
              <li>Fin du Jour 1 : enlevé par Pierrot OU quitter le cirque</li>
              <li>Le Docteur N&apos;apparaît PAS au Jour 1 (confirmé comme ajout du Jour 2)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Chronologie
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            L&apos;ordre des scènes est basé sur plusieurs rapports indépendants de joueurs. Les dialogues spécifiques et les limites exactes de chaque scène peuvent varier.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "Matin",
                title: "Rue — Rencontre avec Pierrot",
                desc: "Le joueur est en route vers le travail. Il témoigne du harcèlement subi par Pierrot de la part de passants. Choix : l&apos;aider ou continuer son chemin.",
                status: "◐ ÉTAYÉ",
              },
              {
                time: "↓",
                title: "Café",
                desc: "Si le joueur a aidé Pierrot, celui-ci le suit jusqu&apos;au café. Brève interaction — Pierrot indique qu&apos;il ne peut pas parler pendant les spectacles. Il remercie le joueur.",
                status: "◐ ÉTAYÉ",
              },
              {
                time: "↓",
                title: "Maison",
                desc: "Le joueur ferme le café et rentre à la maison. Une silhouette (possiblement Pierrot) est aperçue à l&apos;extérieur de la fenêtre. Une séquence de rêve s&apos;ensuit — Pierrot exprime son obsession.",
                status: "◐ COMMUNAUTÉ",
              },
              {
                time: "↓",
                title: "Entrée du cirque",
                desc: "Le joueur arrive au cirque avec un billet. Le Preneur de billets est à l&apos;entrée, vérifiant les billets et servant de gardien.",
                status: "◐ ÉTAYÉ",
              },
              {
                time: "↓",
                title: "Tentes",
                desc: "Le joueur peut explorer des tentes de différentes couleurs. Chaque tente contient des personnages et des intrigues différents.",
                status: "◐ COMMUNAUTÉ",
              },
              {
                time: "↓",
                title: "Spectacle de Pierrot",
                desc: "Le joueur assiste au spectacle de Pierrot dans l&apos;une des tentes.",
                status: "◐ COMMUNAUTÉ",
              },
              {
                time: "↓",
                title: "Point de branchement",
                desc: "Accepter de la nourriture au cirque influe sur le dénouement. Un chemin mène à être drogué/enlevé, en lien avec le Jour 2.",
                status: "◐ COMMUNAUTÉ",
              },
              {
                time: "Nuit",
                title: "Fin du Jour 1",
                desc: "Le joueur est enlevé par Pierrot OU quitte le cirque volontairement. Cela fait le lien avec le contenu du Jour 2.",
                status: "✓ CONFIRMÉ",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  Statut : {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Personnages qui apparaissent au Jour 1
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                role: "Personnage central — protagoniste du Jour 1",
                desc: "La première rencontre du joueur avec Pierrot est l&apos;événement central du Jour 1. Son obsession commence ici.",
                href: "/fr/characters/pierrot",
                status: "✓ CONFIRMÉ",
              },
              {
                name: "Arlequin",
                role: "Rival de scène de Pierrot",
                desc: "Entre en scène comme rival de Pierrot. La description officielle mentionne que « son rival de scène décide de rejoindre le jeu ».",
                href: "/fr/characters/harlequin",
                status: "✓ CONFIRMÉ",
              },
              {
                name: "Le Preneur de billets",
                role: "Gardien de l&apos;entrée du cirque",
                desc: "Apparaît à l&apos;entrée du cirque pour vérifier les billets. Il n&apos;est pas présent dans la scène au café.",
                href: "/fr/characters/ticket-taker",
                status: "◐ ÉTAYÉ",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>Note :</strong> le Docteur N&apos;apparaît PAS au Jour 1. Le Docteur est l&apos;un des trois personnages ajoutés dans la mise à jour du Jour 2, apparaissant dans le contenu des tentes aux côtés du Bouffon et du Preneur de billets. Ceci est confirmé sur la <Link href="/fr/characters/doctor" className="text-primary hover:underline">page du personnage le Docteur</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            △ NON VÉRIFIÉ — En attente de confirmation
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Options de dialogue spécifiques
              </h3>
              <p className="text-on-surface-variant text-sm">
                Les choix de dialogue exacts (par exemple, &quot;Ask / Ignore / Stay Silent&quot; — demander / ignorer / garder le silence) et leurs mécaniques spécifiques de flags n&apos;ont pas été vérifiés dans les fichiers du jeu. Les rapports de la communauté décrivent des orientations générales de choix, mais le texte exact et les dénouements ne sont pas confirmés.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Contenu de la séquence de rêve
              </h3>
              <p className="text-on-surface-variant text-sm">
                Plusieurs joueurs rapportent une séquence de rêve après la scène à la maison, mais son contenu exact et la question de savoir s&apos;il varie selon les choix ne sont pas vérifiés.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Détails du point de branchement de la nourriture
              </h3>
              <p className="text-on-surface-variant text-sm">
                Les rapports de la communauté mentionnent l&apos;acceptation de nourriture au cirque comme point de branchement, mais les mécaniques exactes et tous les dénouements possibles ne sont pas vérifiés.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Guides liés
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/fr/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Personnage Pierrot →</Link>
            <Link href="/fr/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Personnage Arlequin →</Link>
            <Link href="/fr/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Le Preneur de billets →</Link>
            <Link href="/fr/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Walkthrough du Jour 2  →</Link>
            <Link href="/fr/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Toutes les fins  →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-primary hover:underline">
              ← RETOUR À L&apos;ACCUEIL FR
            </Link>
            <Link href="/walkthroughs/day-1" className="text-on-surface-variant hover:underline">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
