import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { PLAYTIME_LABEL, DAY2_RELEASE_DATE } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Прохождение Дня 2 | The Freak Circus — Doctor, Jester и новые персонажи",
  description:
    "Прохождение Дня 2 The Freak Circus. Doctor, Jester и расширенная роль Ticket Taker. Контент шатров, Mirror Hall, кукольное шоу фиолетового шатра и предыстория Columbina.",
  keywords: [
    "The Freak Circus день 2",
    "прохождение дня 2",
    "появление Doctor",
    "наблюдения Jester",
    "фиолетовый шатёр",
    "предыстория Columbina",
    "Mirror Hall",
  ],
  openGraph: {
    title: "Прохождение Дня 2 | The Freak Circus — Doctor, Jester и новые персонажи",
    description:
      "Прохождение Дня 2. Doctor, Jester, расширение Ticket Taker. Контент шатров и предыстория Columbina.",
    type: "article",
    url: "https://freak-circus.com/ru/walkthroughs/day-2",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ru/walkthroughs/day-2",
  },
};

export default function RuDay2Page() {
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
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              ЧАСТИЧНО ПРОВЕРЕНО
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              ПРОХОЖДЕНИЕ
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Прохождение Дня 2
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            День 2 знакомит с тремя новыми персонажами — Doctor, Jester и расширенной ролью Ticket Taker. Контент в шатрах, сцены Mirror Hall и откровение предыстории Columbina.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">КРАТКИЙ ОТВЕТ</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              День 2 добавляет Doctor и Jester и расширяет роль Ticket Taker.
            </p>
            <p className="text-on-surface-variant text-sm">
              День 2 — это контентное обновление, представившее Doctor (врач цирка), Jester (трикстер/наблюдатель) и расширившее роль Ticket Taker. Ключевой контент: сцены в шатрах, появления в Mirror Hall и кукольное шоу фиолетового шатра, раскрывающее предысторию Columbina.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Источники:</strong> Согласуется со страницами /ru/characters/doctor и /ru/characters/jester · Несколько независимых сообщений игроков · Сверено с прохождениями сообщества. День 2 вышел {DAY2_RELEASE_DATE}. Последняя проверка: август 2026.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Тот факт, что День 2 представляет Doctor, Jester и расширение Ticket Taker, подтверждён на нескольких страницах этого сайта и независимыми источниками. Конкретные детали сцен взяты из сообщений сообщества и не проверены построчно по файлам игры.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ ПОДТВЕРЖДЕНО — Подтверждённые новые персонажи
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Персонажи, добавленные во Дне 2
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Несколько независимых источников подтверждают, что День 2 представил трёх персонажей:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Doctor</strong> — врач цирка; появляется в контенте шатров</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Jester</strong> — трикстер/наблюдатель; появляется в периферийных сценах</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Ticket Taker</strong> — расширенная роль по сравнению со стражем ворот Дня 1</span>
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Согласованность между страницами
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Эта информация согласуется в:
            </p>
            <ul className="space-y-1 text-on-surface-variant text-sm mt-2">
              <li>• /ru/characters/doctor — «Doctor — один из трёх персонажей, добавленных в обновлении Дня 2»</li>
              <li>• /ru/characters/jester — «Наблюдения и известные сцены Дня 2»</li>
              <li>• /ru/characters/ticket-taker — Ticket Taker появляется в контенте Дня 2</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Doctor Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Doctor — контент Дня 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Статус: △ НЕ ПРОВЕРЕНО — конкретные детали сцен ожидают подтверждения
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Doctor появляется в сценах хоррора на основе шатров в контенте Дня 2. Не проверено, есть ли у Doctor отдельный играбельный рут со специфическими концовками. Члены сообщества спекулируют о скрытых механиках, но независимой проверки не существует.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Полный анализ персонажа — на <Link href="/ru/characters/doctor" className="text-primary hover:underline">странице Doctor</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Jester Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Jester — наблюдения во Дне 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Статус: ◐ СООБЩЕСТВО — несколько независимых сообщений игроков
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Появление в Mirror Hall",
                status: "◐ СООБЩЕСТВО",
                desc: "Отражение Jester появляется в Mirror Hall независимо от физического присутствия Jester. Отражение движется с небольшой задержкой относительно персонажа игрока.",
              },
              {
                title: "Искажение текста интерфейса",
                status: "◐ СООБЩЕСТВО",
                desc: "Пока Jester на экране, текст диалогов иногда отображается с перемешанными символами или теряет кадры. С другими персонажами этого не происходит.",
              },
              {
                title: "Фиолетовый шатёр — кукольное шоу",
                status: "◐ СООБЩЕСТВО",
                desc: "Кукольное шоу в фиолетовом шатре раскрывает элементы предыстории, связанные с Columbina. Кажется, что кукловодом является Jester. Сцену можно пропустить, войдя в определённый момент.",
              },
            ].map((scene) => (
              <div key={scene.title} className="archive-card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-sm font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {scene.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">{scene.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              ⚠️ Приведённый выше контент взят из нескольких независимых сообщений игроков и не проверен по текущей сборке игры. Полный анализ персонажа — на <Link href="/ru/characters/jester" className="text-primary hover:underline">странице Jester</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Columbina Backstory */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Предыстория Columbina — раскрыта во Дне 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Статус: ◐ СООБЩЕСТВО — подтверждено несколькими независимыми источниками
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Кукольное шоу фиолетового шатра во Дне 2 раскрывает ключевые элементы предыстории Columbina:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• Columbina была бывшей партнёршей Pierrot</li>
              <li>• Harlequin отравил и убил Columbina</li>
              <li>• Её последними словами были «save me», которые Harlequin неправильно понял</li>
              <li>• MC похож на Columbina, поэтому Pierrot переносит на неё свою одержимость</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              Источники: несколько независимых сообщений игроков, прохождения сообщества, согласуется со страницей /ru/characters/columbina
            </p>
          </div>
        </div>
      </section>

      {/* Ticket Taker */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Ticket Taker — расширение во Дне 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Статус: △ НЕ ПРОВЕРЕНО — конкретные механики ожидают подтверждения
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Роль Ticket Taker расширяется в контенте Дня 2. Конкретные механики и сцены ожидают проверки. Члены сообщества предполагают взаимодействия, связанные с зеркалами, но точные детали не проверены.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Полный анализ персонажа — на <Link href="/ru/characters/ticket-taker" className="text-primary hover:underline">странице Ticket Taker</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Частые вопросы
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Что происходит во Дне 2?",
                a: "День 2 представляет Doctor и Jester и расширяет роль Ticket Taker. Известный контент включает сцены, связанные с Jester (отражение в Mirror Hall, искажение текста интерфейса, кукольное шоу фиолетового шатра), и откровение предыстории Columbina. Порядок сцен за сценой всё ещё проверяется.",
              },
              {
                q: "Сколько длится День 2?",
                a: `По сообщениям сообщества, ориентировочное время — ${PLAYTIME_LABEL} для Дня 1 + Дня 2 вместе. Отдельной проверенной длительности только для Дня 2 нет.`,
              },
              {
                q: "Есть ли у Doctor рут во Дне 2?",
                a: "Не проверено, есть ли у Doctor отдельный играбельный рут со специфическими концовками. Члены сообщества спекулируют о скрытых механиках, но независимой проверки не существует. Это согласуется со страницей персонажа Doctor.",
              },
              {
                q: "Jester — это то же самое, что Ticket Taker?",
                a: "Дискуссия в сообществе продолжается. Некоторые теоретики считают, что это одна и та же сущность. Другие утверждают, что они различны. Официального подтверждения ни в одну из сторон нет. См. страницы Jester и Ticket Taker для полного обсуждения.",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">
                    expand_more
                  </span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Связанные гайды
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/ru/characters/doctor" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Doctor →</Link>
            <Link href="/ru/characters/jester" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jester →</Link>
            <Link href="/ru/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/ru/characters/columbina" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Columbina →</Link>
            <Link href="/ru/walkthroughs/day-1" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">День 1  →</Link>
            <Link href="/ru/day-3" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">День 3 →</Link>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 18 сентября 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/ru/" className="text-primary hover:opacity-80">
              ← НАЗАД НА /RU/
            </Link>
            <Link href="/walkthroughs/day-2" className="text-on-surface-variant hover:text-foreground">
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
