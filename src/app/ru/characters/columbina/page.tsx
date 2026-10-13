import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--columbina)";

export const metadata: Metadata = {
  title: "Columbina — Погибшая лор-персонаж (не играбельная) | Freak Circus Hub",
  description:
    "Columbina — ПОГИБШИЙ персонаж The Freak Circus, убитый Harlequin. У неё НЕТ игрового рута и НЕТ концовок. На этой странице — её роль в предыстории и исправление прежней дезинформации.",
  keywords: [
    "Columbina",
    "The Freak Circus Columbina",
    "Columbina погибла",
    "Columbina не играбельная",
    "Columbina лор",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/characters/columbina" },
  openGraph: {
    title: "Columbina — Погибшая персонаж и разбор лора | Freak Circus Hub",
    description:
      "Columbina погибла (убита Harlequin). Теории сообщества и разбор лора.",
    type: "article",
    url: "https://freak-circus.com/ru/characters/columbina",
    siteName: "Freak Circus Hub",
  },
};

const quickStats = [
  { label: "РОЛЬ", value: "Балерина (лор)" },
  { label: "СТАТУС", value: "Погибла" },
  { label: "РУТ", value: "Нет" },
  { label: "КОНЦОВКИ", value: "0" },
];

const legendItems = [
  "Columbina была бывшей партнёршей Pierrot",
  "Harlequin отравил и съел Columbina",
  "Её последние слова были «save me», которые Harlequin истолковал как разрешение съесть её",
  "MC похож на Columbina — поэтому Pierrot переносит свою одержимость на MC",
  "Эта предыстория упоминается в контенте Дня 2",
];

const correctionItems = [
  "«Рут выравнивания на трёх циклах» — у Columbina нет игрового рута",
  "«Концовка «Истина Columbina»» — такой концовки не существует",
  "«Четвёртая дверь появляется после трёх циклов» — выдуманная механика",
  "«Осознание между рутами» — не подтверждённая функция игры",
  "Статус «ACTIVE» и рут «AVAILABLE» — Columbina погибла",
];

const faqData = [
  {
    question: "Кто такая Columbina в The Freak Circus?",
    answer:
      "Columbina — ПОГИБШИЙ персонаж The Freak Circus. Она была бывшей партнёршей Pierrot и была убита (отравлена и съедена) Harlequin. Она НЕ является играбельным персонажем — появляется только в предыстории и воспоминаниях.",
  },
  {
    question: "Является ли Columbina играбельным персонажем?",
    answer:
      "Нет. Columbina погибла. Harlequin убил её до событий игры. Она появляется только в предыстории, воспоминаниях и «легенде о Columbina», упомянутой во Дне 2.",
  },
  {
    question: "Что случилось с Columbina?",
    answer:
      "Согласно AMA разработчиков и нескольким источникам: Harlequin отравил и съел Columbina. Её последние слова были «save me», которые Harlequin истолковал как разрешение съесть её.",
  },
  {
    question: "Почему Pierrot привязан к MC?",
    answer:
      "Потому что MC похож на Columbina. Pierrot перенёс свою одержимость с Columbina на MC.",
  },
];

export default function RuColumbinaPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ 首屏 ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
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
            <div className="opacity-100 translate-y-0 transition-all duration-1000">
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                ДЕЛО 04
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                COLUMBINA
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                БАЛЕРИНА
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-corrupted border border-status-corrupted/30 bg-status-corrupted/8">
                  СТАТУС: ПОГИБЛА
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  РУТ: НЕТ
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl opacity-100 translate-y-0 transition-all duration-1000 delay-300">
              {quickStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {item.label}
                  </div>
                  <div className="text-paper text-sm font-medium">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ Кто такая COLUMBINA ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span
                  className="inline-block w-6 h-px"
                  style={{ background: accent }}
                />
                АНАЛИЗ ОБЪЕКТА
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Кто такая Columbina?
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  ⚠️ ПОГИБШИЙ ПЕРСОНАЖ — НЕ ИГРАБЕЛЕН
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Columbina</strong> — погибший
                  персонаж The Freak Circus. Она была бывшей партнёршей Pierrot
                  и была убита (отравлена и съедена) Harlequin. У неё{" "}
                  <strong className="text-paper">нет</strong> игрового рута, она{" "}
                  <strong className="text-paper">не</strong> появляется как
                  интерактивный персонаж и у неё{" "}
                  <strong className="text-paper">нет</strong> связанных
                  концовок. Она существует только в предыстории и «легенде о
                  Columbina», упомянутой во Дне 2.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Ранее этот сайт ошибочно представлял Columbina как играбельного
                персонажа с «рутом на трёх циклах» и концовками. Это исправлено.
                Columbina — персонаж только лора, дающий контекст предыстории
                для соперничества Pierrot и Harlequin.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/columbina-hero-new.png"
                  alt="Портрет Columbina"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    ПОРТРЕТ ОБЪЕКТА (только лор)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Легенда о COLUMBINA ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              ЧТО СЛУЧИЛОСЬ С COLUMBINA
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Легенда о Columbina
            </h2>
            <div
              className="archive-card"
              style={{ borderLeft: `3px solid ${accent}` }}
            >
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                По данным сообщества и прохождений на YouTube:
              </p>
              <ul className="space-y-2 text-faint-paper text-sm">
                {legendItems.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="text-muted-paper text-xs mt-4">
                Источники: прохождения на YouTube, сообщества
              </p>
            </div>
          </div>
        </section>

        {/* ═══ Исправление ошибок ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              ИСПРАВЛЕНИЕ ОШИБОК
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Прежние ошибки этого сайта
            </h2>
            <div className="archive-card border border-red-500/30">
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Ранее эта страница содержала выдуманный контент, включая:
              </p>
              <ul className="space-y-2 text-faint-paper text-sm">
                {correctionItems.map((item) => (
                  <li key={item}>❌ {item}</li>
                ))}
              </ul>
              <p className="text-muted-paper text-xs mt-4">
                Эти ошибки исправлены. Columbina — погибший персонаж только лора,
                без игрового рута и концовок.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              ЧАСТЫЕ ВОПРОСЫ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Вопросы и ответы
            </h2>
            <div className="space-y-3">
              {faqData.map((f) => (
                <details key={f.question} className="group archive-card">
                  <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                    <span className="pr-4">{f.question}</span>
                    <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                      [+]
                    </span>
                    <span
                      className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                      style={{ color: accent }}
                    >
                      [−]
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
      </article>

      {/* 页脚注释条 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 23 сентября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ (RU)
            </Link>
            <Link
              href="/characters/columbina"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
