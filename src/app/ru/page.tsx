import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { RU_LEGEND, RU_FOOTER_NOTE } from "@/i18n/ru";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED, ITCH_IO_URL, PLAYTIME_VALUE } from "@/lib/site-facts";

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
    url: "https://freak-circus.com/ru/",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — гайд на русском" }],
  },
  alternates: { canonical: "https://freak-circus.com/ru/" },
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

      <section className="border-y border-dark-border bg-void-black">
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

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-16">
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

      <Footer />
      <LanguageSwitcher current="ru" />
    </main>
  );
}
