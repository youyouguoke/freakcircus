import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--columbina)";

export const metadata: Metadata = {
  title: "Colombine — Personnage décédé du lore (non jouable) | Français",
  description:
    "Colombine est DÉCÉDÉE dans The Freak Circus : Arlequin l'a tuée. Elle n'a NI route jouable NI finales. Cette page couvre son rôle dans l'histoire et corrige les informations erronées précédentes.",
  keywords: [
    "Colombine The Freak Circus",
    "Colombine décédée",
    "Colombine non jouable",
    "Colombine lore",
  ],
  openGraph: {
    title: "Colombine — Personnage décédé et analyse du lore",
    description:
      "Colombine est décédée (tuée par Arlequin). Théories de la communauté et analyse du lore.",
    type: "article",
    url: "https://freak-circus.com/fr/characters/columbina",
  },
  alternates: { canonical: "https://freak-circus.com/fr/characters/columbina" },
};

const stats = [
  { label: "RÔLE", value: "Ballerine (lore)" },
  { label: "STATUT", value: "Décédée" },
  { label: "ROUTE", value: "Aucune" },
  { label: "FINALES", value: "0" },
];

const legend = [
  "Colombine était l'ancienne partenaire de Pierrot",
  "Arlequin a empoisonné et dévoré Colombine",
  "Ses derniers mots étaient «save me», qu'Arlequin a interprétés à tort comme une permission de la consommer",
  "Le MC ressemble à Colombine ; c'est pourquoi Pierrot transfère son obsession vers le MC",
  "Cette histoire de fond est mentionnée dans le contenu du Jour 2",
];

const corrections = [
  "«Route d'alignement à trois boucles» — Colombine n'a pas de route jouable",
  "«Finale «La Vérité de Colombine»» — Cette finale n'existe pas",
  "«La quatrième porte apparaît après trois boucles» — Mécanique inventée",
  "«Conscience entre les routes» — Ce n'est pas une fonctionnalité vérifiée du jeu",
  "Statut affiché comme «ACTIVE» avec une route «AVAILABLE» — Colombine est décédée",
];

const faqData = [
  {
    question: "Qui est Colombine dans The Freak Circus ?",
    answer:
      "Colombine est un personnage DÉCÉDÉ de The Freak Circus. C'était l'ancienne partenaire de Pierrot et elle a été tuée (empoisonnée et dévorée) par Arlequin. Ce n'est PAS un personnage jouable — elle apparaît uniquement dans l'histoire de fond et dans les souvenirs.",
  },
  {
    question: "Colombine est-elle un personnage jouable ?",
    answer:
      "Non. Colombine est décédée. Arlequin l'a tuée avant les événements du jeu. Elle apparaît uniquement dans l'histoire de fond, dans les souvenirs et dans la «légende de Colombine» mentionnée au Jour 2.",
  },
  {
    question: "Que s'est-il passé pour Colombine ?",
    answer:
      "Selon l'AMA de la développeuse et plusieurs sources : Arlequin a empoisonné et dévoré Colombine. Ses derniers mots étaient «save me», qu'Arlequin a interprétés à tort comme une permission de la consommer.",
  },
  {
    question: "Pourquoi Pierrot se soucie-t-il du MC ?",
    answer:
      "Parce que le MC ressemble à Colombine. Pierrot a transféré son obsession de Colombine vers le MC.",
  },
];

export default function FrColumbina() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/columbina-hero-new.png"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className="transition-all duration-1000 opacity-100 translate-y-0">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              DOSSIER 04
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              COLOMBINE
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              LA BALLERINE
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-corrupted border border-status-corrupted/30 bg-status-corrupted/8">
                STATUT : DÉCÉDÉE
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                ROUTE : AUCUNE
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
            {stats.map((i) => (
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
              Qui est Colombine ?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ⚠️ PERSONNAGE DÉCÉDÉ — NON JOUABLE
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Colombine</strong> est un personnage décédé de The
                Freak Circus. C'était l'ancienne partenaire de Pierrot et elle a été tuée
                (empoisonnée et dévorée) par Arlequin. Elle n'a NI route jouable, N'apparaît comme
                personnage interactive et N'A pas de finales associées. Elle n'existe que dans
                l'histoire de fond et dans la «légende de Colombine» mentionnée au Jour 2.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Auparavant, ce site présentait à tort Colombine comme un personnage jouable avec une
              «route à trois boucles» et des finales. Cela a été corrigé. Colombine est un
              personnage exclusivement lié au lore, qui donne du contexte à l'histoire de fond de
              Pierrot et à la rivalité avec Arlequin.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/columbina-hero-new.png"
                alt="Portrait de Colombine"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">
                  PORTRAIT DU SUJET (lore uniquement)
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
            QUE S'EST-IL PASSÉ POUR COLOMBINE
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            La Légende de Colombine
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Selon des sources de la communauté et des gameplays YouTube :
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {legend.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Sources : gameplays YouTube, rapports de la communauté
            </p>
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
            AVERTISSEMENT DE CORRECTION
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Erreurs antérieures de ce site
          </h2>
          <div className="archive-card border border-red-500/30">
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Cette page contenait auparavant du contenu inventé, notamment :
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {corrections.map((item) => (
                <li key={item}>❌ {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Ces erreurs ont été corrigées. Colombine est un personnage décédé, exclusivement lié
              au lore, sans route jouable ni finales.
            </p>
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
                    [-]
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
              ← RETOUR (FR)
            </Link>
            <Link href="/characters/columbina" className="text-faint-paper hover:text-paper">
              VERSION ANGLAISE
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="fr" />
      <Footer />
    </main>
  );
}
