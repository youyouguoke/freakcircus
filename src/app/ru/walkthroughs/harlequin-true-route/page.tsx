import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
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
          <p className="text-on-surface-variant text-lg mb-8">
            Соблазняющий соперник — одна из двух главных рут персонажей в The Freak Circus.
            Здесь находится подтверждённая плохая концовка «Missing».
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Обзор</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin представлен в Дне 1 как соблазняющий соперник Pierrot. Он входит в
                историю как конкурирующая сила, создавая треугольник желания, манипуляции и
                психологического напряжения. Его рута — одна из двух основных сюжетных ветвей
                (вторая — Pierrot). Подтверждённая плохая концовка «Missing» связана с рутой
                Harlequin.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Что мы знаем (проверено)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin — один из двух главных персонажей, представленных в Дне 1</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Описан как соблазняющий, манипулятивный и навязчивый</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Подтверждено, что плохая концовка «Missing» связана с его рутой</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>На YouTube есть видео сцен «Bad End», подтверждающие существование концовки</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Его соперничество с Pierrot — центральный сюжетный элемент, движимый легендой Columbina</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">«Missing» — подтверждённая плохая концовка</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Концовка: «Missing»</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Статус:</strong> <span className="text-green-500">ПОДТВЕРЖДЕНО</span> —
                    единственная концовка, подтверждённая по имени в любом официальном источнике или вики.
                  </p>
                  <p>
                    <strong>Как получить:</strong> сообщения сообщества указывают, что это стандартная
                    концовка, которую большинство игроков встречает в первом прохождении руты
                    Harlequin. Конкретные требования выбора не были независимо проверены.
                  </p>
                  <p>
                    <strong>Источник:</strong> прохождения на YouTube подтверждают «Missing» как единственную концовку с именем.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Сообщения сообщества (не проверено)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Следующие детали сообщаются членами сообщества, но не были независимо проверены:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Игроки сообщают об агрессивных (aggressive) и комичных (comedic) вариантах диалога в сценах Harlequin</li>
                  <li>• По сообщениям, День 2 включает сцены в палатке с участием Harlequin</li>
                  <li>• Некоторые игроки описывают систему выбора «комедия против агрессии»</li>
                  <li>• Точное число концовок, связанных с Harlequin, помимо «Missing», неизвестно</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Советы</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Сохраняйтесь перед важными выборами диалога — агрессивные (aggressive) и комичные (comedic) варианты могут привести к разным результатам</li>
                  <li>• Концовка «Missing», похоже, является концовкой по умолчанию — попробуйте другие выборы, чтобы найти альтернативы</li>
                  <li>• Сначала пройдите День 1, чтобы разблокировать контент палатки во Дне 2</li>
                  <li>• Знание легенды Columbina изо Дня 2 добавляет контекста мотивам Harlequin</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Источники</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Прохождения на YouTube — подтверждение сцены «Bad End»</p>
                <p>• Последняя проверка: август 2026</p>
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
