import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_LEGEND, RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_HEIGHT,
  ITCH_IO_URL,
  PIERROT_HEIGHT,
  PLANNED_ENDINGS_LIST,
  PLAYTIME_VALUE,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus на русском — гайд, персонажи и скачивание",
  description:
    "Гайд на русском по The Freak Circus (это игра, не фильм): что это, где скачать на Windows, macOS, Linux и Android, персонажи, концовки и реальный статус Дня 3. Сделан фанатами, только официальные источники.",
  keywords: [
    "The Freak Circus русский",
    "The Freak Circus гайд",
    "The Freak Circus скачать",
    "The Freak Circus День 3",
    "Цирк уродов игра",
    "визуальная новелла хоррор",
  ],
  openGraph: {
    title: "The Freak Circus на русском — гайд, персонажи и скачивание",
    description:
      "Гайд на русском по The Freak Circus: официальное скачивание, персонажи, концовки и статус Дня 3. Сделан фанатами, только официальные источники.",
    type: "website",
    url: "https://freak-circus.com/ru",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — гайд на русском" }],
  },
  alternates: { canonical: "https://freak-circus.com/ru" },
};

const taskCards = [
  {
    title: "СКАЧАТЬ И ИГРАТЬ",
    desc: "Windows, macOS, Linux и Android (официальный APK). Только с itch.io — без сторонних зеркал.",
    href: "/ru/download/",
    cta: "К скачиванию",
  },
  {
    title: "ГАЙДЫ",
    desc: "Прохождения Дня 1 и Дня 2, концовки и как работает сохранение.",
    href: "/ru/guides/",
    cta: "Смотреть гайды",
  },
  {
    title: "ПЕРСОНАЖИ",
    desc: "Pierrot, Harlequin, The Doctor, Jester, Ticket Taker и Columbina — что подтверждено, а что только теория.",
    href: "/ru/characters/",
    cta: "Персонажи",
  },
  {
    title: "ДЕНЬ 3",
    desc: "Когда выйдет? Реальный статус разработки по официальным обновлениям — без слухов.",
    href: "/ru/day-3/",
    cta: "Статус Дня 3",
  },
];

const spoilerQuestions = [
  "Что это за игра?",
  "С какого рута начать?",
  "Сколько длится прохождение?",
  "Это бесплатно?",
  "Чего ожидать (без спойлеров)",
];

const discoveries = [
  {
    date: "Сен 2026",
    tag: "МЕРЧ",
    title: "Официальный мерч — плюшевый Pierrot и партнёрство",
    desc: "Garula анонсировала официальный мерч The Freak Circus, включая плюшевого Pierrot на ограниченное время. Доступно через страницу itch.io.",
    href: "https://garula.itch.io/the-freak-circus/devlog/1585532/official-merch-plush-and-partnership",
    external: true,
  },
  {
    date: "Авг 2026",
    tag: "ОБНОВЛЕНИЕ",
    title: "Проверка контента сайта завершена",
    desc: "Страницы персонажей, теорий, лора и концовок сверены с официальными данными itch.io. Вымышленный контент удалён. Все страницы теперь используют согласованную проверенную информацию.",
    href: "/ru/endings/",
    external: false,
  },
];

const popularPages = [
  {
    num: "01",
    title: "Персонаж Pierrot",
    desc: "Полный разбор Pierrot — меланхоличного клоуна и одного из двух главных рутов.",
    href: "/ru/characters/pierrot/",
    tag: "ПЕРСОНАЖ",
  },
  {
    num: "02",
    title: "Персонаж Harlequin",
    desc: "Соблазняющий соперник Pierrot. Здесь находится подтверждённая плохая концовка «Missing».",
    href: "/ru/characters/harlequin/",
    tag: "ПЕРСОНАЖ",
  },
  {
    num: "03",
    title: "Концовка «Missing»",
    desc: "Единственная подтверждённая концовка текущей версии. Условия получения и детали сюжета.",
    href: "/ru/endings/",
    tag: "КОНЦОВКА",
  },
  {
    num: "04",
    title: "Прохождение Дня 1",
    desc: "Гайд сообщества по Дню 1 — знакомство с персонажами, сцена в кафе и первые встречи.",
    href: "/ru/walkthroughs/day-1/",
    tag: "ПРОХОЖДЕНИЕ",
  },
  {
    num: "05",
    title: "Columbina — лор-персонаж",
    desc: "Не играбельна. Убита Harlequin. Её история рассказывается через легенду о Columbina во Дне 2.",
    href: "/ru/characters/columbina/",
    tag: "ЛОР",
  },
  {
    num: "06",
    title: "Теории сообщества",
    desc: "Фанатский анализ меняющихся диалогов, теорий о циклах и мотивов персонажей. Большинство не проверено.",
    href: "/ru/theories/",
    tag: "ТЕОРИИ",
  },
];

const mainCharacters = [
  {
    name: "Pierrot",
    role: "КЛОУН",
    caseFile: "01",
    image: "/Pierrot.jpg",
    status: "active",
    desc: `Рост ${PIERROT_HEIGHT}, золотые глаза. Тихий, собственнический яндере. Часто это первый рут игроков. Запланированная концовка есть, но пока не реализована.`,
    href: "/ru/characters/pierrot/",
  },
  {
    name: "Harlequin",
    role: "АРТИСТ",
    caseFile: "02",
    image: "/Harlequin.jpg",
    status: "active",
    desc: `Рост ${HARLEQUIN_HEIGHT}, ядовито-зелёные глаза. Соблазняющий соперник Pierrot. Убил Columbina. Здесь находится подтверждённая плохая концовка «Missing».`,
    href: "/ru/characters/harlequin/",
  },
  {
    name: "The Doctor",
    role: "ВРАЧ",
    caseFile: "03",
    image: "/Doctor.jpg",
    status: "active",
    desc: "Персонаж Дня 2. Цирковой врач с медицинскими документами. Есть ли у него свой рут или концовки — не проверено.",
    href: "/ru/characters/doctor/",
  },
  {
    name: "Jester",
    role: "ШУТ",
    caseFile: "04",
    image: "/Jester2.png",
    status: "unknown",
    desc: "Персонаж Дня 2. Действует на краях повествования — наблюдает, комментирует и произносит фразы с двойным смыслом.",
    href: "/ru/characters/jester/",
  },
  {
    name: "Ticket Taker",
    role: "КАССИР",
    caseFile: "05",
    image: "/tickettaker.jpg",
    status: "active",
    desc: "Первый персонаж, которого встречают игроки в Дне 1. Загадочный страж у входа в цирк.",
    href: "/ru/characters/ticket-taker/",
  },
];

const relationships = [
  {
    from: "Pierrot",
    to: "Harlequin",
    label: "СОПЕРНИКИ",
    desc: "Легенда о Columbina раскрывает происхождение их соперничества: Harlequin убил Columbina, бывшую партнёршу Pierrot. Это центральный конфликт истории.",
    source: "Легенда о Columbina, День 2 (подтверждено)",
    href: "/ru/characters/",
  },
];

const theories = [
  {
    id: "T_03",
    title: "Смерть Columbina движет всем",
    status: "◐ ЧАСТИЧНО ПОДТВЕРЖДЕНО",
    desc: "Легенда о Columbina подтверждённо появляется во Дне 2 и объясняет соперничество Pierrot и Harlequin. Columbina была убита Harlequin — это центральное событие истории.",
    href: "/ru/theories/",
  },
  {
    id: "T_05",
    title: "Pierrot помнит предыдущие прохождения",
    status: "△ НЕ ПРОВЕРЕНО",
    desc: "Некоторые игроки сообщают, что диалоги Pierrot меняются после повторных прохождений. Утверждения о скрытой механике сохранений (например, скрытые счётчики) — неподтверждённые спекуляции сообщества.",
    href: "/ru/theories/pierrot-remembers-routes/",
  },
  {
    id: "T_06",
    title: "Цирк — это цикл",
    status: "🧠 ТЕОРИЯ",
    desc: "Теория о том, что весь цирк работает как повторяющийся цикл, а персонажи сохраняют фрагменты памяти между циклами. Официального подтверждения нет.",
    href: "/ru/theories/",
  },
];

const archiveSections = [
  {
    title: "ПЕРСОНАЖИ",
    items: [
      { name: "Pierrot", href: "/ru/characters/pierrot/" },
      { name: "Harlequin", href: "/ru/characters/harlequin/" },
      { name: "The Doctor", href: "/ru/characters/doctor/" },
      { name: "Jester", href: "/ru/characters/jester/" },
      { name: "Ticket Taker", href: "/ru/characters/ticket-taker/" },
    ],
  },
  {
    title: "КОНЦОВКИ",
    items: [
      { name: "«Missing» (подтверждено)", href: "/ru/endings/" },
      { name: "Все концовки — обзор", href: "/ru/endings/" },
    ],
  },
  {
    title: "ЛОР",
    items: [
      { name: "Зеркальный зал", href: "/ru/lore/mirror-hall/" },
      { name: "Весь лор-архив", href: "/ru/lore/" },
    ],
  },
  {
    title: "ТЕОРИИ",
    items: [
      { name: "Pierrot помнит прохождения", href: "/ru/theories/pierrot-remembers-routes/" },
      { name: "Все теории", href: "/ru/theories/" },
    ],
  },
];

const faqs = [
  {
    q: "The Freak Circus — это фильм?",
    a: "Нет. Это игра: визуальная новелла в жанре психологического хоррора 18+ от разработчицы Neko Bueno. Если вы ищете «фильм The Freak Circus», вам нужна официальная игра на itch.io.",
  },
  {
    q: "Где скачать?",
    a: `Только с официальной страницы на itch.io (${ITCH_IO_URL}). Любой другой сайт с APK или установщиками — неофициальное зеркало: там могут быть старые или изменённые версии.`,
  },
  {
    q: "Когда выйдет День 3?",
    a: "Официальной даты нет. В AMA от 28 августа 2026 разработчица сказала, что надеется выпустить обновление «в этом году», но подчеркнула: это желание, а не обязательство. В еженедельном обновлении официального блога (18 сентября 2026) сообщается, что один рут уже почти полностью работает.",
  },
];

export default function RuLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            НЕОФИЦИАЛЬНЫЙ ГАЙД · СДЕЛАН ФАНАТАМИ · ИСТОЧНИК: ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">ГАЙД НА РУССКОМ</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus («Цирк уродов») — визуальная новелла в жанре психологического хоррора 18+ от{" "}
            <strong className="text-paper">Neko Bueno</strong>. Это не фильм и не сериал — это игра с itch.io. Текущая
            версия — <strong className="text-paper">{CURRENT_VERSION}</strong>, в неё входят День 1 и День 2. День 3
            ещё не вышел.
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ ДЕНЬ 1 + ДЕНЬ 2", `◐ ≈${PLAYTIME_VALUE} (сообщество)`, "18+ · БЕСПЛАТНО"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/ru/download/" className="btn-archive btn-archive--filled">
              СКАЧАТЬ ИГРУ
            </Link>
            <Link href="/ru/guides/" className="btn-archive btn-archive--ghost">
              ГАЙДЫ
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SpoilerFreeGuide */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-dark-border p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="font-label text-circus-red mb-4">БРИФИНГ НОВИЧКА</p>
              <h2 className="font-archive text-2xl md:text-3xl text-paper mb-4">
                Начните здесь — без спойлеров
              </h2>
              <p className="text-faint-paper text-sm mb-6 leading-relaxed">
                Впервые слышите о The Freak Circus? Этот краткий гид расскажет, что это за игра, с какого рута
                начать, сколько времени занимает прохождение и чего ожидать — без раскрытия сюжета и условий концовок.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/ru/characters/pierrot/" className="btn-archive btn-archive--filled">
                  НАЧАТЬ С PIERROT
                </Link>
                <Link href="/ru/characters/" className="btn-archive btn-archive--ghost">
                  ВСЕ ПЕРСОНАЖИ
                </Link>
              </div>
              <p className="text-dim-paper text-xs mt-4">
                Внимание: остальная часть этого архива содержит полные спойлеры. Пройдите хотя бы один рут, прежде
                чем изучать дальше.
              </p>
            </div>
            <div className="md:w-56 shrink-0">
              <div className="space-y-2.5">
                {spoilerQuestions.map((q) => (
                  <div key={q} className="flex items-center gap-2.5">
                    <span className="text-circus-red text-xs">▸</span>
                    <span className="text-faint-paper text-sm">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LatestDiscoveries */}
      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-label text-circus-red mb-8">ПОСЛЕДНИЕ ОБНОВЛЕНИЯ</h2>
          <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
            {discoveries.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                target={d.external ? "_blank" : undefined}
                rel={d.external ? "noopener noreferrer" : undefined}
                className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors block"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-label text-[0.6rem] text-dim-paper">{d.date}</span>
                  <span className="font-label text-[0.6rem] px-2 py-0.5 border border-circus-red/30 text-circus-red">
                    {d.tag}
                  </span>
                </div>
                <h3 className="font-archive text-base text-paper mb-2 group-hover:text-circus-red transition-colors">
                  {d.title}
                </h3>
                <p className="text-faint-paper text-sm leading-relaxed">{d.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PopularPages */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-2xl md:text-3xl text-paper mb-8">Популярные страницы</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPages.map((page) => (
            <Link
              key={page.num}
              href={page.href}
              className="group border border-dark-border bg-void-black p-5 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-label text-[0.6rem] text-dim-paper">{page.num}</span>
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                  {page.tag}
                </span>
              </div>
              <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors mb-2">
                {page.title}
              </h3>
              <p className="text-faint-paper text-xs leading-relaxed flex-1">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. EndingHubPreview */}
      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3">КАТАЛОГ КОНЦОВОК</p>
          <h2 className="font-archive text-2xl md:text-3xl text-paper">Концовки</h2>
          <p className="text-faint-paper text-sm mt-3 max-w-lg">
            {ENDINGS_CONFIRMED} подтверждённая концовка. {ENDINGS_PLANNED} запланированы разработчиком (пока не
            реализованы).
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            <Link href="/ru/endings/" className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors block">
              <div className="flex items-center gap-2 mb-4">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-blood-red/30 text-blood-red">
                  ПЛОХАЯ КОНЦОВКА
                </span>
                <span className="ml-auto font-label text-[0.5rem] px-1.5 py-0.5 border border-status-confirmed/30 text-status-confirmed">
                  ✓ ПОДТВЕРЖДЕНО
                </span>
              </div>
              <h3 className="font-archive text-lg text-paper mb-3 group-hover:text-circus-red transition-colors">
                Missing
              </h3>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Единственная подтверждённая концовка текущей версии. Персонаж игрока пропадает и его так и не находят.
                Связана с рутом Harlequin.
              </p>
              <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                ПОДРОБНЕЕ <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </Link>
            <div className="border border-dark-border bg-void-black p-6">
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 inline-block mb-4">
                ЗАПЛАНИРОВАНО — НЕТ В ИГРЕ
              </div>
              <ul className="space-y-2">
                {PLANNED_ENDINGS_LIST.map((name) => (
                  <li key={name} className="text-faint-paper text-sm flex items-center gap-2">
                    <span className="text-amber-400">📋</span> {name}
                  </li>
                ))}
              </ul>
              <p className="text-dim-paper text-xs mt-4">Источник: itch.io «Что запланировано?»</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/ru/endings/" className="btn-archive">
              ВСЕ КОНЦОВКИ
            </Link>
          </div>
        </div>
      </section>

      {/* 6. MainCharacters */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">ДОСЬЕ ОБЪЕКТОВ</p>
        <h2 className="font-archive text-2xl md:text-3xl text-paper">Персонажи</h2>
        <p className="text-faint-paper text-sm mt-3 max-w-lg">
          {CHARACTERS_COUNT} главных персонажей The Freak Circus. Columbina — погибший лор-персонаж, не играбельна.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {mainCharacters.map((char) => (
            <Link key={char.name} href={char.href} className="group border border-dark-border bg-void-black hover:border-circus-red/60 transition-colors block">
              <div className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-label text-[0.55rem] text-faint-paper">ДОСЬЕ {char.caseFile}</span>
                  <span
                    className={`font-label text-[0.5rem] px-2 py-0.5 border ${
                      char.status === "active"
                        ? "border-status-confirmed/30 text-status-confirmed"
                        : "border-status-unverified/30 text-status-unverified"
                    }`}
                  >
                    {char.status === "active" ? "✓ АКТИВЕН" : "△ НЕИЗВЕСТНО"}
                  </span>
                </div>
                <div className="relative mb-4 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={char.image} alt={char.name} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent" />
                </div>
                <h3 className="font-archive text-xl text-paper mb-0.5 group-hover:text-circus-red transition-colors">
                  {char.name}
                </h3>
                <p className="font-label text-[0.6rem] text-faint-paper mb-3">{char.role}</p>
                <p className="text-faint-paper text-xs leading-relaxed mb-4 flex-1">{char.desc}</p>
                <div className="font-label text-[0.6rem] text-circus-red flex items-center gap-2">
                  ОТКРЫТЬ ДОСЬЕ
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. CharacterRelationshipMap */}
      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-archive text-2xl md:text-3xl text-paper mb-4">Отношения персонажей</h2>
          <p className="text-faint-paper text-sm mb-8">Подтверждённые связи из сюжета игры</p>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((rel) => (
              <Link key={rel.label} href={rel.href} className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors block">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="font-label text-xs text-circus-red">{rel.from}</span>
                  <span className="text-faint-paper">↔️</span>
                  <span className="font-label text-xs text-circus-red">{rel.to}</span>
                  <span className="ml-auto font-label text-[0.55rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                    {rel.label}
                  </span>
                </div>
                <p className="text-faint-paper text-sm mb-2 leading-relaxed">{rel.desc}</p>
                <span className="font-label text-[0.6rem] text-status-confirmed">✓ {rel.source}</span>
              </Link>
            ))}
          </div>
          <p className="text-dim-paper text-xs mt-6">
            Другие отношения (The Doctor, Jester, Ticket Taker) не подтверждены независимо и здесь не перечислены.
          </p>
        </div>
      </section>

      {/* 8. Current game status (AboutTheGame) — existing translated section */}
      <section className="border-b border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">ТЕКУЩИЙ СТАТУС ИГРЫ</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">ВЕРСИЯ</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ Официальный источник: itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">ДОСТУПНЫЕ ДНИ</p>
              <p className="font-archive text-2xl">День 1 и День 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ Подтверждено (День 2 вышел 3 декабря 2025)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">ПРОХОЖДЕНИЕ</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ По сообщениям сообщества (День 1 + День 2)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">КОНЦОВКИ</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} подтверждённая · {ENDINGS_PLANNED} запланировано
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ «Missing» есть в игре; остальные {ENDINGS_PLANNED} пока не реализованы
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">ДЕНЬ 3</span>
              Официальной даты нет. AMA от 28-08-2026: разработчица надеется выпустить обновление «в этом году»
              (желание, не обязательство). Еженедельное обновление от 18-09-2026: один рут почти полностью работает.
              Публичной сборки и открытой беты нет.
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ У игры есть фанатские переводы на русский, испанский и индонезийский. Официальные языки игры — английский,
            португальский (BR) и китайский.
          </p>
        </div>
      </section>

      {/* 9. Task cards (QuickNav) — existing translated section */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">ЧТО ВАМ НУЖНО?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. TrendingTheories */}
      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3">БАЗА ТЕОРИЙ</p>
          <h2 className="font-archive text-2xl md:text-3xl text-paper">Теории сообщества</h2>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {theories.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-label text-[0.55rem] text-faint-paper">{t.id}</span>
                  <span
                    className={`font-label text-[0.5rem] px-2 py-0.5 border ${
                      t.status.startsWith("◐")
                        ? "border-status-likely/30 text-status-likely"
                        : t.status.startsWith("🧠")
                          ? "border-status-unverified/30 text-status-unverified"
                          : "border-status-unverified/30 text-status-unverified"
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
                <h3 className="font-archive text-base text-paper mb-3 group-hover:text-circus-red transition-colors">
                  {t.title}
                </h3>
                <p className="text-faint-paper text-sm leading-relaxed mb-4 flex-1">{t.desc}</p>
                <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                  ЧИТАТЬ ТЕОРИЮ <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/ru/theories/" className="btn-archive">
              ВСЕ ТЕОРИИ
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Evidence legend (TrustSection) — existing translated section */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">КАК МЫ ОЦЕНИВАЕМ ДОКАЗАТЕЛЬСТВА</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          Каждое утверждение в гайде имеет метку. Если что-то не подтверждено — мы так и пишем, а не выдаём за факт.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {RU_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 12. FAQ — existing translated section */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">ЧАСТЫЕ ВОПРОСЫ</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 13. ArchiveIndex */}
      <section className="border-t border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3">ПОЛНЫЙ УКАЗАТЕЛЬ</p>
          <h2 className="font-archive text-2xl md:text-3xl text-paper mb-8">Архивный указатель</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {archiveSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">
                  {section.title}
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
        </div>
      </section>

      {/* 14. FinalCTA — existing translated section */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-16 pt-14">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 23 сентября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/" className="text-circus-red hover:opacity-80">
              АНГЛИЙСКАЯ ВЕРСИЯ (ПОЛНАЯ)
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              ОФИЦИАЛЬНЫЙ ITCH.IO
            </a>
            <Link href="/contribute" className="text-faint-paper hover:text-paper">
              СООБЩИТЬ ОБ ОШИБКЕ
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
