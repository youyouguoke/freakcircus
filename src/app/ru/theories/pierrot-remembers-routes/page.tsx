import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Анализ персонажа Pierrot — Обсуждение сообщества | Freak Circus Hub",
  description:
    "Анализ сообщества персонажа Pierrot в The Freak Circus. Рассматриваем его природу яндере, отношения с Harlequin и легенду о Columbina.",
  keywords: [
    "теория Pierrot",
    "анализ персонажа Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ru/theories/pierrot-remembers-routes",
  },
  openGraph: {
    title: "Анализ персонажа Pierrot — Обсуждение сообщества | Freak Circus Hub",
    description:
      "Анализ сообщества персонажа Pierrot в The Freak Circus. Рассматриваем его природу яндере, отношения с Harlequin и легенду о Columbina.",
    type: "article",
    url: "https://freak-circus.com/ru/theories/pierrot-remembers-routes",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Анализ персонажа Pierrot — Обсуждение сообщества | Freak Circus Hub",
    description:
      "Анализ сообщества персонажа Pierrot в The Freak Circus. Рассматриваем его природу яндере, отношения с Harlequin и легенду о Columbina.",
  },
};

export default function RuPierrotAnalysisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            COMMUNITY_ANALYSIS // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot — Анализ сообщества
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Обсуждение и анализ сообществом персонажа Pierrot в The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Кто такой Pierrot?
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot — один из двух главных персонажей The Freak Circus, представленный в День 1
                как молчаливая, меланхоличная фигура. Он описан как персонаж типа
                &quot;яндере&quot; — одержимый и собственнический по отношению к персонажу игрока.
                Его соперник — Harlequin, а их конфликт объясняется легендой о Columbina во День 2.
              </p>
              <p className="text-on-surface-variant text-sm">
                Это проверенные факты из официальных источников и прохождений на YouTube.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Подтверждённые черты персонажа
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Подтверждено: личность яндере — одержимость, собственничество, изначальная мягкость</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Подтверждено: соперничество с Harlequin, обусловленное легендой о Columbina</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Подтверждено: появляется в День 1; история углубляется в рутах палатки во День 2</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Подтверждено: один из двух главных рутов персонажа (наряду с Harlequin)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Теории сообщества (непроверенные)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Ниже следуют спекуляции сообщества, которые НЕ были проверены:
                </p>
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>△ Не проверено: некоторые игроки сообщают, что диалоги Pierrot меняются после нескольких повторных прохождений, что намекает на &quot;осознание реплея&quot; — однако ни скрытый счётчик, ни механика памяти не были независимо подтверждены</li>
                  <li>△ Не проверено: участники сообщества спекулируют о механиках &quot;петли&quot;, в которых игра отслеживает поведение игрока между сохранениями — это остаётся непроверенным</li>
                  <li>△ Не проверено: утверждения о конкретных смещениях в файлах сохранения (например, &quot;0x4A20&quot;) и поведении, специфичном для отдельных сборок, являются неподтверждёнными сообщениями сообщества</li>
                  <li>🧠 Теория: есть ли у Pierrot &quot;истинная&quot; концовка или секретный рут — неизвестно</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Источники
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• Прохождения на YouTube — контент Дня 1 и 2</p>
                <p>• Последняя проверка: август 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/theories" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Назад к теориям (EN)
            </Link>
            <Link href="/ru/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Персонаж Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {RU_FOOTER_NOTE} Проверено 13 октября 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ru/" className="text-circus-red hover:opacity-80">
                ← НАЗАД К /RU/
              </Link>
              <Link href="/theories/pierrot-remembers-routes" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION →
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
