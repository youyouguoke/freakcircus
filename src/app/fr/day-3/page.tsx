import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import { CURRENT_VERSION, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Quand sort le Jour 3 de The Freak Circus ? Statut réel du développement | Français",
  description:
    "Le Jour 3 de The Freak Circus n'a pas encore de date officielle. Statut réel : AMA du 28-08-2026 (la développeuse espère sortir « cette année », sans engagement), mise à jour hebdomadaire du 18-09-2026, pas de bêta ouverte ni de build jouable.",
  keywords: [
    "The Freak Circus Jour 3",
    "The Freak Circus Day 3 date de sortie",
    "The Freak Circus quand sort-il",
    "The Freak Circus mise à jour",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/day-3" },
};

const confirmed = [
  "Le développement est actif. Le blog officiel publie des mises à jour hebdomadaires sur l'avancement.",
  "Mise à jour du 18 septembre 2026 : une route est déjà presque entièrement fonctionnelle ; bugs visuels et erreurs de dialogue corrigés ; au moins 3-4 nouveaux croquis placeholder avec des variantes de scène.",
  "Lors d'une AMA du 28 août 2026, la développeuse a déclaré que le test bêta prend beaucoup de temps et qu'elle espère sortir la mise à jour « cette année ».",
];

const unconfirmed = [
  "Date de sortie exacte — il n'en existe pas.",
  "Fenêtre de bêta ouverte — non annoncée.",
  "Build jouable du Jour 3 — aucune version publique n'existe.",
  "Modifications concrètes des routes ou des fins du Jour 3.",
  "Tout APK ou miroir qui promet un « Day 3 complet ».",
];

export default function FrDay3() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            STATUT DU DÉVELOPPEMENT · RÉVISÉ LE 28 SEPTEMBRE 2026
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            LE JOUR 3 EST SORTI ?
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">NON — PAS DE DATE OFFICIELLE</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            La version actuelle du jeu (<strong className="text-paper">{CURRENT_VERSION}</strong>) inclut{" "}
            {RELEASED_DAYS_LABEL}. Le Jour 3 est en développement. Il n'existe ni date de sortie, ni bêta ouverte,
            ni build jouable. Tout ce qui promet le contraire est faux.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-circus-red tracking-widest mb-5">✓ CONFIRMÉ</p>
            <ul className="space-y-4">
              {confirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="text-circus-red shrink-0">✓</span>
                  {item}
                </li>
              ))}
              <li className="text-faint-paper text-sm leading-relaxed flex gap-3">
                <span className="text-circus-red shrink-0">✓</span>
                La déclaration « cette année » a été faite comme aspiration, pas comme engagement.
              </li>
            </ul>
          </div>
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-faint-paper tracking-widest mb-5">✗ NON CONFIRMÉ / N'EXISTE PAS</p>
            <ul className="space-y-4">
              {unconfirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="shrink-0">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-circus-red/40 bg-circus-red/5 p-5 mb-12">
          <p className="text-sm text-faint-paper leading-relaxed">
            ⚠ <strong className="text-paper">Méfiez-vous des faux spoilers.</strong> Il n'existe ni captures d'écran
            officielles du Jour 3 ni date confirmée. Les « trailers du Jour 3 » et les « fuites » qui circulent sur
            les réseaux sont des contenus de fans ou des spéculations, pas du matériel officiel.
          </p>
        </div>

        <div className="max-w-3xl mb-12">
          <p className="font-label text-circus-red mb-6">QUESTIONS FRÉQUENTES SUR LE JOUR 3</p>
          <div className="space-y-4">
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Puis-je jouer au Jour 3 maintenant ?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                Non. Le build public actuel se termine à la fin du Jour 2. Il n'y a ni bêta ouverte ni accès anticipé.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Qu'a dit exactement la développeuse au sujet de la date ?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                Lors de l'AMA du 28 août 2026 (blog officiel TFC, AMA 2, partie 24) : le test bêta prend beaucoup de
                temps et elle aimerait sortir la mise à jour « cette année », mais elle a précisé qu'elle ne peut
                rien promettre. Ce n'est pas une date.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Où la sortie sera-t-elle annoncée ?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                Sur les canaux officiels : la page itch.io du jeu et le blog officiel de TFC. Toute autre source est
                secondaire tant que l'annonce n'y est pas publiée.
              </p>
            </details>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026. · Source : blog officiel TFC (mises à jour hebdomadaires et AMA).
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L'ACCUEIL FR
            </Link>
            <Link href="/day-3-release-date" className="text-faint-paper hover:text-paper">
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
