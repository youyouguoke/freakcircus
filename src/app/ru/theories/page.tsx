import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  DEVELOPER,
  ITCH_IO_URL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--circus-red)";

export const metadata: Metadata = {
  title: "Теории The Freak Circus — анализ хронологии и скрытый лор | Русский",
  description:
    "Полный гайд по теориям The Freak Circus. Разбираем теорию цикла Pierrot, теорию осведомлённости Doctor, искажение хронологии, скрытый лор, глитчи памяти и расследования сообщества. Все фанатские теории объяснены с доказательствами и анализом.",
  keywords: [
    "The Freak Circus теории",
    "The Freak Circus лор",
    "The Freak Circus хронология",
    "The Freak Circus скрытый смысл",
    "теория Pierrot",
    "теория Doctor",
    "искажение хронологии",
    "глитч памяти",
    "скрытый лор",
    "фанатские теории",
    "теория цикла",
    "аномалия повторного прохождения",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/theories" },
  openGraph: {
    title: "Теории The Freak Circus — анализ хронологии и скрытый лор",
    description:
      "Полный гайд по теориям The Freak Circus. Теория цикла Pierrot, осведомлённость Doctor, искажение хронологии, скрытый лор и расследования сообщества.",
    type: "website",
    url: "https://freak-circus.com/ru/theories",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Теории The Freak Circus — гайд по лору и фанатским теориям | Freak Circus Hub",
    description:
      "Полный гайд по теориям The Freak Circus. Все фанатские теории объяснены с доказательствами и анализом.",
  },
};

const heroStats = [
  { label: "ТЕОРИЙ СООБЩЕСТВА", value: "6" },
  { label: "ЧАСТИЧНО ПОДТВЕРЖДЕНО", value: "1" },
  { label: "ПОДТВЕРЖДЕНО РАЗРАБОТЧИЦЕЙ", value: "0" },
];

const evidenceWall = [
  { id: "T_04", title: "Цикл Pierrot", href: "#теории" },
  { id: "T_11", title: "Знает ли Doctor?", href: "#теории" },
  { id: "T_07", title: "Глитч памяти", href: "#теории" },
  { id: "T_15", title: "Гайд по всем концовкам", href: "/ru/walkthroughs/all-endings-guide" },
  { id: "T_22", title: "Теория маски", href: "#теории" },
  { id: "T_??", title: "Испорчено", href: "#теории" },
];

const theories = [
  {
    id: "T_01",
    title: "Pierrot и Harlequin — зеркала",
    status: "🧠 ТЕОРИЯ",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Pierrot / Harlequin",
    desc: "Некоторые фанаты предполагают, что Pierrot и Harlequin представляют две стороны одной личности: один запечатывает боль внутри, другой выплёскивает её наружу. Легенда о Columbina во Дне 2 частично это подтверждает, но это по-прежнему непроверенная спекуляция.",
    tags: ["Теория персонажа", "Не проверено"],
  },
  {
    id: "T_02",
    title: "Цирк — это цикл",
    status: "🧠 ТЕОРИЯ",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Все",
    desc: "Некоторые игроки считают, что структура игры (День 1 → День 2 → концовки → повторное прохождение) намекает на повествовательный цикл. Неизвестно, это игровая механика или явление внутри вселенной. Ни один официальный источник это не подтвердил и не опроверг.",
    tags: ["Мета-теория", "Не проверено"],
  },
  {
    id: "T_03",
    title: "Смерть Columbina движет всем",
    status: "◐ ОБОСНОВАНО",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    character: "Columbina",
    desc: "Подтверждено, что легенда о Columbina существует во Дне 2 и объясняет соперничество Pierrot и Harlequin. Однако конкретные детали её смерти и её повествовательное значение за пределами соперничества не были независимо проверены.",
    tags: ["Лор-теория", "Частично подтверждено"],
  },
  {
    id: "T_04",
    title: "Doctor знает больше, чем показывает",
    status: "🧠 ТЕОРИЯ",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Doctor",
    desc: "Члены сообщества предполагают, что Doctor обладает мета-осведомлённостью о событиях игры. Основание — его роль наблюдателя в контенте Дня 2. Ни один конкретный диалог или игровые данные не подтвердили поведение, ломающее четвёртую стену.",
    tags: ["Теория персонажа", "Не проверено"],
  },
  {
    id: "T_05",
    title: "Запланированные концовки образуют паттерн (непроверенная теория)",
    status: "🧠 ТЕОРИЯ",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Все",
    desc: `С ${ENDINGS_PLANNED} запланированными концовками, перечисленными разработчицей (пока не в игре), некоторые фанаты предполагают, что они могут представлять разные тематические ответы цирку (принятие, отказ, превосходство). Это чистая спекуляция: ни один официальный источник не называл и не описывал концовки.`,
    tags: ["Теория концовок", "Не проверено"],
  },
  {
    id: "T_06",
    title: "День 3 раскроет правду",
    status: "🧠 ТЕОРИЯ",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Все",
    desc: "День 3 подтверждён как запланированный, но не опубликованный. Некоторые фанаты ждут, что он ответит на вопросы Дней 1 и 2, оставшиеся без ответа. Разработчица заявила, что сценарий готов, а программирование продолжается. Конкретные детали контента официально не раскрывались.",
    tags: ["Будущий контент", "Не проверено"],
  },
];

const theoryConnections = [
  {
    from: "Смерть Columbina",
    to: "Соперничество Pierrot и Harlequin",
    relation: "объясняет (✓ подтверждено)",
  },
  {
    from: "Соперничество Pierrot и Harlequin",
    to: "Теория множественных концовок",
    relation: "намекает",
  },
  {
    from: "Руты шатров Дня 2",
    to: "Персонажные концовки",
    relation: "поддерживает",
  },
  {
    from: "4 запланированные концовки (пока не в игре)",
    to: "Теория концовок по рутам",
    relation: "предполагает",
  },
  {
    from: "День 3 запланирован",
    to: "Новые концовки впереди",
    relation: "подтверждено разработчицей",
  },
];

const verifiedFacts = [
  { category: "Персонажи", fact: "Pierrot и Harlequin — две главные фигуры (День 1)" },
  { category: "Персонажи", fact: "Jester, Doctor и Ticket Taker появляются во Дне 2" },
  { category: "Лор", fact: "Columbina мертва — её убил Harlequin" },
  { category: "Лор", fact: "Легенда о Columbina объясняет соперничество Pierrot и Harlequin" },
  { category: "Концовки", fact: "1 подтверждённая концовка: «Missing» (плохая концовка)" },
  {
    category: "Концовки",
    fact: `${ENDINGS_PLANNED} запланированные концовки с itch.io (Pierrot, Harlequin, Протагонист и «Все вместе») — пока не реализованы`,
  },
  { category: "Структура", fact: "Дни 1 и 2 выпущены, День 3 запланирован" },
  { category: "Структура", fact: `Игра в версии ${CURRENT_VERSION}, активно разрабатывается` },
];

const unverifiedClaims = [
  {
    claim: "Скрытая механика файлов сохранений",
    desc: "Некоторые игроки утверждают, что игра отслеживает данные между прохождениями через скрытые счётчики в файлах сохранений. Спекуляция сообщества о смещениях (например, 0x4A20) — ◐ СООБЩЕСТВО, независимой проверки нет.",
  },
  {
    claim: "Диалоги, ломающие четвёртую стену",
    desc: "Сообщения о персонажах, обращающихся к игроку (не к протагонисту) или упоминающих предыдущие прохождения. Возможно, искажённая память или миф сообщества.",
  },
  {
    claim: "Датамайн неиспользуемого контента",
    desc: "Утверждения о неиспользуемых файлах игры с вырезанными концовками, скрытыми рутами или посланиями разработчицы. Проверенных результатов датамайна не опубликовано.",
  },
  {
    claim: "Архитектура меняется между прохождениями",
    desc: "Некоторые игроки сообщают, что окружение меняется после нескольких прохождений. Это может быть как подтверждающее искажение, так и реальная скрытая механика.",
  },
];

const symbolAnalyses = [
  {
    title: "Зеркало",
    status: "◐ ОБОСНОВАНО",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "Сцена с зеркалом во Дне 2 — подтверждённый сюжетный момент. Сообщество трактует зеркала как саморефлексию, двойственность личности и соперничество Pierrot и Harlequin.",
  },
  {
    title: "Розовый билет",
    status: "△ НЕ ПРОВЕРЕНО",
    statusClass: "text-yellow-500 border border-yellow-500/30 bg-yellow-500/8",
    desc: "Розовый билет появляется во Дне 1 в сцене кафе. Его значение за пределами сюжетной функции неизвестно. Спекуляции сообщества о цветовой символике не проверены.",
  },
  {
    title: "Цирковые шатры",
    status: "◐ ОБОСНОВАНО",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "День 2 вводит руты по шатрам. Каждый шатёр содержит контент разных персонажей. Есть ли у шатров символический смысл за пределами повествовательной функции — неизвестно.",
  },
  {
    title: "Легенда о Columbina",
    status: "✓ ПОДТВЕРЖДЕНО",
    statusClass: "text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8",
    desc: "История Columbina — самый символически насыщенный подтверждённый элемент игры. Её смерть от рук Harlequin движет центральным конфликтом; сообщество трактует её как утрату невинности.",
  },
];

const openQuestions = [
  "Что представляют собой 4 запланированные концовки?",
  "Отслеживает ли игра поведение игрока между прохождениями?",
  "Что День 3 добавит к истории?",
  "Существует ли «истинная» концовка, требующая прохождения всех рутов?",
  "Каково значение сцены с зеркалом во Дне 2?",
  "Есть ли ещё не открытые скрытые механики?",
];

const timelineEvents = [
  { year: "2024", event: "Первый релиз The Freak Circus — контент Дня 1 с Pierrot и Harlequin" },
  { year: "2024-25", event: "Обновление Дня 2 — руты шатров, легенда о Columbina, персонажи Jester, Doctor и Ticket Taker" },
  { year: "2025", event: "Сообщество подтверждает «Missing» как единственную именованную концовку" },
  { year: "2025-26", event: `Разработчица перечисляет ${ENDINGS_PLANNED} запланированные концовки на itch.io — ни одна пока не реализована` },
  { year: "2026", event: "День 3 запланирован, но не выпущен — сценарий готов, программирование продолжается" },
];

const communityTopics = [
  {
    topic: "Что представляют собой 4 запланированные концовки?",
    desc: `Самый обсуждаемый вопрос. Разработчица перечислила ${ENDINGS_PLANNED} запланированные концовки на itch.io (Pierrot, Harlequin, Протагонист и «Все вместе»). Ни одна не реализована в текущей сборке.`,
  },
  {
    topic: "Значение сцены с зеркалом",
    desc: "Сцена с зеркалом во Дне 2 подтверждена. Сообщество спорит о её повествовательном значении и скрытых механиках.",
  },
  {
    topic: "Ожидания от Дня 3",
    desc: "День 3 подтверждён как запланированный. Сообщество строит догадки о новом контенте, концовках и поворотах сюжета.",
  },
  {
    topic: "Полная история Columbina",
    desc: "Смерть Columbina подтверждена, но полные детали её истории и влияния на повествование остаются предметом расследований сообщества.",
  },
];

const relatedEndings = [
  { name: "«Missing» (плохая концовка)", status: "ПОДТВЕРЖДЕНО", statusClass: "text-status-confirmed" },
  { name: "Концовка Pierrot", status: "ЗАПЛАНИРОВАНО", statusClass: "text-amber-400" },
  { name: "Концовка Harlequin", status: "ЗАПЛАНИРОВАНО", statusClass: "text-amber-400" },
  { name: "Концовка Протагониста", status: "ЗАПЛАНИРОВАНО", statusClass: "text-amber-400" },
  { name: "«Все вместе»", status: "ЗАПЛАНИРОВАНО", statusClass: "text-amber-400" },
];

const relatedFiles = [
  { label: "Columbina", href: "/ru/characters/columbina" },
  { label: "Все персонажи", href: "/ru/characters" },
  { label: "Все концовки", href: "/ru/endings" },
  { label: "Прохождения", href: "/ru/walkthroughs" },
  { label: "Pierrot помнит руты", href: "/ru/theories/pierrot-remembers-routes" },
  { label: "Лор", href: "/ru/lore" },
];

const faqData = [
  {
    question: "Подтвердила ли разработчица какую-нибудь теорию?",
    answer: `Нет. Разработчица напрямую не подтвердила и не опровергла ни одну теорию сообщества. Игра находится в активной разработке (${CURRENT_VERSION}), День 3 запланирован, но не опубликован.`,
  },
  {
    question: "Помнит ли Pierrot предыдущие прохождения?",
    answer:
      "Это непроверенная теория сообщества. Некоторые игроки сообщают, что диалог Pierrot меняется после нескольких прохождений, но ни скрытый счётчик, ни механика памяти не были независимо проверены. Утверждения о конкретных смещениях в файлах сохранений (например, 0x4A20) — ◐ СООБЩЕСТВО: спекуляция сообщества, не подтверждённая независимой проверкой.",
  },
  {
    question: "Что такое легенда о Columbina?",
    answer:
      "Подтверждено, что легенда о Columbina появляется во Дне 2. Она объясняет историю соперничества Pierrot и Harlequin. Columbina — погибший персонаж, убитый Harlequin. Проверено по прохождениям на YouTube.",
  },
  {
    question: "Ответит ли День 3 на вопросы без ответа?",
    answer:
      "День 3 подтверждён как запланированный, но пока не опубликованный. Разработчица заявила, что сценарий готов, а программирование продолжается. Конкретные детали контента официально не раскрывались. Неизвестно, решит ли он открытые вопросы сообщества.",
  },
  {
    question: "Сколько концовок в игре?",
    answer: `В текущей сборке ${ENDINGS_CONFIRMED} подтверждённая концовка: «Missing» (плохая концовка). Разработчица перечислила ${ENDINGS_PLANNED} запланированные концовки на itch.io (Pierrot, Harlequin, Протагонист и «Все вместе»), но ни одна из них пока не реализована. Разработчица заявляет: "the script is still a work in progress, so no endings are fully planned yet" (сценарий всё ещё в разработке, поэтому ни одна концовка пока не спланирована полностью).`,
  },
];

export default function RuTheoriesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-theories.webp"
            alt=""
            className="w-full h-full object-cover opacity-30 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void-black/60 via-void-black/70 to-void-black" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              ТЕОРИИ СООБЩЕСТВА
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              ТЕОРИИ
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              СПЕКУЛЯЦИИ И АНАЛИЗ ФАНАТОВ
            </p>
            <p className="text-faint-paper text-sm leading-relaxed max-w-2xl mb-8">
              Теории сообщества о The Freak Circus — визуальной новелле психологического
              хоррора 18+ от {DEVELOPER}. Ни одна из этих теорий не подтверждена. День 3
              запланирован, но не опубликован.
            </p>
            <div className="grid grid-cols-3 gap-px bg-dark-border max-w-2xl">
              {heroStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-display text-3xl mb-1" style={{ color: accent }}>
                    {item.value}
                  </div>
                  <div className="font-label text-[0.5rem] text-faint-paper">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ СТЕНА ДОКАЗАТЕЛЬСТВ ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            СТЕНА ДОКАЗАТЕЛЬСТВ // СОВЕРШЕННО СЕКРЕТНО
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {evidenceWall.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="block bg-archive-black border border-dark-border p-6 hover:border-circus-red transition-colors group"
              >
                <div className="font-label text-xs text-faint-paper mb-2">search</div>
                <div className="font-label text-2xl mb-1" style={{ color: accent }}>
                  {t.id}
                </div>
                <div className="font-heading text-sm font-bold text-paper">{t.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ГЛАВНАЯ ТЕОРИЯ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ГЛАВНАЯ ТЕОРИЯ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Смерть Columbina — ключ
          </h2>
          <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-6">
            ◐ ОБОСНОВАНО
          </div>
          <p className="text-faint-paper text-sm leading-relaxed mb-6">
            Единственная теория с частично проверенной поддержкой: легенда о Columbina во Дне 2
            подтверждена как объяснение соперничества Pierrot и Harlequin. Columbina была убита
            Harlequin, и это событие движет центральным конфликтом игры.
          </p>
          <div className="archive-card">
            <h3 className="font-heading text-lg font-bold text-paper mb-3">Что мы знаем</h3>
            <ul className="space-y-2 text-faint-paper text-sm">
              <li>• Columbina — погибший персонаж — подтверждено разработчицей</li>
              <li>• Легенда о Columbina появляется во Дне 2 — подтверждено прохождениями на YouTube</li>
              <li>• Объясняет, почему Pierrot и Harlequin — соперники — подтверждено несколькими источниками</li>
              <li>• Конкретные детали её смерти и более широкое значение остаются непроверенными</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ АРХИВ ТЕОРИЙ ═══ */}
      <section id="теории" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            АРХИВ ТЕОРИЙ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            6 теорий сообщества
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Фанатские теории о The Freak Circus. Ни одна не подтверждена разработчицей. Это
            спекуляции сообщества, основанные на наблюдениях за геймплеем. Метки{" "}
            <strong className="text-paper">🧠 ТЕОРИЯ</strong> — интерпретации сообщества:
            <strong className="text-paper"> их нельзя считать фактами</strong>.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {theories.map((t) => (
              <div key={t.id} className="archive-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-label text-xs" style={{ color: accent }}>
                    {t.id}
                  </span>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                <div className="font-label text-[0.55rem] text-faint-paper mb-3">
                  СУБЪЕКТ: {t.character}
                </div>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[0.5rem] text-faint-paper border border-dark-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ СВЯЗИ ТЕОРИЙ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            СВЯЗИ ТЕОРИЙ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Как связаны теории
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Как основные теории сообщества связаны друг с другом. Все связи спекулятивны.
          </p>
          <div className="archive-card p-6">
            <div className="space-y-4">
              {theoryConnections.map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-faint-paper flex-1 text-right">{c.from}</span>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border border-circus-red/30 text-circus-red bg-circus-red/8 shrink-0">
                    {c.relation}
                  </span>
                  <span className="text-faint-paper flex-1">{c.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ЧТО МЫ ДЕЙСТВИТЕЛЬНО ЗНАЕМ ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ЧТО МЫ ДЕЙСТВИТЕЛЬНО ЗНАЕМ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Проверенные факты
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Проверенные факты о The Freak Circus, которые лежат в основе теорий сообщества.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {verifiedFacts.map((item, i) => (
              <div key={i} className="archive-card p-4 flex items-start gap-3">
                <span className="font-label text-[0.5rem] text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8 px-2 py-0.5 uppercase shrink-0">
                  {item.category}
                </span>
                <span className="text-faint-paper text-sm">{item.fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ НЕПРОВЕРЕННЫЕ УТВЕРЖДЕНИЯ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            НЕПРОВЕРЕННЫЕ УТВЕРЖДЕНИЯ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Непроверенные утверждения
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Утверждения, которые циркулируют в сообществе, но НЕ были независимо проверены.
            Относитесь к ним скептически.
          </p>
          <div className="space-y-4">
            {unverifiedClaims.map((item, i) => (
              <div key={i} className="archive-card p-6 border-l-4 border-l-amber-500/40">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="font-heading text-lg font-bold text-paper">{item.claim}</h3>
                  <span className="font-label text-[0.5rem] text-amber-400 uppercase">
                    НЕ ПРОВЕРЕНО
                  </span>
                </div>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ АНАЛИЗ СИМВОЛОВ ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            АНАЛИЗ СИМВОЛОВ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Повторяющиеся символы
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Повторяющиеся символы в The Freak Circus, которые сообщество выявило. Интерпретации
            спекулятивны.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {symbolAnalyses.map((s, i) => (
              <div key={i} className="archive-card p-6">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="font-heading text-lg font-bold text-paper">{s.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${s.statusClass}`}>
                    {s.status}
                  </span>
                </div>
                <p className="text-faint-paper text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ОТКРЫТЫЕ ВОПРОСЫ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ОТКРЫТЫЕ ВОПРОСЫ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Вопросы без ответа
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Вопросы о The Freak Circus, которые сообщество всё ещё исследует.
          </p>
          <div className="space-y-3">
            {openQuestions.map((q, i) => (
              <div key={i} className="archive-card p-4 flex items-center gap-3">
                <span className="font-label text-xs text-faint-paper shrink-0">Q{i + 1}</span>
                <span className="text-faint-paper text-sm">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ПОДТВЕРЖДЁННАЯ ХРОНОЛОГИЯ ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ПОДТВЕРЖДЁННАЯ ХРОНОЛОГИЯ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Хронология игры и сообщества
          </h2>
          <div className="space-y-4">
            {timelineEvents.map((e, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-label text-xs shrink-0 w-16 pt-0.5" style={{ color: accent }}>
                  {e.year}
                </span>
                <span className="text-faint-paper text-sm">{e.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ОБСУЖДЕНИЕ СООБЩЕСТВА ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ОБСУЖДЕНИЕ СООБЩЕСТВА
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Что обсуждает сообщество
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Сообщество The Freak Circus активно на Reddit (r/TheFreakCircus), YouTube и Discord.
            Вот основные темы обсуждений:
          </p>
          <div className="space-y-4">
            {communityTopics.map((item, i) => (
              <div key={i} className="archive-card p-6">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{item.topic}</h3>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ СВЯЗАННЫЕ КОНЦОВКИ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            СВЯЗАННЫЕ КОНЦОВКИ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Статус концовок
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {relatedEndings.map((e) => (
              <Link
                key={e.name}
                href="/ru/endings"
                className="archive-card flex items-center justify-between hover:border-circus-red transition-colors"
              >
                <span className="font-heading text-sm font-bold text-paper">{e.name}</span>
                <span className={`font-label text-[0.55rem] ${e.statusClass}`}>{e.status}</span>
              </Link>
            ))}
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

      {/* ═══ ОТПРАВИТЬ РАССЛЕДОВАНИЕ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            НОВАЯ ЗАПИСЬ АРХИВА
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Отправить новое расследование
          </h2>

          <div className="border border-dark-border bg-void-black p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  НАЗВАНИЕ ТЕОРИИ
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Введите название теории..."
                />
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  ЦЕНТРАЛЬНЫЙ ПЕРСОНАЖ
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Какой персонаж?"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  УРОВЕНЬ УВЕРЕННОСТИ
                </label>
                <select className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none">
                  <option>Принято сообществом</option>
                  <option>Спорная</option>
                  <option>Не проверено</option>
                  <option>Испорчено</option>
                </select>
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  УСЛОВИЯ ПОВТОРНОГО ПРОХОЖДЕНИЯ (ЕСЛИ ПРИМЕНИМО)
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Число циклов, требования рута..."
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                РЕЗЮМЕ ДОКАЗАТЕЛЬСТВ
              </label>
              <textarea
                className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none h-32 resize-none"
                placeholder="Опиши свои доказательства и наблюдения..."
              ></textarea>
            </div>

            <button className="px-6 py-3 border border-circus-red text-circus-red hover:bg-circus-red hover:text-void-black transition-colors font-label text-[0.6rem] tracking-widest">
              ОТПРАВИТЬ РАССЛЕДОВАНИЕ
            </button>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ЧАСТЫЕ ВОПРОСЫ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            FAQ по теориям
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
          <p className="text-dim-paper text-xs mt-6">
            Источник данных о концовках и версии: itch.io ({ITCH_IO_URL}).
          </p>
        </div>
      </section>

      {/* ═══ ФИНАЛ ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              BRANCH_09
            </span>
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              LOOP_FAILED
            </span>
          </div>
          <h2
            className="font-archive text-3xl md:text-5xl mb-4"
            style={{ color: accent }}
          >
            Некоторые теории слишком много объясняют
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl mx-auto">
            Исследуй скрытые руты, аномалии повторных прохождений и погребённые
            психологические паттерны в архиве The Freak Circus.
          </p>
          <Link
            href="/lore"
            className="inline-block px-6 py-3 border border-circus-red font-label text-[0.6rem] tracking-widest hover:bg-circus-red hover:text-void-black transition-colors"
          >
            ПРОДОЛЖИТЬ РАССЛЕДОВАНИЕ (EN) →
          </Link>
        </div>
      </section>

      {/* ═══ ПОДВАЛ ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 13 октября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ НА РУССКОМ /RU/
            </Link>
            <Link href="/theories" className="text-faint-paper hover:text-paper">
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
