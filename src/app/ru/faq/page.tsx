import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_DESCRIPTION,
  ITCH_IO_URL,
  PIERROT_DESCRIPTION,
  PLANNED_ENDINGS_LIST,
  PLAYTIME_VALUE,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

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
  alternates: { canonical: "https://freak-circus.com/ru/faq" },
};

const faqs = [
  {
    q: "The Freak Circus — это фильм?",
    a: "Нет. Это игра: визуальная новелла в жанре психологического хоррора 18+ от Neko Bueno. Если вы ищете «фильм», вам нужна официальная игра на itch.io.",
  },
  {
    q: "Игра 18+?",
    a: "✓ Да. Рейтинг 18+ за психологический хоррор, взрослые темы, тревожные образы и связанный контент.",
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
    q: "Есть ли глава 2 (День 2)?",
    a: "Да. Текущая публичная сборка включает День 1 и День 2 полностью; День 3 находится в разработке. Если вы хотите пройти День 2, пошаговое прохождение на русском — на /ru/walkthroughs/day-2/.",
  },
  {
    q: "Как работают выборы?",
    a: "◐ По сообщениям сообщества: в игре есть диалоговые и рутовые выборы. Некоторые выборы влияют на сцены и исходы рутов, но точные механики и скрытые триггеры не полностью проверены на текущей версии.",
  },
  {
    q: "Влияют ли выборы на концовки?",
    a: `◐ В текущей версии одна подтверждённая концовка — «Missing». По сообщениям сообщества, выборы могут влиять на исходы рутов, но точные условия получения концовок не проверены.`,
  },
  {
    q: "Сколько концовок?",
    a: `В текущей версии ${ENDINGS_CONFIRMED} концовка («Missing» — плохая концовка Дня 1, получается выбором «Do nothing» в начале). Разработчица анонсировала ещё ${ENDINGS_PLANNED}, но ни одна пока не добавлена в игру.`,
  },
  {
    q: "Какие концовки запланированы?",
    a: `✓ На itch.io перечислены ${ENDINGS_PLANNED} запланированные концовки: ${PLANNED_ENDINGS_LIST.join("; ")}. Ни одна из них пока не реализована в текущей версии.`,
  },
  {
    q: "Кто такой Пьеро (Pierrot)?",
    a: `✓ ${PIERROT_DESCRIPTION}`,
  },
  {
    q: "Кто такой Арлекин (Harlequin)?",
    a: `✓ ${HARLEQUIN_DESCRIPTION} Это сценический соперник Пьеро: харизматичный, манипулятивный и опасный. Контент его рута присутствует в выпущенной версии, а часть описанных сцен остаётся сообщениями сообщества (◐).`,
  },
  {
    q: "Кто такой Джестер (Jester)?",
    a: "△ Трикстер и наблюдатель, связанный с периферийными сценами Дня 2. Конкретные механики, статус рута и мета-сюжетное значение не проверены.",
  },
  {
    q: "Кто такой Билетёр (Ticket Taker)?",
    a: "△ Привратник цирка у входа: представлен в Дне 1 и раскрыт в Дне 2. Есть ли у Билетёра собственный рут или концовки — не проверено.",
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
    q: "Какая сейчас версия игры?",
    a: `✓ Текущая публичная версия — ${CURRENT_VERSION}. Доступны День 1 и День 2; День 3 запланирован, но не выпущен.`,
  },
  {
    q: "Безопасно ли скачивать APK с других сайтов?",
    a: `Нет. Единственный официальный источник — ${ITCH_IO_URL}. Зеркала APK могут содержать старые или изменённые версии. Если вы уже скачали где-то ещё — сравните имя файла с официальной страницей.`,
  },
  {
    q: "Как часто обновляется этот архив?",
    a: "✓ Страницы обновляются, когда меняется официальная информация или когда сообщения сообщества проверены и классифицированы. Факты о статусе игры последний раз проверены 2026-08-17.",
  },
  {
    q: "Здесь есть спойлеры?",
    a: "✓ Да. Этот архив — для игроков, которые уже начали игру или явно хотят спойлеры и разбор теорий.",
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

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
