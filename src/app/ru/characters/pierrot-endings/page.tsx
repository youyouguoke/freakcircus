import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Концовки Pierrot — что известно | The Freak Circus на русском",
  description:
    "Что известно о концовках, связанных с Pierrot в The Freak Circus. Только «Missing» подтверждена по имени. Разработчик опубликовал 4 запланированных концовки на itch.io, но ни одна пока не реализована.",
  keywords: [
    "концовки Pierrot",
    "The Freak Circus концовки Pierrot",
    "концовки рута Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ru/characters/pierrot-endings",
  },
  openGraph: {
    title: "Концовки Pierrot — что известно | The Freak Circus на русском",
    description:
      "Что известно о концовках, связанных с Pierrot в The Freak Circus. Только «Missing» подтверждена по имени. Разработчик опубликовал 4 запланированных концовки на itch.io, но ни одна пока не реализована.",
    type: "website",
    url: "https://freak-circus.com/ru/characters/pierrot-endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Концовки Pierrot — что известно | The Freak Circus на русском",
    description:
      "Что известно о концовках, связанных с Pierrot в The Freak Circus. Только «Missing» подтверждена по имени. Разработчик опубликовал 4 запланированных концовки на itch.io, но ни одна пока не реализована.",
  },
};

export default function RuPierrotEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            КОНЦОВКИ_ПЕРСОНАЖА // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Концовки Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Что известно о концовках, связанных с Pierrot.
          </p>

          <div className="bg-red-950/30 border-circus-red/40 border rounded-lg px-4 py-3 mb-6">
            <p className="font-[JetBrains_Mono] text-xs font-bold text-paper mb-1">
              🔴 Непроверенный контент
            </p>
            <p className="text-paper/70 text-xs leading-relaxed">
              На этой странице — данные из игры, не подтверждённые официальными источниками и перекрёстной проверкой баз данных. Названия концовок, детали рутов и информация о персонажах ниже могут быть спекуляциями, сообщениями сообщества или содержать ошибки. Пока независимо проверена только плохая концовка «Missing» (День 1).
            </p>
            <p className="text-paper/50 text-[10px] mt-2 font-[JetBrains_Mono]">
              Источники: VNDB · itch.io · YouTube · Последняя проверка: август 2026
            </p>
          </div>

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Что известно</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      Текущая версия имеет {ENDINGS_CONFIRMED} подтверждённую концовку («Missing»). Разработчик опубликовал {ENDINGS_PLANNED} запланированных концовки на itch.io, но ни одна пока не реализована.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>Разработчик упомянул запланированную концовку для Pierrot на itch.io, но деталей и даты выхода нет</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>Запланированная концовка Pierrot не имеет раскрытого названия и опубликованных условий разблокировки</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">✗</span>
                    <span>Ранее перечисленные названия концовок (&quot;Open Ending B&quot;, &quot;Open Ending C&quot;) не были проверены и удалены</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Сообщения сообщества (непроверено)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Некоторые игроки сообщают, что разные варианты диалогов в руте Pierrot приводят к разным результатам</li>
                  <li>• Участники сообщества описывают выборы типа «успокоить» vs «признаться», но детали не проверены</li>
                  <li>• Неизвестно, существует ли «секретная» концовка, привязанная к конкретным условиям</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">Источники</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Последняя проверка: август 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/ru/characters/pierrot" className="font-mono text-xs text-primary uppercase hover:underline">← Персонаж Pierrot</Link>
            <Link href="/endings" className="font-mono text-xs text-secondary uppercase hover:underline">Все концовки (EN) →</Link>
          </div>

          <div className="mt-12 border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {RU_FOOTER_NOTE} Проверено 12 октября 2026.
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/ru/" className="text-primary hover:underline">
                ← НА ГЛАВНУЮ (RU)
              </Link>
              <Link href="/characters/pierrot-endings" className="text-on-surface/40 hover:text-paper">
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
