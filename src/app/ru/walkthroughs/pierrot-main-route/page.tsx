import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Гайд по руту Pierrot — прохождение от сообщества | Freak Circus Hub",
  description:
    "Гайд по руту Pierrot в The Freak Circus от сообщества: знакомство в Дне 1, развитие во Дне 2 и что сообщество выяснило о ветке сюжета Pierrot.",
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
      "Гайд по руту Pierrot в The Freak Circus от сообщества: знакомство в Дне 1, развитие во Дне 2 и что сообщество выяснило о ветке сюжета Pierrot.",
    type: "website",
    url: "https://freak-circus.com/ru/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Гайд по руту Pierrot — прохождение от сообщества | Freak Circus Hub",
    description:
      "Гайд по руту Pierrot в The Freak Circus от сообщества: знакомство в Дне 1, развитие во Дне 2 и находки сообщества.",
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
          <p className="text-on-surface-variant text-lg mb-8">
            Меланхоличный клоун — один из двух основных рутов персонажей в The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Обзор</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot появляется в Дне 1 как молчаливая, меланхоличная фигура. Его рут — одна
                из двух основных веток сюжета игры (вторая — Harlequin). День 2 углубляет его
                характер через сцены в палатках и легенду о Columbina, которая раскрывает
                предысторию соперничества Pierrot и Harlequin.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Что мы знаем (✓ ПОДТВЕРЖДЕНО)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot — один из двух главных персонажей, представленных в Дне 1</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Он описан как персонаж &quot;yandere&quot; — одержимый и собственнический</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>День 2 раскрывает легенду о Columbina, объясняющую соперничество Pierrot и Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>С его рутом связано несколько концовок (конкретные названия не подтверждены)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Он появляется вместе с Harlequin в сюжете Дня 1</span>
                </li>
              </ul>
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
                  <li>• Члены сообщества описывают диалоговые выборы, влияющие на развитие отношений</li>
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
                  <li>• Сохраняйтесь перед важными диалоговыми выборами — некоторые могут закрыть доступ к другим веткам</li>
                  <li>• Сначала пройдите День 1, чтобы открыть контент палаток во Дне 2</li>
                  <li>• Обратите внимание на легенду о Columbina во Дне 2 — она даёт контекст для понимания поведения Pierrot</li>
                  <li>• Чтобы увидеть весь контент, связанный с Pierrot, может понадобиться несколько прохождений</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Источники</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Прохождения на YouTube (Tiffany L., MrClockWorks) — подтверждение контента Дня 1 и 2</p>
                <p>• Последняя проверка: август 2026</p>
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
