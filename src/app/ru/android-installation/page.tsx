import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { CURRENT_VERSION, ITCH_IO_URL, LAST_VERIFIED_LABEL, PLATFORMS } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Android — Скачивание и установка APK | Freak Circus Hub",
  description:
    "Установите The Freak Circus на Android. Скачайте официальный APK с itch.io, разрешите установку из неизвестных источников и следуйте пошаговому руководству по установке. Включены известные проблемы и замечания по безопасности.",
  keywords: [
    "The Freak Circus Android",
    "скачать APK",
    "установка",
    "Android",
    "itch.io",
    "мобильный",
    "визуальная новелла",
  ],
  openGraph: {
    title: "The Freak Circus Android — Скачивание и установка APK",
    description:
      "Скачайте и установите официальный APK The Freak Circus на Android с itch.io.",
    type: "website",
    url: "https://freak-circus.com/ru/android-installation",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Android — Скачивание и установка APK",
    description: "Скачайте и установите официальный APK на Android.",
  },
  alternates: {
    canonical: "https://freak-circus.com/ru/android-installation",
  },
};

const fileInfo = [
  { label: "Официальный источник", value: "itch.io", href: ITCH_IO_URL },
  { label: "Текущая сборка", value: CURRENT_VERSION },
  { label: "Платформы", value: PLATFORMS.join(", ") },
  { label: "Последняя проверка", value: LAST_VERIFIED_LABEL },
];

const steps = [
  {
    step: "01",
    title: "Скачайте APK",
    description:
      "Перейдите на официальную страницу itch.io и скачайте файл APK для Android на свой телефон.",
  },
  {
    step: "02",
    title: "Разрешите неизвестные источники",
    description:
      "Откройте Настройки → Безопасность (или Приложения) → включите «Установка из неизвестных источников». Точный путь зависит от производителя.",
  },
  {
    step: "03",
    title: "Установите APK",
    description:
      "Откройте скачанный файл из шторки уведомлений или папки «Загрузки» и следуйте инструкциям для установки.",
  },
  {
    step: "04",
    title: "Запустите и настройте",
    description:
      "Откройте игру и выберите предпочитаемый язык в настройках. Ваш прогресс сохраняется локально на устройстве.",
  },
];

const knownIssues = [
  { issue: "Ошибка ввода имени на Android", status: "Известно" },
  { issue: "Текст выходит за пределы экрана на Android", status: "Известно" },
];

const faqs = [
  {
    question: "Какой размер версии для Android?",
    answer:
      "Проверьте актуальный размер файла на официальной странице itch.io перед скачиванием. Этот архив не проверяет размер APK независимо после каждого обновления.",
  },
  {
    question: "Могу ли я играть на iOS?",
    answer:
      "Нет. The Freak Circus в настоящее время недоступна для iOS. Поддерживаются Android, Windows, macOS и Linux.",
  },
  {
    question: "Есть ли ошибки в версии для Android?",
    answer:
      "Да. Версия для Android имеет известные проблемы, включая ошибку ввода имени и выход текста за пределы экрана на некоторых размерах экрана. Разработчик признал эти проблемы.",
  },
];

export default function RuAndroidInstallationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[50vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Последняя проверка: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus — Версия для Android
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Руководство по установке на мобильное устройство. Скачайте официальный APK с itch.io и установите его на свой телефон Android.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Перейти на официальную страницу itch.io →
          </a>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {fileInfo.map((item) => (
              <div key={item.label} className="bg-surface-container border border-outline/20 p-4">
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mb-1">{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[Epilogue] text-sm font-bold text-primary hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="font-[Epilogue] text-sm font-bold text-foreground">{item.value}</div>
                )}
              </div>
            ))}
          </div>

          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Шаги установки
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="font-[JetBrains_Mono] text-2xl text-primary">{s.step}</div>
                  <div>
                    <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-1">{s.title}</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Известные проблемы Android
          </h2>
          <div className="space-y-3 mb-8">
            {knownIssues.map((item) => (
              <div key={item.issue} className="flex justify-between items-center bg-surface-container border border-outline/20 p-4">
                <span className="text-on-surface-variant text-sm">{item.issue}</span>
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase">{item.status}</span>
              </div>
            ))}
          </div>

          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2 uppercase tracking-widest">Уведомление о безопасности</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Скачивайте APK только с официальной страницы itch.io. Версии, скачанные с других сайтов, могут быть изменены или содержать вредоносное ПО.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-surface-container border border-outline/20">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-[Epilogue] text-lg font-semibold text-foreground list-none">
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant text-sm border-t border-outline/10">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Связанные страницы
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Скачивание для всех платформ</h3>
              <p className="text-on-surface-variant text-sm mb-4">Получите демо для Windows, macOS и Linux.</p>
              <Link href="/ru/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Руководство по скачиванию →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Играть в браузере</h3>
              <p className="text-on-surface-variant text-sm mb-4">Запустите демо мгновенно, без установки.</p>
              <Link href="/ru/play-online" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Играть онлайн →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">FAQ</h3>
              <p className="text-on-surface-variant text-sm mb-4">Общие вопросы об игре и архиве.</p>
              <Link href="/ru/faq" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Открыть FAQ →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Установить на Android
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Скачайте официальный APK с itch.io и следуйте шагам выше. Бесплатно, без учётной записи.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Перейти на официальную страницу itch.io →
          </a>
        </div>
      </section>

      {/* RU footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 13 октября 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/ru/" className="text-primary hover:underline">
              ← НАЗАД НА ГЛАВНУЮ /RU/
            </Link>
            <Link href="/android-installation" className="text-on-surface-variant hover:text-foreground">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
