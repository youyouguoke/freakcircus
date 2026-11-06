import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { ENDINGS_BAD, ENDINGS_PLANNED, ENDINGS_TOTAL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Гайд по всем концовкам — Информация о концовках The Freak Circus (2026) | Русский",
  description: `Что мы знаем о концовках в The Freak Circus. Сообщается о ${ENDINGS_TOTAL} концовке: ${ENDINGS_BAD} подтверждённая плохая концовка («Missing») и ${ENDINGS_PLANNED} планируемые концовки. Только «Missing» подтверждена по названию.`,
  keywords: [
    "The Freak Circus все концовки",
    "The Freak Circus гайд по концовкам",
    "The Freak Circus концовка Missing",
    "The Freak Circus прохождение концовок",
  ],
  openGraph: {
    title: "Гайд по всем концовкам — Информация о концовках The Freak Circus",
    description: "Что мы знаем о концовках в The Freak Circus. Только «Missing» подтверждена по названию.",
    type: "article",
    url: "https://freak-circus.com/ru/walkthroughs/all-endings-guide",
  },
  alternates: {
    canonical: "https://freak-circus.com/ru/walkthroughs/all-endings-guide",
  },
};

export default function RuAllEndingsGuidePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-endings.webp" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-4 block">
            Гайд по концовкам
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Гайд по всем концовкам
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-6 leading-relaxed">
            В текущей версии {ENDINGS_TOTAL} подтверждённая концовка («Missing»). Разработчица перечислила{" "}
            {ENDINGS_PLANNED} запланированные концовки на itch.io, но ни одна пока не реализована.{" "}
            У запланированных концовок нет шагов получения.
          </p>
        </div>
      </section>

      {/* Unverified Banner */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="high" />
      </div>

      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Summary */}
          <section>
            <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
              Сводка по концовкам
            </h2>
            <div className="glass-card p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-display text-3xl text-primary">{ENDINGS_TOTAL}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Концовки в текущей версии</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-green-500">{ENDINGS_BAD}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Плохая концовка (с названием)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-yellow-500">{ENDINGS_PLANNED}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Запланированные концовки (не реализованы)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-on-surface/30">—</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Истинная/секретная концовка</div>
                </div>
              </div>
              <p className="text-on-surface/50 text-xs mt-4 text-center">
                Источник: официальные заявления разработчицы — {ENDINGS_BAD} плохая концовка (текущая) и {ENDINGS_PLANNED} запланированные концовки
              </p>
            </div>
          </section>

          {/* Confirmed Ending */}
          <section>
            <h2 className="font-display text-2xl text-green-500 uppercase tracking-widest mb-4">
              ✓ Подтверждено
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <h3 className="font-display text-xl text-on-surface mb-2">&quot;Missing&quot; — плохая концовка</h3>
              <div className="space-y-3 text-on-surface/70 text-sm">
                <p>
                  На YouTube есть несколько видео со сценой «плохой концовки».
                </p>
                <p>
                  <strong>Как получить:</strong> согласно реестру концовок, «Missing» — плохая
                  концовка Дня 1, активируемая выбором «Do nothing» (ничего не делать) в начальной
                  сцене Дня 1.
                </p>
                <p>
                  <strong>Связанный маршрут:</strong> маршрут Harlequin — это концовка, которую большинство
                  игроков встречают в первом прохождении.
                </p>
                <p>
                  <strong>Что происходит:</strong> детали сюжетного содержания этой концовки не были
                  независимо проверены нашей командой. По сообщениям сообщества, это тёмное завершение
                  сюжетной линии Harlequin.
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href="/ru/endings" className="font-mono text-xs text-primary uppercase hover:underline">
                  Страница концовки  →
                </Link>
              </div>
            </div>
          </section>

          {/* Planned Endings */}
          <section>
            <h2 className="font-display text-2xl text-yellow-500 uppercase tracking-widest mb-4">
              ◐ Планируемые концовки (пока не реализованы)
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500">
              <p className="text-on-surface/70 text-sm mb-4">
                Разработчица указала <strong>{ENDINGS_PLANNED} запланированные концовки</strong> на itch.io (концовка Pierrot,
                концовка Harlequin, концовка Протагониста и &quot;All together&quot;), но <strong>ни одна из них
                не реализована в текущей версии</strong>. Разработчица заявляет: &quot;the script is still a work in
                progress, so no endings are fully planned yet&quot; (сценарий всё ещё в работе, поэтому ни одна
                концовка пока не спланирована полностью).
                Любые конкретные названия концовок, которые вы видите в других местах, не проверены и могут быть
                домыслами или выдумками сообщества.
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Концовка Pierrot",
                    status: "Планируется (нет в игре)",
                    note: "Указана в разделе «What is planned?» на itch.io.",
                  },
                  {
                    label: "Концовка Harlequin",
                    status: "Планируется (нет в игре)",
                    note: "Указана в разделе «What is planned?» на itch.io.",
                  },
                  {
                    label: "Концовка Протагониста",
                    status: "Планируется (нет в игре)",
                    note: "Указана в разделе «What is planned?» на itch.io.",
                  },
                  {
                    label: "All together",
                    status: "Планируется (нет в игре)",
                    note: "Протагонист с Pierrot и Harlequin одновременно. Указана на itch.io.",
                  },
                ].map((ending) => (
                  <div key={ending.label} className="bg-surface/50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-on-surface">{ending.label}</span>
                      <span className="font-mono text-[9px] text-yellow-500 uppercase">{ending.status}</span>
                    </div>
                    <p className="text-on-surface/50 text-xs">{ending.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What We Don't Know */}
          <section>
            <h2 className="font-display text-2xl text-on-surface/60 uppercase tracking-widest mb-4">
              Что мы пока не знаем
            </h2>
            <div className="glass-card p-6">
              <ul className="space-y-3 text-on-surface/60 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Конкретные детали {ENDINGS_PLANNED} запланированных концовок (ни одна не реализована, поэтому шагов получения нет)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Точные комбинации выборов, необходимые для каждой запланированной концовки (когда будут реализованы)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Существует ли «истинная» концовка, требующая 100% прохождения</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Сколько концовок будет добавлено в Дне 3 после его выхода</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Действительно ли контент, извлечённый из файлов игры (datamined), доступен в обычной игре</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Sources */}
          <section>
            <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
              Источники
            </h2>
            <div className="text-on-surface/40 text-xs space-y-1">
              <p>• itch.io (garula) — официальная загрузка и информация об игре</p>
              <p>• YouTube — прохождения сообщества и проверка концовок</p>
              <p>• YouTube — несколько видео со сценами «плохой концовки» и «хорошей концовки» подтверждают существование концовок</p>
              <p>• Последняя проверка: август 2026</p>
            </div>
          </section>

          {/* ═══ ПОДВАЛ ═══ */}
          <div className="border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {RU_FOOTER_NOTE} Проверено 12 октября 2026.
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/ru/" className="text-primary hover:underline">
                ← НА ГЛАВНУЮ (RU)
              </Link>
              <Link href="/walkthroughs/all-endings-guide" className="text-on-surface/40 hover:text-paper">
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
