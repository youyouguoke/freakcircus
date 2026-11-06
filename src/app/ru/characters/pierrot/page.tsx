import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  PIERROT_HEIGHT,
  PIERROT_EYES,
  PIERROT_ARCHETYPE,
  PLAYTIME_LABEL,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  BIRTHDAY_STATUS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--pierrot)";

export const metadata: Metadata = {
  title: "Pierrot в The Freak Circus — Гайд по персонажу и руту | Русский",
  description:
    "Pierrot — один из двух главных персонажей The Freak Circus. Его рута Дней 1–2, подтверждённые факты, статус концовок и история его соперничества с Harlequin.",
  keywords: [
    "The Freak Circus Pierrot",
    "Pierrot",
    "персонаж Pierrot",
    "гайд рута Pierrot",
    "тихий яндере",
    "198cm",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/characters/pierrot" },
  openGraph: {
    title: "Pierrot в The Freak Circus — Гайд по персонажу и руту",
    description:
      "Pierrot — один из двух главных персонажей The Freak Circus. Его рута Дней 1–2, подтверждённые факты, статус концовок и история его соперничества с Harlequin.",
    type: "website",
    url: "https://freak-circus.com/ru/characters/pierrot",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot — Профиль персонажа и гайд по руту | Freak Circus Hub",
    description:
      "Профиль Pierrot в The Freak Circus. 198cm, золотые глаза, тихий яндере. Один из двух главных рутов.",
  },
};

const charNavItems = [
  { label: "Профиль", href: "#profile" },
  { label: "Рут", href: "#route" },
  { label: "Концовки", href: "#endings" },
  { label: "Характер", href: "#personality" },
  { label: "Теории", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const heroStats = [
  { label: "РОСТ", value: PIERROT_HEIGHT },
  { label: "ГЛАЗА", value: PIERROT_EYES === "Golden" ? "Золотые" : PIERROT_EYES },
  { label: "КОНЦОВКИ", value: "0 подтверждено (1 запланировано)" },
  { label: "АРХЕТИП", value: PIERROT_ARCHETYPE === "Silent Yandere" ? "Тихий яндере" : PIERROT_ARCHETYPE },
  { label: "ДЕНЬ РОЖДЕНИЯ", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "официально не раскрыт" : BIRTHDAY_STATUS_LABEL },
];

const personalityTraits = [
  {
    title: "Тихий и наблюдательный",
    text: 'Состояние Pierrot по умолчанию — тихое наблюдение. Он смотрит вместо того, чтобы участвовать, говорит обрывками и реагирует на решения игрока с запоздалыми эмоциональными откликами. Описан как "quiet, watchful, and deeply possessive" (тихий, наблюдательный и глубоко собственнический).',
  },
  {
    title: "Собственническая привязанность",
    text: "Когда игрок взаимодействует с другими персонажами, диалог Pierrot меняется. Он упоминает отсутствие игрока, ставит под сомнение его верность и в более поздних сценах может напрямую конфликтовать с игроком из-за других отношений.",
  },
  {
    title: "Яндере-склонности",
    text: "Анализ сообщества выявляет классические яндере-паттерны: изначальная доброта, маскирующая одержимое поведение, и эмоциональная зависимость, становящаяся контролирующей. Это интерпретация сообщества, а не официальная классификация.",
  },
  {
    title: "Движим легендой о Columbina",
    text: "Легенда о Columbina во Дне 2 даёт контекст поведения Pierrot. Так как MC похож на Columbina (убитую Harlequin), Pierrot перенёс свою одержимость на MC.",
  },
];

const evidenceRows: { fact: string; status: string; statusClass: string; detail: string }[] = [
  {
    fact: "Pierrot — один из двух главных рутов (наряду с Harlequin), представлен во Дне 1",
    status: "✓ ПОДТВЕРЖДЕНО",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "Два независимых прохождения Дня 1 проходят через контент Pierrot/Harlequin Дня 1. Источник: guide-day1-missing. Проверено 2026-09-18.",
  },
  {
    fact: "Легенда о Columbina во Дне 2 объясняет его соперничество с Harlequin (Columbina была убита Harlequin)",
    status: "◐ ОБОСНОВАНО",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "Контент магазина Дня 2 подтверждён официальным девлогом (обновление Дня 2, опубликованное 2025-12-03, источник: devlog-almost-there); повествовательная линия легенды документируется на этой странице и в прохождениях сообщества, прямой цитаты из официального источника нет. Проверено 2026-09-18.",
  },
  {
    fact: `В текущем билде ${ENDINGS_CONFIRMED} подтверждённая концовка («Missing») плюс ${ENDINGS_PLANNED} запланированных; собственная концовка Pierrot запланирована, но не реализована`,
    status: "✓ ПОДТВЕРЖДЕНО",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail: `Официальная страница itch.io: ${CURRENT_VERSION} перечисляет 1 плохую концовку в текущих функциях и 4 запланированные; концовка Pierrot указана в разделе «What is planned?». Источник: itch-page. Совпадает с ENDINGS_STATUS_SENTENCE в site-facts. Проверено 2026-09-18.`,
  },
  {
    fact: `Единственная подтверждённая концовка «Missing» (День 1) связана с рутом Harlequin, а не с рутом Pierrot`,
    status: "◐ ОБОСНОВАНО",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "Два независимых прохождения Дня 1 подтверждают, что концовка «Missing» активируется решениями Дня 1, а во Дне 2 концовок нет. Источник: guide-day1-missing. Проверено 2026-09-18.",
  },
  {
    fact: "Диалог Pierrot может меняться между повторными прохождениями (поведение с «памятью» реплеев)",
    status: "◐ СООБЩЕСТВО",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "Только сообщения сообщества — без независимой проверки и без ответа разработчицы.",
  },
  {
    fact: "Скрытые счётчики или механики сохранений управляют поведением Pierrot",
    status: "🧠 ТЕОРИЯ",
    statusClass: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail: "Интерпретативная спекуляция (например, конкретные смещения в памяти) без воспроизводимых доказательств и официальных заявлений.",
  },
];

const communityTips = [
  "Сохраняйтесь перед важными диалоговыми выборами — некоторые могут заблокировать конкретные руты",
  "Обратите внимание на легенду о Columbina во Дне 2, чтобы понять контекст",
  "День 1 задаёт динамику Pierrot против Harlequin — выбирайте осмотрительно",
  "Несколько прохождений могут раскрыть разные вариации диалогов (не проверено)",
];

const theories = [
  {
    title: "Pierrot помнит предыдущие прохождения",
    status: "△ НЕ ПРОВЕРЕНО",
    statusClass: "text-status-unverified border border-status-unverified/30 bg-status-unverified/8",
    desc: "Некоторые игроки сообщают, что диалог Pierrot меняется после повторных прохождений. Утверждения о конкретных механиках сохранений (например, скрытые счётчики по смещению 0x4A20) — неподтверждённая спекуляция сообщества. См. /theories (EN) для полного обсуждения.",
  },
  {
    title: "Смерть Columbina движет всем",
    status: "◐ ЧАСТИЧНО ПОДТВЕРЖДЕНО",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "Подтверждено, что легенда о Columbina появляется во Дне 2. Она объясняет соперничество Pierrot и Harlequin: Harlequin убил Columbina, бывшую партнёршу Pierrot. Это центральное событие, движущее историей.",
  },
];

const relatedFiles = [
  { label: "Персонаж Harlequin", href: "/ru/characters/harlequin" },
  { label: "Columbina (погибшая)", href: "/ru/characters/columbina" },
  { label: "Все концовки", href: "/ru/endings" },
  { label: "Теории", href: "/ru/theories" },
  { label: "Прохождение рута Pierrot", href: "/ru/walkthroughs/pierrot-main-route" },
];

const decisionLinks = [
  { label: "Информация о руте", href: "/ru/walkthroughs/pierrot-main-route", note: "Пошаговое прохождение рута Pierrot" },
  { label: "Статус концовок", href: "/ru/guides/endings", note: "Подтверждённые и запланированные концовки во всей игре" },
  { label: "Связанное прохождение", href: "/ru/walkthroughs/day-2", note: "Руты магазина Дня 2, где появляется легенда о Columbina" },
  { label: "Отправить улику", href: "/ru/contribute", note: "Помогите нам проверить утверждения об этом персонаже" },
];

const faqData = [
  {
    question: "Кто такой Pierrot в The Freak Circus?",
    answer:
      "Pierrot — артист ростом 198cm с золотыми глазами, описанный как тихий яндере. Он одержим MC после того, как тот защитил его от нападавшего, пока Pierrot раздавал листовки цирка.",
  },
  {
    question: "Что произошло между Pierrot и Harlequin?",
    answer:
      "Pierrot пять раз ударил ножом Harlequin. Harlequin убил и съел Columbina (бывшую партнёршу Pierrot). Так как MC похож на Columbina, Pierrot стал одержим им.",
  },
  {
    question: "Помнит ли Pierrot предыдущие прохождения?",
    answer:
      "Некоторые игроки сообщают, что диалог Pierrot будто меняется после повторных прохождений, возможно ссылаясь на предыдущие выборы. Однако это не было независимо проверено, а утверждения о конкретных механиках сохранений (вроде скрытых счётчиков) — неподтверждённая спекуляция сообщества.",
  },
  {
    question: "Есть ли у Pierrot подтверждённая концовка?",
    answer:
      "Нет. Единственная подтверждённая концовка текущего билда — «Missing» (связана с рутом Harlequin). Разработчица указала запланированную концовку для Pierrot на itch.io, но она пока не реализована.",
  },
  {
    question: "Является ли Pierrot яндере?",
    answer:
      "Анализ сообщества указывает на яндере-склонности Pierrot — собственническое, защитное, эмоционально зависимое поведение, усиливающееся, когда игрок взаимодействует с другими персонажами. Это интерпретация сообщества, а не официальная классификация.",
  },
];

export default function RuPierrotPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Навигация по якорям (статическая) */}
      <nav className="max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-32">
        <div className="flex flex-wrap gap-2 border-b border-dark-border pb-4">
          {charNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[0.55rem] tracking-widest px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pierrot-hero.webp"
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
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              ДОСЬЕ 01
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              PIERROT
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">КЛОУН</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                СТАТУС: АКТИВЕН
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                РУТ: ДОСТУПЕН
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
            {heroStats.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ КТО ТАКОЙ PIERROT? ═══ */}
      <section id="profile" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                АНАЛИЗ ОБЪЕКТА
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Кто такой Pierrot?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  КОРОТКИЙ ОТВЕТ
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Pierrot</strong> — артист ростом {PIERROT_HEIGHT} с
                  золотыми глазами, описанный как тихий яндере. Он одержим MC после того, как тот
                  защитил его от нападавшего. Его бывшую партнёршу Columbina убил (отравил и съел)
                  Harlequin. Разработчица запланировала отдельную концовку для Pierrot, но она пока не
                  реализована.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Pierrot — один из двух главных персонажей The Freak Circus, представлен во Дне 1.
                Описан как тихий, наблюдательный и глубоко собственнический. Легенда о Columbina
                во Дне 2 раскрывает историю его соперничества с Harlequin.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Некоторые участники сообщества сообщают, что диалог Pierrot может меняться между
                прохождениями, что намекает на возможное поведение с «памятью» реплеев. Однако
                конкретные механики вроде скрытых счётчиков остаются непроверенной спекуляцией
                сообщества.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pierrot-hero.webp" alt="Портрет Pierrot" className="w-full object-cover img-cinematic" />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">ПОРТРЕТ ОБЪЕКТА</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ РЕЗЮМЕ РУТА ═══ */}
      <section id="route" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ДАННЫЕ РУТА
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            Рут Pierrot
          </h2>
          <div className="space-y-4 max-w-3xl">
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ✓ ПРОВЕРЕНО
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Pierrot — один из двух главных рутов (наряду с Harlequin)</li>
                <li>• Представлен во Дне 1; история углублённо раскрывается в рутах магазина Дня 2</li>
                <li>• Легенда о Columbina во Дне 2 объясняет его соперничество с Harlequin</li>
                <li>• Игроки сообщества оценивают примерно {PLAYTIME_LABEL} на оба дня вместе</li>
              </ul>
            </div>
            <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                ? НЕ ПРОВЕРЕНО
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Неизвестно, есть ли у Pierrot несколько путей концовки в текущем билде</li>
                <li>• Конкретные триггеры диалогов и номера сцен не подтверждены независимо</li>
                <li>• Существование «диалога с памятью реплеев» — предмет дискуссии в сообществе</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ КОНЦОВКИ ═══ */}
      <section id="endings" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            СТАТУС КОНЦОВОК
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Концовки Pierrot
          </h2>

          <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-3">
              ЗАПЛАНИРОВАНО — ЕЩЁ НЕ В ИГРЕ
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">Концовка Pierrot</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              Разработчица указала запланированную концовку для Pierrot на официальной странице itch.io
              в разделе «What is planned?». Эта концовка <strong>ещё не реализована</strong> в
              текущем билде ({CURRENT_VERSION}). Разработчица также заявляет: «the script is still a
              work in progress, so no endings are fully planned yet» (сценарий всё ещё в работе,
              поэтому ни одна концовка пока не проработана окончательно).
            </p>
            <p className="text-dim-paper text-xs mt-3">Источник: itch.io ({ITCH_IO_URL})</p>
          </div>

          <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
            <div className="font-label text-[0.55rem] mb-2 text-status-unverified">ПРИМЕЧАНИЕ</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Единственная подтверждённая концовка, существующая в текущем билде, — &quot;Missing&quot;
              (плохая концовка), связанная с рутом <strong>Harlequin</strong>, а не с рутом Pierrot.
              Если у рута Pierrot есть концовка в текущем билде — это не проверено.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ ХАРАКТЕР ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            АНАЛИЗ ПОВЕДЕНИЯ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Анализ личности
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((trait, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{trait.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{trait.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ МАТРИЦА УЛИК ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            МАТРИЦА УЛИК
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Что мы на самом деле знаем?
          </h2>
          <div className="archive-card">
            <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
              ФАКТ / СТАТУС — НАЖМИТЕ НА СТРОКУ, ЧТОБЫ УЗНАТЬ ПОЧЕМУ
            </div>
            <div className="divide-y divide-dark-border/50">
              {evidenceRows.map((row) => (
                <details key={row.fact} className="group">
                  <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none group">
                    <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                      {row.fact}
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${row.statusClass}`}>
                        {row.status}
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
                      {row.detail}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ СОВЕТЫ СООБЩЕСТВА ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            СОВЕТЫ СООБЩЕСТВА
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            Играть рут Pierrot
          </h2>
          <div className="grid md:grid-cols-2 gap-3 max-w-3xl">
            {communityTips.map((step, i) => (
              <div key={i} className="archive-card flex items-start gap-3 py-3 px-4">
                <span className="font-label text-[0.5rem] shrink-0 mt-0.5" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-faint-paper text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ТЕОРИИ ═══ */}
      <section id="theories" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ТЕОРИИ СООБЩЕСТВА
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Связанные теории
          </h2>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between mb-3 gap-4">
                  <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">
              ВСЕ ТЕОРИИ (EN) →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ СВЯЗАННЫЕ ФАЙЛЫ ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            СВЯЗАННЫЕ ФАЙЛЫ
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedFiles.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ССЫЛКИ-РЕШЕНИЯ ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ЧТО МНЕ ДЕЛАТЬ ДАЛЬШЕ?
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            Продолжите своё расследование
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {decisionLinks.map((l) => (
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

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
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
        </div>
      </section>

      {/* ═══ ПОДВАЛЬНАЯ ПАНЕЛЬ ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 18 сентября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/characters" className="text-circus-red hover:opacity-80">
              ← НАЗАД К РУССКОЙ ВЕРСИИ /RU/
            </Link>
            <Link href="/characters/pierrot" className="text-faint-paper hover:text-paper">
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
