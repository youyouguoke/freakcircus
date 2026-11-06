import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

const MISSING_ENDING = ENDING_REGISTRY.find((e) => e.id === "missing");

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
              Le Jour 1 consiste à rencontrer Pierrot — et il compte une fin confirmée : « Missing ».
            </p>
            <p className="text-on-surface-variant text-sm mb-2">
              Le cœur du Jour 1 est la première rencontre du joueur avec Pierrot en chemin vers le travail —
              la description officielle d&apos;itch.io confirme que c&apos;est là que son obsession commence. Selon le
              registre des fins du site, la seule fin confirmée du Jour 1 est la mauvaise fin « Missing »,
              déclenchée en choisissant « ne rien faire » (do nothing) lors de la confrontation initiale.
            </p>
            <p className="text-on-surface-variant text-xs">
              Version actuelle : {CURRENT_VERSION} — {RELEASED_DAYS_LABEL} disponibles ; le Jour 3 est planifié.
              Pour le statut du Jour 3, consultez le{" "}
              <Link href="/fr/day-3" className="text-primary hover:underline">
                suivi de sortie du Jour 3
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Sources :</strong> {ITCH_IO_URL} (page officielle itch.io) · Devlog officiel &quot;Almost there!&quot; (nov. 2025) · Deux walkthroughs communautaires indépendants décrivant le déclenchement de « Missing » · Divers rapports indépendants de joueurs. Dernière vérification : novembre 2026, contre le registre de faits du site (sources vérifiées le 2026-09-18).
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Le déroulement du cœur du Jour 1 (rencontrer Pierrot en chemin vers le travail, le début de son obsession, Arlequin comme « rival de scène ») est confirmé par la description officielle d&apos;itch.io. La fin « Missing » et son déclencheur « ne rien faire » sont confirmés par le devlog officiel et deux walkthroughs communautaires indépendants. Tous les autres détails de scènes et options de dialogue proviennent de rapports de la communauté et n&apos;ont pas été vérifiés dans les fichiers du jeu.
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
              Devlog officiel — la fin « Missing »
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Alongside Pierrot and Harlequin, this update will properly introduce you to Ticket Taker, Jester, and the Doctor — you probably remember them from the &apos;Missing&apos; bad end.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Traduction : « Aux côtés de Pierrot et d&apos;Arlequin, cette mise à jour vous présentera comme il se doit le Preneur de billets, le Bouffon et le Docteur — vous vous souvenez probablement d&apos;eux dans la mauvaise fin &apos;Missing&apos;. »
            </p>
            <p className="text-on-surface-variant text-xs mb-3">
              Source : devlog officiel &quot;Almost there!&quot; (Garula, nov. 2025). Cela établit que la mauvaise fin « Missing » est antérieure à la sortie du Jour 2 — c&apos;est donc une fin du Jour 1 — et que le Preneur de billets, le Bouffon et le Docteur y apparaissent.
            </p>
            <p className="text-on-surface-variant text-sm">
              Déclenchement : deux walkthroughs communautaires indépendants décrivent la confrontation initiale du Jour 1, où choisir « ne rien faire » (do nothing) mène à la fin « Missing » (statut selon le registre des fins : {MISSING_ENDING?.status}).
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Faits confirmés :</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Cœur du Jour 1 = le joueur rencontre Pierrot en chemin vers le travail et son obsession commence (description officielle itch.io)</li>
              <li>Arlequin entre en scène comme « rival de scène » de Pierrot (description officielle itch.io)</li>
              <li>La seule fin confirmée du Jour 1 est la mauvaise fin « Missing », déclenchée en choisissant « ne rien faire » lors de la confrontation initiale (devlog officiel + deux walkthroughs communautaires)</li>
              <li>Le Preneur de billets, le Bouffon et le Docteur apparaissent dans la fin « Missing » (devlog officiel) ; ils sont officiellement introduits comme personnages dans la mise à jour du Jour 2</li>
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
                desc: "Le joueur est en route vers le travail et croise Pierrot — confirmé par la description officielle d'itch.io. Des walkthroughs communautaires décrivent une confrontation initiale avec un choix : les joueurs qui choisissent « ne rien faire » (do nothing) ici déclenchent la mauvaise fin « Missing ».",
                status: "✓ Officiel + ◐ Communauté",
              },
              {
                time: "↓",
                title: "Café",
                desc: "Si le joueur a aidé Pierrot, des rapports communautaires décrivent qu'il le suit jusqu'au café pour une brève interaction. Les affirmations dialoguées spécifiques (par exemple, qu'il ne peut pas parler pendant les spectacles) ne sont pas vérifiées.",
                status: "◐ Rapport communautaire",
              },
              {
                time: "↓",
                title: "Maison",
                desc: "Des rapports communautaires décrivent le joueur fermant le café et rentrant à la maison, une silhouette (possiblement Pierrot) aperçue à l'extérieur de la fenêtre, puis une séquence de rêve. Le contenu exact n'est pas vérifié.",
                status: "◐ Rapport communautaire",
              },
              {
                time: "↓",
                title: "Entrée du cirque",
                desc: "Le joueur arrive au cirque avec un billet. Des rapports communautaires placent le Preneur de billets à l'entrée pour vérifier les billets ; le devlog officiel confirme que le Preneur de billets apparaît dans la mauvaise fin « Missing ».",
                status: "◐ Rapport communautaire",
              },
              {
                time: "↓",
                title: "Tentes",
                desc: "Des rapports communautaires décrivent le joueur explorant différentes tentes, avec des personnages et des intrigues différents.",
                status: "◐ Rapport communautaire",
              },
              {
                time: "↓",
                title: "Spectacle de Pierrot",
                desc: "Des rapports communautaires décrivent le joueur assistant au spectacle de Pierrot dans l'une des tentes.",
                status: "◐ Rapport communautaire",
              },
              {
                time: "↓",
                title: "Point de branchement",
                desc: "Des rapports communautaires décrivent l'acceptation de nourriture au cirque comme point de branchement ; les mécaniques exactes et les issues possibles ne sont pas vérifiées (voir la section Non vérifié ci-dessous).",
                status: "◐ Rapport communautaire",
              },
              {
                time: "Nuit",
                title: "Fin du Jour 1",
                desc: "La seule fin confirmée du Jour 1 est « Missing » (mauvaise fin, déclenchée en choisissant « ne rien faire » lors de la confrontation initiale). Des rapports communautaires décrivent d'autres issues du Jour 1, mais aucune autre n'est officiellement confirmée.",
                status: "✓ Officiel (Missing) / ◐ Communauté (autres issues)",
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
                role: "Apparaît dans la fin « Missing » ; rapporté à l'entrée du cirque",
                desc: "Des rapports communautaires le placent à l'entrée du cirque pour vérifier les billets. Le devlog officiel confirme qu'il apparaît dans la mauvaise fin « Missing » et qu'il est officiellement introduit dans la mise à jour du Jour 2.",
                href: "/fr/characters/ticket-taker",
                status: "◐ Rapport communautaire",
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
              <strong>Note :</strong> selon le devlog officiel &quot;Almost there!&quot;, le Docteur — aux côtés du Bouffon et du Preneur de billets — apparaît dans la mauvaise fin « Missing » du Jour 1, antérieure à la sortie du Jour 2. La mise à jour du Jour 2 introduit officiellement ces trois personnages. Voir la <Link href="/fr/characters/doctor" className="text-primary hover:underline">page du personnage le Docteur</Link>.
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
