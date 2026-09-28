import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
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
  alternates: { canonical: "https://freak-circus.com/ru/download/" },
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
      <LanguageSwitcher current="ru" />
    </main>
  );
}
