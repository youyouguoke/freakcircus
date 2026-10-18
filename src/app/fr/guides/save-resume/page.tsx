import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import { CURRENT_VERSION } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Sauvegarder et continuer — Fichiers de sauvegarde, backup et transfert de The Freak Circus | Français",
  description:
    "Comment fonctionne la sauvegarde dans The Freak Circus : sauvegarde dans le navigateur et backup avec Export Saves, dossiers par défaut de Ren'Py sur desktop et emplacement de sauvegarde sur Android. Chaque affirmation est marquée comme confirmée, signalée par la communauté ou inconnue.",
  keywords: [
    "The Freak Circus sauvegarder",
    "The Freak Circus emplacement fichier de sauvegarde",
    "The Freak Circus backup de sauvegardes",
    "The Freak Circus exporter les saves",
    "The Freak Circus continuer",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/guides/save-resume" },
  openGraph: {
    title: "Sauvegarder et continuer — Fichiers de sauvegarde, backup et transfert de The Freak Circus",
    description:
      "Saves dans le navigateur, dossiers de sauvegarde sur desktop et emplacement sur Android — avec des étiquettes de preuve sur chaque affirmation et des inconnus déclarés sans détour.",
    type: "website",
    url: "https://freak-circus.com/fr/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sauvegarder et continuer — Fichiers de sauvegarde, backup et transfert de The Freak Circus",
    description:
      "Saves dans le navigateur, dossiers de sauvegarde sur desktop et emplacement sur Android — avec des étiquettes de preuve sur chaque affirmation.",
  },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusKeyByLabel: Record<string, string> = {
  "Confirmé": "VERIFIED",
  "Probable": "SUPPORTED",
  "Signalé par la communauté": "COMMUNITY",
  "Non vérifié": "UNKNOWN",
};

function StatusTag({ label }: { label: string }) {
  const key = statusKeyByLabel[label] ?? "UNKNOWN";
  return (
    <span className={`font-label text-[0.55rem] px-2 py-0.5 border ${statusBadge[key] ?? statusBadge.UNKNOWN}`}>
      {label}
    </span>
  );
}

const confirmed = [
  {
    claim: "Le jeu est distribué en version navigateur (HTML5) ainsi qu'en téléchargements indépendants pour Windows, macOS, Linux et Android sur la page officielle itch.io.",
    status: "Confirmé",
    source: "Page officielle itch.io",
  },
  {
    claim: "Le jeu utilise le moteur Ren'Py, donc le comportement de sauvegarde suit les conventions de Ren'Py (menus save/load dans le jeu et un fichier de données persistent avec les saves).",
    status: "Probable",
    source: "Cohérent avec plusieurs sources communautaires ; non déclaré sur la page officielle",
  },
];

const browser = [
  "Votre progression est stockée dans le navigateur — pas de compte ni de synchronisation cloud. Effacer les données du site ou changer de navigateur fait perdre les saves, sauf si vous les exportez.",
  "Utilisez le menu Save du jeu pour enregistrer des slots de sauvegarde à tout moment.",
  "Pour faire un backup : ouvrez le menu latéral en haut à gauche dans la version navigateur et choisissez Export Saves. Cela télécharge un savegames.zip contenant vos fichiers .save ainsi que le fichier persistent (texte déjà vu et état des déblocages).",
  "Pour restaurer ou changer de navigateur : utilisez Import Saves avec votre savegames.zip.",
];

const desktop = [
  "Les versions indépendantes stockent les saves dans le dossier par défaut de Ren'Py de votre système d'exploitation : Windows — %APPDATA%/RenPy/<dossier du jeu>/ ; macOS — ~/Library/Application Support/RenPy/<dossier du jeu>/ ; Linux — ~/.local/share/RenPy/<dossier du jeu>/.",
  "Le nom exact du sous-dossier varie selon la build — cherchez le dossier modifié le plus récemment dans RenPy/.",
  "Faites un backup en copiant le dossier entier (y compris le fichier persistent) vers un endroit sûr. Restaurez en le copiant à nouveau et en utilisant le menu Load du jeu.",
  "Pour transférer des saves du navigateur vers la version desktop : exportez le savegames.zip depuis le navigateur, placez les fichiers .save et persistent dans le dossier de saves de Ren'Py sur desktop, puis chargez-les via le menu Load.",
];

const android = [
  "Les saves Android sont signalées dans /Android/data/garula.thefreakcircus/files/saves/ (le nom du package correspond à l'APK officiel d'itch.io).",
  "Note : sous Android 11 ou supérieur, ce chemin est difficile d'accès sans solutions alternatives en raison du scoped storage. L'export/backup sur Android n'est pas vérifié.",
];

const unknowns = [
  "Le nombre officiel de slots de sauvegarde manuelle et automatique (non documenté par la développeuse).",
  "Si les saves du navigateur se transfèrent de manière fiable vers les versions desktop entre les versions du jeu.",
  `Si une future build du Jour 3 lira les saves de la build actuelle (${CURRENT_VERSION}).`,
];

export default function FrSaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          GUIDE DU JOUEUR / SAUVEGARDER ET CONTINUER
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Comment garder ma progression en sécurité ?
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">RÉPONSE RAPIDE</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            Dans la version navigateur, vos saves sont stockées dans le navigateur — utilisez{" "}
            <strong>Export Saves</strong> (menu latéral en haut à gauche) pour télécharger une
            copie de backup. Dans les versions desktop, les saves se trouvent dans le dossier par
            défaut de Ren&rsquo;Py de votre système d'exploitation. Les chemins Android et le nombre
            de slots sont signalés par la communauté, pas documentés officiellement.
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          Note de correction : une version antérieure d'un guide de saves réalisé par des fans
          (dont une version antérieure du nôtre) décrivait un « compteur caché à l'offset 0x4A20 du
          fichier » et des nombres spécifiques de slots de sauvegarde. Nous n'avons pas pu vérifier
          ces affirmations dans aucune source ; elles ont donc été retirées selon notre politique de
          preuve.
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            Ce qui est confirmé
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">Source : {f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Navigateur (HTML5)</h2>
            <StatusTag label="Signalé par la communauté" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {browser.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Desktop */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Desktop (Windows / macOS / Linux)</h2>
            <StatusTag label="Signalé par la communauté" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {desktop.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
            <p className="text-faint-paper text-xs mt-5 leading-relaxed">
              Base : comportement par défaut du moteur Ren&rsquo;Py, observé par la communauté pour
              ce jeu (vérifié en 2026-06). La développeuse n'a publié aucune documentation
              officielle.
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="Signalé par la communauté" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {android.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Unknowns */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Ce que nous ne savons pas</h2>
            <StatusTag label="Non vérifié" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {unknowns.map((u) => (
                <li key={u} className="flex items-start gap-2 text-paper/70 text-sm leading-relaxed">
                  <span className="text-faint-paper mt-0.5">—</span>
                  <span>{u}</span>
                </li>
              ))}
            </ul>
            <p className="text-faint-paper text-xs mt-5">
              Nous ne comblons pas ces lacunes avec des suppositions. Si vous disposez d'une preuve
              vérifiable,{" "}
              <Link href="/contribute" className="text-circus-red hover:underline">envoyez-la (EN) →</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">SOURCES ET RÉVISION</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• Page officielle itch.io (builds et plateformes) — vérifié</p>
            <p>• thefreakcircus.my guide de save et backup (communauté, 2026-05) — étapes d'exportation/importation dans le navigateur</p>
            <p>• freakcircusguide.click référence d'emplacement des saves (observé par la communauté, vérifié en 2026-06) — chemins par défaut de Ren&rsquo;Py</p>
            <p>• freakcircus.online guide de téléchargement (communauté) — chemin Android</p>
            <p>• Dernière révision : 2026-09-21</p>
          </div>
        </section>

        {/* FR footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Révisé le 21 septembre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/guides" className="text-circus-red hover:opacity-80">
              ← RETOUR AUX GUIDES (FR)
            </Link>
            <Link href="/guides/save-resume" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </article>

      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
