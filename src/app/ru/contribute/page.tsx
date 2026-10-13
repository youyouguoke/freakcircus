import { Metadata } from "next";
import Link from "next/link";
import { CURRENT_VERSION, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Помочь Freak Circus Hub | Теории, гайды и правки от сообщества",
  description:
    "Помоги расширить архив The Freak Circus. Присылай теории, исправляй гайды, делись скрытыми находками или пиши прохождения. Сообщество держит цирк живым.",
  keywords: [
    "The Freak Circus внести вклад",
    "сообщество The Freak Circus",
    "прислать теорию",
    "фанатские теории",
    "вики The Freak Circus",
    "правки The Freak Circus",
    "гайд сообщества",
  ],
  openGraph: {
    title: "Помочь Freak Circus Hub",
    description:
      "Присылай теории, исправляй гайды, делись скрытыми находками. Сообщество держит цирк живым.",
    type: "website",
    url: "https://freak-circus.com/ru/contribute",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ru/contribute",
  },
};

const contributionTypes = [
  {
    icon: "🧩",
    title: "Пришли теорию",
    description:
      "Есть теория о лоре цирка, связях персонажей или скрытых смыслах? Мы публикуем хорошо проработанные фанатские теории с полным указанием авторства.",
    examples: [
      "Связь Columbina с Первым Пожаром Цирка",
      "Теория о настоящей личности The Doctor",
      "Почему Pierrot помнит между циклами",
    ],
    link: "/ru/theories",
  },
  {
    icon: "📝",
    title: "Исправь гайд",
    description:
      "Нашёл ошибку в наших прохождениях, условиях финалов или анализе персонажей? Помоги нам держать архив точным.",
    examples: [
      "В списке указан неверный вариант диалога",
      "Обновилось условие разблокировки финала",
      "Отсутствует скрытый триггер",
    ],
    link: "/ru/walkthroughs",
  },
  {
    icon: "🔍",
    title: "Поделись находкой",
    description:
      "Нашёл что-то скрытое в файлах игры, новый секрет или недокументированное взаимодействие? Мы проверим и добавим это с указанием авторства.",
    examples: [
      "Новый скрытый диалог в текущей версии",
      "Неиспользуемый спрайт в файлах игры",
      "Обнаружено новое условие финала",
    ],
    link: "/ru/lore",
  },
  {
    icon: "📖",
    title: "Напиши прохождение",
    description:
      "Подробно знаешь конкретный рут? Напиши пошаговое прохождение по дням для рутов персонажей, которые мы ещё не осветили.",
    examples: [
      "Документация легенды о Columbina",
      "Гайд по скрытым файлам The Doctor",
      "Размышления о руте Ticket Taker",
    ],
    link: "/ru/walkthroughs",
  },
];

const communityStats = [
  { label: "Теорий от сообщества", value: "25+" },
  { label: "Вариаций финалов", value: "14" },
  { label: "Рутов персонажей", value: "8+" },
  { label: "Скрытых секретов", value: "40+" },
];

export default function RuContributePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ПРИСЛАТЬ</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ПРОВЕРИТЬ</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">АВТОРСТВО</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Цирку нужен ты
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Freak Circus Hub ведётся сообществом. Каждая теория, правка и находка — от игроков вроде тебя. Присылай свои открытия и получи упоминание в архиве.
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {communityStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[Creepster] text-2xl text-primary">{stat.value}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Types */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Как внести вклад</h2>
          <p className="text-on-surface-variant text-sm mb-10 max-w-2xl">
            Выбери тип вклада. Все материалы проходят проверку и получают указание авторства.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contributionTypes.map((type) => (
              <div key={type.title} className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <div>
                    <h3 className="font-[Epilogue] text-xl font-bold text-foreground">{type.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{type.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">ПРИМЕРЫ</div>
                  <ul className="space-y-1">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-on-surface-variant text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">›</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={type.link} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  СМОТРЕТЬ СВЯЗАННЫЕ СТРАНИЦЫ →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Guidelines */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Правила отправки материалов</h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Требуется доказательство</h3>
              <p className="text-on-surface-variant text-sm">
                Все материалы должны включать доказательства: скриншоты, данные из файлов игры, таймкоды видео или воспроизводимые шаги. Непроверенные утверждения помечаются как &quot;На расследовании&quot; с полным указанием первооткрывателя.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Авторство и атрибуция</h3>
              <p className="text-on-surface-variant text-sm">
                Авторы указываются по имени (или нику) на соответствующей странице. Крупные открытия попадают в раздел «Находки сообщества». Ты сохраняешь полное право собственности на свои открытия.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Никаких спойлеров без меток</h3>
              <p className="text-on-surface-variant text-sm">
                Все детали финалов, секретные условия и сюжетные откровения должны иметь предупреждение о спойлерах. Мы защищаем новичков, впервые играющих в игру, и при этом документируем всё для комплиитистов.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Версия игры</h3>
              <p className="text-on-surface-variant text-sm">
                Всегда указывай версию игры при сообщении об открытиях. Контент может меняться между патчами. Текущая известная версия: {CURRENT_VERSION} (последняя проверка: {LAST_VERIFIED_LABEL}).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Готов отправить?</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">
            Пришли свою находку, теорию или правку нашей команде. Мы проверяем каждое сообщение в течение 48 часов.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@freak-circus.com?subject=Community Submission: [Your Topic]"
              className="px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors border-2 border-primary shadow-[4px_4px_0px_#000]"
            >
              Отправить материал по почте
            </a>
            <Link
              href="/ru/faq"
              className="px-8 py-4 border border-outline/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-[JetBrains_Mono] text-sm uppercase"
            >
              Читать FAQ
            </Link>
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Присоединяйся к сообществу</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Reddit</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Присоединяйся к обсуждениям в r/visualnovels и r/horrorgaming. Делись своими теориями и находками с сообществом.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">r/visualnovels · r/horrorgaming</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tumblr</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Следи за #freakcircus и #the-freak-circus: фан-арт, теории и контент сообщества.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">#freakcircus · #visualnovel</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">YouTube</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Смотри прохождения, видео с теориями и подборки финалов. Создавай свои и ссылайся на архив.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">Летсплеи · Видео с теориями</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {RU_FOOTER_NOTE} Проверено 13 октября 2026.
            </p>
            <div className="flex gap-5 font-[JetBrains_Mono] text-xs tracking-widest">
              <Link href="/ru/" className="text-primary hover:underline">
                ← ВЕРНУТЬСЯ В /RU/
              </Link>
              <Link href="/contribute" className="text-on-surface-variant hover:text-primary">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
