import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { RU_FOOTER_NOTE } from "@/i18n/ru";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Когда выйдет The Freak Circus День 3? Реальный статус разработки | Русский",
  description:
    "У Дня 3 The Freak Circus пока нет официальной даты. Реальный статус: AMA от 28-08-2026 (разработчица надеется выпустить «в этом году», без обязательств), еженедельное обновление от 18-09-2026, без открытой беты и playable-сборки.",
  keywords: [
    "The Freak Circus День 3",
    "The Freak Circus Day 3 дата",
    "The Freak Circus когда выйдет",
    "The Freak Circus обновление",
    "Цирк уродов день 3",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/day-3/" },
};

const confirmed = [
  "Разработка активна. Официальный блог публикует еженедельные отчёты о прогрессе.",
  "Обновление от 18 сентября 2026: один рут уже почти полностью работает; исправлены визуальные баги и ошибки диалогов; начаты как минимум 3-4 новых placeholder-скетча с вариациями сцен.",
  "В AMA от 28 августа 2026 разработчица сказала, что бета-тестирование занимает много времени, и что она надеется выпустить обновление «в этом году».",
];

const unconfirmed = [
  "Точная дата выхода — не существует.",
  "Дата открытой беты — не анонсирована.",
  "Играбельная сборка Дня 3 — не существует никакой публичной версии.",
  "Конкретные изменения рутов или концовок Дня 3.",
  "Любые APK и зеркала, обещающие «полный Day 3».",
];

export default function RuDay3() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            СТАТУС РАЗРАБОТКИ · ПРОВЕРЕНО 2026-09-23
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            ДЕНЬ 3 ВЫШЕЛ?
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">НЕТ — ОФИЦИАЛЬНОЙ ДАТЫ НЕТ</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Текущая версия игры (<strong className="text-paper">v0.2 Prototype</strong>) включает День 1 и День 2.
            День 3 в разработке. Официальной даты выхода, открытой беты и играбельной сборки нет. Всё, что обещает
            обратное — ложь.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-circus-red tracking-widest mb-5">✓ ПОДТВЕРЖДЕНО</p>
            <ul className="space-y-4">
              {confirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="text-circus-red shrink-0">✓</span>
                  {item}
                </li>
              ))}
              <li className="text-faint-paper text-sm leading-relaxed flex gap-3">
                <span className="text-circus-red shrink-0">✓</span>
                Формулировка «в этом году» звучала как желание, а не обязательство.
              </li>
            </ul>
          </div>
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-faint-paper tracking-widest mb-5">✗ НЕ ПОДТВЕРЖДЕНО / НЕ СУЩЕСТВУЕТ</p>
            <ul className="space-y-4">
              {unconfirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="shrink-0">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-circus-red/40 bg-circus-red/5 p-5 mb-12">
          <p className="text-sm text-faint-paper leading-relaxed">
            ⚠ <strong className="text-paper">Осторожно с фейковыми спойлерами.</strong> Официальных скриншотов Дня 3 и
            подтверждённой даты нет. «Трейлеры Дня 3» и «утечки» в соцсетях — это фанатский контент или спекуляции, не
            официальный материал.
          </p>
        </div>

        <div className="max-w-3xl mb-12">
          <p className="font-label text-circus-red mb-6">ЧАСТЫЕ ВОПРОСЫ О ДНЕ 3</p>
          <div className="space-y-4">
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Можно ли сыграть День 3 сейчас?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                Нет. Публичная сборка заканчивается финалом Дня 2. Открытой беты и раннего доступа нет.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Что именно сказала разработчица о дате?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                В AMA от 28 августа 2026 (официальный блог TFC, AMA 2, часть 24): бета-тестирование занимает много
                времени, и она хотела бы выпустить обновление «в этом году», но прямо сказала, что ничего обещать не
                может. Это не дата.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                Где будет анонс релиза?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                На официальных каналах: страница игры на itch.io и официальный блог TFC. Любые другие источники —
                вторичны, пока анонс не появится там.
              </p>
            </details>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 23 сентября 2026 · Источник: официальный блог TFC (еженедельные обновления и AMA).
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ (RU)
            </Link>
            <Link href="/day-3-release-date" className="text-faint-paper hover:text-paper">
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
