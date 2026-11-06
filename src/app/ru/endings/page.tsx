import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_TOTAL,
  PLANNED_ENDINGS_LIST,
  CURRENT_VERSION,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const endingsFaqData = [
  {
    question: "Сколько концовок в The Freak Circus?",
    answer: `В текущей версии ${ENDINGS_TOTAL} подтверждённая концовка: ${ENDINGS_BAD} плохая концовка («Missing», День 1). Разработчица запланировала ещё ${ENDINGS_PLANNED} концовки (${PLANNED_ENDINGS_LIST.join(", ")}), но они ещё НЕ реализованы. Разработчица заявляет: "the script is still a work in progress, so no endings are fully planned yet." (сценарий всё ещё в разработке, поэтому ни одна концовка пока не спланирована полностью).`,
  },
  {
    question: "Какая концовка The Freak Circus является истинной?",
    answer:
      "Ни одна концовка не признана универсально истинной. Разработчица не подтвердила каноническую концовку.",
  },
  {
    question: "Какая плохая концовка подтверждена?",
    answer:
      "«Missing» — единственная концовка, подтверждённая как существующая в текущей версии. Это плохая концовка (Bad Ending). Активация подтверждена: выбор «Do nothing» (ничего не делать) в начальной сцене Дня 1.",
  },
  {
    question: "Существуют ли запланированные концовки в демо?",
    answer: `Нет. ${ENDINGS_PLANNED} запланированные концовки (Pierrot's, Harlequin's, Protagonist's и "All together") перечислены в разделе "What is planned?" на официальной странице itch.io. Они ещё не реализованы в текущей версии ${CURRENT_VERSION}.`,
  },
  {
    question: "Будут ли ещё концовки в будущем?",
    answer:
      'Да. Разработчица перечислила 4 конкретные запланированные концовки и контент Дня 3. Но также предупреждает: "the script is still a work in progress, so no endings are fully planned yet." (сценарий всё ещё в разработке, поэтому ни одна концовка пока не спланирована полностью).',
  },
];

const endingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: endingsFaqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "Концовки The Freak Circus — гайд по всем концовкам, рутам и условиям | Русский",
  description:
    "Гайд по концовкам The Freak Circus на русском: 1 подтверждённая концовка («Missing», плохая концовка, День 1) и 4 концовки, запланированные разработчицей, но ещё не реализованные. Разбор рутов, находки сообщества и хронология.",
  keywords: [
    "The Freak Circus концовки",
    "The Freak Circus гайд по концовкам",
    "The Freak Circus концовка Missing",
    "концовки The Freak Circus",
    "руты The Freak Circus",
    "истинная концовка",
    "как открыть концовку",
    "Pierrot концовка",
    "Harlequin концовка",
    "секретная концовка",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/endings" },
};

const tocSections = [
  { name: "Подтверждённые концовки", href: "#confirmed" },
  { name: "Запланированные концовки (не реализованы)", href: "#planned" },
  { name: "Разбор концовок", href: "#explained" },
];

const discoveries = [
  {
    title: "«Missing» подтверждена как концовка",
    desc: "Сообщество подтвердило, что «Missing» — единственная названная концовка в игре.",
    tags: ["✓ ПОДТВЕРЖДЕНО", "Плохая концовка"],
    source: "YouTube-прохождения",
  },
  {
    title: "1 подтверждена + 4 запланированы",
    desc: 'В текущей версии 1 подтверждённая плохая концовка («Missing»). Разработчица планирует ещё 4 концовки (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together), но отмечает: "the script is still a work in progress, so no endings are fully planned yet."',
    tags: ["✓ ПОДТВЕРЖДЕНО", "Заявление разработчицы"],
    source: "itch.io",
  },
  {
    title: "Сцена в Зеркальном зале (День 2)",
    desc: "Несколько YouTube-прохождений подтверждают, что День 2 включает сцену в Зеркальном зале (Mirror Scene), которая, судя по всему, является ключевым сюжетным моментом.",
    tags: ["✓ ПОДТВЕРЖДЕНО", "День 2"],
    source: "YouTube (240k+ просмотров)",
  },
  {
    title: "Columbina мертва",
    desc: "Источники сообщества подтверждают, что Columbina — погибший персонаж (убита Harlequin), а не доступный рут.",
    tags: ["✓ ПОДТВЕРЖДЕНО", "Предыстория"],
    source: "YouTube-прохождения",
  },
];

const timelineEvents = [
  { date: "2024", event: "Выход The Freak Circus — доступен контент Дня 1" },
  { date: "2024-25", event: "Обновление Дня 2 — руты цирка, новые персонажи (Jester, The Doctor, Ticket Taker) и предыстория Columbina" },
  { date: "2025", event: "Сообщество подтверждает «Missing» как название плохой концовки" },
  { date: "2025-26", event: 'Разработчица перечисляет 4 запланированные концовки на itch.io (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together)' },
  { date: "2026", event: "День 3 запланирован, но ещё не опубликован" },
];

const routeConfirmed = [
  <>«<strong>Missing</strong>» — плохая концовка, связана с рутом Harlequin, День 1</>,
  <><strong>4 запланированные концовки</strong>, перечисленные разработчицей (ещё не реализованы)</>,
  <>Основные руты — <strong>Pierrot и Harlequin</strong></>,
  <><strong>День 1</strong> завершает представление основных персонажей</>,
  <><strong>День 2</strong> включает руты цирка и предысторию Columbina</>,
];

const routeUnverified = [
  <>Какая конкретная концовка соответствует какому руту</>,
  <>Существует ли «истинная концовка», требующая 100% завершения</>,
  <>Точная комбинация выборов для каждой концовки</>,
  <>Есть ли собственные концовки у The Doctor и Jester</>,
  <>Что День 3 добавит в структуру концовок</>,
];

const guides = [
  { name: "Концовка «Missing» — как получить", href: "/ru/walkthroughs/all-endings-guide" },
  { name: `Все ${ENDINGS_TOTAL} концовки сразу`, href: "/ru/endings" },
  { name: "Прохождение Дня 1", href: "/ru/walkthroughs/pierrot-main-route" },
  { name: "Прохождение Дня 2", href: "/ru/walkthroughs/day-2" },
  { name: "Гайд по сохранениям и данным", href: "/guides/save-resume" },
];

const exploreItems = [
  { label: "Персонажи", href: "/ru/characters/", icon: "🎭", description: "Познакомьтесь с каждым артистом цирка" },
  { label: "Гайды на русском", href: "/ru/guides/", icon: "🧭", description: "Найдите нужный гайд" },
  { label: "Скачать", href: "/ru/download/", icon: "⬇️", description: "Официальная демо на itch.io" },
  { label: "Статус Дня 3", href: "/ru/day-3", icon: "📅", description: "Официальный прогресс и дорожная карта Дня 3" },
  { label: "Прохождения", href: "/ru/walkthroughs", icon: "🎮", description: "Гайды день за днём, выбор за выбором (на английском)" },
];

export default function RuEndings() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(endingsJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            {ENDINGS_CONFIRMED} подтверждённая концовка + {ENDINGS_PLANNED} запланированных
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            Гайд по концовкам
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Freak Circus Endings — What We Know So Far
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            В The Freak Circus от Neko Bueno сейчас {ENDINGS_CONFIRMED} подтверждённая концовка:
            «Missing» (плохая концовка, День 1). Разработчица запланировала ещё {ENDINGS_PLANNED} концовки
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s и &quot;All together&quot;),
            но ни одна из них пока не реализована. Разработчица заявляет:
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            (сценарий всё ещё в разработке, поэтому ни одна концовка пока не спланирована полностью).
          </p>
        </div>
      </section>

      {/* Unverified banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <span className="text-circus-red font-label tracking-widest">⚠ Много непроверенного контента · высокий риск</span>
            <span className="mx-2">—</span>
            Кроме «Missing», названия концовок, циркулирующие в интернете, официально не подтверждены. Эта страница строго отделяет проверенное от домыслов.
          </p>
        </div>
      </section>

      {/* Step-by-step guides banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/ru/walkthroughs/all-endings-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">ПОШАГОВО · RU</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Гайд по открытию всех концовок</div>
            <p className="text-faint-paper text-sm mt-1">Подробное прохождение каждой концовки, шаг за шагом</p>
          </Link>
          <Link href="/guides/save-resume" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">ВАЖНО · EN</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Гайд по сохранениям и данным (EN)</div>
            <p className="text-faint-paper text-sm mt-1">Ключевые точки сохранения, скрытые счётчики и мультиран-стратегия (на английском)</p>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <h2 className="font-label text-xs tracking-widest text-faint-paper mb-4">На этой странице</h2>
        <div className="flex flex-wrap gap-3">
          {tocSections.map((s) => (
            <Link key={s.name} href={s.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 px-3 py-1 border border-dark-border transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Confirmed ending comparison table */}
      <section id="confirmed" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Подтверждённые концовки</h2>
        <p className="text-faint-paper text-sm mb-8">
          Пока только {ENDINGS_CONFIRMED} концовка проверена несколькими независимыми источниками.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left p-3 text-paper">Концовка</th>
                <th className="text-left p-3 text-paper">Тип</th>
                <th className="text-left p-3 text-paper">Условия</th>
                <th className="text-left p-3 text-paper">Источник</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-border">
                <td className="p-3 text-paper font-bold">Missing</td>
                <td className="p-3">
                  <span className="font-label text-[0.6rem] tracking-widest px-2 py-1 border border-circus-red text-circus-red">Плохая концовка</span>
                </td>
                <td className="p-3 text-faint-paper text-xs">
                  Связана с рутом Harlequin. Персонаж игрока исчезает. Активация подтверждена: «Do nothing» (ничего не делать) в начальной сцене Дня 1 (официальный девлог «Almost there!» плюс два независимых прохождения от сообщества).
                </td>
                <td className="p-3 text-faint-paper text-xs">YouTube</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 border border-dark-border p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <strong className="text-paper">Примечание:</strong> разработчица перечисляет 4 запланированные концовки на itch.io
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s, All together), но ни одна из них не реализована в
            текущей версии. Разработчица заявляет
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            Любое название концовки в интернете, кроме «Missing», — непроверенная спекуляция.
          </p>
        </div>
      </section>

      {/* Ending archive grid */}
      <section id="archive" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-8">
          // АРХИВ КОНЦОВОК — {ENDINGS_TOTAL} ПОДТВЕРЖДЕНО
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">✓ ПОДТВЕРЖДЕНО · Подтверждённая концовка</div>
            <h3 className="font-archive text-lg text-paper mb-2">Missing</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">Плохая концовка · День 1</div>
            <p className="text-faint-paper text-sm mb-4">
              Персонаж игрока исчезает и больше никогда не находится. Связано с рутом Harlequin. Активация подтверждена: «Do nothing» (ничего не делать) в начальной сцене Дня 1.
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">Источник</div>
              <p className="text-faint-paper text-xs">YouTube-прохождения (подтверждено в мае 2026)</p>
            </div>
          </div>
        </div>

        <div id="planned" className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">⚠ {ENDINGS_PLANNED} ЗАПЛАНИРОВАННЫЕ КОНЦОВКИ — ЕЩЁ НЕ РЕАЛИЗОВАНЫ</div>
          <p className="text-faint-paper text-sm leading-relaxed">
            Разработчица перечисляет 4 запланированные концовки на itch.io: <strong>Pierrot&apos;s ending</strong>, <strong>Harlequin&apos;s ending</strong>,
            <strong> Protagonist&apos;s ending</strong> и <strong>&quot;All together&quot;</strong> (протагонист с Pierrot и Harlequin одновременно).
            Но разработчица также предупреждает: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            <strong>Ни одна из этих концовок не существует в текущей версии {CURRENT_VERSION}.</strong>
            По Pierrot: подтверждённых концовок — 0, запланированная — 1 (Pierrot&apos;s ending).
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Источник: itch.io (garula.itch.io/the-freak-circus) — раздел &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Ending analysis */}
      <section id="explained" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Разбор концовок</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl">
          Текущая версия подтверждает только одну концовку — «Missing», и есть 4 запланированные концовки, которые ещё не реализованы.
        </p>

        <div className="space-y-6 mb-12">
          <div className="border border-dark-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-archive text-lg text-paper">Missing (плохая концовка)</h3>
              <span className="font-label text-[0.55rem] tracking-widest text-green-500">✓ ПОДТВЕРЖДЕНО</span>
            </div>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
              Связанный персонаж: Harlequin · День 1
            </div>
            <p className="text-faint-paper text-sm mb-3">
              Единственная концовка, подтверждённая как существующая в текущей версии. Активация подтверждена: «Do nothing» (ничего не делать) в начальной сцене Дня 1. Сообщения сообщества описывают её как мрачное завершение истории Harlequin — сюжетные детали сверх этого основаны на сообщениях сообщества и не проверены построчно.
            </p>
            <p className="text-faint-paper text-xs italic">
              Это концовка, которую большинство игроков получают в первом прохождении по руту Harlequin.
            </p>
          </div>
        </div>

        <div className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">⚠ ЗАПЛАНИРОВАННЫЕ КОНЦОВКИ — В ИГРЕ ОТСУТСТВУЮТ</div>
          <p className="text-faint-paper text-sm mb-4">
            Разработчица перечисляет 4 запланированные концовки в разделе &quot;What is planned?&quot; официальной страницы itch.io.
            Также предупреждает: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
          </p>
          <ul className="space-y-2">
            {PLANNED_ENDINGS_LIST.map((name) => (
              <li key={name} className="flex items-center gap-3 text-faint-paper text-sm">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red">ЗАПЛАНИРОВАНО</span>
                {name}
              </li>
            ))}
          </ul>
          <p className="text-faint-paper text-xs mt-4">
            Источник: itch.io (garula.itch.io/the-freak-circus) — раздел &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Route graph */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Что известно о рутах концовок</h2>
        <p className="text-faint-paper text-sm mb-8">
          Точное соответствие между рутами и концовками пока не полностью проверено. Вот что подтверждают источники сообщества:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-green-500 mb-3">✓ ПОДТВЕРЖДЕНО</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeConfirmed.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-yellow-500 mb-3">△ НЕ ПРОВЕРЕНО</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeUnverified.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">?</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-dark-border border-l-circus-red p-6">
          <h3 className="font-archive text-lg text-paper mb-2">Почему у нас нет карты рутов</h3>
          <p className="text-faint-paper text-sm leading-relaxed">
            В отличие от многих визуальных новелл, полное дерево рутов The Freak Circus никогда не было
            публично задокументировано. Игра всё ещё в активной разработке (текущая версия {CURRENT_VERSION}), и
            День 3 ещё не опубликован. Члены сообщества делились частичными находками, но ни одна полная
            таблица «рут → концовка» не была независимо проверена.
          </p>
        </div>
      </section>

      {/* Community discoveries */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Находки сообщества</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {discoveries.map((d, i) => (
            <div key={i} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  {d.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-green-500 border border-dark-border px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-label text-[0.55rem] text-faint-paper">{d.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Хронология</h2>
        <div className="space-y-4">
          {timelineEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-20">{e.date}</span>
              <span className="text-faint-paper text-sm">{e.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Частые вопросы о концовках</h2>
        <div className="space-y-4">
          {endingsFaqData.map((faq, i) => (
            <details key={i} className="border border-dark-border p-6 group">
              <summary className="font-archive text-lg text-paper cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <span className="text-circus-red text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-faint-paper text-sm leading-relaxed mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Popular guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Гайды по концовкам</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link key={i} href={guide.href} className="border border-dark-border p-4 hover:border-circus-red/60 transition-colors">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">
                {guide.href.startsWith("/ru/") ? "ГАЙД · RU" : "ГАЙД · EN"}
              </div>
              <div className="text-paper text-sm font-medium">{guide.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Continue exploring */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-6">Продолжите исследовать</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors group">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors">{item.label}</h3>
                  <p className="text-faint-paper text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 12 октября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ НА РУССКОМ /RU/
            </Link>
            <Link href="/endings" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
