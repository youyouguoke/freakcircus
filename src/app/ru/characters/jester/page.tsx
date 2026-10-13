import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { ENDINGS_CONFIRMED, ENDINGS_TOTAL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--jester)";

/* ─── Статусы доказательности (классы как в EN EvidenceTag) ─── */
const STATUS_STYLES: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNVERIFIED: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  THEORY: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const STATUS_LABELS_RU: Record<string, string> = {
  VERIFIED: "ПОДТВЕРЖДЕНО",
  SUPPORTED: "ПОДДЕРЖИВАЕТСЯ",
  COMMUNITY: "СООБЩЕСТВО",
  UNVERIFIED: "НЕ ПРОВЕРЕНО",
  THEORY: "ТЕОРИЯ",
  UNKNOWN: "НЕИЗВЕСТНО",
};

function EvidenceTagRu({ status }: { status: string }) {
  return (
    <span
      className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${STATUS_STYLES[status] ?? STATUS_STYLES.UNKNOWN}`}
      data-evidence-status={status}
    >
      {STATUS_LABELS_RU[status] ?? status}
    </span>
  );
}

export const metadata: Metadata = {
  title: "Jester в The Freak Circus — гайд по персонажу и статус рута | Русский",
  description:
    "Jester — персонаж Дня 2 в The Freak Circus: ни подтверждённого играбельного рута, ни концовки. Известные появления, проверенный статус и сообщения сообщества.",
  keywords: [
    "The Freak Circus Jester",
    "Jester персонаж",
    "Jester гайд",
    "персонажи Freak Circus",
  ],
  openGraph: {
    title: "Jester в The Freak Circus — гайд по персонажу и статус рута",
    description:
      "Jester — персонаж Дня 2 в The Freak Circus: ни подтверждённого играбельного рута, ни концовки. Известные появления, проверенный статус и сообщения сообщества.",
    type: "article",
    url: "https://freak-circus.com/ru/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/ru/characters/jester" },
};

/* ─── Профиль ─── */
const profile = {
  role: "ШУТ",
  status: "НЕИЗВЕСТЕН",
  route: "НЕ ПОДТВЕРЖДЁН",
};

/* ─── Появления во Дне 2 ─── */
const day2Sightings = [
  {
    scene: "Сообщения сообщества",
    detail:
      "Игроки сообщают о встречах с Jester в разных сценах Дня 2 — включая отражения в Зале Зеркал и появления на периферии кадра. Конкретные детали сцен и механики не проверены по текущей сборке игры.",
    confidence: "unverified",
  },
  {
    scene: "Присутствие в повествовании",
    detail:
      "Jester, судя по всему, существует на гранях сюжетов других персонажей — комментирует, а не действует напрямую. Является ли это отдельным рутом или частью общей структуры повествования — не подтверждено.",
    confidence: "unverified",
  },
];

/* ─── Связи с персонажами ─── */
const connections = [
  {
    name: "Ticket Taker",
    href: "/characters/ticket-taker",
    relation: "Предполагаемая связь",
    detail:
      "Сообщество строит догадки о возможной связи между Jester и Ticket Taker: оба появляются на гранях рутов других персонажей. Одно ли это существо, родственники или совершенно разные персонажи — не проверено.",
    confidence: "unverified",
  },
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "Непроверенное взаимодействие",
    detail:
      "Некоторые сообщения сообщества предполагают, что Jester и The Doctor могут взаимодействовать в контенте Дня 2. Характер и значимость любой связи не проверены.",
    confidence: "unverified",
  },
  {
    name: "Columbina",
    href: "/characters/columbina",
    relation: "Упоминание в предыстории",
    detail:
      "Jester может упоминать или быть связан с предысторией Columbina. Осмысленная ли это сюжетная связь или случайность — не проверено.",
    confidence: "unverified",
  },
  {
    name: "Harlequin",
    href: "/characters/harlequin",
    relation: "Непроверенная динамика",
    detail:
      "Сообщество строит догадки об отношениях Jester и Harlequin. Страх, подчинение, соперничество или отсутствие особой динамики — не проверено.",
    confidence: "unverified",
  },
];

/* ─── Матрица доказательств ─── */
const evidenceRows = [
  {
    fact: "Jester был добавлен как новый персонаж для взаимодействия в обновлении Дня 2",
    status: "VERIFIED",
    detail:
      "Официальный девлог «Almost there!» (ноябрь 2025): обновление Дня 2 официально знакомит с Ticket Taker, Jester и The Doctor; Jester указан как новый персонаж для взаимодействия. День 2 вышел 03.12.2025. Проверено 18.09.2026.",
  },
  {
    fact: "Jester появляется в сцене плохой концовки «Missing» Дня 1",
    status: "SUPPORTED",
    detail:
      "Девлог гласит, что игроки могут помнить троих «из плохой концовки Missing» на Дне 1; концовка Missing предшествует Дню 2 согласно двум независимым прохождениям Дня 1. Проверено 18.09.2026.",
  },
  {
    fact: "У Jester нет подтверждённой концовки, привязанной к отдельному руту",
    status: "VERIFIED",
    detail:
      "На itch.io в разделе «Current Features» в v0.2 указана ровно 1 плохая концовка (концовка «Missing» Дня 1) и 4 запланированные; концовки рута Jester в игре нет. Проверено 18.09.2026.",
  },
  {
    fact: "Сообщения сообщества о появлениях во Дне 2 (отражения в Зале Зеркал, появления на периферии)",
    status: "COMMUNITY",
    detail:
      "Несколько независимых сообщений игроков, но без проверки по текущей сборке игры. Сообщения сообщества.",
  },
  {
    fact: "Плейсхолдер-файлы диалогов с пометкой 'JESTER_ROUTE' есть в данных игры, но пусты",
    status: "COMMUNITY",
    detail:
      "Как указано в этом деле, основано на датамайнинге сообщества; разработчица обозначила рут лишь как «запланированный», без даты. Сообщения сообщества.",
  },
  {
    fact: "Jester может быть главным распорядителем цирка / сознавать повторяющиеся циклы",
    status: "THEORY",
    detail:
      "Интерпретация загадочных реплик; официальных заявлений в любую сторону нет.",
  },
];

/* ─── Теории ─── */
const relatedTheories: { title: string; href: string; tag: string; connection: string }[] = [];

/* ─── Что дальше ─── */
const decisionLinks = [
  {
    label: "Информация о рутах",
    href: "/walkthroughs/day-2",
    note: "Контент Дня 2, где Jester впервые стал доступен для взаимодействия",
    en: true,
  },
  {
    label: "Статус концовок",
    href: "/guides/endings",
    note: "Подтверждённые и запланированные концовки по всей игре",
    en: true,
  },
  {
    label: "Прохождение Дня 1",
    href: "/walkthroughs/day-1",
    note: "Контекст плохой концовки «Missing», где Jester появился впервые",
    en: true,
  },
  {
    label: "Прислать доказательства",
    href: "/contribute",
    note: "Помогите проверить утверждения об этом персонаже",
    en: true,
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Кто такой Jester в The Freak Circus?",
    answer:
      "Jester действует на гранях повествования — наблюдает, комментирует и произносит реплики, полные двойных смыслов, которые питают теоретизирование. В отличие от других персонажей, у Jester нет подтверждённого рута, и он появляется в периферийном зрении чужих историй. Некоторые в сообществе считают, что Jester — главный распорядитель цирка, но это не подтверждено.",
  },
  {
    question: "Есть ли у Jester рут?",
    answer:
      "Подтверждённого рута у Jester в текущей версии нет. Датамайнеры из сообщества нашли плейсхолдер-файлы диалогов с пометкой 'JESTER_ROUTE', но они пустые. Разработчица указала Jester в списке персонажей, с которыми пока нельзя вступить в романтику, — наряду с Ticket Taker, The Doctor и Boss.",
  },
  {
    question: "Jester и Ticket Taker — одно и то же лицо?",
    answer:
      "Дебаты в сообществе продолжаются. Некоторые теоретики считают, что Jester и Ticket Taker — одно существо в разных формах, ссылаясь на пересекающиеся паттерны диалогов и то, что оба появляются на гранях рутов других персонажей. Другие утверждают, что это разные сущности с разными ролями. Официального подтверждения нет ни в одну сторону. Для сравнения см. полный профиль Ticket Taker.",
  },
  {
    question: "Что происходит с Jester во Дне 2?",
    answer:
      "Несколько сцен Дня 2 показывают Jester в периферийной, но заметной роли. По сообщениям сообщества, Jester появляется в отражениях Зала Зеркал, во время его присутствия на экране портятся элементы UI-текста, а в фиолетовом шатре проходит кукольный спектакль, раскрывающий детали предыстории Columbina. ⚠️ Эти детали собраны из нескольких сообщений сообщества и не проверены независимо по текущей сборке игры.",
  },
  {
    question: "Jester — злодей или антагонист?",
    answer:
      "Доказательств, чтобы классифицировать Jester как прямолинейного антагониста, недостаточно. Некоторые источники сообщества называют Jester «лидером» цирка или «главным злодеем», но эти утверждения идут из непроверенных сторонних вики, которые противоречат друг другу даже в базовых деталях вроде пола и внешности. В репликах Jester есть манипулятивные нотки — но так же, как и у каждого персонажа The Freak Circus. Ярлык «антагонист» — интерпретация сообщества, а не подтверждённый факт повествования.",
  },
  {
    question: "Как выглядит Jester?",
    answer:
      "Официально подтверждённого визуального описания разработчица не публиковала. Источники сообщества противоречат друг другу: кто-то описывает фиолетовые глаза и длинные тёмные волосы, кто-то — совершенно другую внешность. Внутриигровой спрайт показывает фигуру в маске, но детали за её пределами ненадёжны, пока их не проверят по официальному арту или заявлениям разработчицы.",
  },
  {
    question: "Какие у Jester отношения с другими персонажами?",
    answer:
      "Подтверждённых взаимодействий у Jester мало. Он периферийно появляется в сценах других персонажей, комментируя, а не действуя напрямую. Теории сообщества связывают его с The Doctor (стратегическое согласование), Harlequin (Harlequin может бояться Jester или подчиняться ему) и Ticket Taker (возможно, общая личность). ⚠️ Большинство деталей отношений спекулятивны и основаны на 1–2 сообщениях сообщества.",
  },
  {
    question: "Jester разрушает четвёртую стену?",
    answer:
      "Некоторые игроки трактуют реплики Jester как мета-осведомлённость — строки вроде «тот, кто смотрит» и «ты сам сюда пришёл» могут относиться к игроку, а не к протагонисту. Является ли это настоящим разрушением четвёртой стены или просто шутовской маской, говорящей загадками — предмет дебатов и не проверено.",
  },
  {
    question: "Jester осведомлён о временной петле?",
    answer:
      "В сообществе отмечают реплики Jester вроде «снова?» и «ты всегда начинаешь здесь», которые могут указывать на осведомлённость о повторяющихся циклах. Однако является ли это реальной осведомлённостью о петле или частью шутовской маски — не проверено. В отличие от Pierrot, Jester никогда прямо не заявляет, что помнит прошлые прохождения.",
  },
  {
    question: "Когда в игру добавят рут Jester?",
    answer:
      "Официальных сроков не объявлялось. На странице статуса Дня 3 рут Jester обозначен как «запланированный», без даты. Плейсхолдер-файлы намекают, что разработчица начала предварительную работу, но пустые деревья диалогов показывают, что активной разработки нет. Мы обновим страницу, когда появится официальная информация.",
  },
  {
    question: "Что символизирует маска Jester?",
    answer:
      "Маски — повторяющийся символ The Freak Circus, связанный с теорией «Masks Hide The Same Face»: все персонажи могут оказаться фрагментами одного существа. Маска Jester скрывает больше, чем у любого другого персонажа, — теоретики трактуют это двояко: либо она скрывает самую важную личность, либо ей скрывать нечего. Полный разбор — в архиве лора, в разделе анализа символов.",
  },
  {
    question: "Сколько концовок у The Freak Circus?",
    answer: `В The Freak Circus задокументировано ${ENDINGS_TOTAL} концовка — ${ENDINGS_CONFIRMED} подтверждённая и ${ENDINGS_TOTAL - ENDINGS_CONFIRMED} непроверенных. У Jester нет подтверждённых концовок, связанных с отдельным рутом. Полный список концовок — в архиве концовок.`,
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: "https://freak-circus.com/ru" },
        { "@type": "ListItem", position: 2, name: "Персонажи", item: "https://freak-circus.com/ru/characters" },
        { "@type": "ListItem", position: 3, name: "Jester", item: "https://freak-circus.com/ru/characters/jester" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function RuJesterPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/jester-hero-new.webp"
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
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                ДЕЛО 05
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                JESTER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                {profile.role}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-unverified border border-status-unverified/30 bg-status-unverified/8">
                  СТАТУС: {profile.status}
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  РУТ: {profile.route}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
              {[
                { label: "РОЛЬ", value: "Шут" },
                { label: "ПРИСУТСТВИЕ", value: "Периферийное" },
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

        {/* ═══ КТО ТАКОЙ JESTER ═══ */}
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
                Кто такой Jester?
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
                  <strong className="text-paper">Jester</strong> действует на гранях
                  повествования — наблюдает, комментирует и произносит реплики,
                  полные двойных смыслов, которые питают теоретизирование. В отличие
                  от других персонажей, у Jester нет подтверждённого рута, и он
                  появляется в периферийном зрении чужих историй.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester — самая загадочная фигура The Freak Circus. Если у других
                персонажей есть определённые руты и концовки, то Jester существует
                на полях — ненадолго появляется в сценах других персонажей, произносит
                загадочные комментарии и исчезает прежде, чем игрок успевает толком
                зацепиться. Некоторые в сообществе считают, что Jester — главный
                распорядитель цирка, но это не подтверждено.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/jester-hero-new.webp"
                  alt="Портрет Jester"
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

        {/* ═══ ПОЯВЛЕНИЯ ВО ДНЕ 2 ═══ */}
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
              Появления во Дне 2 и известные сцены
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Сцены с участием Jester во Дне 2 по сообщениям сообщества. Они
              собраны из нескольких независимых сообщений игроков, но не проверены
              независимо по текущей сборке игры.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {day2Sightings.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <EvidenceTagRu status={s.confidence} />
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ПРОФИЛЬ ПЕРСОНАЖА ═══ */}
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
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">ОСВЕДОМЛЁННОСТЬ О ПЕТЛЕ</div>
                    <p className="text-faint-paper text-sm">По сообщениям сообщества, Jester может осознавать повторяющиеся циклы, но это не проверено.</p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">УРОВЕНЬ УГРОЗЫ</div>
                    <p className="text-faint-paper text-sm">Уровень угрозы Jester неясен — кто-то считает его безобидным, кто-то — потенциально опасным.</p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">ОСВЕДОМЛЁННОСТЬ О 4-Й СТЕНЕ</div>
                    <p className="text-faint-paper text-sm">Некоторые игроки трактуют реплики Jester как мета-осведомлённость, но это остаётся непроверенной спекуляцией.</p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  КЛАССИФИКАЦИОННЫЕ ДАННЫЕ
                </div>
                <div className="space-y-4">
                  {[
                    { l: "ОБОЗНАЧЕНИЕ", v: "Jester" },
                    { l: "КЛАССИФИКАЦИЯ", v: "Неизвестна" },
                    { l: "РОЛЬ", v: "Шут / Наблюдатель" },
                    { l: "СТАТУС РУТА", v: "Не подтверждён" },
                    {
                      l: "ИЗВЕСТНЫЕ СВЯЗИ",
                      v: "Все персонажи (периферийно)",
                    },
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

        {/* ═══ СВЯЗИ С ПЕРСОНАЖАМИ ═══ */}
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
              Связи с персонажами
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Известные и предполагаемые отношения между Jester и другими
              персонажами. Уровни доказательности показывают, сколько независимых
              источников подтверждает связь.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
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
                    <EvidenceTagRu status={c.confidence} />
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

        {/* ═══ МАТРИЦА ДОКАЗАТЕЛЬСТВ ═══ */}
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
              Что мы действительно знаем?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                ФАКТ / СТАТУС — РАСКРОЙТЕ СТРОКУ, ЧТОБЫ УВИДЕТЬ ОБОСНОВАНИЕ
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <EvidenceTagRu status={r.status} />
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

        {/* ═══ СВЯЗАННЫЕ ТЕОРИИ ═══ */}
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
              СВЯЗИ С ТЕОРИЯМИ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Связанные теории
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Теории сообщества, которые ссылаются на поведение и присутствие Jester.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedTheories.map((t) => (
                <Link
                  key={t.title}
                  href={t.href}
                  className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                      {t.title}
                    </div>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border border-gold-accent/30 text-gold-accent bg-gold-accent/8">
                      {t.tag}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {t.connection}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    ОТКРЫТЬ ТЕОРИЮ →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ВСЕ КОНЦОВКИ ═══ */}
        <section className="bg-archive-black py-16 px-4 md:px-12">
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
                У Jester нет подтверждённых концовок, связанных с отдельным рутом.
                Плейсхолдер-файлы диалогов с пометкой &apos;JESTER_ROUTE&apos; есть
                в данных игры, но пустые. Разработчица обозначила рут Jester как
                &quot;запланированный&quot;, без даты.
              </p>
              <p className="text-muted-paper text-xs mt-3">
                В The Freak Circus задокументировано {ENDINGS_TOTAL} концовка по всем
                персонажам ({ENDINGS_CONFIRMED} подтверждённая). Полный список — в{" "}
                <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                  архиве концовок (EN)
                </Link>
                .
              </p>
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
              {[
                { l: "Все персонажи", h: "/ru/characters" },
                { l: "Ticket Taker", h: "/characters/ticket-taker", en: true },
                { l: "Все теории", h: "/theories", en: true },
                { l: "Архив концовок", h: "/endings", en: true },
                { l: "Архив лора", h: "/lore", en: true },
                { l: "Прохождения", h: "/walkthroughs", en: true },
              ].map((lnk) => (
                <Link
                  key={lnk.h}
                  href={lnk.h}
                  className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
                >
                  {lnk.l}
                  {"en" in lnk && lnk.en ? " (EN)" : ""}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ЧТО ДАЛЬШЕ ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ЧТО МНЕ ДАЛЬШЕ ДЕЛАТЬ?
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
                        {l.en ? " (EN)" : ""}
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
      </article>

      {/* ═══ ПОДВАЛ СТРАНИЦЫ ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 23 сентября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/characters/" className="text-circus-red hover:opacity-80">
              ← НАЗАД К ПЕРСОНАЖАМ (RU)
            </Link>
            <Link href="/characters/jester" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ru" />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }} />
    </main>
  );
}
