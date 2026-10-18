import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import { CURRENT_VERSION, ITCH_IO_URL, LAST_VERIFIED_LABEL, PLATFORMS } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Android — Téléchargement et installation de l'APK | Français",
  description:
    "Installez The Freak Circus sur Android. Téléchargez l'APK officiel sur itch.io, autorisez les sources inconnues et suivez le guide d'installation étape par étape. Inclut les problèmes connus et les avertissements de sécurité.",
  keywords: [
    "The Freak Circus Android",
    "télécharger APK",
    "installer",
    "Android",
    "itch.io",
    "mobile",
    "visual novel",
  ],
  openGraph: {
    title: "The Freak Circus Android — Téléchargement et installation de l'APK",
    description:
      "Téléchargez et installez l'APK officiel de The Freak Circus sur Android via itch.io.",
    type: "website",
    url: "https://freak-circus.com/fr/android-installation",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Android — Téléchargement et installation de l'APK",
    description: "Téléchargez et installez l'APK officiel sur Android.",
  },
  alternates: {
    canonical: "https://freak-circus.com/fr/android-installation",
  },
};

const fileInfo = [
  { label: "Source officielle", value: "itch.io", href: ITCH_IO_URL },
  { label: "Build actuel", value: CURRENT_VERSION },
  { label: "Plateformes", value: PLATFORMS.join(", ") },
  { label: "Dernière vérification", value: LAST_VERIFIED_LABEL },
];

const steps = [
  {
    step: "01",
    title: "Télécharger l'APK",
    description:
      "Accédez à la page officielle sur itch.io et téléchargez le fichier APK Android sur votre téléphone.",
  },
  {
    step: "02",
    title: "Autoriser les sources inconnues",
    description:
      "Ouvrez Paramètres → Sécurité (ou Applications) → activez « Installer des applications de sources inconnues ». Le chemin exact varie selon le fabricant.",
  },
  {
    step: "03",
    title: "Installer l'APK",
    description:
      "Ouvrez le fichier téléchargé depuis la barre de notifications ou le dossier Téléchargements et suivez les instructions pour l'installer.",
  },
  {
    step: "04",
    title: "Lancer et configurer",
    description:
      "Ouvrez le jeu et sélectionnez votre langue préférée dans les paramètres. Votre progression est enregistrée localement sur l'appareil.",
  },
];

const knownIssues = [
  { issue: "Erreur lors de la saisie du nom sur Android", status: "Connu" },
  { issue: "Le texte déborde de l'écran sur Android", status: "Connu" },
];

const faqs = [
  {
    question: "Quelle est la taille de la version Android ?",
    answer:
      "Vérifiez la taille actuelle du fichier sur la page officielle itch.io avant de télécharger. Ce site ne vérifie pas de manière indépendante la taille de l'APK après chaque mise à jour.",
  },
  {
    question: "Puis-je jouer sur iOS ?",
    answer:
      "Non. The Freak Circus n'est pas disponible sur iOS pour le moment. Android, Windows, macOS et Linux sont compatibles.",
  },
  {
    question: "La version Android a-t-elle des bugs ?",
    answer:
      "Oui. La version Android présente des problèmes connus, notamment une erreur lors de la saisie du nom et un débordement du texte sur certaines tailles d'écran. Ces problèmes ont été reconnus par la développeuse.",
  },
];

export default function FrAndroidInstallationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[50vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Dernière vérification : {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus — Version Android
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Guide d'installation sur mobile. Téléchargez l'APK officiel sur itch.io et installez-le sur votre Android.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Accéder à la page officielle itch.io →
          </a>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {fileInfo.map((item) => (
              <div key={item.label} className="bg-surface-container border border-outline/20 p-4">
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mb-1">{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[Epilogue] text-sm font-bold text-primary hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="font-[Epilogue] text-sm font-bold text-foreground">{item.value}</div>
                )}
              </div>
            ))}
          </div>

          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Étapes d'installation
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="font-[JetBrains_Mono] text-2xl text-primary">{s.step}</div>
                  <div>
                    <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-1">{s.title}</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Problèmes connus sur Android
          </h2>
          <div className="space-y-3 mb-8">
            {knownIssues.map((item) => (
              <div key={item.issue} className="flex justify-between items-center bg-surface-container border border-outline/20 p-4">
                <span className="text-on-surface-variant text-sm">{item.issue}</span>
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase">{item.status}</span>
              </div>
            ))}
          </div>

          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2 uppercase tracking-widest">Avertissement de sécurité</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Ne téléchargez l'APK que depuis la page officielle itch.io. Les versions téléchargées depuis d'autres sites peuvent avoir été altérées ou contenir des logiciels malveillants.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-surface-container border border-outline/20">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-[Epilogue] text-lg font-semibold text-foreground list-none">
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant text-sm border-t border-outline/10">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Pages connexes
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Téléchargement pour toutes les plateformes</h3>
              <p className="text-on-surface-variant text-sm mb-4">Téléchargez la démo pour Windows, macOS et Linux.</p>
              <Link href="/fr/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Guide de téléchargement →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Jouer dans le navigateur</h3>
              <p className="text-on-surface-variant text-sm mb-4">Lancez la démo instantanément sans rien installer.</p>
              <Link href="/fr/play-online" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Jouer en ligne →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">FAQ</h3>
              <p className="text-on-surface-variant text-sm mb-4">Questions générales sur le jeu et le site.</p>
              <Link href="/fr/faq" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Voir la FAQ →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Installer sur Android
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Téléchargez l'APK officiel sur itch.io et suivez les étapes ci-dessus. Gratuit, sans compte requis.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Accéder à la page officielle itch.io →
          </a>
        </div>
      </section>

      {/* FR footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/fr/" className="text-primary hover:underline">
              ← RETOUR À L'ACCUEIL EN FRANÇAIS /FR/
            </Link>
            <Link href="/android-installation" className="text-on-surface-variant hover:text-foreground">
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
