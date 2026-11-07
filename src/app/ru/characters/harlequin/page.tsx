import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  HARLEQUIN_HEIGHT,
  HARLEQUIN_EYES,
  HARLEQUIN_GENDER,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  BIRTHDAY_STATUS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--harlequin)";

export const metadata: Metadata = {
  title: "Harlequin в The Freak Circus — концовка «Missing» и гайд по персонажу | Русский",
  description:
    "Harlequin — один из главных персонажей The Freak Circus и рута, связанной с подтверждённой концовкой «Missing». Проверенные факты, появления в Дне 1–2 и информация о руте.",
  keywords: [
    "The Freak Circus Harlequin",
    "Harlequin",
    "гайд рута Harlequin",
    "персонаж Harlequin",
    "персонажи Freak Circus",
    "концовка Missing",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/characters/harlequin" },
};

const profile = {
  role: "СОБЛАЗНЯЮЩИЙ СОПЕРНИК",
  status: "АКТИВЕН",
  route: "ДОСТУПЕН",
  firstEncounter: "День 1",
  endings: "1 подтверждена (Missing) + 1 запланирована",
};

const stats = [
  { label: "РОСТ", value: HARLEQUIN_HEIGHT },
  { label: "ГЛАЗА", value: HARLEQUIN_EYES },
  { label: "КОНЦОВКИ", value: profile.endings },
  { label: "ПОЛ", value: HARLEQUIN_GENDER },
  { label: "АРХЕТИП", value: HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "Соблазняющий соперник" : HARLEQUIN_ARCHETYPE },
  { label: "ДЕНЬ РОЖДЕНИЯ", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "официально не раскрыт" : BIRTHDAY_STATUS_LABEL },
];

const endings = [
  {
    name: "Missing (плохая концовка)",
    type: "ПОДТВЕРЖДЕНА",
    desc: "Единственная концовка, подтверждённая по имени. Связана с рутой Harlequin. Большинство игроков находят её в первом прохождении.",
  },
  {
    name: "Концовка Harlequin (запланирована)",
    type: "ЗАПЛАНИРОВАНА",
    desc: "Указана разработчиком на itch.io в разделе «What is planned?». Пока не реализована в текущей сборке.",
  },
];

const verifiedFacts = [
  {
    title: "Harlequin — один из двух главных персонажей",
    desc: "Представлен в День 1 вместе с Pierrot. Одна из двух основных рут персонажей игры.",
  },
  {
    title: "Концовка «Missing» связана с Harlequin",
    desc: "Единственная концовка, подтверждённая по имени в любом официальном источнике или вики. Подтверждается сообщениями сообщества и прохождениями на YouTube.",
  },
  {
    title: "Harlequin убил Columbina",
    desc: "Harlequin отравил и сожрал Columbina (бывшую возлюбленную Pierrot). Это центральное событие, которое запускает соперничество Pierrot–Harlequin.",
  },
  {
    title: "Контент магазина во Дне 2 существует",
    desc: "У Harlequin есть сцены в магазине во Дне 2. Конкретные триггеры и ветки диалогов не проверены.",
  },
];

const unverifiedReports = [
  {
    title: "Диалог «You again» при повторных прохождениях",
    desc: "Некоторые игроки сообщают, что Harlequin говорит «You again» при повторных прохождениях. Не проверено, является ли эта реплика реальным контентом игры или выдумкой сообщества.",
  },
  {
    title: "Система выбора агрессивный против комичный",
    desc: "Члены сообщества описывают варианты диалогов, колеблющиеся между игривым и агрессивным тонами. Не проверено, ведут ли они к разным результатам.",
  },
  {
    title: "Несколько концовок руты",
    desc: "Неизвестно, есть ли у руты Harlequin несколько концовок в текущей сборке (помимо подтверждённой «Missing»).",
  },
];

const evidenceRows = [
  {
    fact: "Один из двух главных персонажей, присутствует с Дня 1 прототипа v0.2",
    status: "✓ ПОДТВЕРЖДЕНО",
    detail:
      "Официальная страница itch.io перечисляет прототип v0.2 с контентом Дня 1; Harlequin появляется с Дня 1 вместе с Pierrot. Источник: itch-page. Проверено 2026-09-18.",
  },
  {
    fact: "Имеет сцены в магазине во Дне 2",
    status: "✓ ПОДТВЕРЖДЕНО",
    detail:
      "День 2 вышел официально 03-12-2025, и эта страница документирует контент магазина Harlequin во Дне 2. Проверено 2026-09-18.",
  },
  {
    fact: "Убил Columbina (отравил и сожрал), источник соперничества с Pierrot",
    status: "◐ ОБОСНОВАНО",
    detail:
      "Показано в игре через легенду Columbina во Дне 2 (вышла 03-12-2025); без заявления разработчика за пределами самой игры. Проверено 2026-09-18.",
  },
  {
    fact: "Запланированная концовка Harlequin указана на itch.io",
    status: "✓ ПОДТВЕРЖДЕНО",
    detail:
      "Раздел «What is planned?» на itch.io перечисляет концовку Harlequin; пока не реализована в текущей сборке. Источник: itch-page. Проверено 2026-09-18.",
  },
  {
    fact: "Мужчина, 187 см, ядовито-зелёные глаза",
    status: "◐ ОБОСНОВАНО",
    detail:
      "Физические детали цитируются на этой странице (пол по данным VNDB, не официальный источник разработчика). Сообщения сообщества; независимо против официальных материалов не проверено.",
  },
  {
    fact: "Концовка «Missing» привязана к руте Harlequin",
    status: "△ НЕ ПРОВЕРЕНО",
    detail:
      "Страницы гайдов этого сайта описывают связь как наблюдение сообщества; ни один официальный источник её не подтверждает. Источник: гайд/сообщения сообщества на этом сайте.",
  },
  {
    fact: "Осознание повторных прохождений — реплика «You again» и меняющиеся диалоги при повторных прохождениях",
    status: "△ НЕ ПРОВЕРЕНО",
    detail:
      "Только сообщения игроков; не проверено, является ли реплика реальным контентом игры или выдумкой сообщества. Сообщения сообщества.",
  },
];

const personalityTraits = [
  {
    title: "Хаотичная энергия",
    text: "Диалог Harlequin непредсказуемо смещается между игривой комедией и настоящей угрозой. Игроки никогда не могут быть уверены, с какой версией они говорят.",
  },
  {
    title: "Соблазняющий соперник",
    text: "Описан как «харизматичный соперник, превращающий каждое взаимодействие в опасное испытание». Соперничает с Pierrot за внимание игрока.",
  },
  {
    title: "Движим легендой Columbina",
    text: "Легенда Columbina во Дне 2 раскрывает, что Harlequin убил Columbina (отравил и сожрал). Это событие — источник соперничества Pierrot–Harlequin.",
  },
  {
    title: "Мужской персонаж",
    text: "Harlequin — мужчина (подтверждено VNDB). Некоторые члены сообщества поначалу предполагали обратное из-за описания «соблазняющий соперник».",
  },
];

const theories = [
  {
    title: "Harlequin помнит предыдущие прохождения",
    status: "НЕ ПРОВЕРЕНО",
    desc: "Некоторые игроки сообщают об изменениях диалогов при повторных прохождениях. Не проверено, есть ли у Harlequin «осознание повторов», похожее на сообщенное для Pierrot.",
  },
  {
    title: "Смерть Columbina движет всем сюжетом",
    status: "ЧАСТИЧНО ПОДТВЕРЖДЕНО",
    desc: "Подтверждено, что легенда Columbina появляется во Дне 2. Harlequin убил Columbina, что объясняет центральное соперничество с Pierrot. Это самая подкреплённая теория о нарративной структуре игры.",
  },
];

const faqData = [
  {
    question: "Кто такой Harlequin в The Freak Circus?",
    answer:
      "Harlequin — один из двух главных персонажей The Freak Circus, представленный в День 1 как соблазняющий соперник Pierrot. Описан как манипулятивный и навязчивый, создавая треугольник желания с персонажем игрока.",
  },
  {
    question: "Какие концовки связаны с Harlequin?",
    answer:
      "Подтверждённая плохая концовка «Missing» связана с рутой Harlequin — единственная концовка, подтверждённая по имени в официальных источниках. Разработчица также анонсировала запланированную концовку Harlequin: она не реализована, детали не опубликованы. Категории «открытых концовок» официально не существует.",
  },
  {
    question: "Можно ли завести роман с Harlequin?",
    answer:
      "Harlequin — одна из главных рут персонажей в The Freak Circus. В игре есть ветвящиеся пути в зависимости от выборов игрока, и рута Harlequin — один из основных сюжетных путей наряду с рутой Pierrot.",
  },
  {
    question: "Что такое Сцена Зеркала?",
    answer:
      "Сцена Зеркала — ключевой момент сюжета во Дне 2, существование которого подтверждается несколькими прохождениями на YouTube. Кажется поворотным пунктом нарратива, затрагивающим соперничество Pierrot и Harlequin.",
  },
  {
    question: "Каковы отношения Harlequin с Pierrot?",
    answer:
      "Harlequin и Pierrot — соперники. Легенда Columbina во Дне 2 раскрывает предысторию их враждебности. Это соперничество — центральный сюжетный элемент игры.",
  },
];

const relatedLinks = [
  { l: "Персонаж Pierrot", h: "/ru/characters/pierrot" },
  { l: "Columbina (погибшая)", h: "/ru/characters/columbina" },
  { l: "Все концовки", h: "/ru/endings" },
  { l: "Теории", h: "/ru/theories" },
  { l: "Гайд по руте Harlequin", h: "/ru/walkthroughs/harlequin-true-route" },
];

const decisionLinks = [
  { label: "Информация о руте", href: "/ru/walkthroughs/harlequin-true-route", note: "Комьюнити-прохождение рута Harlequin и контекст концовки «Missing»" },
  { label: "Статус концовок", href: "/ru/guides/endings", note: "Подтверждённые и запланированные концовки во всей игре" },
  { label: "Связанное прохождение", href: "/ru/walkthroughs/day-1", note: "Выборы Дня 1, ведущие к плохой концовке «Missing»" },
  { label: "Отправить улику", href: "/ru/contribute", note: "Помогите нам проверить утверждения об этом персонаже" },
];

export default function RuHarlequinPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/harlequin-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} /> ДОСЬЕ 02
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              HARLEQUIN
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                СТАТУС: {profile.status}
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                РУТА: {profile.route}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
              {stats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                  <div className="text-paper text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                АНАЛИЗ СУБЪЕКТА
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Кто такой Harlequin?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  БЫСТРЫЙ ОТВЕТ
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Harlequin</strong> ростом {HARLEQUIN_HEIGHT} с
                  ядовито-зелёными глазами. Это соблазняющий соперник Pierrot и персонаж, связанный с
                  подтверждённой плохой концовкой «Missing». Harlequin убил Columbina (отравил и
                  сожрал) — это центральное событие, запустившее соперничество Pierrot–Harlequin.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Harlequin — один из двух главных персонажей The Freak Circus, представленный в День
                1. {HARLEQUIN_DESCRIPTION} Легенда Columbina во Дне 2 раскрывает предысторию его
                конфликта с Pierrot.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Подтверждённая концовка «Missing» связана с рутой Harlequin. Разработчик также
                указала запланированную концовку для Harlequin на itch.io, но она пока не
                реализована.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/harlequin-hero-new.webp"
                  alt="Портрет Harlequin"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">ПОРТРЕТ СУБЪЕКТА</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ VERIFIED FACTS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ПОДТВЕРЖДЁННЫЕ ФАКТЫ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Что мы знаем
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {verifiedFacts.map((fact, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="font-label text-[0.55rem] mb-2 text-status-confirmed">
                    ✓ ПОДТВЕРЖДЕНО
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{fact.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{fact.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ UNVERIFIED ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              НЕПРОВЕРЕННЫЕ СООБЩЕНИЯ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Сообщения сообщества
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500 mb-6">
              <p className="text-on-surface/60 text-sm">
                Следующие детали сообщаются членами сообщества, но НЕ были независимо проверены.
              </p>
            </div>
            <div className="space-y-4">
              {unverifiedReports.map((r, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{ borderLeft: "3px solid var(--status-unverified)" }}
                >
                  <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                    △ НЕ ПРОВЕРЕНО
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              МАТРИЦА ДОКАЗАТЕЛЬСТВ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Что мы знаем на самом деле?
            </h2>
            <div className="space-y-4">
              {evidenceRows.map((row, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div
                    className={`font-label text-[0.55rem] mb-2 ${
                      row.status.startsWith("✓")
                        ? "text-status-confirmed"
                        : row.status.startsWith("◐")
                          ? "text-status-likely"
                          : "text-status-unverified"
                    }`}
                  >
                    {row.status}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{row.fact}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ENDINGS ═══ */}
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
              Концовки руты Harlequin
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {endings.map((e, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{
                    borderLeft: `3px solid ${
                      e.type === "ПОДТВЕРЖДЕНА" ? "var(--status-confirmed)" : "var(--status-likely)"
                    }`,
                  }}
                >
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{
                      color:
                        e.type === "ПОДТВЕРЖДЕНА" ? "var(--status-confirmed)" : "var(--status-likely)",
                      border: `1px solid ${
                        e.type === "ПОДТВЕРЖДЕНА"
                          ? "rgba(76,175,110,0.3)"
                          : "rgba(196,154,60,0.3)"
                      }`,
                      background:
                        e.type === "ПОДТВЕРЖДЕНА"
                          ? "rgba(76,175,110,0.08)"
                          : "rgba(196,154,60,0.08)",
                    }}
                  >
                    {e.type}
                  </span>
                  <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-dim-paper text-xs mt-6">
              Источник: itch.io (garula.itch.io/the-freak-circus) — «Current Features» и «What is
              planned?»
            </p>
          </div>
        </section>

        {/* ═══ PERSONALITY ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              АНАЛИЗ ПОВЕДЕНИЯ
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

        {/* ═══ THEORIES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ТЕОРИИ СООБЩЕСТВА
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Связанные теории
            </h2>
            <div className="space-y-4">
              {theories.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.status === "ЧАСТИЧНО ПОДТВЕРЖДЕНО"
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/theories"
                className="font-label text-[0.55rem] text-primary hover:underline"
              >
                СМОТРЕТЬ ВСЕ ТЕОРИИ (EN) →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ RELATED ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              СВЯЗАННЫЕ ДОСЬЕ
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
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
          </div>
        </section>
      </article>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 23 сентября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/characters" className="text-circus-red hover:opacity-80">
              ← НАЗАД /RU/
            </Link>
            <Link href="/characters/harlequin" className="text-faint-paper hover:text-paper">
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
