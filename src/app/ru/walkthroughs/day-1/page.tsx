import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { CURRENT_VERSION, ENDING_REGISTRY, ITCH_IO_URL, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

const MISSING_ENDING = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Прохождение Дня 1 | Freak Circus — Встреча с Pierrot, кафе и цирк",
  description:
    "Прохождение Дня 1 The Freak Circus: уличная встреча с Pierrot, сцена в кафе, вход в цирк и финал Дня 1. Основано на официальных источниках и сообщениях сообщества.",
  keywords: [
    "The Freak Circus день 1",
    "прохождение дня 1",
    "встреча с Pierrot",
    "сцена в кафе",
    "вход в цирк",
    "гайд по первому дню",
  ],
  openGraph: {
    title: "Прохождение Дня 1 | Freak Circus — Встреча с Pierrot, кафе и цирк",
    description:
      "Прохождение Дня 1 The Freak Circus: уличная встреча с Pierrot, сцена в кафе, вход в цирк.",
    type: "article",
    url: "https://freak-circus.com/ru/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ru/walkthroughs/day-1",
  },
};

export default function RuDay1Page() {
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
              ЧАСТИЧНО ПОДТВЕРЖДЕНО
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              ПРОХОЖДЕНИЕ
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Прохождение Дня 1
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            День 1 The Freak Circus — первая встреча игрока с Pierrot, сцена в кафе и начало его одержимости. Основано на официальном описании itch.io и сообщениях сообщества.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">КОРОТКИЙ ОТВЕТ</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              День 1 — это знакомство с Pierrot — и у него есть одна подтверждённая концовка: «Missing».
            </p>
            <p className="text-on-surface-variant text-sm mb-2">
              Суть Дня 1 — первая встреча игрока с Pierrot по пути на работу: официальное описание itch.io подтверждает, что именно здесь начинается его одержимость. Согласно реестру концовок этого сайта, единственная подтверждённая концовка Дня 1 — плохая концовка «Missing», активируемая выбором «Do nothing» (ничего не делать) в начальной сцене.
            </p>
            <p className="text-on-surface-variant text-xs">
              Текущая версия: {CURRENT_VERSION} — доступны День 1 и День 2. День 3 запланирован. Статус Дня 3 смотрите в{" "}
              <Link href="/ru/day-3" className="text-primary hover:underline">
                трекере выхода Дня 3
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Источники:</strong> {ITCH_IO_URL} (официальная страница itch.io) · Официальный девлог «Almost there!» (ноябрь 2025) · Два независимых прохождения от сообщества, описывающих активацию «Missing» · Несколько независимых сообщений игроков. Последняя проверка: {LAST_VERIFIED_LABEL}.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Основной ход Дня 1 (встреча с Pierrot по пути на работу, начало его одержимости, Harlequin как сценический соперник) подтверждён официальным описанием itch.io. Концовка «Missing» и её активация «Do nothing» подтверждены официальным девлогом плюс двумя независимыми прохождениями от сообщества. Все остальные детали сцен и варианты диалогов взяты из сообщений сообщества и не проверялись по файлам игры.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ ПОДТВЕРЖДЕНО — Официальная основа
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Официальное описание itch.io
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Перевод: «Ты работаешь в кафе, и однажды, по пути на работу, судьба сводит тебя с Pierrot. Именно тогда начинается его одержимость. Но он не один — его сценический соперник решает присоединиться к игре…»
            </p>
            <p className="text-on-surface-variant text-xs">
              Источник: {ITCH_IO_URL}
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Официальный девлог — концовка «Missing»
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Alongside Pierrot and Harlequin, this update will properly introduce you to Ticket Taker, Jester, and the Doctor — you probably remember them from the &apos;Missing&apos; bad end.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Перевод: «Наряду с Pierrot и Harlequin это обновление официально представит вам Ticket Taker, Jester и Doctor — вы, вероятно, помните их по плохой концовке „Missing“».
            </p>
            <p className="text-on-surface-variant text-xs mb-3">
              Источник: официальный девлог «Almost there!» (Garula, ноябрь 2025). Отсюда следует: плохая концовка «Missing» существовала ещё до выхода Дня 2 — то есть это концовка Дня 1 — и в ней появляются Ticket Taker, Jester и Doctor.
            </p>
            <p className="text-on-surface-variant text-sm">
              Активация: два независимых прохождения от сообщества описывают начальную сцену Дня 1 — выбор «Do nothing» (ничего не делать) приводит к концовке «Missing» (статус в реестре концовок: {MISSING_ENDING?.status}).
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Подтверждённые факты:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Ядро Дня 1 = игрок встречает Pierrot по пути на работу, начинается его одержимость (официальное описание itch.io)</li>
              <li>Harlequin появляется как «сценический соперник» Pierrot (официальное описание itch.io)</li>
              <li>Единственная подтверждённая концовка Дня 1 — плохая концовка «Missing», активируемая выбором «Do nothing» в начальной сцене (официальный девлог + два прохождения от сообщества)</li>
              <li>Ticket Taker, Jester и Doctor появляются в финальной сцене «Missing» (официальный девлог); как персонажи они официально представлены в обновлении Дня 2</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Хронология
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Порядок сцен основан на нескольких независимых сообщениях игроков. Конкретные диалоги и точные границы сцен могут отличаться.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "Утро",
                title: "Улица — встреча с Pierrot",
                desc: "Игрок идёт на работу и сталкивается с Pierrot — подтверждено официальным описанием itch.io. Прохождения от сообщества описывают начальную сцену с выбором: выбор «Do nothing» (ничего не делать) здесь активирует плохую концовку «Missing».",
                status: "✓ ОФИЦИАЛЬНО + ◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Кафе",
                desc: "Если игрок помог Pierrot, сообщения сообщества описывают, что тот следует за игроком в кафе для короткого взаимодействия. Конкретные утверждения о диалогах (например, что он не может говорить во время выступлений) не подтверждены.",
                status: "◐ СООБЩЕНИЕ СООБЩЕСТВА",
              },
              {
                time: "↓",
                title: "Дом",
                desc: "Сообщения сообщества описывают, что игрок закрывает кафе и возвращается домой, за окном видна фигура (возможно, Pierrot), а затем следует сновидение. Точное содержание не подтверждено.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Вход в цирк",
                desc: "Игрок прибывает в цирк по билету. Сообщения сообщества помещают Ticket Taker у входа, где он проверяет билеты; официальный девлог подтверждает, что Ticket Taker появляется в финальной сцене «Missing».",
                status: "◐ СООБЩЕНИЕ СООБЩЕСТВА",
              },
              {
                time: "↓",
                title: "Палатки",
                desc: "Сообщения сообщества описывают, что игрок может осматривать палатки разных цветов, с разными персонажами и линиями сюжета.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Выступление Pierrot",
                desc: "Сообщения сообщества описывают, что игрок наблюдает за выступлением Pierrot в одной из палаток.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Точка ветвления",
                desc: "Сообщения сообщества описывают принятие еды из цирка как точку ветвления; точная механика и исходы не подтверждены (см. раздел «Не проверено» ниже).",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "Ночь",
                title: "День 1 завершается",
                desc: "Единственная подтверждённая концовка Дня 1 — «Missing» (плохая концовка, активируется выбором «Do nothing» в начальной сцене). Сообщения сообщества описывают и другие выходы изо Дня 1, но ни один, кроме «Missing», официально не подтверждён.",
                status: "✓ ОФИЦИАЛЬНО (Missing) / ◐ СООБЩЕСТВО (другие выходы)",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  Статус: {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Персонажи, появляющиеся в Дне 1
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                role: "Ключевой персонаж — главный герой Дня 1",
                desc: "Первая встреча игрока с Pierrot — центральное событие Дня 1. Здесь начинается его одержимость.",
                href: "/ru/characters/pierrot",
                status: "✓ ПОДТВЕРЖДЕНО (офиц.)",
              },
              {
                name: "Harlequin",
                role: "Сценический соперник Pierrot",
                desc: "Появляется как соперник Pierrot. В официальном описании сказано: «его сценический соперник решает присоединиться к игре».",
                href: "/ru/characters/harlequin",
                status: "✓ ПОДТВЕРЖДЕНО (офиц.)",
              },
              {
                name: "Ticket Taker",
                role: "Появляется в финальной сцене «Missing»; по сообщениям — у входа в цирк",
                desc: "Сообщения сообщества помещают его у входа в цирк, где он проверяет билеты. Официальный девлог подтверждает, что он появляется в финальной сцене «Missing» и официально представлен в обновлении Дня 2.",
                href: "/ru/characters/ticket-taker",
                status: "◐ СООБЩЕНИЕ СООБЩЕСТВА",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>Примечание:</strong> согласно официальному девлогу «Almost there!», Doctor — наряду с Jester и Ticket Taker — уже появляется в финальной сцене «Missing» Дня 1, которая существовала до обновления Дня 2. В обновлении Дня 2 все трое официально представлены как персонажи. См. <Link href="/ru/characters/doctor" className="text-primary hover:underline">страницу персонажа Doctor</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            △ НЕ ПРОВЕРЕНО — Ожидает подтверждения
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Конкретные варианты диалогов
              </h3>
              <p className="text-on-surface-variant text-sm">
                Точные варианты выбора в диалоге (например, &quot;Ask / Ignore / Stay Silent&quot; — спросить / проигнорировать / промолчать) и их механика флагов не проверены по файлам игры. Сообщения сообщества описывают лишь общие направления выбора, но точный текст и последствия не подтверждены.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Содержимое сновидения
              </h3>
              <p className="text-on-surface-variant text-sm">
                Несколько игроков сообщают о сновидении после сцены дома, но точное содержание и зависит ли оно от выборов — не проверено.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Детали точки ветвления с едой
              </h3>
              <p className="text-on-surface-variant text-sm">
                Сообщения сообщества упоминают принятие еды из цирка как точку ветвления, но точная механика и все возможные исходы не проверены.
              </p>
            </div>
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
            <Link href="/ru/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Персонаж Pierrot →</Link>
            <Link href="/ru/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Персонаж Harlequin →</Link>
            <Link href="/ru/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/ru/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Прохождение Дня 2 →</Link>
            <Link href="/ru/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Все концовки →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Последняя проверка: август 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-primary hover:underline">
              ← НАЗАД К /RU/
            </Link>
            <Link href="/walkthroughs/day-1" className="text-on-surface-variant hover:underline">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
