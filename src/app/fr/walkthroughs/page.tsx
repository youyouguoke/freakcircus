import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { FR_FOOTER_NOTE } from "@/i18n/fr";
import {
  CURRENT_VERSION,
  RELEASED_DAYS_LABEL,
  PLAYTIME_VALUE,
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "Hub des guides de The Freak Circus — Solutions par jour, routes et fins | Français",
  description:
    "Guides de The Freak Circus par Neko Bueno en français : solutions du Day 1 et du Day 2, informations sur les routes des personnages, détails confirmés de la fin « Missing » et astuces de la communauté.",
  keywords: [
    "The Freak Circus walkthrough",
    "The Freak Circus guide",
    "guide Day 1",
    "guide Day 2",
    "guide des routes",
    "guide des fins",
  ],
  alternates: {
    canonical: "https://freak-circus.com/fr/walkthroughs",
  },
  openGraph: {
    title:
      "Hub des guides de The Freak Circus — Solutions par jour, routes et fins",
    description:
      "Guides de The Freak Circus — solutions du Day 1 et du Day 2, informations sur les routes des personnages et détails confirmés des fins.",
    type: "website",
    url: "https://freak-circus.com/fr/walkthroughs",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Hub des guides de The Freak Circus — Solutions par jour, routes et fins",
    description:
      "Guides de The Freak Circus — solutions du Day 1 et du Day 2, informations sur les routes des personnages et détails confirmés des fins.",
  },
};

export default function FrWalkthroughsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero-walkthroughs.webp" alt="" className="w-full h-full object-cover opacity-40" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-surface/30 to-surface" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-6">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
              Hub des guides
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Hub des guides de The Freak Circus
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            Guides de la communauté pour The Freak Circus — une visual novel
            d&apos;horreur psychologique 18+ de Neko Bueno. Version actuelle{" "}
            {CURRENT_VERSION} — {RELEASED_DAYS_LABEL} disponibles. Day 3
            prévu.
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Version
              </span>
              <span className="font-display text-primary">{CURRENT_VERSION}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Jours publiés
              </span>
              <span className="font-display text-primary">{RELEASED_DAYS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Durée estimée
              </span>
              <span className="font-display text-primary">
                {PLAYTIME_VALUE} (rapporté par la communauté)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Unverified Content Banner */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="medium" />
      </div>

      {/* Quick Navigation */}
      <section className="py-12 px-4 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Guides par jour",
              desc: "Guides de la communauté pour le Day 1 et le Day 2 (publiés)",
              href: "#day-guides",
              icon: "calendar_today",
            },
            {
              title: "Guides de routes",
              desc: "Routes de Pierrot et Arlequin — la route du Docteur est en développement",
              href: "#route-guides",
              icon: "route",
            },
            {
              title: "Infos sur les fins",
              desc: "La fin confirmée « Missing » et ce que l'on sait des fins prévues",
              href: "#ending-guides",
              icon: "flag",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass-card p-8 hover:border-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </span>
              <h3 className="font-display text-xl text-on-surface mb-2">
                {card.title}
              </h3>
              <p className="text-on-surface/60 text-sm">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Day Guides — Only Day 1 & 2 */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="day-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Guides par jour
            </h2>
            <span className="text-primary">★★★★★</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                day: "DAY 1",
                title: "La rue et la première rencontre",
                image: "/ticket-taker-cafe.png",
                chars: ["le Preneur de billets", "le Docteur", "Pierrot"],
                events: ["Scène au café", "Billet rose", "Première rencontre avec Pierrot et Arlequin", "Présentation du Preneur de billets"],
                href: "/fr/walkthroughs/day-1",
                cta: "Commencer le guide →",
                verified: true,
              },
              {
                day: "DAY 2",
                title: "Stands et routes",
                image: "/ticket-taker-mirror-scene.png",
                chars: ["Pierrot", "Arlequin", "le Bouffon", "le Docteur", "le Preneur de billets"],
                events: ["Routes des stands", "La légende de Colombine", "La scène du miroir", "Histoires du Bouffon / du Docteur / du Preneur de billets"],
                href: "/fr/walkthroughs/day-2",
                cta: "Continuer →",
                verified: true,
              },
              {
                day: "DAY 3",
                title: "Prévu — pas encore publié",
                image: "/ticket-taker-entrance.png",
                chars: ["À définir"],
                events: ["Enjeux plus élevés", "Verrous de route", "Dénouements des fins"],
                href: "/fr/day-3",
                cta: "Disponible après la sortie",
                verified: false,
              },
            ].map((d) => (
              <Link
                key={d.day}
                href={d.href}
                className={`glass-card overflow-hidden hover:border-primary transition-colors group ${!d.verified ? 'opacity-60' : ''}`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.day} — ${d.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-surface/90 px-3 py-1">
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                      {d.day}
                    </span>
                  </div>
                  {!d.verified && (
                    <div className="absolute top-3 right-3 bg-red-900/80 px-2 py-1">
                      <span className="font-mono text-[9px] text-red-300 uppercase">
                        Non publié
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-on-surface mb-2">
                    {d.title}
                  </h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Personnages
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.chars.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Événements clés
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.events.join(", ")}
                      </span>
                    </div>
                  </div>
                  <span className="text-primary font-mono text-xs uppercase hover:underline">
                    {d.cta}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Route Guides — Only confirmed routes */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="route-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Guides de routes
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            The Freak Circus propose des routes basées sur les personnages qui
            se ramifient selon vos choix. Pierrot et Arlequin sont les deux
            routes principales. Le Docteur et le Bouffon apparaissent dans le
            contenu du Day 2. Les mécaniques de route spécifiques indiquées
            ci-dessous proviennent de rapports de la communauté et peuvent ne
            pas être tout à fait exactes.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Route de Pierrot",
                desc: "Le clown mélancolique. Le Day 1 présente sa vulnérabilité ; le Day 2 approfondit la relation. Les rapports de la communauté suggèrent plusieurs chemins de fin.",
                href: "/fr/walkthroughs/pierrot-main-route",
                verified: true,
              },
              {
                name: "Route d'Arlequin",
                desc: "Le rival séducteur. Présente des embranchements de dialogue agressifs et comiques. La fin mauvaise « Missing » est associée à cette route.",
                href: "/fr/walkthroughs/harlequin-true-route",
                verified: true,
              },
            ].map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="glass-card p-6 hover:border-primary transition-colors"
              >
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {route.name}
                </h3>
                <p className="text-on-surface/60 text-sm mb-3">{route.desc}</p>
                <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                  ◐ COMMUNAUTÉ · Guide disponible
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Info */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="ending-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Infos sur les fins
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/fr/endings"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                &quot;Missing&quot; — Fin mauvaise confirmée (EN)
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                La seule fin confirmée par son nom. Associée à la route
                d&apos;Arlequin. C&apos;est la fin que la plupart des joueurs
                rencontrent en première partie.
              </p>
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                ✓ CONFIRMÉ
              </span>
            </Link>
            <Link
              href="/fr/walkthroughs/all-endings-guide"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                Guide de toutes les fins
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                {ENDINGS_BAD} confirmée · {ENDINGS_PLANNED} prévues (pas encore
                dans le jeu) — Ce que l&apos;on sait de chaque fin et comment
                la trouver.
              </p>
              <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                Voir le guide
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Tips — Only verified tips */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-on-surface uppercase tracking-widest">
              Astuces de la communauté
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Sauvegardez souvent",
                desc: "Sauvegardez avant les choix de dialogue importants. Certaines branches vous ferment l'accès à d'autres chemins.",
              },
              {
                title: "Parlez à tout le monde",
                desc: "Le Day 2 présente le Bouffon, le Docteur et le Preneur de billets — parlez à chacun d'eux pour voir leur contenu.",
              },
              {
                title: "Multiples parties",
                desc: `Le build actuel compte ${ENDINGS_CONFIRMED} fin confirmée (« Missing »). La développeuse a listé ${ENDINGS_PLANNED} fins prévues sur itch.io, mais aucune n'est encore implémentée. Vous voudrez peut-être faire plusieurs parties pour explorer différentes routes.`,
              },
            ].map((tip) => (
              <div key={tip.title} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {tip.title}
                </h3>
                <p className="text-on-surface/60 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            Guides liés
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "Personnages", href: "/fr/characters" },
              { label: "Fins", href: "/fr/endings" },
              { label: "Théories", href: "/fr/theories" },
              { label: "Archive lore", href: "/fr/lore" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Archive lore */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            Archive lore
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/fr/lore"
              className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
            >
              Archive lore →
            </Link>
            <Link
              href="/fr/lore/mirror-hall"
              className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
            >
              Le hall des miroirs →
            </Link>
          </div>
        </div>
      </section>

      {/* Barre de pied de page */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {FR_FOOTER_NOTE} Relu le 18 octobre 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/fr/" className="text-circus-red hover:opacity-80">
              ← RETOUR À L'ACCUEIL FR /FR/
            </Link>
            <Link href="/walkthroughs" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring
        title="Continuer l'exploration"
        items={[
          { label: "Personnages", href: "/fr/characters", icon: "🎭", description: "Rencontrez tous les artistes du cirque" },
          { label: "Guides", href: "/fr/walkthroughs", icon: "🎮", description: "Solutions jour par jour pour chaque route" },
          { label: "Fins", href: "/fr/endings", icon: "🎪", description: "Toutes les fins expliquées avec leurs conditions de déblocage" },
          { label: "Archive lore", href: "/fr/lore", icon: "📖", description: "Chronologie, symboles et sens cachés" },
          { label: "Théories", href: "/fr/theories", icon: "🧩", description: "Enquêtes communautaires et théories de fans" },
          { label: "Télécharger", href: "/fr/download", icon: "⬇️", description: "Obtenez la démo officielle sur itch.io" },
          { label: "Contribuer", href: "/fr/contribute", icon: "✏️", description: "Soumettez théories, corrections et découvertes" },
          { label: "Ressources", href: "/fr/resources", icon: "🔗", description: "Graphiques intégrables, posts sociaux et ressources de liens" },
          { label: "Statut du Day 3", href: "/fr/day-3", icon: "📅", description: "Statut officiel, feuille de route et calendrier du Day 3" },
        ]}
      />

      <Footer />
    </main>
  );
}
