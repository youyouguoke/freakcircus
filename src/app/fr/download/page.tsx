import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Télécharger The Freak Circus — Windows, macOS, Linux et Android | Guide en français",
  description:
    "Comment télécharger The Freak Circus en toute sécurité : page officielle itch.io, versions Windows, macOS, Linux et Android (APK), installation pas à pas et avertissements sur les miroirs non officiels.",
  keywords: [
    "The Freak Circus téléchargement",
    "The Freak Circus APK",
    "The Freak Circus Android",
    "The Freak Circus itch.io",
    "The Freak Circus gratuit",
    "The Freak Circus France",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/download" },
};

const platforms = [
  {
    name: "Windows",
    note: "Téléchargez le build Windows depuis la page officielle itch.io. Si Windows Defender affiche un avertissement SmartScreen, vérifiez que le fichier provient de garula.itch.io.",
  },
  {
    name: "macOS",
    note: "Build macOS disponible sur itch.io. Si macOS signale un développeur non identifié, vérifiez la source avant d'ouvrir.",
  },
  {
    name: "Linux",
    note: "Build Linux disponible sur itch.io. Vérifiez les permissions d'exécution après le téléchargement.",
  },
  {
    name: "Android (APK)",
    note: "APK officiel sur itch.io. Pour installer : activez « installer des applications de sources inconnues » uniquement pour ce fichier, installez, puis désactivez à nouveau. N'utilisez jamais d'APK tiers.",
    guideHref: "/fr/android-installation",
    guideLabel: "GUIDE D'INSTALLATION ANDROID →",
  },
];

const steps = [
  "Accédez à la page officielle du jeu sur itch.io (lien ci-dessous). C'est la seule source officielle.",
  "Cliquez sur « Download » et choisissez votre plateforme : Windows, macOS, Linux ou Android.",
  "Le jeu est gratuit (avec option de soutien à la développeuse). Aucun compte n'est requis pour télécharger.",
  "Exécutez le fichier téléchargé. Sur Windows/macOS, un avertissement de sécurité peut apparaître — courant chez les jeux indépendants, mais vérifiez toujours que la source est itch.io.",
  "Sur Android, activez temporairement « sources inconnues » pour installer l'APK officiel, puis désactivez-la.",
];

const warnings = [
  "Il n'existe aucun miroir officiel. Tout site proposant « The Freak Circus APK » ou des installateurs peut contenir des versions obsolètes, modifiées ou des logiciels malveillants.",
  "Le jeu est 18+ pour horreur psychologique.",
  `La version actuelle est ${CURRENT_VERSION} : Jour 1 et Jour 2. Le Jour 3 n'est pas encore sorti — méfiez-vous de tout site promettant un « Jour 3 complet ».`,
];

const faqs = [
  {
    question: "Est-ce la source de téléchargement officielle ?",
    answer: `Non. Cette page renvoie vers la page officielle sur itch.io (${ITCH_IO_URL}). Nous n'hébergeons, ne miroirons ni ne redistribuons le jeu.`,
  },
  {
    question: "Le téléchargement coûte-t-il quelque chose ?",
    answer:
      "Non. Le build public officiel est gratuit sur itch.io. Si l'option « name your price » apparaît, vous pouvez saisir $0.",
  },
  {
    question: "Comment vérifier que j'ai téléchargé le vrai jeu ?",
    answer:
      "Téléchargez uniquement depuis la page officielle itch.io, vérifiez le nom de la créatrice et évitez les APK, miroirs, builds republiés ou sites promettant du contenu du Jour 3 fuité.",
  },
  {
    question: "Que contient le build actuel ?",
    answer: `Le build actuel est ${CURRENT_VERSION} avec ${RELEASED_DAYS_LABEL} disponibles. Il compte ${ENDINGS_CONFIRMED} fin confirmée et ${ENDINGS_PLANNED} fins planifiées qui ne sont pas encore implémentées.`,
  },
];

export default function FrDownload() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            SOURCE OFFICIELLE UNIQUE · ITCH.IO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">TÉLÉCHARGER THE FREAK CIRCUS</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            Windows, macOS, Linux et Android (APK officiel). Gratuit. Uniquement via{" "}
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-circus-red hover:opacity-80">
              garula.itch.io
            </a>{" "}
            — page officielle de la développeuse Neko Bueno.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="btn-archive btn-archive--filled">
              OUVRIR L&apos;ITCH.IO OFFICIEL
            </a>
            <Link href="/fr/faq/" className="btn-archive btn-archive--ghost">
              QUESTIONS FRÉQUENTES
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red mb-8">PLATEFORMES</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {platforms.map((p) => (
            <div key={p.name} className="border border-dark-border p-6">
              <h2 className="font-archive text-xl mb-3">{p.name}</h2>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">{p.note}</p>
              {p.guideHref ? (
                <Link
                  href={p.guideHref}
                  className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 block mb-2"
                >
                  {p.guideLabel}
                </Link>
              ) : null}
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
              >
                TÉLÉCHARGER SUR ITCH.IO ↗
              </a>
            </div>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">INSTALLATION PAS À PAS</p>
        <ol className="max-w-3xl space-y-4 mb-12">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4 border border-dark-border p-5">
              <span className="font-archive text-circus-red text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-faint-paper text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <p className="font-label text-circus-red mb-8">AVANT DE TÉLÉCHARGER — À LIRE</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {warnings.map((w) => (
            <p key={w} className="border border-circus-red/40 bg-circus-red/5 p-4 text-sm text-faint-paper leading-relaxed">
              ⚠ {w}
            </p>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">QUESTIONS FRÉQUENTES</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {faqs.map((faq, i) => (
            <details key={i} className="group border border-dark-border p-5">
              <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                <span className="pr-4">{faq.question}</span>
                <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span>
                <span className="font-label text-[0.55rem] text-circus-red hidden group-open:inline shrink-0">[−]</span>
              </summary>
              <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">AVANT DE JOUER</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--pierrot)" }}>
            <h2 className="font-archive text-lg mb-3">Route recommandée pour la première partie</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              Commencez par la route de Pierrot : elle présente les mécaniques de base et c&apos;est celle qui a le plus de documentation dans la communauté.
            </p>
            <Link href="/fr/characters/pierrot" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              GUIDE DE PIERROT →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--harlequin)" }}>
            <h2 className="font-archive text-lg mb-3">Conseils de sauvegarde</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              Sauvegardez avant chaque choix important. Certaines options de dialogue n&apos;apparaissent qu&apos;une fois et influencent plusieurs fins.
            </p>
            <Link href="/fr/walkthroughs" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              GUIDE PAS À PAS →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--blood-red)" }}>
            <h2 className="font-archive text-lg mb-3">Avertissement de contenu</h2>
            <p className="text-faint-paper text-sm leading-relaxed">
              The Freak Circus contient des thèmes d&apos;horreur psychologique, des images perturbantes et du contenu adulte. Classé 18+.
            </p>
          </div>
        </div>

        <p className="font-label text-circus-red mb-8">PROCHAINES ÉTAPES</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <Link href="/fr/characters" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">📋</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Guides des personnages</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Routes pas à pas, analyse de personnalité, déclencheurs cachés et fins de chaque personnage.
              </p>
            </div>
          </Link>
          <Link href="/fr/endings" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🎭</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Terminer l&apos;histoire</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Toutes les fins, routes secrètes et contenus cachés expliqués avec leurs conditions de déblocage.
              </p>
            </div>
          </Link>
          <Link href="/fr/theories" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🧩</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Théories de la communauté</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Enquêtes de fans, théories et l&apos;analyse de lore la plus profonde de la communauté.
              </p>
            </div>
          </Link>
        </div>

        <div className="border border-dark-border p-8 text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Téléchargez la démo officielle</h2>
          <p className="text-faint-paper text-sm mb-8 leading-relaxed">
            Téléchargez la version la plus récente en toute sécurité sur la page officielle itch.io. Gratuit, sans compte requis.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive btn-archive--filled text-base py-3 px-8"
          >
            ALLER À LA PAGE OFFICIELLE ITCH.IO →
          </a>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L&apos;ACCUEIL FR
            </Link>
            <Link href="/download" className="text-faint-paper hover:text-paper">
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
