import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  LAST_VERIFIED_LABEL,
  MAIN_CHARACTERS,
  PIERROT_ARCHETYPE,
  PIERROT_DESCRIPTION,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Гайд по руту Pierrot — прохождение от сообщества | Freak Circus Hub",
  description: `Гайд по руту Pierrot в The Freak Circus от сообщества (${CURRENT_VERSION}). Собственная концовка Pierrot указана разработчицей как запланированная, но пока НЕ реализована — в текущей версии только ${ENDINGS_CONFIRMED} подтверждённая концовка («Missing»).`,
  keywords: [
    "гайд рут Pierrot",
    "прохождение Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ru/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Гайд по руту Pierrot — прохождение от сообщества | Freak Circus Hub",
    description:
      `Гайд по руту Pierrot в The Freak Circus от сообщества. Концовка Pierrot запланирована, но в ${CURRENT_VERSION} пока не реализована — подтверждена только «Missing».`,
    type: "website",
    url: "https://freak-circus.com/ru/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Гайд по руту Pierrot — прохождение от сообщества | Freak Circus Hub",
    description:
      "Гайд по руту Pierrot от сообщества. Концовка Pierrot запланирована, пока не реализована — подтверждена только «Missing».",
  },
};

export default function RuPierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Рут Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-4">
            Меланхоличный клоун — один из {CHARACTERS_COUNT} главных персонажей The Freak Circus.
          </p>

          {/* Статус текущей сборки — по ENDING_REGISTRY */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">Текущая версия ({CURRENT_VERSION}):</strong> в игре существует только{" "}
              {ENDINGS_CONFIRMED} концовка — «{missingEnding?.name}» (День 1,
              плохая концовка). Собственная концовка Pierrot указана разработчицей как{" "}
              <strong>запланированная, но пока не реализованная</strong>. Подробности см. на{" "}
              <Link href="/ru/endings" className="text-primary hover:underline">
                странице концовок
              </Link>{" "}
              или в разделе{" "}
              <Link href="/ru/day-3" className="text-primary hover:underline">
                что дальше
              </Link>
              .
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Обзор</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot — один из {CHARACTERS_COUNT} главных персонажей The Freak Circus (
                {MAIN_CHARACTERS.join(", ")}). Его архетип — «{PIERROT_ARCHETYPE}»:{" "}
                {PIERROT_DESCRIPTION} Разработчица указала «{pierrotEnding?.name}» на официальной
                странице itch.io среди {ENDINGS_PLANNED} запланированных концовок — поэтому гайды
                сообщества рассматривают Pierrot как одного из двух основных персонажей (второй —
                Harlequin). Примечание: дневная структура рутов с ветвлением по персонажам
                официальна, но точная схема ветвлений разработчицей формально не детализирована.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Что мы знаем (✓ ПОДТВЕРЖДЕНО)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Pierrot — один из {CHARACTERS_COUNT} главных персонажей игры (источник:
                    официальный сайт/itch.io)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Его официальный архетип — «{PIERROT_ARCHETYPE}» — „quiet, watchful, and deeply
                    possessive“ (источник: thefreakcircus.my)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Разработчица указала «{pierrotEnding?.name}» на официальной странице itch.io как
                    ЗАПЛАНИРОВАННУЮ — в текущей версии она НЕ реализована
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Единственная подтверждённая концовка в {CURRENT_VERSION} — «{missingEnding?.name}» ({missingEnding?.day}, плохая концовка) — и в реестре концовок она отнесена к
                    Harlequin, а не к Pierrot
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Он появляется вместе с Harlequin в сюжете Дня 1 (источник: официальный девлог
                    «Almost there!», ноябрь 2025)
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Запланированные концовки (пока не реализованы)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Официальная страница itch.io перечисляет {ENDINGS_PLANNED} запланированные концовки
                  в разделе «What is planned?». Ни одна из них не входит в текущую версию {CURRENT_VERSION} —
                  разработчица отмечает, что сценарий всё ещё в работе.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} — ЗАПЛАНИРОВАНО</li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Сообщения сообщества (△ НЕ ПРОВЕРЕНО)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Следующие детали сообщаются членами сообщества, но не были независимо
                  проверены. Конкретные диалоговые выборы, названия сцен и механики могут
                  быть неточными.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Члены сообщества описывают сцены Дня 2 с легендой о Columbina, которая даёт фон динамике между Pierrot и Harlequin — официально не подтверждено</li>
                  <li>• Некоторые игроки сообщают о выборах типа &quot;comfort&quot; (утешить) против &quot;confess&quot; (признаться) в Дне 1</li>
                  <li>• По сообщениям, День 2 включает сцены в палатках с участием Pierrot</li>
                  <li>• Точное число точек выбора и ветвлений неизвестно</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Советы</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Сохраняйте свои сейвы — разработчица указала концовку Pierrot как запланированную; будущие сборки могут ветвиться иначе</li>
                  <li>• Текущая версия содержит только День 1 и День 2; всё, что дальше — запланировано, а не играбельно</li>
                  <li>• Если хотите увидеть единственную подтверждённую концовку («Missing», День 1), активацию от сообщества ищите на странице концовок</li>
                  <li>• Детальные пошаговые прохождения воспринимайте с осторожностью — механики рутов сверх дневной структуры основаны на сообщениях сообщества</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Источники</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Официальная страница itch.io (Garula) — версия {CURRENT_VERSION}, 1 подтверждённая концовка, {ENDINGS_PLANNED} запланированные концовки</p>
                <p>• Официальный девлог «Almost there!» (ноябрь 2025) — присутствие Pierrot и Harlequin в сюжете Дня 1</p>
                <p>• Сообщения игроков сообщества — непроверенные детали рутов (диалоговые выборы, сцены в шатрах)</p>
                <p>• Последняя проверка: {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/ru/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Хаб прохождений 
            </Link>
            <Link href="/ru/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Страница персонажа Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {RU_FOOTER_NOTE} Проверено 12 октября 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ru/" className="text-circus-red hover:opacity-80">
                ← НАЗАД К РУССКОЙ ВЕРСИИ
              </Link>
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
