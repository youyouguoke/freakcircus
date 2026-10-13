import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Ресурсы Freak Circus | Графики для встраивания, готовые гайды и ссылки",
  description:
    "Бесплатные встраиваемые ресурсы для авторов контента Freak Circus: графики концовок, гайды по персонажам, тир-листы и карточки для соцсетей. Ссылки на архив.",
  keywords: [
    "ресурсы Freak Circus",
    "встраиваемый контент Freak Circus",
    "график Freak Circus",
    "тир-лист Freak Circus",
    "инфографика Freak Circus",
    "ресурсы visual novel",
    "встраиваемый гайд",
  ],
  openGraph: {
    title: "Ресурсы Freak Circus — бесплатный встраиваемый контент",
    description:
      "Бесплатные встраиваемые ресурсы для авторов контента: графики концовок, гайды по персонажам и карточки для соцсетей.",
    type: "website",
    url: "https://freak-circus.com/ru/resources",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ru/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ресурсы Freak Circus — бесплатный встраиваемый контент | Freak Circus Hub",
    description:
      "Графики концовок, гайды по персонажам и карточки для соцсетей. Ссылки на архив.",
  },
};

const endingsStatusRu = `В текущей сборке ${ENDINGS_CONFIRMED} подтверждённая концовка («Missing»). Разработчик указал ${ENDINGS_PLANNED} запланированные концовки на itch.io, но ни одна из них пока не реализована.`;

const embeddableCharts = [
  {
    title: "Обзор всех концовок",
    description: `Проверенная информация о концовках The Freak Circus. ${ENDINGS_CONFIRMED} подтверждённая концовка (Missing) плюс ${ENDINGS_PLANNED} запланированные концовки из списка разработчика.`,
    url: "https://freak-circus.com/endings",
    pageHref: "/ru/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Endings Guide\">Freak Circus Endings Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["концовки", "гайд", "проверено"],
  },
  {
    title: "Карта рутов персонажей",
    description: "Интерактивная карта отношений персонажей со всеми рутами, зависимостями и скрытыми связями.",
    url: "https://freak-circus.com/characters",
    pageHref: "/ru/characters",
    embedCode: `<a href=\"https://freak-circus.com/characters\" title=\"Freak Circus Character Guide\">Freak Circus Characters</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["персонажи", "руты", "карта"],
  },
  {
    title: "Тир-лист сложности концовок",
    description: "Информация о концовках со статусом проверки. Подтверждена только «Missing» — запланированные концовки явно помечены.",
    url: "https://freak-circus.com/endings",
    pageHref: "/ru/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Ending Guide\">Ending Verification Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["концовки", "проверка", "гайд"],
  },
  {
    title: "Гайд по точкам сохранения",
    description: "Ключевые точки сохранения для всех рутов с объяснением скрытых счётчиков.",
    url: "https://freak-circus.com/walkthroughs/save-guide",
    pageHref: "/ru/guides/save-resume",
    embedCode: `<a href=\"https://freak-circus.com/walkthroughs/save-guide\" title=\"Freak Circus Save Guide\">Save Points Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["сохранение", "гайд", "основное"],
  },
];

const socialCards = [
  {
    platform: "Reddit",
    title: "Концовки The Freak Circus — что на самом деле подтверждено, а что запланировано",
    body: `Отслеживаю ситуацию с концовками в The Freak Circus. ${endingsStatusRu}\n\nПроверенный гайд: https://freak-circus.com/endings\n\nЭто фанатский архив, не связанный с разработчиком. Правки приветствуются!`,
    subreddit: "r/visualnovels",
  },
  {
    platform: "Reddit",
    title: "Отслеживает ли The Freak Circus твои прохождения? Наблюдения сообщества",
    body: "Некоторые игроки сообщают, что диалог в The Freak Circus будто меняется после повторных прохождений. Сообщество спорит, намеренный ли это дизайн или восприятие игрока.\n\nНаблюдения сообщества: https://freak-circus.com/theories/pierrot-remembers-routes\n\nКто-то ещё это заметил? Игра бесплатна на itch.io.",
    subreddit: "r/horrorgaming",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus — анализ сообщества: поведение Пьеро между прохождениями",
    body: "Документирую диалоги Пьеро на протяжении нескольких прохождений. Некоторые игроки сообщают об изменениях, отсылающих к предыдущим запускам, но это не получило независимого подтверждения.\n\nАнализ сообщества: https://freak-circus.com/theories/pierrot-remembers-routes\n\nИгра бесплатна на itch.io — можете проверить сами.",
    subreddit: "r/visualnovels",
  },
  {
    platform: "Tumblr",
    title: "Концовки The Freak Circus — проверенный гайд: что подтверждено, а что запланировано",
    body: `Для всех, кто интересуется концовками в The Freak Circus:\n\n✅ 1 подтверждённая концовка ('Missing' — плохая концовка)\n📋 4 запланированные концовки из списка разработчика (в игре пока нет)\n⚠️ Игра всё ещё в версии ${CURRENT_VERSION}\n\nПроверенный гайд: https://freak-circus.com/endings\nГайды по персонажам: https://freak-circus.com/characters\n\n#freakcircus #the-freak-circus #visualnovel #horrorgame #indiegame`,
    tags: ["freakcircus", "visualnovel", "horrorgame"],
  },
  {
    platform: "Tumblr",
    title: "Разбор персонажа Пьеро — почему он самый сложный протагонист в хоррор-VN",
    body: "Пьеро в The Freak Circus — не просто грустный клоун: он будто ПОМНИТ твои решения между прохождениями. Сообщество задокументировало изменения диалогов, отсылающих к предыдущим запускам.\n\nПолный разбор: https://freak-circus.com/characters/pierrot\n\nМетаповествование в этой игре по-настоящему тревожит. Играть бесплатно на itch.io.\n\n#freakcircus #pierrot #visualnovel #horrorgame #characteranalysis",
    tags: ["freakcircus", "pierrot", "characteranalysis"],
  },
];

const quickLinks = [
  { label: "Гайд по концовкам", href: "/ru/endings", description: `${ENDINGS_CONFIRMED} подтверждённая + ${ENDINGS_PLANNED} запланированных концовки` },
  { label: "Гайды по персонажам", href: "/ru/characters", description: "Прохождения рутов для каждого персонажа" },
  { label: "Прохождения", href: "/ru/walkthroughs", description: "Пошаговые гайды по дням для всех рутов" },
  { label: "Архив лора", href: "/ru/lore", description: "Хронология, символы и скрытые смыслы" },
  { label: "Теории сообщества", href: "/ru/theories", description: "Фанатские расследования и анализ" },
  { label: "Гайд по сохранению", href: "/ru/guides/save-resume", description: "Ключевые точки сохранения и скрытые счётчики" },
];

export default function RuResourcesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[40vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ВСТРОИТЬ</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ПОДЕЛИТЬСЯ</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ССЫЛКА</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Ресурсы для ссылок и шеринга
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Бесплатный встраиваемый контент для авторов контента, редакторов вики и участников сообщества. Ставьте ссылку на архив и помогайте игрокам находить нужную информацию.
          </p>
        </div>
      </section>

      {/* Встраиваемые графики */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Встраиваемые графики и гайды</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Скопируйте HTML-фрагмент, чтобы встроить эти ресурсы в вики, блог или пост на форуме. В фрагментах ниже якорный текст на английском, чтобы ссылки работали на сторонних сайтах; мы просим только ссылку обратно на Freak Circus Hub.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {embeddableCharts.map((chart) => (
              <div key={chart.title} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">{chart.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{chart.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {chart.tags.map((tag) => (
                    <span key={tag} className="font-[JetBrains_Mono] text-xs px-2 py-1 border border-outline/30 text-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-surface border border-outline/20 p-3 mb-4">
                  <code className="text-xs text-on-surface-variant break-all">{chart.embedCode}</code>
                </div>
                <Link href={chart.pageHref} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  ОТКРЫТЬ СТРАНИЦУ →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Готовые посты */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Готовые посты</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Заготовки постов для Reddit, Tumblr и других платформ. Копируйте, адаптируйте и публикуйте — добавьте только свой опыт.
          </p>
          <div className="space-y-6">
            {socialCards.map((card) => (
              <div key={card.title} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-[JetBrains_Mono] text-xs px-3 py-1 bg-primary text-surface">{card.platform}</span>
                  {card.subreddit && (
                    <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{card.subreddit}</span>
                  )}
                </div>
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <div className="bg-surface border border-outline/20 p-4 mb-4">
                  <pre className="text-sm text-on-surface-variant whitespace-pre-wrap font-sans">{card.body}</pre>
                </div>
                {card.tags && (
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span key={tag} className="font-[JetBrains_Mono] text-xs text-primary">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Каталог быстрых ссылок */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Каталог быстрых ссылок</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-surface-container border border-outline/20 p-4 hover:border-primary transition-colors group"
              >
                <div className="font-[JetBrains_Mono] text-xs text-primary mb-1">ПРЯМАЯ ССЫЛКА</div>
                <div className="font-[Epilogue] text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </div>
                <div className="text-on-surface-variant text-sm mt-1">{link.description}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mt-2 break-all">
                  freak-circus.com{link.href}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Панель в подвале */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 13 октября 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/ru/" className="text-primary hover:underline">
              ← НАЗАД /RU/
            </Link>
            <Link href="/resources" className="text-on-surface-variant hover:text-primary">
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
