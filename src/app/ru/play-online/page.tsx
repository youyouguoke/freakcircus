import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import QuickPeek from "@/components/QuickPeek";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  LAST_VERIFIED_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Где играть в The Freak Circus — официальный источник itch.io | Freak Circus Hub",
  description:
    "Играйте в The Freak Circus через официальный источник itch.io. Актуальная сборка, платформа, статус контента, заметки о безопасности и гайд для начала без спойлеров.",
  keywords: [
    "The Freak Circus",
    "играть онлайн",
    "официальный источник",
    "itch.io",
    "хоррор визуальная новелла",
    "браузерная игра",
  ],
  openGraph: {
    title: "Где играть в The Freak Circus — официальный источник itch.io",
    description:
      "Актуальная сборка, платформа, статус контента, заметки о безопасности и гайд для начала в The Freak Circus.",
    type: "website",
    url: "https://freak-circus.com/ru/play-online",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Где играть в The Freak Circus — официальный источник itch.io",
    description: "Актуальная сборка, платформа, статус контента и заметки о безопасности.",
  },
  alternates: {
    canonical: "https://freak-circus.com/ru/play-online",
  },
};

export default function RuPlayOnline() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[60vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Проверено: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            Играйте в The Freak Circus онлайн
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Попробуйте официальную демо-версию прямо в браузере. Загрузка не требуется. Рейтинг 18+ из-за психологического хоррора и тревожного повествования.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ITCH_IO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
            >
              Играть в официальную демо →
            </a>
            <Link
              href="/ru/download"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Скачать игру
            </Link>
            <Link
              href="/android-installation"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Установка на Android (EN)
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Об игре
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            The Freak Circus — визуальная новелла с элементами психологического хоррора 18+, которая скрывает больше, чем показывает. Опубликованный контент сейчас охватывает {RELEASED_DAYS.join(" и ")}; День 3 запланирован. Игра использует сцены с выбором, а сообщения сообщества указывают на поведение, зависящее от повторных прохождений, — но конкретные технические механики остаются непроверенными.
          </p>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            Текущая сборка имеет рейтинг 18+ из-за взрослых тем, включая психологический хоррор и тревожное повествование. Структура рутов ещё документируется; относитесь к конкретным утверждениям о прохождении рутов как к сообщениям сообщества, если они не подтверждены на соответствующей странице гайда.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Бесплатно</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Цена</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">{PLAYTIME_VALUE}</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Длительность демо (сообщество)</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Браузер</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Платформа</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">18+</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Рейтинг</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Как играть
          </h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                1. Выберите рут
              </h3>
              <p className="text-on-surface-variant text-sm">
                Начните с рута Пьеро — он самый доступный для новичков и знакомит с основными механиками, включая систему выбора в диалогах и динамику утешения/признания (comfort/confess). Демо также включает частичный доступ к руту Арлекина.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                2. Делайте выбор в диалогах
              </h3>
              <p className="text-on-surface-variant text-sm">
                Игра предлагает выборы в диалогах, которые влияют на отношения с персонажами и исходы рутов. Некоторые варианты появляются только после нескольких прохождений. Похоже, игра отслеживает историю прохождений, но конкретные технические детали не были независимо проверены.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                3. Откройте скрытый контент
              </h3>
              <p className="text-on-surface-variant text-sm">
                The Freak Circus поощряет повторные прохождения. Сообщения сообщества указывают, что персонажи могут упоминать предыдущие выборы. Демо содержит контент Дня 1 и Дня 2 с {ENDINGS_CONFIRMED} подтверждённой концовкой.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Управление
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Клавиатура
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Продвинуть текст</span>
                  <span className="font-[JetBrains_Mono] text-primary">Space / Enter</span>
                </div>
                <div className="flex justify-between">
                  <span>Сделать выбор</span>
                  <span className="font-[JetBrains_Mono] text-primary">1 / 2 / 3 / 4</span>
                </div>
                <div className="flex justify-between">
                  <span>Авторежим</span>
                  <span className="font-[JetBrains_Mono] text-primary">A</span>
                </div>
                <div className="flex justify-between">
                  <span>Режим пропуска</span>
                  <span className="font-[JetBrains_Mono] text-primary">Ctrl</span>
                </div>
                <div className="flex justify-between">
                  <span>Сохранить / Загрузить</span>
                  <span className="font-[JetBrains_Mono] text-primary">S / L</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Мышь / Сенсорный ввод
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Продвинуть текст</span>
                  <span className="font-[JetBrains_Mono] text-primary">Клик / Касание</span>
                </div>
                <div className="flex justify-between">
                  <span>Сделать выбор</span>
                  <span className="font-[JetBrains_Mono] text-primary">Клик по варианту</span>
                </div>
                <div className="flex justify-between">
                  <span>Открыть меню</span>
                  <span className="font-[JetBrains_Mono] text-primary">Правый клик</span>
                </div>
                <div className="flex justify-between">
                  <span>Листать историю</span>
                  <span className="font-[JetBrains_Mono] text-primary">Колесо мыши</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Длительность демо
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            Игроки сообщества сообщают о {PLAYTIME_VALUE} для {RELEASED_DAYS.join(" и ")} в сумме. В текущей сборке {ENDINGS_CONFIRMED} подтверждённая концовка (&quot;Missing&quot;). Разработчик указал {ENDINGS_PLANNED} запланированные концовки, но они ещё не реализованы.
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">КОНТЕНТ ДЕМО</div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• Контент Дня 1 и Дня 2</li>
              <li>• Руты Пьеро и Арлекина</li>
              <li>• {ENDINGS_CONFIRMED} подтверждённая концовка (&quot;Missing&quot;)</li>
              <li>• Легенда о Коломбине (предыстория, не играбельна)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Играть или скачать
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Выберите, как хотите пройти демо. Браузерная версия запускается мгновенно, а скачиваемая версия поддерживает офлайн-игру на PC, Mac, Linux и Android.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Играть в браузере
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Загрузка не требуется. Прогресс сохраняется автоматически в браузере.
              </p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline"
              >
                Играть онлайн →
              </a>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Скачать
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Получите демо для Windows, macOS или Linux с официальной страницы itch.io.
              </p>
              <Link href="/ru/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Гайд по скачиванию →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Android
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Установите APK на Android. Включает пошаговую настройку и известные проблемы.
              </p>
              <Link href="/android-installation" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Установить на Android (EN) →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Связанные гайды
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            После прохождения демо изучите эти гайды, чтобы открыть скрытый контент и подготовиться к полной версии.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Концовки
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Все подтверждённые концовки с условиями разблокировки. Демо содержит фрагменты концовок, которые полностью откроются в финальной версии.
              </p>
              <Link href="/ru/endings" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Смотреть концовки →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Персонажи
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Познакомьтесь с 5 главными персонажами: Пьеро, Арлекин, Доктор, Джестер и Билетёр. Коломбина — погибший персонаж в предыстории.
              </p>
              <Link href="/ru/characters" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Персонажи →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Прохождения
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Пошаговые гайды по рутам для каждого персонажа. Гайды по идеальному выбору, расположение скрытых триггеров и карта выборов.
              </p>
              <Link href="/ru/walkthroughs" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Смотреть прохождения →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Готовы войти в цирк?
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Демо бесплатно и работает прямо в браузере. Аккаунт не требуется. Прогресс сохраняется автоматически.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Играть в официальную демо →
          </a>
        </div>
      </section>

      <section className="bg-surface py-10 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 bg-surface-container p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 17 августа 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/ru/" className="text-primary hover:opacity-80">
              ← НА ГЛАВНУЮ /RU/
            </Link>
            <Link href="/play-online" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <QuickPeek theme="surface" />

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
