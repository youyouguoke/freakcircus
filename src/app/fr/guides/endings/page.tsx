import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Fins et routes — The Freak Circus : confirmées vs prévues | Français",
  description:
    "Toutes les fins de The Freak Circus avec leur statut : 1 fin confirmée (« Missing », Day 1) et 4 fin prévues listées officiellement par la développeuse. Chaque carte montre le personnage associé, la preuve du déclencheur et la source.",
  keywords: [
    "fins The Freak Circus",
    "guide des fins The Freak Circus",
    "routes The Freak Circus",
    "fin Missing The Freak Circus",
    "combien de fins The Freak Circus",
  ],
  openGraph: {
    title: "Fins et routes — The Freak Circus : confirmées vs prévues",
    description:
      "1 fin confirmée (« Missing », Day 1) + 4 fin prévues. Chaque carte montre le statut, le personnage, la preuve du déclencheur et la source.",
    type: "website",
    url: "https://freak-circus.com/fr/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fins et routes — The Freak Circus : confirmées vs prévues",
    description:
      "1 fin confirmée (« Missing », Day 1) + 4 fin prévues, chacune avec statut, personnage, preuve du déclencheur et source.",
  },
  alternates: { canonical: "https://freak-circus.com/fr/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusLabel: Record<string, string> = {
  CONFIRMED: "✓ CONFIRMÉE",
  PLANNED: "△ Non confirmé",
  UNVERIFIED: "△ NON VÉRIFIÉE",
  UNKNOWN: "INCONNUE",
};

const characterLinks: Record<string, string> = {
  pierrot: "/fr/characters/pierrot",
  harlequin: "/fr/characters/harlequin",
  mc: "/fr/characters",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

const endingsStatusSentence = `Le build actuel contient ${ENDINGS_CONFIRMED} fin confirmée (« Missing »). La développeuse a listé ${ENDINGS_PLANNED} fin prévues sur itch.io, mais aucune n'est encore implémentée.`;

export default function FrGuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          GUIDE DU JOUEUR / FINS ET ROUTES
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Quelles fins existent — et lesquelles sont réelles ?
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">RÉPONSE RAPIDE</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{endingsStatusSentence}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "Fin sans nom"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {statusLabel[e.status] ?? e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">PERSONNAGE ASSOCIÉ</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {e.characterId}
                      </Link>
                    ) : (
                      (e.characterId ?? "Sans association")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">DÉCLENCHEUR</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Les walkthroughs de la communauté rapportent qu'elle est déclenchée en choisissant « Do nothing » (ne rien faire) lors de la confrontation initiale du Day 1."
                      : "Sans vérification indépendante."}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">PREUVE</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Devlog officiel (antérieur au Day 2) + deux walkthroughs indépendants du Day 1. Jour de contenu : Day 1."
                      : "Listé par la développeuse dans la section officielle « What is planned? » de la page itch.io. Pas encore implémenté dans le build actuel."}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/fr/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  ARCHIVE COMPLÈTE DES FINS  →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          Notre{" "}
          <Link href="/endings" className="text-circus-red hover:underline">registre des fins</Link>{" "}
          suit {ENDING_REGISTRY.length} fins. Les fins prévues n'ont ni données de déclencheur
          ni données de route parce qu'elles n'existent pas encore — nous ne les inventerons pas.
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            COMMENT LES FINS S'ASSEMBLENT
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            Fin → Personnage → Route → Preuve
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "FIN", desc: "Quelles fins existent et leur statut", href: "/fr/guides/endings", current: true },
              { step: "PERSONNAGE", desc: "Qui est lié à chaque fin", href: "/fr/characters" },
              { step: "ROUTE", desc: "Comment les atteindre au Day 1 et au Day 2", href: "/fr/walkthroughs" },
              { step: "PREUVE", desc: "Quelle source soutient chaque affirmation", href: "/fr/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-10">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/guides" className="text-circus-red hover:opacity-80">
              ← RETOUR AUX GUIDES (FR)
            </Link>
            <Link href="/guides/endings" className="text-faint-paper hover:text-paper">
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
