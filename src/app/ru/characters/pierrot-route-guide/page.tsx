import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { ENDINGS_BAD, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Гайд по руту Pierrot — прохождение от сообщества | Русский",
  description:
    "Гайд по руту Pierrot в The Freak Circus от сообщества: знакомство в Дне 1, развитие во Дне 2 и что игроки уже выяснили о его ветке сюжета.",
  keywords: [
    "Pierrot рут The Freak Circus",
    "Pierrot прохождение",
    "The Freak Circus Pierrot",
    "гайд Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ru/characters/pierrot-route-guide",
  },
};

export default function RuPierrotRouteGuidePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Гайд по руту Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Гайд по руту Pierrot в The Freak Circus, составленный сообществом.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Обзор
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot — один из двух главных персонажей The Freak Circus,
                появляющийся в Дне 1 как молчаливая, меланхоличная фигура. Его
                рут — одна из двух основных веток сюжета (вторая — Harlequin).
                День 2 углубляет его характер через сцены в палатках и легенду о
                Columbina.
              </p>
              <p className="text-on-surface-variant text-sm">
                В игре несколько концовок — {ENDINGS_BAD} подтверждённая плохая
                концовка (&quot;Missing&quot;). Разработчица запланировала ещё{" "}
                {ENDINGS_PLANNED} (концовка Pierrot, концовка Harlequin,
                концовка протагониста и общая «All together»), но ни одна пока
                не реализована. Считается, что рут Pierrot связан как минимум с
                одной из незакрытых концовок, однако конкретные условия не были
                независимо проверены.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Что мы знаем (подтверждено)
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot появляется в Дне 1 вместе с Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Он описан как персонаж &quot;yandere&quot; — одержимый и собственнический</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>День 2 раскрывает легенду о Columbina, объясняющую его соперничество с Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>День 2 содержит сцены в палатках с участием Pierrot</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>С его рутом связано несколько концовок (конкретные названия не подтверждены)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Советы сообщества (не проверено)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Сохраняйтесь перед важными диалоговыми выборами — некоторые могут закрыть доступ к определённым веткам</li>
                  <li>• Игроки описывают выборы типа &quot;comfort&quot; (утешить) против &quot;confess&quot; (признаться) в Дне 1</li>
                  <li>• Сцены в палатках во Дне 2, похоже, ключевые для развития истории Pierrot</li>
                  <li>• Чтобы увидеть весь контент, связанный с Pierrot, может понадобиться несколько прохождений</li>
                  <li>• Легенда о Columbina даёт важный контекст для понимания Pierrot</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Источники
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Прохождения на YouTube (Tiffany L., MrClockWorks) — подтверждение контента Дня 1 и 2</p>
                <p>• Последняя проверка: август 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Хаб прохождений (EN)
            </Link>
            <Link href="/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Персонаж Pierrot (EN) →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {RU_FOOTER_NOTE} Проверено 12 октября 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ru/" className="text-circus-red hover:opacity-80">
                ← НАЗАД К /RU/
              </Link>
              <Link href="/characters/pierrot-route-guide" className="text-faint-paper hover:text-paper">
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
