import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ITCH_IO_URL, PLAYTIME_VALUE } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Частые вопросы о The Freak Circus | Русский",
  description:
    "FAQ на русском: это игра (не фильм), где скачать бесплатно, платформы, длительность, концовки, сохранения, переводы и когда выйдет День 3.",
  keywords: [
    "The Freak Circus вопросы",
    "The Freak Circus FAQ",
    "The Freak Circus бесплатно",
    "The Freak Circus фильм или игра",
    "Цирк уродов игра",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/faq/" },
};

const faqs = [
  {
    q: "The Freak Circus — это фильм?",
    a: "Нет. Это игра: визуальная новелла в жанре психологического хоррора 18+ от Neko Bueno. Если вы ищете «фильм», вам нужна официальная игра на itch.io.",
  },
  {
    q: "Игра бесплатная?",
    a: "Да. Скачивается бесплатно с официальной страницы itch.io, с добровольной возможностью поддержать разработчицу. Любой сайт, который берёт деньги или требует регистрацию, — не нужен и подозрителен.",
  },
  {
    q: "На каких платформах доступна?",
    a: "Windows, macOS, Linux и Android (официальный APK) — всё с itch.io. Есть также версия, запускаемая прямо в браузере на itch.io. Гайд: /ru/download/.",
  },
  {
    q: "Сколько часов занимает?",
    a: `◐ Примерно ${PLAYTIME_VALUE} на День 1 + День 2 вместе, по сообщениям сообщества. Это оценка, а не официальная цифра.`,
  },
  {
    q: "Сколько концовок?",
    a: `В текущей версии ${ENDINGS_CONFIRMED} концовка («Missing» — плохая концовка Дня 1, получается выбором «Do nothing» в начале). Разработчица анонсировала ещё ${ENDINGS_PLANNED}, но ни одна пока не добавлена в игру.`,
  },
  {
    q: "Как работает сохранение?",
    a: "◐ По сообщениям сообщества: в браузере используется локальное хранилище; на ПК — файлы сохранений в папке игры (движок Ren'Py). Точных деталей (число слотов, совместимость между версиями) нет. Подробный гайд: /guides/save-resume/ (на английском).",
  },
  {
    q: "Есть ли русский перевод?",
    a: "✓ Да: существует фанатский перевод на русский (а также на испанский и индонезийский). Официальные языки игры — английский, португальский (BR) и китайский. Фанатский перевод обычно распространяется через каналы сообщества, а не через itch.io.",
  },
  {
    q: "Когда выйдет День 3?",
    a: "Официальной даты нет. AMA от 28-08-2026: разработчица надеется выпустить обновление «в этом году», как желание. Еженедельное обновление от 18-09-2026: один рут почти работает. Полный статус: /ru/day-3/.",
  },
  {
    q: "Безопасно ли скачивать APK с других сайтов?",
    a: `Нет. Единственный официальный источник — ${ITCH_IO_URL}. Зеркала APK могут содержать старые или изменённые версии. Если вы уже скачали где-то ещё — сравните имя файла с официальной страницей.`,
  },
];

export default function RuFaq() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ЧАСТЫЕ ВОПРОСЫ · ПРОВЕРЕНО 2026-09-23
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">FAQ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Прямые ответы с метками доказательности: <span className="text-circus-red">✓ подтверждено</span>,{" "}
            <span className="text-circus-red">◐ сообщество сообщает</span>.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-4 mb-12">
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

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">{RU_FOOTER_NOTE} Проверено 23 сентября 2026.</p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ (RU)
            </Link>
            <Link href="/faq" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <LanguageSwitcher current="ru" />
    </main>
  );
}
