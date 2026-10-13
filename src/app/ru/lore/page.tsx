import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE, RU_LEGEND } from "@/i18n/ru";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Энциклопедия лора The Freak Circus — история, символы, хронология и скрытые смыслы | Русский",
  description:
    "Что мы знаем об истории The Freak Circus от Neko Bueno. Проверенный лор, связи персонажей, сеттинг Circus of Horrors, сюжетные элементы Дней 1 и 2 и легенда о Columbina. Официальная информация и спекуляции сообщества чётко разделены.",
  keywords: [
    "The Freak Circus лор",
    "The Freak Circus энциклопедия лора",
    "The Freak Circus история",
    "The Freak Circus мир",
    "The Freak Circus хронология",
    "The Freak Circus символы",
    "The Freak Circus смысл",
    "The Freak Circus объяснение",
    "The Freak Circus скрытые смыслы",
    "гайд по лору",
    "гайд по сюжету",
    "гайд по миру",
    "хронология событий",
    "энциклопедия символов",
    "смысл красной нити",
    "символика разбитого зеркала",
    "символика белой комнаты",
    "символика масок",
    "смысл часов",
    "о чём The Freak Circus",
    "настоящий ли цирк",
    "почему время повторяется",
    "что было до игры",
    "кто создал цирк",
    "что такое белая комната",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/lore" },
  openGraph: {
    title: "Энциклопедия лора The Freak Circus — история, символы, хронология и скрытые смыслы",
    description:
      "Что мы знаем об истории The Freak Circus. Проверенный лор и связи персонажей.",
    type: "website",
    url: "https://freak-circus.com/ru/lore",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Энциклопедия лора The Freak Circus — история, символы, хронология и скрытые смыслы",
    description: "Главный гайд по истории и миру The Freak Circus.",
  },
};

const timeline = [
  {
    label: "День 1 — Улицы и первая встреча",
    desc: "Главный герой сначала встречает Pierrot, а затем Harlequin. История начинается в кафе: здесь игрок получает розовый билет. В этот же день дебютируют Ticket Taker и The Doctor.",
    verified: true,
  },
  {
    label: "День 2 — Палатки и маршруты",
    desc: "Сюжет переходит к структуре маршрутов, разделённых по палаткам. Здесь раскрывается легенда о Columbina и объясняется, почему Pierrot и Harlequin — соперники. Роли Jester, The Doctor и Ticket Taker сильно растут. Сцена с зеркалами — ключевой поворотный момент этой главы.",
    verified: true,
  },
  {
    label: "Легенда о Columbina",
    desc: "Columbina — погибший персонаж, убитый Harlequin. Её смерть — центральное событие, которое питает соперничество Pierrot и Harlequin, и это самая важная подтверждённая деталь лора на сегодняшний день.",
    verified: true,
  },
  {
    label: "День 3 — Запланирован (не опубликован)",
    desc: "День 3 подтверждён в планах разработки. Разработчица сообщила, что сценарий готов и идёт программирование, но день ещё не опубликован.",
    verified: false,
  },
];

const symbols = [
  {
    name: "Розовый билет",
    desc: "Впервые появляется в сцене кафе в День 1. Билет — катализатор, с помощью которого игрок попадает в цирк. Помимо сюжетной функции, его цвет и более глубокий смысл неизвестны.",
    verified: true,
  },
  {
    name: "Зеркала",
    desc: "Сцена с зеркалами в День 2 подтверждена множеством прохождений на YouTube и является ключевым поворотным моментом. Сообщество обычно трактует её как символ самоанализа или двойственности — это спекуляция.",
    verified: true,
  },
  {
    name: "Палатки",
    desc: "День 2 вводит структуру маршрутов по палаткам, где каждая палатка хранит историю другого персонажа. Палатки — скелет разветвлённого повествования.",
    verified: true,
  },
  {
    name: "Маски (спекуляция сообщества)",
    desc: "Члены сообщества заметили, что персонажи носят грим или маски. Подтверждено ли, что это имеет символический смысл, выходящий за рамки дизайна персонажей, — неизвестно.",
    verified: false,
  },
];

const storyElements = [
  { title: "Кафе (День 1)", desc: "Отправная точка: игрок получает розовый билет здесь и впервые соприкасается с миром цирка." },
  { title: "Вход в цирк", desc: "Ticket Taker приветствует игрока здесь. Этот переход означает падение из повседневной жизни в цирк." },
  { title: "Маршруты палаток (День 2)", desc: "Разветвлённый контент Дня 2 организован по разным палаткам, каждая из которых хранит историю персонажа." },
  { title: "Сцена с зеркалами (День 2)", desc: "Ключевой поворотный момент, подтверждённый множеством прохождений на YouTube; его сюжетный смысл по-прежнему обсуждается сообществом." },
  { title: "Легенда о Columbina (День 2)", desc: "Центральная часть подтверждённого лора: объясняет, почему Pierrot и Harlequin — соперники." },
];

const characterLore = [
  {
    name: "Pierrot",
    role: "Главный персонаж (День 1)",
    desc: "Меланхоличный клоун. Классический яндере: собственник и одержимый. Его соперничество с Harlequin движимо легендой о Columbina.",
    points: ["Дебютирует в сцене кафе и на улице в День 1", "Центральная фигура соперничества Pierrot–Harlequin", "День 2 углубляет его историю в маршрутах палаток"],
    href: "/ru/characters/pierrot",
  },
  {
    name: "Harlequin",
    role: "Главный персонаж (День 1)",
    desc: "Опасный соперник. Манипулятор и одержимый. Убил Columbina и является источником центрального конфликта истории.",
    points: ["Дебютирует в День 1 как антагонист Pierrot", "Плохая концовка \"Missing\" связана с его маршрутом", "Легенда о Columbina раскрывает его отношение к её смерти"],
    href: "/ru/characters/harlequin",
  },
  {
    name: "The Doctor",
    role: "Персонаж Дня 2",
    desc: "Цирковой врач, появляющийся во Дне 2. Выступает вместе с Ticket Taker в хоррор-сценах маршрутов палаток.",
    points: ["Появляется в маршрутах палаток Дня 2", "Один из трёх персонажей, добавленных в обновлении Дня 2", "Сообщество подозревает, что он знает скрытую информацию, — не подтверждено"],
    href: "/ru/characters/doctor",
  },
  {
    name: "Jester",
    role: "Персонаж Дня 2",
    desc: "Персонаж-рассказчик, появляющийся во Дне 2, часть контента маршрутов палаток.",
    points: ["Дебютирует в День 2 вместе с The Doctor и Ticket Taker", "Описан как рассказчик в маршрутах палаток"],
    href: "/ru/characters/jester",
  },
  {
    name: "Ticket Taker",
    role: "Персонаж Дней 1–2",
    desc: "Первый персонаж в сцене кафе Дня 1; его роль растёт в маршрутах палаток Дня 2.",
    points: ["Первый персонаж, которого игрок встречает в День 1", "Появляется как в контенте Дня 1, так и Дня 2"],
    href: "/ru/characters/ticket-taker",
  },
];

const verifiedFacts = [
  { fact: `Версия игры: ${CURRENT_VERSION}`, source: "itch.io" },
  { fact: "День 1 и День 2 опубликованы, День 3 запланирован", source: "itch.io" },
  { fact: `${CHARACTERS_COUNT} главных персонажей: ${MAIN_CHARACTERS.join(", ")}`, source: "VNDB" },
  { fact: "Columbina мертва — убита Harlequin", source: "Прохождения на YouTube" },
  { fact: `${ENDINGS_CONFIRMED} подтверждённая концовка: \"Missing\" (плохая)`, source: "Прохождения на YouTube" },
  { fact: `Разработчица указала ${ENDINGS_PLANNED} запланированные концовки (ещё не реализованы)`, source: "itch.io" },
  { fact: "Легенда о Columbina объясняет соперничество Pierrot–Harlequin", source: "YouTube, вики" },
  { fact: "Сцена с зеркалами существует во Дне 2", source: "YouTube (240K+ просмотров)" },
];

const questions = [
  {
    q: "Что такое легенда о Columbina?",
    a: "Columbina — погибший персонаж, убитый Harlequin. Её смерть объясняет соперничество Pierrot и Harlequin и является самой важной подтверждённой деталью лора на сегодняшний день.",
    verified: true,
  },
  {
    q: "Цирк — реальное место?",
    a: "Игра представляет цирк как реальное место внутри истории. Есть ли у него более глубокий метафизический смысл — лишь неподтверждённая спекуляция сообщества.",
    verified: false,
  },
  {
    q: "Какие 4 концовки запланированы?",
    a: "Разработчица указала 4 запланированные концовки на itch.io: концовка Pierrot, концовка Harlequin, концовка Protagonist и \"All together\" (MC вместе с Pierrot и Harlequin). Ни одна из них не реализована в текущей версии.",
    verified: true,
  },
  {
    q: "Раскроет ли День 3 больше истории?",
    a: "День 3 запланирован, но не опубликован. Разработчица сообщила, что сценарий готов и идёт программирование. Конкретные детали официально ещё не раскрыты.",
    verified: true,
  },
  {
    q: "Помнят ли персонажи предыдущие прохождения?",
    a: "Неподтверждённая спекуляция сообщества. Некоторые игроки сообщают об изменениях диалогов при повторных прохождениях, но существование скрытой механики памяти не подтверждено.",
    verified: false,
  },
  {
    q: "Что означает сцена с зеркалами?",
    a: "Сцена с зеркалами в День 2 подтверждена как существующая. Её более глубокий сюжетный смысл по-прежнему обсуждается сообществом.",
    verified: false,
  },
];

const exploreLinks = [
  { label: "Персонажи", desc: "Познакомьтесь с каждым членом цирка", href: "/ru/characters" },
  { label: "Концовки", desc: "Что известно о концовках", href: "/ru/endings" },
  { label: "Прохождения", desc: "Гайды по Дню 1 и Дню 2", href: "/ru/walkthroughs" },
  { label: "Скачать", desc: "Получить игру", href: "/ru/download" },
  { label: "Вопросы и ответы", desc: "FAQ и быстрые ответы", href: "/ru/faq" },
  { label: "Зеркальный зал", desc: "Разбор лора зеркального зала", href: "/ru/lore/mirror-hall" },
];

const archiveIndex = [
  {
    title: "Персонажи",
    items: [
      { name: "Pierrot", href: "/ru/characters/pierrot" },
      { name: "Harlequin", href: "/ru/characters/harlequin" },
      { name: "Доктор", href: "/ru/characters/doctor" },
      { name: "Jester", href: "/ru/characters/jester" },
      { name: "Ticket Taker", href: "/ru/characters/ticket-taker" },
    ],
  },
  {
    title: "Концовки",
    items: [
      { name: "«Missing» (подтверждена)", href: "/ru/endings" },
      { name: "Все концовки: обзор", href: "/ru/endings" },
    ],
  },
  {
    title: "Лор",
    items: [
      { name: "Миф о создании", href: "/ru/lore/founding-myth" },
      { name: "Зеркальный зал", href: "/ru/lore/mirror-hall" },
      { name: "Церемония масок", href: "/ru/lore/mask-ceremony" },
      { name: "Первый пожар цирка", href: "/ru/lore/first-circus-fire" },
      { name: "Тихий выход", href: "/ru/lore/silent-exit" },
    ],
  },
  {
    title: "Теории",
    items: [
      { name: "«Pierrot помнит» руты", href: "/ru/theories/pierrot-remembers-routes" },
      { name: "Все теории", href: "/ru/theories" },
    ],
  },
];

const continueExploring = [
  { icon: "🎭", label: "Персонажи", desc: "Познакомьтесь с каждым артистом цирка", href: "/ru/characters" },
  { icon: "🎮", label: "Гайды", desc: "Прохождения по дням для каждого рута", href: "/ru/walkthroughs" },
  { icon: "🎪", label: "Концовки", desc: "Все концовки с условиями получения", href: "/ru/endings" },
  { icon: "📖", label: "Архив лора", desc: "Хронология, символы и скрытые смыслы", href: "/ru/lore" },
  { icon: "🧩", label: "Теории", desc: "Расследования и теории сообщества", href: "/ru/theories" },
  { icon: "⬇️", label: "Скачать", desc: "Официальная демо-версия на itch.io", href: "/ru/download" },
  { icon: "✏️", label: "Помочь проекту", desc: "Пришлите теории, исправления и находки", href: "/ru/contribute" },
  { icon: "🔗", label: "Ресурсы", desc: "Встраиваемые графики, посты и ссылки", href: "/ru/resources" },
  { icon: "📅", label: "Статус Дня 3", desc: "Официальный статус, роадмап и сроки", href: "/ru/day-3" },
];

export default function RuLore() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE ARCHIVE · АРХИВ ЛОРА
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">Энциклопедия лора</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Что мы знаем об истории The Freak Circus — визуальной новеллы психологического
            хоррора 18+ от Neko Bueno. Вы играете работником кафе, втянутым в Circus of Horrors.
          </p>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{RELEASED_DAYS.length}</div>
              <div className="font-label text-xs text-faint-paper uppercase">Опубликовано дней</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{CHARACTERS_COUNT}</div>
              <div className="font-label text-xs text-faint-paper uppercase">Главных персонажей</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">◐</div>
              <div className="font-label text-xs text-faint-paper uppercase">Примерная длительность: {PLAYTIME_VALUE}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Структура истории: что известно</h2>
        <p className="text-faint-paper text-sm mb-8">
          У The Freak Circus нет официально опубликованной внутриигровой хронологии. Ниже —
          проверенная повествовательная структура на основе источников сообщества.
        </p>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.label}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ ПОДТВЕРЖДЕНО" : "◐ ОБОСНОВАНО"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Символы и мотивы</h2>
        <p className="text-faint-paper text-sm mb-8">
          Повторяющиеся визуальные и повествовательные элементы, которые сообщество выделило в
          The Freak Circus. Если не указано иное, интерпретации — спекуляция.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {symbols.map((s) => (
            <div key={s.name} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{s.name}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    s.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {s.verified ? "✓ ПОДТВЕРЖДЕНО" : "🧠 ТЕОРИЯ"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Ключевые сюжетные элементы</h2>
        <p className="text-faint-paper text-sm mb-8">Ключевые сюжетные элементы, подтверждённые источниками сообщества.</p>
        <div className="space-y-4">
          {storyElements.map((doc, i) => (
            <div key={doc.title} className="border border-dark-border p-5 flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-archive text-base mb-1">{doc.title}</h3>
                <p className="text-faint-paper text-xs leading-relaxed">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Персонажи и лор</h2>
        <p className="text-faint-paper text-sm mb-8">
          Роль каждого персонажа в истории по проверенным источникам сообщества. Полные карточки
          персонажей находятся на{" "}
          <Link href="/ru/characters/" className="text-circus-red hover:opacity-80">
            /ru/characters/
          </Link>
          .
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {characterLore.map((c) => (
            <Link key={c.name} href={c.href} className="border border-dark-border p-6 hover:border-circus-red transition-colors flex flex-col">
              <h3 className="font-archive text-lg mb-1">{c.name}</h3>
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red uppercase mb-3">{c.role}</div>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1 mt-auto">
                {c.points.map((item) => (
                  <li key={item} className="text-faint-paper text-xs flex items-start gap-2 leading-relaxed">
                    <span className="text-circus-red mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <h3 className="font-archive text-lg text-faint-paper mb-1">Columbina</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper uppercase mb-3">Погибшая · Предыстория</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Ключевая фигура прошлого цирка. Подтверждено: она была убита Harlequin до событий
              игры. Её смерть — источник всего соперничества Pierrot–Harlequin и самая важная
              подтверждённая деталь лора.
            </p>
            <p className="text-circus-red text-xs mt-4">✓ ПОДТВЕРЖДЕНО</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Проверенные факты</h2>
        <p className="text-faint-paper text-sm mb-8">Факты The Freak Circus, проверенные перекрёстно по нескольким источникам.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {verifiedFacts.map((item) => (
            <div key={item.fact} className="border border-dark-border p-4 flex items-start gap-3">
              <span className="text-circus-red mt-0.5">✓</span>
              <div>
                <span className="text-faint-paper text-sm">{item.fact}</span>
                <div className="font-label text-[0.55rem] tracking-widest text-faint-paper/60 mt-1 uppercase">
                  Источник: {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Вопросы о лоре</h2>
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.q}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ ПОДТВЕРЖДЕНО" : "🧠 ТЕОРИЯ"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Продолжить изучение</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <h3 className="font-archive text-base mb-1">{link.label}</h3>
              <p className="text-faint-paper text-xs">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          ПОЛНЫЙ УКАЗАТЕЛЬ
        </p>
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Архивный указатель</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {archiveIndex.map((section) => (
            <div key={section.title}>
              <h3 className="font-archive text-sm mb-4 pb-2 border-b border-dark-border">
                {section.title.toUpperCase()}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-faint-paper text-sm hover:text-paper transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Продолжить исследование</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {continueExploring.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-archive text-base mb-1">{item.label}</h3>
                  <p className="text-faint-paper text-xs">{item.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5">
          <p className="text-faint-paper text-xs leading-relaxed mb-4">
            Легенда доказательств:
            {RU_LEGEND.map((l) => (
              <span key={l.label} className="inline-block mr-3">
                {l.icon} {l.label}
              </span>
            ))}
          </p>
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 13 октября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest mt-4">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← ВЕРНУТЬСЯ К /RU/
            </Link>
            <Link href="/lore" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
