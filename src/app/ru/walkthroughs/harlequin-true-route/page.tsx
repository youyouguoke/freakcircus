import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Гайд по руте Harlequin — Прохождение от сообщества | Freak Circus Hub",
  description:
    "Гайд сообщества по руте Harlequin в The Freak Circus. Охватывает представление в Дне 1, плохую концовку «Missing» и то, что сообщество узнало о сюжетной линии Harlequin.",
  keywords: [
    "гайд рута Harlequin",
    "прохождение Harlequin",
    "The Freak Circus Harlequin",
    "концовка Missing",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ru/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "Гайд по руте Harlequin — Прохождение от сообщества | Freak Circus Hub",
    description:
      "Гайд сообщества по руте Harlequin в The Freak Circus. Охватывает представление в Дне 1, плохую концовку «Missing» и то, что сообщество узнало о сюжетной линии Harlequin.",
    type: "website",
    url: "https://freak-circus.com/ru/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Гайд по руте Harlequin — Прохождение от сообщества | Freak Circus Hub",
    description:
      "Гайд сообщества по руте Harlequin в The Freak Circus. День 1, плохая концовка «Missing» и открытия сообщества.",
  },
};

export default function RuHarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // HARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Рута Harlequin
          </h1>
          <p className="text-on-surface-variant text-lg mb-4">
            {HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "Соблазняющий соперник" : HARLEQUIN_ARCHETYPE} — сценический
            соперник Pierrot, представленный в Дне 1. Здесь находится подтверждённая плохая концовка «Missing».
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            Текущая версия: {CURRENT_VERSION} — доступны День 1 и День 2. День 3 запланирован. В
            текущей версии {ENDINGS_CONFIRMED} подтверждённая концовка («Missing»). Разработчица
            перечислила {ENDINGS_PLANNED} запланированные концовки на itch.io, но ни одна пока не
            реализована. В {CURRENT_VERSION} нет «истинного рута» и истинной концовки: собственная
            концовка Harlequin указана разработчиком как ЗАПЛАНИРОВАННАЯ (одна из {ENDINGS_PLANNED} запланированных:
            {" "}{PLANNED_ENDINGS_LIST.join(", ")}), и ни одна из них не реализована в текущей
            версии. Единственная существующая концовка — «Missing», плохая концовка Дня 1.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Обзор</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin представлен в Дне 1 как соперник Pierrot. {HARLEQUIN_DESCRIPTION}
                {" "}Легенда о Columbina во Дне 2 проливает свет на предысторию его конфликта с
                Pierrot. Примечание: «Missing» — концовка Дня 1: в реестре концовок она связана с
                рутой Harlequin, но активируется уже в начальной сцене Дня 1, до любого
                разделения по рутам.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Что мы знаем (проверено)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin — один из двух главных персонажей, представленный в Дне 1 ({HARLEQUIN_ARCHETYPE})</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>«Missing» — {ENDINGS_CONFIRMED} подтверждённая концовка — плохая концовка Дня 1, связанная с рутой Harlequin в реестре концовок</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>«Missing» активируется выбором «Do nothing» (ничего не делать) в начальной сцене Дня 1 (официальный девлог + два независимых прохождения)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Официальная страница itch.io перечисляет {ENDINGS_PLANNED} запланированные концовки — включая концовку Harlequin; ни одна не реализована в {CURRENT_VERSION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Легенда о Columbina во Дне 2 раскрывает предысторию его конфликта с Pierrot</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">«Missing» — подтверждённая плохая концовка</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Концовка: «Missing»</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Статус:</strong> <span className="text-green-500">ПОДТВЕРЖДЕНО</span> — единственная
                    концовка, реализованная в текущей версии ({ENDINGS_CONFIRMED} из{" "}
                    {ENDINGS_CONFIRMED + ENDINGS_PLANNED} всего запланированных).
                  </p>
                  <p>
                    <strong>Тип:</strong> плохая концовка, День 1.
                  </p>
                  <p>
                    <strong>Как получить:</strong> выберите «Do nothing» (ничего не делать) в
                    начальной сцене Дня 1. Действие концовки происходит в цирке; в ней появляются
                    Doctor, Jester и Ticket Taker — подтверждено девлогом разработчицы до выхода
                    Дня 2, «Almost there!», и двумя независимыми фанатскими прохождениями.
                  </p>
                  <p>
                    <strong>Источники:</strong> официальная страница itch.io («1 bad ending») ·
                    девлог «Almost there!» (ноябрь 2025) · независимые прохождения Дня 1.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Сообщения сообщества (не проверено)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Следующие детали поступили от членов сообщества (◐ СООБЩЕНИЕ СООБЩЕСТВА), но не
                  были проверены по официальным источникам или текущей сборке. Воспринимайте их как
                  наводки, а не факты:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ Игроки сообщают об агрессивных и комедийных вариантах диалога в сценах Harlequin</li>
                  <li>◐ Некоторые игроки описывают систему выбора «комедия против агрессии» — ни один официальный источник эту механику не подтверждает</li>
                  <li>◐ Сцены в шатрах Дня 2 с Harlequin описываются в прохождениях сообщества</li>
                  <li>◐ Содержит ли ЗАПЛАНИРОВАННАЯ концовка Harlequin в текущей сборке данные активации — неизвестно</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Советы</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Сохранитесь перед начальной сценой Дня 1 — выбор «Do nothing» там приводит к плохой концовке «Missing»</li>
                  <li>• День 1 и День 2 выпущены; День 3 (и все запланированные концовки, включая концовку Harlequin) ещё не вышли — ни один гайд не может открыть их в {CURRENT_VERSION}</li>
                  <li>• Чтобы избежать «Missing» в первом прохождении, отреагируйте на сцену конфронтации вместо того, чтобы ничего не делать</li>
                  <li>• Сообщение сообщества: сохраняйтесь перед важными диалоговыми выборами Harlequin на случай, если варианты сцен станут актуальны позже — не подтверждено</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Источники</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Официальная страница itch.io (Garula) — «1 bad ending», 4 запланированные концовки</p>
                <p>• Девлог «Almost there!» (ноябрь 2025) — «Missing» существовала до Дня 2; в ней появляются Doctor/Jester/Ticket Taker</p>
                <p>• Два независимых фанатских прохождения — подтверждение активации «Do nothing»</p>
                <p>• Последняя проверка: {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/ru/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Назад в центр прохождений 
            </Link>
            <Link href="/ru/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              Страница персонажа Harlequin →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {RU_FOOTER_NOTE} Проверено 12 октября 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ru/" className="text-circus-red hover:opacity-80">
                ← НАЗАД НА ГЛАВНУЮ /RU/
              </Link>
              <Link href="/walkthroughs/harlequin-true-route" className="text-faint-paper hover:text-paper">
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
