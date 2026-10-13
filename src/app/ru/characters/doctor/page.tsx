import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--doctor)";

const endingsStatusRu = `В текущей версии ${ENDINGS_CONFIRMED} подтверждённая концовка («Missing»). Разработчик перечислил на itch.io ${ENDINGS_PLANNED} планируемых концовки, но ни одна пока не реализована.`;

export const metadata: Metadata = {
  title: "The Doctor в The Freak Circus — гайд по персонажу и статус рута | Русский",
  description:
    "The Doctor — доктор цирка, появляющийся в контенте Дня 2 в The Freak Circus. Известные появления, сведения о персонаже и текущий статус рута и концовок — отдельно от теорий сообщества.",
  keywords: [
    "The Freak Circus Doctor",
    "персонаж The Doctor",
    "персонажи The Freak Circus",
    "персонаж Дня 2",
    "гайд The Doctor",
  ],
  openGraph: {
    title: "The Doctor в The Freak Circus — гайд по персонажу и статус рута",
    description:
      "The Doctor — доктор цирка, появляющийся в контенте Дня 2 в The Freak Circus. Известные появления, сведения о персонаже и текущий статус рута и концовок.",
    type: "article",
    url: "https://freak-circus.com/ru/characters/doctor",
  },
  alternates: { canonical: "https://freak-circus.com/ru/characters/doctor" },
};

const hiddenTriggers = [
  {
    title: "Поведение, отмеченное сообществом",
    desc: "Игроки сообщали, что The Doctor демонстрирует необычные диалоговые паттерны в контенте Дня 2. Преднамеренный ли это дизайн или интерпретация игроков — не проверено.",
  },
  {
    title: "Сообщаемый скрытый контент",
    desc: "Участники сообщества предполагают существование скрытых файлов или предметов, связанных с The Doctor. Независимой проверки конкретных мест и содержимого нет.",
  },
];

const personalityTraits = [
  {
    title: "Клиническое поведение",
    text: "The Doctor ведёт себя отстранённо и клинически. Скрывает ли это более глубокое осознание или это просто его архетип — не проверено.",
  },
  {
    title: "Роль наблюдателя",
    text: "Сообщество отмечает, что The Doctor наблюдает за другими персонажами и событиями. Мета-осведомлённость это или стандартная нарративная функция — не проверено.",
  },
  {
    title: "Связь с Ticket Taker",
    text: "Оба персонажа появляются в сценах палаток Дня 2. Есть ли у них более глубокая связь — непроверенные предположения сообщества.",
  },
];

const evidenceRows = [
  {
    fact: "Доктор цирка; полноценно представлен в контенте палаток Дня 2",
    status: "VERIFIED",
    tagClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    tagLabel: "ПОДТВЕРЖДЕНО",
    detail:
      "Официальный девлог «Almost there!» (ноябрь 2025): обновление Дня 2 «properly introduce you to ... the Doctor». Источник: devlog-almost-there. Проверено 2026-09-18.",
  },
  {
    fact: "Появляется в сцене плохой концовки «Missing» Дня 1",
    status: "SUPPORTED",
    tagClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    tagLabel: "ПОДТВЕРЖДЕНО ЧАСТИЧНО",
    detail:
      "Девлог упоминает, что игроки помнят его «from the Missing bad end»; концовка Missing предшествует Дню 2 согласно двум независимым прохождениям Дня 1. Проверено 2026-09-18.",
  },
  {
    fact: "Нет подтверждённой концовки, привязанной к отдельному руту The Doctor",
    status: "VERIFIED",
    tagClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    tagLabel: "ПОДТВЕРЖДЕНО",
    detail:
      "itch.io «Current Features» перечисляет ровно 1 плохую концовку; концовки рута The Doctor в v0.2 не реализовано. Проверено 2026-09-18.",
  },
  {
    fact: "Необычные диалоговые паттерны / возможное предзнаменование",
    status: "COMMUNITY",
    tagClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    tagLabel: "СООБЩЕСТВО",
    detail:
      "Сообщения игроков из прохождений Дня 2. Независимо не проверено; разработчик не комментировал.",
  },
  {
    fact: "Мета-осведомлённость об игроке или структуре игры",
    status: "THEORY",
    tagClass: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    tagLabel: "ТЕОРИЯ",
    detail: "Интерпретационные предположения. Официальных заявлений ни в одну, ни в другую сторону нет.",
  },
  {
    fact: "Скрытые файлы или предметы, связанные с The Doctor",
    status: "UNVERIFIED",
    tagClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    tagLabel: "НЕ ПРОВЕРЕНО",
    detail:
      "Предполагается участниками сообщества; нет воспроизводимых доказательств ни для одного конкретного места или содержимого.",
  },
];

const faqData = [
  {
    question: "Кто такой The Doctor в The Freak Circus?",
    answer:
      "The Doctor — доктор цирка, представленный во Дне 2. Появляется в хоррор-сценах палаток вместе с Ticket Taker. Его характер клинический и отстранённый.",
  },
  {
    question: "Есть ли у The Doctor свой рут?",
    answer:
      "The Doctor появляется в рутах палаток Дня 2. Есть ли у него отдельный играбельный рут с конкретными концовками — не проверено. Сообщество выдвигает предположения о скрытых механиках, но независимой проверки нет.",
  },
  {
    question: "Связан ли The Doctor с Ticket Taker?",
    answer:
      "Оба появляются в рутах палаток Дня 2. Есть ли у них более глубокая связь — непроверенные предположения сообщества.",
  },
  {
    question: "Есть ли у The Doctor концовки?",
    answer: `${endingsStatusRu} Привязана ли какая-либо из них к The Doctor — не проверено.`,
  },
  {
    question: "Какова роль The Doctor в истории?",
    answer:
      "The Doctor — один из трёх персонажей, добавленных в обновлении Дня 2. Появляется в контенте палаток вместе с Jester и Ticket Taker.",
  },
];

export default function RuDoctorPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/doctor-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="opacity-100 translate-y-0">
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span className="inline-block w-8 h-px" style={{ background: accent }} />
                ДЕЛО № 03
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                THE DOCTOR
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                ДОКТОР ЦИРКА
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  СТАТУС: АКТИВЕН
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  ПЕРВОЕ ПОЯВЛЕНИЕ: День 1 (сцена концовки «Missing»); День 2 (руты палаток)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl opacity-100 translate-y-0">
              {[
                { label: "РОЛЬ", value: "Доктор цирка" },
                { label: "СТАТУС", value: "Активен" },
                { label: "КОНЦОВКИ", value: "Нет подтверждённых" },
                { label: "ОСВЕДОМЛЁННОСТЬ", value: "★★★★★" },
              ].map((i) => (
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
                АНАЛИЗ ОБЪЕКТА
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Кто такой The Doctor?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  КРАТКИЙ ОТВЕТ
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">The Doctor</strong> — доктор цирка, появляющийся в
                  контенте палаток Дня 2. Ведёт себя клинически и отстранённо. Есть ли у него более
                  глубокое нарративное значение или мета-осведомлённость — непроверенные
                  предположения сообщества.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Сообщения сообщества указывают, что The Doctor может ссылаться на события до их
                наступления. Преднамеренный ли это дизайн или интерпретация игроков — не проверено.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/doctor-hero-new.webp"
                  alt="Портрет The Doctor"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    ПОРТРЕТ ОБЪЕКТА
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
              ПРОФИЛЬ ОБЪЕКТА
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Профиль персонажа
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  ОЦЕНКА СООБЩЕСТВА
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      УРОВЕНЬ УГРОЗЫ
                    </div>
                    <p className="text-faint-paper text-sm">
                      Уровень угрозы The Doctor неясен — его клиническое поведение тревожит часть
                      игроков, но указывает ли это на опасность — не проверено.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      ОСВЕДОМЛЁННОСТЬ
                    </div>
                    <p className="text-faint-paper text-sm">
                      Некоторые игроки трактуют диалоги The Doctor как мета-осведомлённость, но это
                      остаётся непроверенными предположениями.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  КЛАССИФИКАЦИОННЫЕ ДАННЫЕ
                </div>
                <div className="space-y-4">
                  {[
                    { l: "ОБОЗНАЧЕНИЕ", v: "The Doctor" },
                    { l: "КЛАССИФИКАЦИЯ", v: "Существо цирка" },
                    { l: "РОЛЬ", v: "Доктор цирка" },
                    { l: "ПОДТВЕРЖДЁННЫЕ КОНЦОВКИ", v: "Нет" },
                    { l: "ИЗВЕСТНЫЕ ПОЯВЛЕНИЯ", v: "Концовка «Missing» Дня 1; руты палаток Дня 2" },
                  ].map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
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
              МАТРИЦА ДОКАЗАТЕЛЬСТВ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Что мы действительно знаем?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                ФАКТ / СТАТУС — НАЖМИТЕ НА СТРОКУ, ЧТОБЫ УВИДЕТЬ ОБОСНОВАНИЕ
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${r.tagClass}`}
                          data-evidence-status={r.status}
                        >
                          {r.tagLabel}
                        </span>
                        <span className="text-faint-paper text-xs group-open:hidden">+</span>
                        <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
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
              СКРЫТЫЕ МЕХАНИКИ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Скрытые триггеры диалогов
            </h2>
            <div className="space-y-4">
              {hiddenTriggers.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{ color: accent, border: `1px solid ${accent}33`, background: `${accent}0D` }}
                  >
                    ДОКАЗАТЕЛЬСТВО {String(i + 1).padStart(3, "0")}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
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
              КАТАЛОГ КОНЦОВОК
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Концовки рута The Doctor
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  НЕТ ПОДТВЕРЖДЁННЫХ КОНЦОВОК
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                У The Doctor нет подтверждённых концовок, связанных с отдельным рутом. Привязана ли
                какая-либо концовка конкретно к The Doctor — не проверено.
              </p>
              <p className="text-muted-paper text-xs mt-3">{endingsStatusRu}</p>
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
              ПОВЕДЕНЧЕСКИЙ АНАЛИЗ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Анализ личности
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
                </div>
              ))}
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
              СВЯЗЬ С ТЕОРИЯМИ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Фан-теории
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Сообщество выдвигало предположения о роли The Doctor в повествовании, включая теории
                о мета-осведомлённости и связи с природой цирка. Верна ли какая-либо из этих
                теорий — не проверено.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Полный список теорий сообщества — на странице{" "}
                <Link
                  href="/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Theories Hub (EN)
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              СВЯЗАННЫЕ ФАЙЛЫ
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { l: "Все персонажи (RU)", h: "/ru/characters" },
                { l: "Ticket Taker", h: "/ru/characters/ticket-taker" },
                { l: "Все теории", h: "/ru/theories" },
                { l: "Все концовки", h: "/ru/endings" },
              ].map((lnk) => (
                <Link
                  key={lnk.h}
                  href={lnk.h}
                  className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
                >
                  {lnk.l}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ЧТО МНЕ ДЕЛАТЬ ДАЛЬШЕ?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Продолжите расследование
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  label: "Информация о рутах (EN)",
                  href: "/walkthroughs/day-2",
                  note: "Руты палаток Дня 2, где появляется The Doctor",
                },
                {
                  label: "Статус концовок (EN)",
                  href: "/guides/endings",
                  note: "Подтверждённые и планируемые концовки по всей игре",
                },
                {
                  label: "Прохождение Дня 1 (EN)",
                  href: "/walkthroughs/day-1",
                  note: "Контекст плохой концовки «Missing»",
                },
                {
                  label: "Отправить доказательства (EN)",
                  href: "/contribute",
                  note: "Помогите проверить утверждения об этом персонаже",
                },
              ].map((l) => (
                <Link key={l.href + l.label} href={l.href} className="group block">
                  <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                        {l.label}
                      </span>
                      <span className="text-circus-red text-sm">→</span>
                    </div>
                    {l.note && (
                      <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                    )}
                  </div>
                </Link>
              ))}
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
              ЧАСТЫЕ ВОПРОСЫ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Вопросы и ответы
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
                      [−]
                    </span>
                  </summary>
                  <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                    {f.answer}
                  </div>
                </details>
              ))}
            </div>

            <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <p className="text-faint-paper text-xs leading-relaxed">
                {RU_FOOTER_NOTE} Проверено 23 сентября 2026.
              </p>
              <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
                <Link href="/ru/characters" className="text-circus-red hover:opacity-80">
                  ← НАЗАД К ПЕРСОНАЖАМ (RU)
                </Link>
                <Link href="/characters/doctor" className="text-faint-paper hover:text-paper">
                  ENGLISH VERSION
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
