import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DecisionLinks from "@/components/character/DecisionLinks";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL } from "@/lib/site-facts";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--ticket-taker)";

export const metadata: Metadata = {
  title: "Ticket Taker в The Freak Circus — гайд по персонажу и статус рута | Русский",
  description:
    "Ticket Taker — загадочный привратник, которого впервые встречают у входа в The Freak Circus. Подтверждённые появления, информация о Дне 1–2 и текущий статус рута.",
  keywords: [
    "The Freak Circus Ticket Taker",
    "Ticket Taker гайд",
    "персонажи The Freak Circus",
    "привратник",
    "анализ персонажа",
  ],
  openGraph: {
    title: "Ticket Taker в The Freak Circus — гайд по персонажу и статус рута",
    description:
      "Ticket Taker — загадочный привратник, которого впервые встречают у входа в The Freak Circus. Подтверждённые появления, информация о Дне 1–2 и текущий статус рута.",
    type: "article",
    url: "https://freak-circus.com/ru/characters/ticket-taker",
  },
  alternates: { canonical: "https://freak-circus.com/ru/characters/ticket-taker" },
};

const profile = {
  role: "ПРИВРАТНИК",
  status: "АКТИВЕН",
  route: "НЕ ПОДТВЕРЖДЁН",
  firstEncounter: "Вход в цирк (День 1)",
};

/* ─── Field Reports ─── */
const fieldReports = [
  {
    scene: "Зарегистрированные сообществом встречи",
    detail:
      "Игроки сообщают о встречах с Ticket Taker у входа в цирк и в сценах, связанных с зеркалами. Представляют ли эти сцены отдельный рут или часть общей повествовательной структуры — не проверено.",
    confidence: "unverified",
  },
  {
    scene: "Сцена с зеркалом",
    detail:
      "Участники сообщества описывают сцену, в которой игрок видит себя в маске Ticket Taker. Является ли это подтверждённой механикой игры или интерпретацией игроков — не проверено по текущей версии игры.",
    confidence: "unverified",
  },
];

/* ─── Character connections ─── */
const connections = [
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "Непроверенная связь",
    detail:
      "Оба персонажа появляются в контенте Дня 2. Есть ли у них более глубокая связь в повествовании — непроверенные спекуляции сообщества.",
    confidence: "unverified",
  },
  {
    name: "Jester",
    href: "/characters/jester",
    relation: "Предполагаемая связь",
    detail:
      "Участники сообщества спекулируют о возможной связи между Ticket Taker и Jester: оба появляются на гранях рутов других персонажей. Одна ли это сущность, связанные ли они или совершенно раздельны — не проверено.",
    confidence: "unverified",
  },
  {
    name: "Все персонажи",
    href: "/characters",
    relation: "Присутствие в повествовании",
    detail:
      "Ticket Taker, судя по всему, существует на границе повествования цирка. Является ли это связью со всеми персонажами или отдельной повествовательной функцией — не проверено.",
    confidence: "unverified",
  },
];

function ConfidenceBadge({ level }: { level: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    verified: { label: "ПОДТВЕРЖДЕНО", cls: "text-status-verified border-status-verified/30 bg-status-verified/8" },
    "multi-source": { label: "НЕСКОЛЬКО ИСТОЧНИКОВ", cls: "text-gold-accent border-gold-accent/30 bg-gold-accent/8" },
    unverified: { label: "НЕ ПРОВЕРЕНО", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
    "single-source": { label: "ОДИН ИСТОЧНИК", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
  };
  const info = map[level] || map["unverified"];
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border ${info.cls}`}>
      {info.label}
    </span>
  );
}

const evidenceRows = [
  {
    fact: "Официально представлен в обновлении Дня 2 (вышло 3 декабря 2025)",
    status: "VERIFIED",
    statusLabel: "ПОДТВЕРЖДЕНО",
    detail:
      'Официальный девлог «Almost there!» (ноябрь 2025): обновление Дня 2 формально представляет Ticket Taker вместе с Jester и The Doctor. Дата выхода Дня 2 — 3 декабря 2025 по фактам сайта. Источники: devlog-almost-there, site-facts. Проверено 18 сентября 2026.',
  },
  {
    fact: "Появляется в сцене плохой концовки «Missing» Дня 1",
    status: "SUPPORTED",
    statusLabel: "ПОДКРЕПЛЕНО",
    detail:
      'Тот же девлог упоминает, что игроки «наверняка помнят» Ticket Taker из плохой концовки Missing; концовка Missing — единственная подтверждённая концовка Дня 1 по двум независимым прохождениям. Источники: devlog-almost-there, guide-day1-missing. Проверено 18 сентября 2026.',
  },
  {
    fact: "Нет подтверждённой концовки, привязанной к отдельному руту Ticket Taker",
    status: "VERIFIED",
    statusLabel: "ПОДТВЕРЖДЕНО",
    detail:
      'На itch.io в разделе «Current Features» в v0.2 указана ровно 1 плохая концовка; общий статус концовок на сайте — 1 подтверждённая («Missing», День 1) + 4 запланированные. Концовки рута Ticket Taker не реализовано. Источник: itch-page. Проверено 18 сентября 2026.',
  },
  {
    fact: "Встречается у входа в цирк и в сценах, связанных с зеркалами",
    status: "COMMUNITY",
    statusLabel: "СООБЩЕСТВО",
    detail:
      "Отчёты игроков на этой странице (раздел «Полевые отчёты»). Независимо по текущей версии игры не проверено; разработчица не комментировала. Сообщения сообщества.",
  },
  {
    fact: "Общая личность или более глубокая связь с Jester или The Doctor",
    status: "THEORY",
    statusLabel: "ТЕОРИЯ",
    detail:
      "Спекуляции сообщества, задокументированные в разделе «Связи» этой страницы. Официальных заявлений нет ни в одну сторону.",
  },
  {
    fact: "Мета-осведомлённость об игроке или структуре игры",
    status: "THEORY",
    statusLabel: "ТЕОРИЯ",
    detail:
      "Интерпретационная спекуляция, основанная на позиционировании персонажа на границе повествования. Официальных заявлений нет ни в одну сторону.",
  },
  {
    fact: "Есть ли вообще отдельный рут у Ticket Taker",
    status: "UNKNOWN",
    statusLabel: "НЕИЗВЕСТНО",
    detail:
      "В профиле указано ROUTE: NOT CONFIRMED; ни один официальный источник не подтверждает и не опровергает отдельный рут в v0.2. Проверено 18 сентября 2026.",
  },
];

const faqData = [
  {
    question: "Кто такой Ticket Taker в The Freak Circus?",
    answer:
      "Ticket Taker — персонаж, который появляется на границе повествования The Freak Circus. Участники сообщества сообщают о встречах с Ticket Taker у входа в цирк и в сценах, связанных с зеркалами. Есть ли у Ticket Taker отдельный рут, конкретные концовки или более глубокое повествовательное значение — не проверено.",
  },
  {
    question: "Есть ли у Ticket Taker рут?",
    answer:
      "Есть ли у Ticket Taker отдельный играбельный рут с конкретными концовками — не проверено. Участники сообщества спекулируют о скрытых механиках, но независимой проверки не существует. Разработчица не подтверждала рут Ticket Taker.",
  },
  {
    question: "Связан ли Ticket Taker с The Doctor?",
    answer:
      "Оба персонажа появляются в контенте Дня 2. Есть ли у них более глубокая связь — непроверенные спекуляции сообщества. Утверждения об общих физических чертах или особенностях голоса не проверены.",
  },
  {
    question: "Ticket Taker — это тот же Jester?",
    answer:
      "Дебаты сообщества продолжаются. Некоторые теоретики считают, что Ticket Taker и Jester — одна сущность в разных формах. Другие утверждают, что это раздельные сущности с отдельными ролями. Официального подтверждения нет ни в одну сторону.",
  },
  {
    question: "Что такое сцена с зеркалом?",
    answer:
      "Участники сообщества описывают сцену, в которой игрок видит себя в маске Ticket Taker. Является ли это подтверждённой механикой игры или интерпретацией игроков — не проверено по текущей версии игры. Некоторые игроки связывают это с теориями о временных петлях, но эта связь спекулятивна.",
  },
  {
    question: "Есть ли у Ticket Taker концовки?",
    answer: `В текущей версии ${ENDINGS_CONFIRMED} подтверждённая концовка («Missing»). Разработчица указала ${ENDINGS_PLANNED} запланированные концовки на itch.io, но ни одна из них пока не реализована. Связана ли хоть одна из них конкретно с Ticket Taker — не проверено. Полный список концовок — в Архиве концовок (EN).`,
  },
  {
    question: "Как выглядит Ticket Taker?",
    answer:
      "Официально подтверждённого визуального описания разработчица не публиковала. Внутриигровой спрайт показывает фигуру, связанную со входом в цирк, но конкретные детали сверх этого не проверены.",
  },
  {
    question: "Какова роль Ticket Taker в истории?",
    answer:
      "Ticket Taker, судя по всему, выполняет функцию персонажа-границы или порога в повествовании. Имеет ли эта роль более глубокое значение, мета-повествовательный смысл или связи с другими персонажами — непроверенные спекуляции сообщества.",
  },
];

export default function RuTicketTakerPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/tickettaker-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div>
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                ДЕЛО 06
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                TICKET TAKER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                {profile.role}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  СТАТУС: {profile.status}
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  РУТ: {profile.route}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {[
                { label: "РОЛЬ", value: "Привратник" },
                { label: "ПРИСУТСТВИЕ", value: "Граница" },
                { label: "РУТ", value: "Не подтверждён" },
                { label: "ОСВЕДОМЛЁННОСТЬ", value: "★★★★☆" },
              ].map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {i.label}
                  </div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS TICKET TAKER ═══ */}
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
                Кто такой Ticket Taker?
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  КОРОТКИЙ ОТВЕТ
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Ticket Taker</strong> — персонаж,
                  который появляется на границе повествования The Freak Circus.
                  Участники сообщества сообщают о встречах с Ticket Taker у входа
                  в цирк и в сценах, связанных с зеркалами. Есть ли у Ticket Taker
                  отдельный рут, конкретные концовки или более глубокое
                  повествовательное значение — не проверено.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Ticket Taker существует на гранях повествования — появляясь в
                моменты-пороги, а не в отдельных сюжетных последовательностях.
                Некоторые участники сообщества теоретизируют о связи с Jester или
                The Doctor, но эти связи остаются непроверенными спекуляциями.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/tickettaker-hero-new.webp"
                  alt="Портрет Ticket Taker"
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

        {/* ═══ FIELD REPORTS ═══ */}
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
              ПОЛЕВЫЕ ОТЧЁТЫ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Сцены, замеченные сообществом
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Сцены с участием Ticket Taker по отчётам игроков. Они основаны на
              сообщениях игроков, но не были независимо проверены по текущей
              версии игры.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {fieldReports.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <ConfidenceBadge level={s.confidence} />
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ CHARACTER PROFILE ═══ */}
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
                      РОЛЬ В ПОВЕСТВОВАНИИ
                    </div>
                    <p className="text-faint-paper text-sm">
                      Ticket Taker, судя по всему, выполняет функцию персонажа-границы
                      или порога. Имеет ли эта роль более глубокое значение — не
                      проверено.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      ОСВЕДОМЛЁННОСТЬ
                    </div>
                    <p className="text-faint-paper text-sm">
                      Некоторые игроки интерпретируют позиционирование Ticket Taker
                      как мета-осведомлённость об игроке, но это остаётся
                      непроверенной спекуляцией.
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
                    { l: "ОБОЗНАЧЕНИЕ", v: "Ticket Taker" },
                    { l: "КЛАССИФИКАЦИЯ", v: "Существо цирка" },
                    { l: "РОЛЬ", v: "Привратник" },
                    { l: "ПОДТВЕРЖДЁННЫЕ КОНЦОВКИ", v: "Нет" },
                    { l: "ИЗВЕСТНЫЕ ПОЯВЛЕНИЯ", v: "Вход в Дне 1, контент Дня 2" },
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

        {/* ═══ CHARACTER CONNECTIONS ═══ */}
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
              КАРТА СВЯЗЕЙ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Связи персонажа
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Теоретизируемые отношения между Ticket Taker и другими персонажами.
              Все связи — непроверенные спекуляции сообщества.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {connections.map((c) => (
                <Link
                  key={c.name}
                  href={c.href}
                  className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                      {c.name}
                    </div>
                    <ConfidenceBadge level={c.confidence} />
                  </div>
                  <div className="font-label text-[0.55rem] text-faint-paper">
                    {c.relation}
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {c.detail}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    ОТКРЫТЬ ПРОФИЛЬ (EN) →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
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
              МАТРИЦА ДОКАЗАТЕЛЬСТВ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Что мы на самом деле знаем?
            </h2>
            <div className="space-y-3">
              {evidenceRows.map((row) => (
                <details key={row.fact} className="group archive-card">
                  <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none gap-3">
                    <span className="flex items-center gap-3 pr-4">
                      <span className="font-label text-[0.5rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8 shrink-0">
                        {row.statusLabel}
                      </span>
                      <span>{row.fact}</span>
                    </span>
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
                    {row.detail}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ALL ENDINGS ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              СТАТУС КОНЦОВОК
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              Все концовки
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  ПОДТВЕРЖДЁННЫХ КОНЦОВОК НЕТ
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                У Ticket Taker нет подтверждённых концовок, связанных с отдельным
                рутом. Связана ли хоть одна концовка конкретно с Ticket Taker — не
                проверено.
              </p>
              <p className="text-muted-paper text-xs mt-3">
                В The Freak Circus задокументировано {ENDINGS_TOTAL} концовка для
                всех персонажей ({ENDINGS_CONFIRMED} подтверждена). Полный список —
                в{" "}
                <Link
                  href="/endings"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Архиве концовок (EN)
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ═══ RELATED THEORIES ═══ */}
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
              СВЯЗИ С ТЕОРИЯМИ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Фанатские теории
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Участники сообщества спекулировали о роли Ticket Taker в
                повествовании, включая теории о временных петлях, общих личностях
                с другими персонажами и мета-повествовательном значении. Верна ли
                хоть одна из этих теорий — не проверено.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Полный список теорий сообщества — в{" "}
                <Link
                  href="/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Хабе теорий (EN)
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ═══ RELATED FILES ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              СВЯЗАННЫЕ ФАЙЛЫ
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { l: "Все персонажи", h: "/ru/characters/" },
                { l: "The Doctor", h: "/ru/characters/doctor" },
                { l: "Jester", h: "/ru/characters/jester" },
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

        <DecisionLinks
          accent={accent}
          links={[
            {
              label: "Информация о руте",
              href: "/walkthroughs/day-2",
              note: "Контент Дня 2, где Ticket Taker официально представлен (EN)",
            },
            {
              label: "Прохождение Дня 1",
              href: "/walkthroughs/day-1",
              note: "Контекст плохой концовки «Missing» (EN)",
            },
            {
              label: "Статус концовок",
              href: "/guides/endings",
              note: "Подтверждённые и запланированные концовки игры (EN)",
            },
            {
              label: "Отправить улику",
              href: "/contribute",
              note: "Помогите проверить утверждения об этом персонаже (EN)",
            },
          ]}
        />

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
          </div>
        </section>

        {/* ═══ FOOTER BAR ═══ */}
        <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {RU_FOOTER_NOTE} Проверено 18 сентября 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ru/characters/" className="text-circus-red hover:opacity-80">
                ← НАЗАД К ПЕРСОНАЖАМ (RU)
              </Link>
              <Link href="/characters/ticket-taker" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </section>
      </article>

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
