import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Трекер выхода Freak Circus День 3 — дата не анонсирована (проверено) | Русский",
  description:
    "Проверенный трекер The Freak Circus День 3: официальная дата выхода не анонсирована, публичной сборки нет. Последняя проверка по официальным источникам — подтверждённые обновления, опровержение слухов и где искать официальные новости.",
  keywords: [
    "The Freak Circus День 3 дата выхода",
    "Freak Circus v0.3",
    "выход Дня 3",
    "обновление Freak Circus",
    "День 3 подтверждён",
    "разработка Freak Circus",
    "статус Дня 3",
    "роадмап Freak Circus",
  ],
  openGraph: {
    title: "Трекер выхода Freak Circus День 3 — дата не анонсирована (проверено)",
    description:
      "Проверенный трекер The Freak Circus День 3: официальная дата выхода не анонсирована, публичной сборки нет. Подтверждённые обновления, опровержение слухов и официальные источники.",
    type: "article",
    url: "https://freak-circus.com/ru/day-3",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Трекер выхода Freak Circus День 3 — дата не анонсирована (проверено)",
    description:
      "Проверенный трекер The Freak Circus День 3: официальная дата выхода не анонсирована, публичной сборки нет. Подтверждённые обновления, опровержение слухов и официальные источники.",
  },
  alternates: {
    canonical: "https://freak-circus.com/ru/day-3",
  },
};

const LAST_VERIFIED = "2026-11-25";

/* Статус-бейджи: те же цвета, что в EN-версии (классификация из src/lib/site-facts) */
const badge = {
  confirmed: "bg-primary/15 text-primary border-primary/40",
  unknown: "bg-surface-container text-on-surface-variant border-outline/30",
  unverified: "bg-blood/10 text-blood border-blood/40",
  theory: "bg-tertiary/10 text-tertiary border-tertiary/40",
} as const;

type BadgeKind = keyof typeof badge;

function StatusBadge({ kind, children }: { kind: BadgeKind; children: React.ReactNode }) {
  return (
    <span className={`font-[JetBrains_Mono] text-[11px] px-2 py-0.5 border whitespace-nowrap ${badge[kind]}`}>
      {children}
    </span>
  );
}

const faqData = [
  {
    q: "Когда выйдет День 3 The Freak Circus?",
    a: "Официальная дата выхода не анонсирована. Разработчица не назвала ни конкретную дату, ни окно бета-доступа, ни играбельную сборку Дня 3.",
  },
  {
    q: "День 3 подтверждён?",
    a: "День 3 находится в активной разработке — это подтверждено публичным роадмапом разработчицы и еженедельными обновлениями блога. Но «в разработке» — не то же самое, что «вышло» или «дата анонсирована».",
  },
  {
    q: "День 3 в бете?",
    a: "Идёт закрытая бета: 29 октября 2026 разработчица подтвердила, что первые бета-тесты начались, а еженедельное обновление от 30 октября описывает исправление бета-частей. Открытой регистрации на бету, окна и сборки нет.",
  },
  {
    q: "Можно ли сыграть в День 3 сейчас?",
    a: `Нет. Публичной сборки, беты или раннего доступа Дня 3 не существует. Текущая публичная версия — ${CURRENT_VERSION}. Любой сайт, предлагающий загрузку Дня 3, APK или «утёкшую» сборку, непроверен и потенциально небезопасен.`,
  },
  {
    q: "Перенесутся ли мои сохранения в День 3?",
    a: "Детали совместимости сохранений разработчица не подтвердила. По типичной практике визуальных новелл сохранения могут перенестись, но это не гарантировано.",
  },
  {
    q: "Что будет в Дне 3?",
    a: "Официальный список контента не опубликован. В фанатских спекуляциях — новые концовки, расширенные руты персонажей и сюжетная линия Ticket Taker, но ничего из этого не подтверждено.",
  },
  {
    q: "Реальны ли видео о Дне 3 на YouTube?",
    a: "Нет. На момент последней проверки публичной сборки Дня 3 не существует. Видео, заявляющие, что показывают контент, утечки или разблокированные сцены Дня 3, используют поддельный, модифицированный или спекулятивный контент.",
  },
  {
    q: "Что делать, пока ждёшь День 3?",
    a: `Сыграйте текущую сборку ${CURRENT_VERSION}. В ней 1 подтверждённая концовка (Missing). Разработчица запланировала ещё ${ENDINGS_PLANNED} концовок, но ни одна пока не реализована. Читайте архив лора и сохраняйтесь перед каждым важным выбором.`,
  },
];

/* Таблица статуса релиза: пункт/статус/основание */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "Дата выхода Дня 3", kind: "unknown", status: "Не анонсировано", note: "Даты от разработчицы не было ни в какой момент" },
  { item: "Публичная играбельная сборка", kind: "unknown", status: "Нет", note: `itch.io по-прежнему отдаёт ${CURRENT_VERSION} (${RELEASED_DAYS_LABEL})` },
  { item: "Официальный анонс релиза", kind: "unknown", status: "Не сделан", note: "Нет поста о релизе на официальных каналах" },
  { item: "Прогресс разработки", kind: "confirmed", status: "Бета Дня 3 в тестировании (с октября 2026)", note: "Еженедельное обновление 06.11.2026 + краткое обновление 20.11.2026 + пост о начале беты 29.10.2026" },
  { item: "Открытая бета", kind: "unknown", status: "Недоступна", note: "Только закрытая бета; регистрация и окно не анонсированы" },
  { item: "Доступность «Главы 3»", kind: "unknown", status: "Не подтверждено", note: "«Глава 3» — комьюнити-название того же обновления Дня 3" },
];

const officiallyConfirmed = [
  "Обновление находится в активной разработке у единственной создательницы (пост с уточнением канона, 05.10.2026).",
  "Сценарий обновления завершён; остались программирование и арт (роадмап + еженедельные обновления с середины 2026).",
  "Идёт закрытая бета: первые бета-тесты начались до 29.10.2026; неделя 30.10.2026 ушла на исправление бета-частей — корректность и подача (официальные посты, 29.10.2026 / 30.10.2026).",
  "Бета Дня 3 покрывает примерно 30–40% того, что войдёт в обновление, — собственная оценка объёма разработчицы, а не график (еженедельное обновление, 16.10.2026).",
  "Разработчица хочет выпустить обновление в этом году, но прямо не может обещать дату (официальная AMA, 28.08.2026).",
  `Текущая публичная сборка — ${CURRENT_VERSION} с одной подтверждённой концовкой (Missing); ещё ${ENDINGS_PLANNED} концовок запланированы, но не реализованы (официальное планирование FAQ + проверка в игре).`,
  "Каноном считаются только официальные блоги и официальные соцсети; личные блоги модераторов — нет (заявление разработчицы, 05.10.2026).",
];

/* Наблюдение за дезинформацией: утверждение/доказательство/вердикт — без названий сайтов */
const misinformationWatch = [
  {
    claim: "«Полная загрузка Дня 3» или APK-файлы Дня 3",
    evidence: `Публичной сборки Дня 3 не существует; единственное легальное распространение — официальная страница itch.io, которая по-прежнему отдаёт ${CURRENT_VERSION} (проверено ${LAST_VERIFIED}). Нелегальные копии часто идут в комплекте с рекламным ПО.`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "ЛОЖЬ / НЕБЕЗОПАСНО",
  },
  {
    claim: "«Утечки» геймплея Дня 3 или видео с разблокированными сценами",
    evidence: "При отсутствии публичной или утёкшей сборки материал, выдаваемый за День 3, не может происходить из реальной игры. Подделки, моды и спекулятивный контент обычны для этой ниши.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "НЕ РЕАЛЬНЫЙ ГЕЙМПЛЕЙ",
  },
  {
    claim: "Конкретные даты выхода Дня 3 в социальных сетях",
    evidence: "Разработчица заявила, что фиксированного времени нет и обещать дату она не может (официальная AMA, 28.08.2026). Любая конкретная дата, не опубликованная через официальные каналы, не от разработчицы.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "НЕ ОФИЦИАЛЬНО",
  },
  {
    claim: "Детальные механики, статы и гайды по концовкам Дня 3",
    evidence: "Закрытая бета покрывает лишь ~30–40% обновления (оценка разработчицы, 16.10.2026), а диалоги ещё финализируются (30.10.2026). Гайды по «полным механикам» до релиза — спекуляция, не проверка.",
    verdict: "theory" as BadgeKind,
    verdictLabel: "СПЕКУЛЯЦИЯ",
  },
  {
    claim: "«День 3 отменён / заброшен»",
    evidence: "Опровергается еженедельными обновлениями разработки по 30.10.2026 включительно и идущей закрытой бетой (официальные посты).",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "ОПРОВЕРГНУТО",
  },
];

const officialSources = [
  {
    name: "Официальная страница itch.io",
    url: "https://garula.itch.io/the-freak-circus",
    note: "Текущая публичная сборка, файлы и единственная легальная загрузка.",
  },
  {
    name: "Официальный девлог itch.io",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "Посты о релизах и анонсы версий напрямую от разработчицы.",
  },
  {
    name: "Официальный блог TFC",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "Еженедельные обновления о разработке Дня 3 и заявления разработчицы публикуются в официальном Tumblr создательницы (@freakcircusofhorrors).",
  },
  {
    name: "Соцсети разработчицы",
    url: null,
    note: "Роадмап-Tumblr создательницы и официальные X-аккаунты. По заявлению разработчицы (05.10.2026), это каналы подтверждения канона.",
  },
];

const changeLog = [
  {
    date: "25.11.2026",
    change: "Проверены источники: добавлены краткое обновление официального блога от 20.11.2026 (значительный прогресс по обновлению; интеграция оплаты в магазине мерча работает с проблемами и тестируется; подробное обновление с изображениями обещано на следующую неделю) и возвращение Bluesky автора 24.11.2026 (анонс официальных дескматов The Freak Circus в коллаборации с EpicDesk и SnowDay Media — два дизайна, доступны до 31 декабря, скидка 20% при покупке обоих; регулярные посты по пятницам возобновляются). Статус без изменений: даты релиза нет, публичной сборки нет.",
    source: "Официальный блог TFC (краткое обновление 20.11.2026), Bluesky автора (24.11.2026)",
    reason: "Запланированная еженедельная проверка официальных каналов.",
  },
  {
    date: "18.11.2026",
    change: "Проверены источники: добавлены записи о графике официального блога — 13.11.2026 (уведомление о задержке из-за отключения электричества/связи) и 17.11.2026 (дополнение «Echoes of the Past» из голосования на Patreon, заполняющее паузу; прогресс-еженедельник всё ещё ожидается). Статус без изменений: даты релиза нет, публичной сборки нет.",
    source: "Официальный блог TFC (уведомление 13.11.2026, пост 17.11.2026)",
    reason: "Запланированная еженедельная проверка официальных каналов.",
  },
  {
    date: "2026-11-04",
    change: "Источники проверены; статус без изменений: нет даты выхода, нет публичной сборки. Добавлены заявление о закрытой бете от 29.10.2026 и еженедельное обновление от 30.10.2026.",
    source: "Официальный блог TFC (пост 29.10.2026, еженедельное обновление 30.10.2026)",
    reason: "Запланированная еженедельная проверка официальных каналов.",
  },
  {
    date: "2026-11-05",
    change: "Страница перестроена в трекер релиза: заголовок статуса проверки, таблица статуса релиза, проверенные обновления в обратной хронологии, наблюдение за дезинформацией и этот журнал изменений.",
    source: "Редакция (этот сайт)",
    reason: "Сделать статус проверки и историю обновлений явными; новых официальных фактов с последней проверки источников нет.",
  },
  {
    date: "2026-11-07",
    change: "Источники проверены: добавлено еженедельное обновление от 06.11.2026 — началось бета-тестирование Дня 3, исправляются проблемы первой бета-сборки, добавлена новая сцена с Columbina, введена новая анимация перехода между сценами с сильной тряской (будет смягчена). Статус без изменений: нет даты выхода, нет публичной сборки.",
    source: "Официальный блог TFC (еженедельное обновление 06.11.2026)",
    reason: "Запланированная еженедельная проверка официальных каналов.",
  },
];

const timelineEvents = [
  {
    date: "Начало 2025",
    signal: "Официальная страница itch.io указывает, что история продолжится ещё на один игровой день; разработка продолжается",
    source: "Официальная страница itch.io",
    status: "Официально — подтверждает направление разработки",
  },
  {
    date: "Середина 2025",
    signal: "Растёт обсуждение в сообществе; игроки начинают спрашивать о Дне 3 в комментариях itch.io и на социальных платформах",
    source: "Комментарии itch.io, Reddit, Tumblr",
    status: "Наблюдение сообщества — не сигнал релиза",
  },
  {
    date: "Конец 2025",
    signal: "Заметки, связанные с создательницей, упоминают прогресс над сценарием нового обновления",
    source: "Tumblr создательницы",
    status: "Сигнал прогресса — не публичная сборка и не дата",
  },
  {
    date: "Начало 2026",
    signal: "Создательница подтверждает: сценарий нового обновления готов; идут исправление кода и устранение мелких багов",
    source: "Tumblr создательницы / репорт сообщества",
    status: "Сигнал прогресса — сильнее, чем тишина, но не дата релиза",
  },
  {
    date: "Середина 2026",
    signal: "Видео и Shorts на YouTube используют названия вроде «утечка Дня 3» или «разблокированная сцена»",
    source: "YouTube",
    status: "Непроверенный фанатский контент — не доказательство играбельной сборки",
  },
  {
    date: "08.07.2026",
    signal: `Проверены официальная страница itch.io, девлог и Tumblr создательницы. itch.io по-прежнему отдаёт публичные файлы ${CURRENT_VERSION}; последняя видимая запись девлога — обновление китайского языка, а не уведомление о Дне 3`,
    source: "Официальный itch.io + девлог + Tumblr создательницы",
    status: "Публичная официальная сборка Дня 3 не подтверждена",
  },
  {
    date: "10.07.2026",
    signal: "Официальный блог TFC сообщает, что после чистки кода началась разработка следующего обновления; первое еженедельное обновление о разработке Дня 3 доступно на Patreon",
    source: "Официальный блог TFC",
    status: "Прогресс разработки подтверждён — не анонс играбельной сборки",
  },
  {
    date: "17.07.2026",
    signal: "Публичное еженедельное обновление: работа всё ещё близко к началу сценария Дня 3; добавлено несколько новых спрайтов, обновлены два фона, идёт длинная сцена в кафе",
    source: "Официальный блог TFC",
    status: "Подтверждённые публичные детали разработки — не анонс играбельной сборки",
  },
  {
    date: "24.07.2026",
    signal: "Публичное еженедельное обновление: хорошая часть сцены кафе уже запрограммирована; не хватает нескольких простых спрайтов, возможны временные плейсхолдеры, и эти спрайты могут быть дорисованы после бета-теста",
    source: "Официальный блог TFC",
    status: "Подтверждённый прогресс программирования — не открытая бета и не дата",
  },
  {
    date: "Проверено 03.08.2026",
    signal: "Чек-лист роадмапа создательницы отмечает завершёнными написание сценария, его правку и старые исправления кода и багов; следующий невыполненный пункт — «Начать программировать обновление»",
    source: "Роадмап Tumblr создательницы",
    status: "Подтверждённый чек-лист этапов — только прогресс, не релиз и не дата",
  },
  {
    date: "07.08.2026",
    signal: "Еженедельное обновление: добавлен ещё один небольшой участок; грубые тестовые сборки проверяют работу ветвящихся сцен; размытая карта ветвлений растёт — выборы могут менять сцены и иногда сами диалоги; существует несколько вариаций сцены кафе",
    source: "Официальный блог TFC",
    status: "Подтверждённый прогресс программирования — не анонс играбельной сборки",
  },
  {
    date: "14.08.2026",
    signal: "Еженедельное обновление: хороший прогресс в программировании диалогов; следующий шаг — определение новых ассетов: как минимум две новые иллюстрации плюс изменения фонов; любимая будущая сцена анонсирована с обещанными скриншотами",
    source: "Официальный блог TFC",
    status: "Подтверждённый прогресс программирования — не анонс играбельной сборки",
  },
  {
    date: "22.08.2026",
    signal: "Еженедельное обновление: все диалоги кафе скорректированы, сцены отполированы для темпа; сломанные ветки выборов перестроены так, чтобы работать без влияния на другие выборы; разработчица отмечает, что ещё не достигла «самой интересной части кафе»",
    source: "Официальный блог TFC",
    status: "Подтверждённый прогресс полировки и реструктуризации — не анонс играбельной сборки",
  },
  {
    date: "28.08.2026",
    signal: "Пост AMA: бета-тестирование обновления занимает значительное время; разработчица хочет выпустить обновление в этом году, но прямо не может ничего обещать",
    source: "Официальный блог TFC (AMA 2, часть 24)",
    status: "Официальное заявление об окне релиза — пожелание, не дата и не гарантия",
  },
  {
    date: "29.08.2026",
    signal: "Еженедельное обновление: разработчица работала исключительно над магазином и игрой, хороший прогресс в начальной части; объёмный перевод и настройка диалогов; выбраны новые спрайты для Harlequin, Pierrot и Jester, скриншоты опубликованы",
    source: "Официальный блог TFC",
    status: "Подтверждённый прогресс арта и программирования — не анонс играбельной сборки",
  },
  {
    date: "04.09.2026",
    signal: "Уведомление блога: на этой неделе нет AMA и еженедельного обновления (анонс команды блога, не этап разработки)",
    source: "Уведомление официального блога TFC",
    status: "Только замечание о ритме — сигнала в обе стороны нет",
  },
  {
    date: "12.09.2026",
    signal: "Еженедельное обновление: возвращение после нескольких выходных; хороший прогресс в коде, правках и фиксах; сейчас обрабатывается сложный участок с множеством выборов и ветвлений, поэтому тестирование может занять больше времени; достигнута одна из любимых частей разработчицы (скриншот обещан на следующую неделю); фоны и спрайты исправлены; фиксы спрайта Doctor запланированы, когда дойдут его сцены",
    source: "Официальный блог TFC",
    status: "Подтверждённый прогресс программирования — не анонс играбельной сборки",
  },
  {
    date: "18.09.2026",
    signal: "Еженедельное обновление: один из рутов уже почти полностью работает; исправлены визуальные баги и ошибки диалогов; начато как минимум 3–4 новых черновых скетча-плейсхолдера, с вариациями для некоторых сцен; разработчица объясняет, почему одиночные баги (например, босс-спрайт, который не появляется) могут занимать дни",
    source: "Официальный блог TFC",
    status: "Подтверждённый прогресс программирования и арта — не анонс играбельной сборки или даты",
  },
  {
    date: "25.09.2026",
    signal: "Еженедельное обновление: выборы сцены кафе потребовали больше полировки, поэтому программирование сдвинулось к следующей сцене; планируются новые скетчи и новые фоны, фоны возможно доверить соавтору, пока разработчица работает над спрайтами и кодом; разработчица сообщает, что почти на полпути по контенту, запланированному для бета-теста (самооценка, не график); неделя задержана очередной нелегальной загрузкой в Google Play — планируется официальный платный мобильный релиз в Google Play, анонс будет при выходе",
    source: "Официальный блог TFC",
    status: "Подтверждённый прогресс + заявление о бета-объёме — оценка «полпути» это не бета и не дата",
  },
  {
    date: "03.10.2026",
    signal: "Заметка разработчицы вместо еженедельного обновления: пропуск из-за завала работы; несмотря на новый арт для новых сцен, код прогрессирует хорошо; анонсирован новый официальный X-аккаунт для Японии и Кореи (@FreakCircusJPKR); возможное решение для бразильских фанов упомянуто как неопределённое; вышел новый официальный канон-комикс (разработчица описывает его как грустный)",
    source: "Официальный блог TFC («Just a Hi!»)",
    status: "Замечание о ритме + заявление о прогрессе — не анонс играбельной сборки или даты",
  },
  {
    date: "05.10.2026",
    signal: "Заявление разработчицы: подтверждает, что по-прежнему единственная создательница и разработчица TFC; уточняет границы канона — только официальные блоги и официальные соцсети считаются подтверждением канона, личные блоги модераторов не официальны; участники цирка относятся друг к другу как семья, не связаны кровью, и среди персонажей нет пар, не включающих MC; указан email поддержки (support@garulastudio.com)",
    source: "Официальный блог TFC («Neko here»)",
    status: "Официальное уточнение канона — подтверждает единственную активную разработчицу, не сигнал релиза",
  },
  {
    date: "09.10.2026",
    signal: "Еженедельное обновление: неделя ушла на код и магазин, нового арта нет (используются плейсхолдеры); объяснён рабочий процесс «сначала грубо» (сцены программируются как наброски, арт и полировка — после решений по сценам); решено добавить новую очень короткую сцену с кратким упоминанием Columbina; Columbina скоро будет спроектирована, чтобы флэшбэк-сцены имели чёткие силуэты, не раскрывая лишних деталей; также готовится что-то для бразильского фан-сообщества",
    source: "Официальный блог TFC («Weekly Quick Update - Day3»)",
    status: "Подтверждённый прогресс кода и контента — не анонс играбельной сборки или даты",
  },
  {
    date: "16.10.2026",
    signal: "Еженедельное обновление (короче): несколько дней отдыха по здоровью после стрессового периода; одна часть беты Дня 3 готова — остались ещё один путь выбора и включение ввода имени игрока перед готовностью к тесту; бета покрывает около 30–40% обновления; замечены подделки плюша Pierrot, официальный магазин — Gimme Swag",
    source: "Официальный блог TFC («Weekly Update! - Day3»)",
    status: "Подтверждённое заявление о бета-прогрессе — одна часть беты близка к тесту, не открытая бета и не дата",
  },
  {
    date: "23.10.2026",
    signal: "Еженедельное обновление: баг ввода имени всё ещё не решён, пока обходится пропуском этой части; большая часть бета-контента уже готова и работает; осталось несколько правок, затем будут добавлены переменные предыдущих выборов из Дней 2 и 3; подчёркивается, что подготовка беты (сделать выборы рабочими до готовности всего) — одна из самых времязатратных частей; добавлены интерактивные элементы фонов для атмосферы",
    source: "Официальный блог TFC («Weekly Update! - Day3»)",
    status: "Подтверждённое заявление о бета-прогрессе — большая часть бета-контента работает, не открытая бета и не дата",
  },
  {
    date: "29.10.2026",
    signal: "Пост разработчицы в сообщество («Hellu!»): первые бета-тесты уже идут, и скоро можно будет перейти к остальной части игры — описано как ещё один большой шаг к обновлению; пост также содержит заявление о правилах поведения против травли",
    source: "Официальный блог TFC (пост создательницы)",
    status: "Подтверждённое заявление о закрытой бете — идущее бета-тестирование это не открытая бета и не дата",
  },
  {
    date: "30.10.2026",
    signal: "Еженедельное обновление: неделя ушла на исправление разных частей беты, чтобы всё работало правильно и было ясно представлено; некоторые плейсхолдеры останутся на потом, но с бета-фундаментом остальная работа пойдёт заметно быстрее; часть диалогов персонажей ещё не финализирована и может измениться",
    source: "Официальный блог TFC («Weekly Update! - Day3»)",
    status: "Подтверждённое заявление о полировке беты — закрытая бета идёт, не открытая бета и не дата",
  },
  {
    date: "06.11.2026",
    signal: "Еженедельное обновление: началось бета-тестирование Дня 3; разработчица исправляет проблемы первой бета-сборки; добавлена новая сцена с Columbina; введена новая анимация перехода между сценами с сильной тряской (разработчица сообщает, что её смягчат)",
    source: "Официальный блог TFC («Weekly Update»)",
    status: "ПРОВЕРЕНО — официальный источник; прогресс бета-тестирования, не открытая бета и не дата",
  },
  {
    date: "13.11.2026",
    signal: "Уведомление в блоге (команда модераторов): у разработчицы проблемы со связью (отключение электричества), поэтому посты этой недели — включая еженедельное обновление — задерживаются",
    source: "Официальный блог TFC (уведомление)",
    status: "Только заметка о графике — без сигнала о разработке",
  },
  {
    date: "17.11.2026",
    signal: "Официальный блог опубликовал дополнительную зарисовку воспоминаний персонажа («Echoes of the Past» из серии голосований за персонажей на Patreon), чтобы заполнить паузу из-за отключения; в посте сказано, что отложенные посты ожидаются на следующий день; еженедельное обновление о прогрессе за ноябрь всё ещё не вышло",
    source: "Официальный блог TFC",
    status: "Дополнительный контент + заметка о графике — не прогресс-еженедельник и не сигнал о релизе",
  },
  {
    date: "20.11.2026",
    signal: "Краткое обновление в официальном блоге: прогресс по обновлению значительный; интеграция оплаты в магазине мерча работает с проблемами и тестируется; намечено сообщение для бразильского фандома; на выходных ожидался ещё один выпуск «Echoes of the Past»; подробное обновление с изображениями обещано «на следующей неделе»",
    source: "Официальный блог TFC («Quick Update!»)",
    status: "Краткая заметка о графике/прогрессе — подробный еженедельник всё ещё ожидается; не сигнал о релизе",
  },
  {
    date: "24.11.2026",
    signal: "Bluesky автора возобновил публикации после ~5 месяцев перерыва (3 поста): анонс официальных дескматов The Freak Circus в коллаборации с EpicDesk и SnowDay Media — два дизайна, доступны до 31 декабря, скидка 20% при покупке обоих; получен первый физический образец; автор сообщила о возобновлении регулярных постов по пятницам",
    source: "Bluesky автора (@nekoblackcat)",
    status: "Официальные новости мерча + возвращение в соцсети — без сигнала о релизе Дня 3",
  },
];

export default function RuDay3ReleaseTrackerPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + статус проверки */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ПРОВЕРКА СТАТУСА</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ВЕДЁТСЯ ФАНАТАМИ</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">СНАЧАЛА ПРОВЕРКА</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Трекер выхода Дня 3
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Вышел ли Freak Circus Day 3? Есть ли дата выхода? Что последнего подтверждённого? Три ответа — одна страница: подтверждённые факты отделены от фанатских спекуляций.
          </p>

          {/* Карточка статуса проверки */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">СТАТУС ПРОВЕРКИ</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                Последняя проверка: {LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              Официально не анонсировано.
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              Нет даты выхода, нет открытой беты, нет играбельной сборки Дня 3. Текущая публичная версия — {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}). Закрытая бета идёт.
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              Мы отслеживаем официальные анонсы и отделяем подтверждённую информацию от фанатских спекуляций. Дата выше меняется только после реальной проверки официальных источников — никогда ради имитации свежести.
            </p>
          </div>
        </div>
      </section>

      {/* Подписка на уведомление о Дне 3 */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* Статус релиза */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Статус релиза</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Каждая строка отвечает на один конкретный вопрос. Всё без официального источника помечено <StatusBadge kind="unknown">НЕ АНОНСИРОВАНО</StatusBadge> или <StatusBadge kind="theory">СПЕКУЛЯЦИЯ</StatusBadge> — мы не заполняем пробелы догадками.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Пункт</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Статус</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Основание</th>
                </tr>
              </thead>
              <tbody>
                {releaseStatusRows.map((row) => (
                  <tr key={row.item} className="border-b border-outline/10">
                    <td className="p-4 text-foreground font-bold">{row.item}</td>
                    <td className="p-4">
                      <StatusBadge kind={row.kind}>{row.status}</StatusBadge>
                    </td>
                    <td className="p-4 text-on-surface-variant text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Что делать, пока даты нет */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Даты всё ещё нет? Выберите, что делать дальше</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Большинство посетителей приходят сюда за одним ответом: День 3 пока не подтверждён как публично играбельный. Не тратьте время на сайты слухов — выберите действие под свою цель.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/ru/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">СЫГРАТЬ СЕЙЧАС</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Играть текущую сборку</h3>
              <p className="text-on-surface-variant text-sm">Сыграйте официальную сборку {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}) через официальный источник. Избегайте APK, зеркал и перезалитых загрузок.</p>
            </Link>
            <Link href="/ru/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">ПРОЙТИ</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Открыть все концовки</h3>
              <p className="text-on-surface-variant text-sm">1 подтверждённая концовка (Missing). Разработчица запланировала ещё {ENDINGS_PLANNED} концовок, но ни одна пока не реализована. Сохраняйтесь перед каждым важным выбором, чтобы подготовиться к будущим обновлениям.</p>
            </Link>
            <Link href="/ru/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">ПОДГОТОВИТЬСЯ</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Настроить сохранения</h3>
              <p className="text-on-surface-variant text-sm">Создайте отдельные сохранения для каждого рута. Участники сообщества спекулируют о скрытом счётчике истории игрока, но это непроверено.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Что официально подтверждено */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Что официально подтверждено?</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Только утверждения, прослеживаемые до официального источника. Каждый пункт называет своё основание.
          </p>
          <ul className="space-y-3">
            {officiallyConfirmed.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 bg-surface-container border border-outline/20 p-4">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-on-surface text-sm leading-relaxed">{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Последние проверенные обновления（倒序） */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Последние проверенные обновления</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Обратная хронология — сначала новейшее. Каждая запись фиксирует дату, сигнал, источник и то, какой вес ей можно дать.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[...timelineEvents].reverse().map((event, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {event.date}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">{event.signal}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-on-surface-variant text-xs">Источник: {event.source}</span>
                  <span className="text-on-surface-variant text-xs">Статус: {event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Наблюдение за дезинформацией */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Наблюдение за дезинформацией</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Распространённые утверждения, проверенные по верифицируемым доказательствам. Мы разбираем утверждения, а не другие сайты.
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">ДОКАЗАТЕЛЬСТВО</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Где проверять официальные новости */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Где проверять официальные новости</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Это единственные каналы, чьи заявления мы считаем подтверждёнными. Если утверждение нельзя отследить сюда, оно остаётся непроверенным.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {officialSources.map((s) => (
              <div key={s.name} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-foreground font-bold mb-2">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {s.name} ↗
                    </a>
                  ) : (
                    s.name
                  )}
                </h3>
                <p className="text-on-surface-variant text-sm">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Журнал изменений */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Журнал изменений</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Что изменилось на этой странице, когда и почему. Дата «последней проверки» вверху меняется только тогда, когда здесь зафиксирована реальная проверка источников.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Дата</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Изменение</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Источник</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Причина</th>
                </tr>
              </thead>
              <tbody>
                {[...changeLog].reverse().map((row, i) => (
                  <tr key={i} className="border-b border-outline/10 align-top">
                    <td className="p-3 font-[JetBrains_Mono] text-xs text-primary whitespace-nowrap">{row.date}</td>
                    <td className="p-3 text-on-surface text-xs">{row.change}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.source}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Частые вопросы</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <details key={i} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">expand_more</span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Связанные гайды */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">Связанные гайды</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/ru/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Прохождение Дня 2 →</Link>
            <Link href="/ru/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Все концовки →</Link>
            <Link href="/ru/guides/save-resume" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Гайд по сохранениям →</Link>
            <Link href="/ru/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Персонажи →</Link>
            <Link href="/ru/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
          </div>
        </div>
      </section>

      {/* Примечание футера */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Последняя проверка: {LAST_VERIFIED}.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ (RU)
            </Link>
            <Link
              href="/day-3-release-date"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ru" />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                mainEntity: faqData.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />

    </main>
  );
}
