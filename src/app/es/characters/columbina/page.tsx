import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ES_FOOTER_NOTE } from "@/i18n/es";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--columbina)";

export const metadata: Metadata = {
  title: "Columbina — Personaje fallecida del lore (no jugable) | Español",
  description:
    "Columbina está FALLECIDA en The Freak Circus: la mató Harlequin. NO tiene ruta jugable ni finales. Esta página cubre su papel en la historia y corrige desinformación anterior.",
  keywords: [
    "Columbina The Freak Circus",
    "Columbina fallecida",
    "Columbina no jugable",
    "Columbina lore",
  ],
  openGraph: {
    title: "Columbina — Personaje fallecida y análisis del lore",
    description:
      "Columbina está fallecida (asesinada por Harlequin). Teorías de la comunidad y análisis del lore.",
    type: "article",
    url: "https://freak-circus.com/es/characters/columbina",
  },
  alternates: { canonical: "https://freak-circus.com/es/characters/columbina" },
};

const stats = [
  { label: "ROL", value: "Bailarina (lore)" },
  { label: "ESTADO", value: "Fallecida" },
  { label: "RUTA", value: "Ninguna" },
  { label: "FINALES", value: "0" },
];

const legend = [
  "Columbina era la pareja anterior de Pierrot",
  "Harlequin envenenó y devoró a Columbina",
  "Sus últimas palabras fueron «save me», que Harlequin malinterpretó como permiso para consumirla",
  "El MC se parece a Columbina; por eso Pierrot traslada su obsesión al MC",
  "Esta historia de fondo se menciona en el contenido del Día 2",
];

const corrections = [
  "«Ruta de alineación de tres bucles» — Columbina no tiene ruta jugable",
  "«Final «La verdad de Columbina»» — No existe ese final",
  "«La cuarta puerta aparece tras tres bucles» — Mecánica inventada",
  "«Consciencia entre rutas» — No es una función verificada del juego",
  "Estado mostrado como «ACTIVE» con ruta «AVAILABLE» — Columbina está fallecida",
];

const faqData = [
  {
    question: "¿Quién es Columbina en The Freak Circus?",
    answer:
      "Columbina es un personaje FALLECIDO de The Freak Circus. Era la pareja anterior de Pierrot y la mató (envenenó y devoró) Harlequin. NO es un personaje jugable: solo aparece en la historia de fondo y en recuerdos.",
  },
  {
    question: "¿Es Columbina un personaje jugable?",
    answer:
      "No. Columbina está fallecida. Harlequin la mató antes de los eventos del juego. Solo aparece en la historia de fondo, en recuerdos y en la «leyenda de Columbina» mencionada en el Día 2.",
  },
  {
    question: "¿Qué pasó con Columbina?",
    answer:
      "Según el AMA de la desarrolladora y varias fuentes: Harlequin envenenó y devoró a Columbina. Sus últimas palabras fueron «save me», que Harlequin malinterpretó como permiso para consumirla.",
  },
  {
    question: "¿Por qué le importa el MC a Pierrot?",
    answer: "Porque el MC se parece a Columbina. Pierrot trasladó su obsesión de Columbina al MC.",
  },
];

export default function EsColumbina() {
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
              EXPEDIENTE 04
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              COLUMBINA
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">LA BAILARINA</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-corrupted border border-status-corrupted/30 bg-status-corrupted/8">
                ESTADO: FALLECIDA
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                RUTA: NINGUNA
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
              ANÁLISIS DEL SUJETO
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              ¿Quién es Columbina?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ⚠️ PERSONAJE FALLECIDO — NO JUGABLE
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Columbina</strong> es un personaje fallecido de The
                Freak Circus. Era la pareja anterior de Pierrot y la mató (envenenó y devoró)
                Harlequin. NO tiene ruta jugable, NO aparece como personaje interactivo y NO tiene
                finales asociados. Solo existe en la historia de fondo y en la «leyenda de
                Columbina» mencionada en el Día 2.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Anteriormente, este sitio presentó por error a Columbina como un personaje jugable con
              una «ruta de tres bucles» y finales. Esto ha sido corregido. Columbina es un
              personaje exclusivo del lore que aporta contexto a la historia de fondo de Pierrot y
              a la rivalidad con Harlequin.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/columbina-hero-new.png"
                alt="Retrato de Columbina"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">
                  RETRATO DEL SUJETO (solo lore)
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
            QUÉ PASÓ CON COLUMBINA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            La leyenda de Columbina
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Según fuentes de la comunidad y gameplays de YouTube:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {legend.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Fuentes: gameplays de YouTube, reportes de la comunidad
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
            AVISO DE CORRECCIÓN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Errores anteriores de este sitio
          </h2>
          <div className="archive-card border border-red-500/30">
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Esta página contenía anteriormente contenido inventado, incluyendo:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {corrections.map((item) => (
                <li key={item}>❌ {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Estos errores han sido corregidos. Columbina es un personaje fallecido, exclusivo del
              lore, sin ruta jugable ni finales.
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
            PREGUNTAS FRECUENTES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Preguntas y respuestas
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
            {ES_FOOTER_NOTE} Revisado el 23 de septiembre de 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/es/characters" className="text-circus-red hover:opacity-80">
              ← VOLVER (ES)
            </Link>
            <Link href="/characters/columbina" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="es" />
      <Footer />
    </main>
  );
}
