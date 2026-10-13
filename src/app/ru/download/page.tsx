import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { ITCH_IO_URL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Скачать The Freak Circus — Windows, macOS, Linux и Android | Гайд на русском",
  description:
    "Как безопасно скачать The Freak Circus: официальная страница itch.io, версии для Windows, macOS, Linux и Android (APK), пошаговая установка и предупреждения о сторонних зеркалах.",
  keywords: [
    "The Freak Circus скачать",
    "The Freak Circus APK",
    "The Freak Circus Android",
    "The Freak Circus itch.io",
    "The Freak Circus бесплатно",
    "Цирк уродов скачать",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/download" },
};

const platforms = [
  {
    name: "Windows",
    note: "Скачайте сборку для Windows с официальной страницы itch.io. Если Windows Defender показывает предупреждение SmartScreen — проверьте, что файл с garula.itch.io.",
  },
  {
    name: "macOS",
    note: "Сборка для macOS есть на itch.io. Если macOS предупреждает о неизвестном разработчике — сначала проверьте источник файла.",
  },
  {
    name: "Linux",
    note: "Сборка для Linux есть на itch.io. После скачивания проверьте права на запуск.",
  },
  {
    name: "Android (APK)",
    note: "Официальный APK — на itch.io. Установка: разрешите «установку из неизвестных источников» только для этого файла, установите, затем отключите разрешение. Никогда не используйте APK со сторонних сайтов.",
  },
];

const steps = [
  "Откройте официальную страницу игры на itch.io (ссылка ниже). Это единственный официальный источник.",
  "Нажмите «Download» и выберите платформу: Windows, macOS, Linux или Android.",
  "Игра бесплатна (можно добровольно поддержать разработчицу). Аккаунт для скачивания не нужен.",
  "Запустите скачанный файл. В Windows/macOS может появиться предупреждение безопасности — это нормально для инди-разработки, но всегда проверяйте, что источник — itch.io.",
  "На Android временно включите «неизвестные источники» для установки официального APK и отключите после.",
];

const warnings = [
  "Официальных зеркал не существует. Любой сайт с «The Freak Circus APK» или установщиками — неофициальный: там могут быть старые или изменённые версии, а также вредоносное ПО.",
  "Игра 18+ из-за психологического хоррора.",
  "Текущая версия — v0.2 (Prototype): День 1 и День 2. День 3 ещё не вышел — не доверяйте сайтам, обещающим «полный Day 3».",
];

const faqs = [
  {
    q: "Это официальный источник скачивания?",
    a: `Нет. Эта страница только ссылается на официальную страницу itch.io (${ITCH_IO_URL}). Мы не хостим, не зеркалируем и не распространяем игру.`,
  },
  {
    q: "Скачивание платное?",
    a: "Нет. Официальная публичная сборка бесплатна через itch.io. Если появится опция «назови свою цену», можно ввести $0.",
  },
  {
    q: "Как убедиться, что скачал настоящую игру?",
    a: "Скачивайте только с официальной страницы itch.io, проверяйте имя разработчицы и избегайте APK со сторонних сайтов, зеркал, перезалитых сборок и сайтов, обещающих «полный День 3».",
  },
  {
    q: "Что есть в текущей сборке?",
    a: "Текущая версия — v0.2 (Prototype): доступны День 1 и День 2. Подтверждена 1 концовка; ещё 4 заявлены и пока не реализованы.",
  },
];

export default function RuDownload() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ЕДИНСТВЕННЫЙ ОФИЦИАЛЬНЫЙ ИСТОЧНИК · ITCH.IO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">СКАЧАТЬ THE FREAK CIRCUS</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            Windows, macOS, Linux и Android (официальный APK). Бесплатно. Только с{" "}
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-circus-red hover:opacity-80">
              garula.itch.io
            </a>{" "}
            — официальной страницы разработчицы Neko Bueno.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="btn-archive btn-archive--filled">
              ОТКРЫТЬ ОФИЦИАЛЬНЫЙ ITCH.IO
            </a>
            <Link href="/ru/faq/" className="btn-archive btn-archive--ghost">
              ЧАСТЫЕ ВОПРОСЫ
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red mb-8">ПЛАТФОРМЫ</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {platforms.map((p) => (
            <div key={p.name} className="border border-dark-border p-6">
              <h2 className="font-archive text-xl mb-3">{p.name}</h2>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">{p.note}</p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
              >
                СКАЧАТЬ НА ITCH.IO ↗
              </a>
            </div>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">УСТАНОВКА ПОШАГОВО</p>
        <ol className="max-w-3xl space-y-4 mb-12">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4 border border-dark-border p-5">
              <span className="font-archive text-circus-red text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-faint-paper text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <p className="font-label text-circus-red mb-8">ПРЕЖДЕ ЧЕМ СКАЧИВАТЬ — ПРОЧТИТЕ</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {warnings.map((w) => (
            <p key={w} className="border border-circus-red/40 bg-circus-red/5 p-4 text-sm text-faint-paper leading-relaxed">
              ⚠ {w}
            </p>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">ЧАСТЫЕ ВОПРОСЫ</p>
        <div className="max-w-3xl space-y-4 mb-12">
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

        <p className="font-label text-circus-red mb-8">ПЕРЕД ИГРОЙ</p>
        <h2 className="font-archive text-2xl md:text-3xl mb-8">С чего начать</h2>
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--pierrot)" }}>
            <h3 className="font-archive text-lg mb-3">Рекомендуемый первый рут</h3>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Начните с рута Пьеро — он знакомит с основными механиками и имеет больше всего гайдов от сообщества.
            </p>
            <Link href="/ru/characters/pierrot" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              ГАЙД НА ПЬЕРО →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--harlequin)" }}>
            <h3 className="font-archive text-lg mb-3">Советы по сохранениям</h3>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Сохраняйтесь перед каждым важным выбором. Некоторые диалоговые опции появляются один раз и влияют на несколько концовок.
            </p>
            <Link href="/ru/walkthroughs" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              ГАЙДЫ ПО ПРОХОЖДЕНИЮ →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--blood-red)" }}>
            <h3 className="font-archive text-lg mb-3">Предупреждение о контенте</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              The Freak Circus содержит психологический хоррор, тревожные образы и контент для взрослых. 18+.
            </p>
          </div>
        </div>

        <p className="font-label text-circus-red mb-8">СЛЕДУЮЩИЕ ШАГИ</p>
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Исследуйте архив</h2>
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <Link href="/ru/characters" className="group block">
            <div className="border border-dark-border p-6 h-full transition-colors group-hover:border-circus-red/50">
              <div className="text-3xl mb-3">📋</div>
              <h3 className="font-archive text-lg mb-2 group-hover:text-circus-red transition-colors">Гайды по персонажам</h3>
              <p className="text-faint-paper text-sm leading-relaxed">
                Прохождения рутов, анализ личностей, скрытые триггеры и концовки для каждого персонажа.
              </p>
            </div>
          </Link>
          <Link href="/ru/endings" className="group block">
            <div className="border border-dark-border p-6 h-full transition-colors group-hover:border-circus-red/50">
              <div className="text-3xl mb-3">🎭</div>
              <h3 className="font-archive text-lg mb-2 group-hover:text-circus-red transition-colors">Завершите историю</h3>
              <p className="text-faint-paper text-sm leading-relaxed">
                Все концовки, секретные руты и скрытый контент с условиями открытия.
              </p>
            </div>
          </Link>
          <Link href="/ru/theories" className="group block">
            <div className="border border-dark-border p-6 h-full transition-colors group-hover:border-circus-red/50">
              <div className="text-3xl mb-3">🧩</div>
              <h3 className="font-archive text-lg mb-2 group-hover:text-circus-red transition-colors">Теории сообщества</h3>
              <p className="text-faint-paper text-sm leading-relaxed">
                Расследования фанатов, доски с теориями и глубочайший анализ лора от сообщества.
              </p>
            </div>
          </Link>
        </div>

        <div className="border border-dark-border p-8 text-center mb-12">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Скачайте официальную версию</h2>
          <p className="text-faint-paper text-sm max-w-xl mx-auto mb-6 leading-relaxed">
            Скачивайте последнюю версию безопасно с официальной страницы itch.io. Бесплатно, аккаунт не нужен.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive btn-archive--filled"
          >
            ПЕРЕЙТИ НА ОФИЦИАЛЬНЫЙ ITCH.IO →
          </a>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 23 сентября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ (RU)
            </Link>
            <Link href="/download" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
