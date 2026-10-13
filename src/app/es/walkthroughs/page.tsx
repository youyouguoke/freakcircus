import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import {
  CURRENT_VERSION,
  RELEASED_DAYS_LABEL,
  PLAYTIME_VALUE,
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "Centro de walkthroughs de The Freak Circus — Guías por día, rutas y finales | Español",
  description:
    "Guías de The Freak Circus por Neko Bueno en español: walkthroughs del Día 1 y del Día 2, información de rutas de personajes, detalles confirmados del final \"Missing\" y consejos de la comunidad.",
  keywords: [
    "The Freak Circus walkthrough",
    "The Freak Circus guía",
    "guía del Día 1",
    "guía del Día 2",
    "guía de rutas",
    "guía de finales",
  ],
  alternates: {
    canonical: "https://freak-circus.com/es/walkthroughs",
  },
  openGraph: {
    title:
      "Centro de walkthroughs de The Freak Circus — Guías por día, rutas y finales",
    description:
      "Guías de The Freak Circus — walkthroughs del Día 1 y del Día 2, información de rutas de personajes y detalles confirmados de los finales.",
    type: "website",
    url: "https://freak-circus.com/es/walkthroughs",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Centro de walkthroughs de The Freak Circus — Guías por día, rutas y finales",
    description:
      "Guías de The Freak Circus — walkthroughs del Día 1 y del Día 2, información de rutas de personajes y detalles confirmados de los finales.",
  },
};

export default function EsWalkthroughsPage() {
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
              Centro de Walkthroughs
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Centro de Walkthroughs de The Freak Circus
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            Guías de la comunidad para The Freak Circus — una novela visual de
            terror psicológico 18+ de Neko Bueno. Versión actual{" "}
            {CURRENT_VERSION} — {RELEASED_DAYS_LABEL} disponibles. Día 3
            planeado.
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Versión
              </span>
              <span className="font-display text-primary">{CURRENT_VERSION}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Días publicados
              </span>
              <span className="font-display text-primary">{RELEASED_DAYS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Duración estimada
              </span>
              <span className="font-display text-primary">
                {PLAYTIME_VALUE} (reportado por la comunidad)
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
              title: "Guías por día",
              desc: "Guías de la comunidad para el Día 1 y el Día 2 (publicados)",
              href: "#day-guides",
              icon: "calendar_today",
            },
            {
              title: "Guías de rutas",
              desc: "Rutas de Pierrot y Harlequin — la ruta del Doctor está en desarrollo",
              href: "#route-guides",
              icon: "route",
            },
            {
              title: "Información de finales",
              desc: "El final confirmado \"Missing\" y lo que sabemos de los finales planeados",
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
              Guías por día
            </h2>
            <span className="text-primary">★★★★★</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                day: "DAY 1",
                title: "La calle y el primer encuentro",
                image: "/ticket-taker-cafe.png",
                chars: ["Ticket Taker", "Doctor", "Pierrot"],
                events: ["Escena en la cafetería", "Boleto rosa", "Primer encuentro con Pierrot y Harlequin", "Presentación de Ticket Taker"],
                href: "/es/walkthroughs/day-1",
                cta: "Empezar guía (EN) →",
                verified: true,
              },
              {
                day: "DAY 2",
                title: "Carpas y rutas",
                image: "/ticket-taker-mirror-scene.png",
                chars: ["Pierrot", "Harlequin", "Jester", "Doctor", "Ticket Taker"],
                events: ["Rutas de las carpas", "La leyenda de Columbina", "La escena del espejo", "Historias de Jester / Doctor / Ticket Taker"],
                href: "/es/walkthroughs/day-2",
                cta: "Continuar (EN) →",
                verified: true,
              },
              {
                day: "DAY 3",
                title: "Planeado — aún no publicado",
                image: "/ticket-taker-entrance.png",
                chars: ["Por definir"],
                events: ["Mayores riesgos", "Bloqueos de ruta", "Desenlaces de los finales"],
                href: "/es/day-3",
                cta: "Disponible tras el lanzamiento",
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
                        No publicado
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
                        Personajes
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.chars.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Eventos clave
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
              Guías de rutas
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            The Freak Circus tiene rutas basadas en personajes que se ramifican
            según tus decisiones. Pierrot y Harlequin son las dos rutas
            principales. El Doctor y Jester aparecen en el contenido del Día 2.
            Las mecánicas de ruta concretas que se indican abajo provienen de
            reportes de la comunidad y pueden no ser totalmente precisas.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Ruta de Pierrot",
                desc: "El payaso melancólico. El Día 1 introduce su vulnerabilidad; el Día 2 profundiza en la relación. Los reportes de la comunidad sugieren múltiples caminos de final.",
                href: "/walkthroughs/pierrot-main-route",
                verified: true,
              },
              {
                name: "Ruta de Harlequin",
                desc: "El rival seductor. Incluye ramas de diálogo agresivas y cómicas. El final malo \"Missing\" está asociado a esta ruta.",
                href: "/walkthroughs/harlequin-true-route",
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
                  Guía de la comunidad disponible (EN)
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
              Información de finales
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/es/endings"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                &quot;Missing&quot; — Final malo confirmado
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                El único final confirmado por nombre. Asociado a la ruta de
                Harlequin. Es el final que la mayoría de los jugadores
                encuentra en su primera partida.
              </p>
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                ✓ Confirmado
              </span>
            </Link>
            <Link
              href="/es/walkthroughs/all-endings-guide"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                Guía de todos los finales (EN)
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                {ENDINGS_BAD} confirmado · {ENDINGS_PLANNED} planeados (aún no
                en el juego) — Lo que sabemos sobre cada final y cómo
                encontrarlo.
              </p>
              <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                Ver guía (EN)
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
              Consejos de la comunidad
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Guarda a menudo",
                desc: "Guarda antes de las decisiones de diálogo importantes. Algunas ramas te bloquean fuera de otros caminos.",
              },
              {
                title: "Habla con todos",
                desc: "El Día 2 introduce a Jester, al Doctor y a Ticket Taker — habla con todos ellos para ver su contenido.",
              },
              {
                title: "Varias partidas",
                desc: `El build actual tiene ${ENDINGS_CONFIRMED} final confirmado ("Missing"). La desarrolladora ha listado ${ENDINGS_PLANNED} finales planeados en itch.io, pero ninguno está implementado aún. Es posible que quieras jugar varias veces para explorar rutas diferentes.`,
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
            Guías relacionadas
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "Personajes", href: "/es/characters" },
              { label: "Finales", href: "/es/endings" },
              { label: "Teorías", href: "/es/theories" },
              { label: "Archivo de lore", href: "/es/lore" },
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

      {/* Barra de pie */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ES_FOOTER_NOTE} Revisado el 9 de octubre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/" className="text-circus-red hover:opacity-80">
              ← VOLVER AL INICIO EN ESPAÑOL /ES/
            </Link>
            <Link href="/walkthroughs" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
