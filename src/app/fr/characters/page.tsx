import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  CHARACTERS_COUNT,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  CHARACTER_PROFILES,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Personnages de The Freak Circus — Pierrot, Arlequin, le Docteur et plus | Français",
  description:
    "Les 5 personnages principaux de The Freak Circus : Pierrot, Arlequin, le Docteur, le Bouffon et le Preneur de billets, plus Colombine. Ce qui est confirmé par les sources officielles, séparé des théories de la communauté.",
  keywords: [
    "The Freak Circus personnages",
    "Pierrot The Freak Circus",
    "Arlequin The Freak Circus",
    "le Docteur The Freak Circus",
    "le Bouffon The Freak Circus",
    "Preneur de billets",
    "tailles personnages Freak Circus",
    "anniversaires personnages Freak Circus",
    "noms personnages Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/fr/characters" },
};

// Localized display names (official EN names come from site-facts)
const FR_CHARACTER_NAMES: Record<string, string> = {
  Pierrot: "Pierrot",
  Harlequin: "Arlequin",
  "The Doctor": "le Docteur",
  Jester: "le Bouffon",
  "Ticket Taker": "le Preneur de billets",
};
const FR_MAIN_CHARACTERS = MAIN_CHARACTERS.map((n) => FR_CHARACTER_NAMES[n]);

// Localized fact-table labels — values come from the site-facts registry;
// anything without an official basis renders as "Non officiellement communiqué".
const FR_NOT_DISCLOSED = "Non officiellement communiqué";

const FR_FACT_ROLES: Record<string, string> = {
  "The Clown": "Le Clown",
  "The Rival": "Le Rival",
  "The Trickster": "le Bouffon",
  "The Circus Physician": "le Docteur",
  "The Gatekeeper": "le Preneur de billets",
  "Deceased Performer": "Artiste décédée",
};

const FR_FACT_VALUES: Record<string, string> = {
  Golden: "Dorés",
  "Poisonous Green": "Vert venimeux",
  Male: "Homme",
  "Silent Yandere": "Yandere silencieux",
  "Seductive Rival": "Rival séducteur",
};

function FactCell({ value }: { value?: string }) {
  if (value) {
    return (
      <span className="text-paper">
        {FR_FACT_VALUES[value] ?? value}{" "}
        <span className="text-green-500" title="Confirmé par une source officielle ou multi-sources">✓</span>
      </span>
    );
  }
  return <span className="text-faint-paper/60">{FR_NOT_DISCLOSED}</span>;
}

const FACT_COLUMNS: { key: "height" | "eyes" | "gender" | "archetype" | "birthday"; label: string }[] = [
  { key: "height", label: "Taille" },
  { key: "eyes", label: "Yeux" },
  { key: "gender", label: "Genre" },
  { key: "archetype", label: "Archétype" },
  { key: "birthday", label: "Anniversaire" },
];

const characters = [
  {
    name: "Pierrot",
    archetype: "Yandere silencieux",
    status: "✓ Confirmé",
    desc: "Silencieux, observateur et profondément possessif. Il ne dit que rarement plus que nécessaire, mais sa présence est impossible à ignorer. Taille : 198 cm. Yeux dorés.",
    enHref: "/fr/characters/pierrot",
  },
  {
    name: "Arlequin",
    archetype: "Rival séducteur",
    status: "✓ Confirmé",
    desc: "Un rival charismatique qui transforme chaque échange en un test dangereux. Yeux vert venimeux. Lié à la fin « Missing » du Day 1.",
    enHref: "/fr/characters/harlequin",
  },
  {
    name: "le Docteur",
    archetype: "Médecin du cirque",
    status: "✓ Confirmé",
    desc: "Apparaît dans la scène de la fin « Missing » (Day 1) et dans des routes de la tente médicale au Day 2. Son rôle complet est encore en développement.",
    enHref: "/fr/characters/doctor",
  },
  {
    name: "le Bouffon",
    archetype: "Plaisantin",
    status: "✓ Confirmé",
    desc: "L'un des cinq personnages principaux. Apparaît aux côtés du Docteur et du Preneur de billets dans la scène de « Missing ». Les détails de sa route : pas encore confirmés.",
    enHref: "/fr/characters/jester",
  },
  {
    name: "le Preneur de billets",
    archetype: "Guichetier",
    status: "✓ Confirmé",
    desc: "Le cinquième personnage principal. Sa route exclusive est l'une des moins documentées par la communauté — une grande partie de ce qui circule est de la spéculation.",
    enHref: "/fr/characters/ticket-taker",
  },
];

const relationships = [
  {
    pair: "Pierrot ↔ Arlequin",
    tag: "✓ Confirmé",
    desc: "La rivalité centrale du jeu. La légende de Colombine révélée au Day 2 explique pourquoi ils sont rivaux — Arlequin a tué Colombine, et c'est ce conflit qui fait avancer l'histoire.",
  },
  {
    pair: "Pierrot ↔ Colombine",
    tag: "✓ Confirmé",
    desc: "La mort de Colombine affecte profondément Pierrot. La nature de leur relation avant sa mort n'est pas encore totalement vérifiée.",
  },
  {
    pair: "Arlequin ↔ Colombine",
    tag: "✓ Confirmé",
    desc: "Arlequin a tué Colombine. C'est l'élément d'intrigue confirmé le plus significatif du jeu.",
  },
  {
    pair: "le Docteur ↔ le Preneur de billets",
    tag: "△ Non confirmé",
    desc: "Tous deux apparaissent dans les routes de la tente du Day 2. S'il existe un lien plus profond entre eux, c'est une spéculation de la communauté, sans vérification.",
  },
  {
    pair: "le Bouffon ↔ Tous les personnages",
    tag: "△ Non confirmé",
    desc: "Le Bouffon apparaît dans les routes de la tente du Day 2 aux côtés d'autres personnages. Ses relations spécifiques restent peu documentées.",
  },
];

const communityInterest = [
  { char: "Pierrot", interest: "Le plus discuté — central dans la légende de Colombine et dans la rivalité Pierrot–Arlequin." },
  { char: "Arlequin", interest: "Deuxième plus discuté — détenteur de la mauvaise fin confirmée « Missing »." },
  { char: "Colombine", interest: "Intérêt élevé malgré son décès — sa légende porte l'histoire." },
  { char: "le Docteur", interest: "Intérêt modéré — les scènes d'horreur du Day 2 suscitent des discussions." },
  { char: "le Bouffon", interest: "Intérêt croissant — rôle de narrateur au Day 2, moins documenté que les autres." },
  { char: "le Preneur de billets", interest: "Intérêt modéré — premier personnage rencontré ; la signification du billet rose est débattue." },
];

const routes = [
  {
    name: "Pierrot",
    status: "Route confirmée",
    desc: "Le clown mélancolique. Présenté au Day 1, son histoire s'approfondit au Day 2 via les routes de la tente et la légende de Colombine.",
    href: "/fr/characters/pierrot",
  },
  {
    name: "Arlequin",
    status: "Route confirmée",
    desc: "Le rival séducteur. Possède la mauvaise fin confirmée « Missing » et des ramifications de dialogue agressives et comiques.",
    href: "/fr/characters/harlequin",
  },
  {
    name: "le Docteur",
    status: "Personnage du Day 2",
    desc: "Le médecin du cirque, présenté au Day 2. Apparaît dans les scènes d'horreur de la tente aux côtés du Preneur de billets.",
    href: "/fr/characters/doctor",
  },
  {
    name: "le Bouffon",
    status: "Personnage du Day 2",
    desc: "Personnage narrateur présenté au Day 2. Fait partie du contenu des routes de la tente.",
    href: "/fr/characters/jester",
  },
];

const endingsByChar = [
  {
    name: "Pierrot",
    tag: "◐ Rapport communautaire",
    desc: `Le développeur a planifié ${ENDINGS_PLANNED} fins, mais aucune n'est implémentée dans la version actuelle. Les conditions spécifiques sont inconnues.`,
  },
  {
    name: "Arlequin",
    tag: "✓ Confirmé",
    desc: "La mauvaise fin « Missing » est confirmée. « Harlequin's ending » est listée comme fin planifiée, sans détails.",
  },
  {
    name: "le Docteur",
    tag: "△ Non confirmé",
    desc: "Aucune fin confirmée connue. Les détails sont inconnus.",
  },
  {
    name: "le Bouffon",
    tag: "△ Non confirmé",
    desc: "Aucune fin confirmée. Le Day 3 pourrait ajouter du contenu spécifique au Bouffon.",
  },
];

const theories = [
  {
    char: "Pierrot",
    theory: "Certains joueurs rapportent des changements de dialogue après plusieurs parties, suggérant une « conscience des rejoueurs » — mais aucune mécanique cachée n'a été vérifiée.",
  },
  {
    char: "Arlequin",
    theory: "Des membres de la communauté décrivent un système de choix « agressif vs comique ». Si cela mène à des fins différentes, ce n'est pas vérifié.",
  },
  {
    char: "le Docteur",
    theory: "Certains spéculent que le Docteur a une conscience méta du jeu. Cela repose sur son rôle d'observateur au Day 2, mais aucun dialogue spécifique n'a été vérifié.",
  },
  {
    char: "Colombine",
    theory: "Sa mort est confirmée. Que son histoire ait des couches supplémentaires (par exemple, qu'elle observe de l'au-delà) relève d'une spéculation non vérifiée.",
  },
];

const searchedQuestions = [
  {
    q: "Combien de personnages compte The Freak Circus ?",
    a: `${CHARACTERS_COUNT} personnages principaux : ${FR_MAIN_CHARACTERS.join(", ")}. Colombine est un personnage décédé mentionné dans le lore.`,
  },
  {
    q: "Pierrot est-il méchant ?",
    a: "Pierrot est décrit comme un personnage yandere — obsessionnel et possessif. S'il est « méchant » dépend de l'interprétation. Son comportement est motivé par la légende de Colombine.",
  },
  {
    q: "Arlequin est-il un homme ou une femme ?",
    a: "Arlequin est un homme. Confirmé par la VNDB.",
  },
  {
    q: "Que s'est-il passé avec Colombine ?",
    a: "Colombine a été tuée par Arlequin. Confirmé par plusieurs sources, c'est l'événement central qui alimente la rivalité Pierrot–Arlequin.",
  },
  {
    q: "Le Docteur a-t-il une route ?",
    a: "Le Docteur apparaît dans les routes de la tente du Day 2. S'il a une route jouable dédiée avec des fins spécifiques, ce n'est pas vérifié.",
  },
  {
    q: "Y aura-t-il plus de personnages au Day 3 ?",
    a: "Le Day 3 est planifié mais non sorti. S'il ajoutera de nouveaux personnages est inconnu.",
  },
];

const faqs = [
  {
    q: "Qui sont les personnages principaux ?",
    a: "Pierrot et Arlequin sont les deux personnages principaux présentés au Day 1. Le Docteur, le Bouffon et le Preneur de billets ont été ajoutés dans la mise à jour du Day 2. Colombine est un personnage décédé (non jouable).",
  },
  {
    q: "Colombine est-elle jouable ?",
    a: "Non. Colombine est un personnage décédé, tué par Arlequin. Son histoire est racontée via la légende de Colombine au Day 2.",
  },
  {
    q: "Combien de fins chaque personnage a-t-il ?",
    a: `Seule la fin « Missing » (associée à Arlequin) a été confirmée par son nom. Le jeu compte ${ENDINGS_CONFIRMED} fin confirmée dans la version actuelle, et le développeur a listé ${ENDINGS_PLANNED} fins planifiées qui ne sont pas encore implémentées. Quel personnage est associé à chaque fin planifiée n'est pas vérifié.`,
  },
  {
    q: "Par quel personnage commencer ?",
    a: "Pierrot et Arlequin sont disponibles depuis le Day 1. La communauté n'a pas de consensus sur lequel choisir — les deux routes sont conçues comme des points d'entrée.",
  },
  {
    q: "Le Day 3 ajoutera-t-il de nouveaux personnages ?",
    a: "Le Day 3 est planifié mais non sorti. S'il ajoutera de nouveaux personnages ou développera les existants est inconnu.",
  },
];

const recommendations = [
  {
    from: "Pierrot",
    text: "Si vous aimez Pierrot, lisez :",
    links: [
      { name: "Guide d'Arlequin", href: "/fr/characters/harlequin" },
      { name: "Guide du Docteur", href: "/fr/characters/doctor" },
    ],
  },
  {
    from: "Arlequin",
    text: "Si vous aimez Arlequin, lisez :",
    links: [
      { name: "Guide de Pierrot", href: "/fr/characters/pierrot" },
      { name: "Guide du Docteur", href: "/fr/characters/doctor" },
    ],
  },
  {
    from: "le Docteur",
    text: "Si vous aimez le Docteur, lisez :",
    links: [
      { name: "Guide de Pierrot", href: "/fr/characters/pierrot" },
      { name: "Guide d'Arlequin", href: "/fr/characters/harlequin" },
    ],
  },
];

export default function FrCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5 PERSONNAGES PRINCIPAUX + COLOMBINE
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">PERSONNAGES</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Le jeu compte cinq personnages principaux. Chacun dispose déjà d&apos;un guide complet en français (avec
            matrice de preuves) —{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              ou consultez l&apos;archive complète en anglais
            </Link>.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((c) => (
            <div key={c.name} className="border border-dark-border p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-archive text-xl">{c.name}</h2>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 shrink-0">
                  {c.archetype}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.desc}</p>
              <p className="text-faint-paper text-xs mt-4">{c.status}</p>
              <Link
                href={c.enHref}
                className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
              >
                GUIDE COMPLET →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">Colombine</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                Décédée
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              Personnage clé du passé du cirque. Confirmé : assassinée par Arlequin avant les événements du jeu.
              Ce n&apos;est pas un personnage principal jouable — elle fait partie de l&apos;histoire.
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ Confirmé</p>
            <Link
              href="/fr/characters/columbina"
              className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
            >
              GUIDE COMPLET →
            </Link>
          </div>
        </div>

        {/* ═══ FAITS VÉRIFIÉS VS NON COMMUNIQUÉS ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            FAITS DES PERSONNAGES — VÉRIFIÉS VS NON COMMUNIQUÉS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Tailles, yeux &amp; anniversaires — ce qui est réellement confirmé</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-3xl">
            Les wikis de fans font circuler des anniversaires, âges et mensurations inventés pour ces personnages.
            Ce tableau ne liste que ce qui repose sur une source officielle ou multi-sources — tout le reste est
            indiqué comme <em>non officiellement communiqué</em>, jamais rempli avec des suppositions. Les faits
            proviennent du <Link href="/fr/contribute" className="text-circus-red hover:opacity-80">registre de faits</Link> du site.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-dark-border">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="p-3 text-left font-label text-xs text-faint-paper uppercase">Personnage</th>
                  {FACT_COLUMNS.map((c) => (
                    <th key={c.label} className="p-3 text-left font-label text-xs text-faint-paper uppercase">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHARACTER_PROFILES.map((ch) => (
                  <tr key={ch.id} className="border-b border-dark-border/50">
                    <td className="p-3">
                      <Link href={`/fr/characters/${ch.id}`} className="text-paper font-bold hover:text-circus-red transition-colors">
                        {FR_CHARACTER_NAMES[ch.name] ?? ch.name}
                      </Link>
                      <span className="block text-faint-paper/60 text-xs">{FR_FACT_ROLES[ch.role] ?? ch.role}</span>
                    </td>
                    {FACT_COLUMNS.map((c) => (
                      <td key={c.label} className="p-3 text-xs">
                        {c.key === "birthday" ? (
                          <span className="text-faint-paper/60">{FR_NOT_DISCLOSED}</span>
                        ) : (
                          <FactCell value={ch[c.key] as string | undefined} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-faint-paper/60 text-xs mt-4">
            Aucun anniversaire de personnage n&apos;a été officiellement communiqué par la développeuse. Si vous trouvez
            une source officielle, soumettez-la via la <Link href="/fr/contribute" className="text-circus-red hover:opacity-80">page de contribution</Link>.
          </p>
        </section>

        {/* ═══ RELATIONS ENTRE LES PERSONNAGES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            D&apos;APRÈS DES SOURCES VÉRIFIÉES
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">RELATIONS ENTRE LES PERSONNAGES</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((r) => (
              <div key={r.pair} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-archive text-sm">{r.pair}</h3>
                  <span
                    className={`font-label text-[0.55rem] tracking-widest ${
                      r.tag.includes("Confirmé") ? "text-circus-red" : "text-faint-paper"
                    }`}
                  >
                    {r.tag}
                  </span>
                </div>
                <p className="text-faint-paper text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ INTÉRÊT DE LA COMMUNAUTÉ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            SELON LES DISCUSSIONS DE LA COMMUNAUTÉ ET LES VUES YOUTUBE
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">INTÉRÊT DE LA COMMUNAUTÉ</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {communityInterest.map((item) => (
              <div key={item.char} className="border border-dark-border p-4 flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 mt-0.5">
                  {item.char}
                </span>
                <span className="text-faint-paper text-xs leading-relaxed">{item.interest}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ROUTES DES PERSONNAGES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ROUTES CONFIRMÉES ET PERSONNAGES DU DAY 2
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">ROUTES DES PERSONNAGES</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {routes.map((r) => (
              <div key={r.name} className="border border-dark-border p-6 flex flex-col">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 mb-3 self-start">
                  {r.status}
                </span>
                <h3 className="font-archive text-xl mb-2">{r.name}</h3>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{r.desc}</p>
                <Link href={r.href} className="font-label text-[0.6rem] tracking-widest text-circus-red mt-4 hover:opacity-80">
                  VOIR LE PERSONNAGE →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ FINS DES PERSONNAGES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            CE QUE NOUS SAVONS DES FINS ASSOCIÉES À CHAQUE PERSONNAGE
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">FINS DES PERSONNAGES</h2>
          <div className="border border-dark-border p-6 space-y-4">
            {endingsByChar.map((e) => (
              <div key={e.name} className="flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 w-24 mt-0.5">
                  {e.name}
                </span>
                <span className="text-faint-paper text-sm leading-relaxed">{e.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ THÉORIES DE LA COMMUNAUTÉ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            AUCUNE CONFIRMÉE PAR LE DÉVELOPPEUR
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">THÉORIES DE LA COMMUNAUTÉ</h2>
          <div className="space-y-4">
            {theories.map((t) => (
              <div key={t.char} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-label text-[0.6rem] tracking-widest text-circus-red">{t.char}</span>
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper">🧠 Théorie</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.theory}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ EXPLORER D'AUTRES PERSONNAGES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            DES LIENS QUE VOUS N&apos;AVEZ PEUT-ÊTRE PAS VUS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">EXPLORER D&apos;AUTRES PERSONNAGES</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.from} className="border border-dark-border p-6">
                <p className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
                  SI VOUS AIMEZ {rec.from.toUpperCase()}, LISEZ :
                </p>
                <div className="flex flex-wrap gap-3">
                  {rec.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ QUESTIONS LES PLUS RECHERCHÉES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            RÉPONSES DIRECTES
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">QUESTIONS LES PLUS RECHERCHÉES</h2>
          <div className="space-y-4">
            {searchedQuestions.map((item) => (
              <div key={item.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{item.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ FAQ PERSONNAGES ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            QUESTIONS FRÉQUENTES
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">FAQ PERSONNAGES</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{faq.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ARCHIVE LORE ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            CHRONOLOGIE, SYMBOLES ET SENS CACHÉS
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">ARCHIVE LORE</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/fr/lore"
              className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
            >
              ARCHIVE LORE →
            </Link>
            <Link
              href="/fr/lore/mirror-hall"
              className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
            >
              LE HALL DES MIROIRS →
            </Link>
          </div>
        </section>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L&apos;ACCUEIL FR
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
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
