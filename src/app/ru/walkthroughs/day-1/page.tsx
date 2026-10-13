import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { ITCH_IO_URL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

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
              День 1 — это знакомство с Pierrot.
            </p>
            <p className="text-on-surface-variant text-sm">
              Суть Дня 1 — первая встреча игрока с Pierrot: стать свидетелем того, как его травят, выбрать, помочь ли ему, и стать объектом его одержимости. День 1 заканчивается, когда Pierrot похищает игрока или когда игрок впервые покидает цирк.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Источники:</strong> {ITCH_IO_URL} (официальный) · Несколько независимых сообщений игроков · Перекрёстная проверка с прохождениями сообщества. Последняя проверка: август 2026.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Общий ход Дня 1 подтверждён официальным описанием itch.io. Конкретные детали сцен и варианты диалогов взяты из нескольких независимых сообщений игроков и не проверялись построчно по файлам игры.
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
              Официальный комментарий — финал Дня 1
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Day 1 ends when you are kidnapped by Pierrot or leave the circus for the first time.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Перевод: «День 1 заканчивается, когда Pierrot похищает тебя или когда ты впервые покидаешь цирк».
            </p>
            <p className="text-on-surface-variant text-xs">
              Источник: официальные комментарии на itch.io
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Подтверждённые факты:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Ядро Дня 1 = игрок встречает Pierrot, начинается его одержимость</li>
              <li>Harlequin появляется как «сценический соперник» Pierrot</li>
              <li>Финал Дня 1: похищение Pierrot ИЛИ уход из цирка</li>
              <li>The Doctor НЕ появляется в Дне 1 (подтверждено: добавлен во Дне 2)</li>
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
                desc: "Игрок идёт на работу. Становится свидетелем того, как прохожие травят Pierrot. Выбор: помочь ему или пройти мимо.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Кафе",
                desc: "Если игрок помог Pierrot, тот следует за ним в кафе. Короткое взаимодействие — Pierrot даёт понять, что не может говорить во время выступлений. Благодарит игрока.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Дом",
                desc: "Игрок закрывает кафе и возвращается домой. За окном видна фигура (возможно, Pierrot). Далее следует сон — Pierrot выражает свою одержимость.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Вход в цирк",
                desc: "Игрок прибывает в цирк по билету. У входа стоит Ticket Taker, проверяющий билеты и выполняющий роль привратника.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Палатки",
                desc: "Игрок может осматривать палатки разных цветов. В разных палатках находятся разные персонажи и линии сюжета.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Выступление Pierrot",
                desc: "Игрок наблюдает за выступлением Pierrot в одной из палаток.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "↓",
                title: "Точка ветвления",
                desc: "Принимает ли игрок еду из цирка — это влияет на исход. Один путь ведёт к тому, что игрока лишают чувств / похищают, и соединяется со Днём 2.",
                status: "◐ СООБЩЕСТВО",
              },
              {
                time: "Ночь",
                title: "День 1 завершается",
                desc: "Игрока похищает Pierrot ИЛИ игрок добровольно покидает цирк. Это соединяется с содержимым Дня 2.",
                status: "✓ ПОДТВЕРЖДЕНО",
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
                role: "Привратник у входа в цирк",
                desc: "Появляется у входа в цирк и проверяет билеты. В сцене в кафе не появляется.",
                href: "/ru/characters/ticket-taker",
                status: "◐ СООБЩЕСТВО",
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
              <strong>Примечание:</strong> The Doctor НЕ появляется в Дне 1. The Doctor — один из трёх персонажей, добавленных в обновлении Дня 2; он появляется в контенте с палатками вместе с Jester и Ticket Taker. Это подтверждено на <Link href="/ru/characters/doctor" className="text-primary hover:underline">странице персонажа The Doctor</Link>.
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
