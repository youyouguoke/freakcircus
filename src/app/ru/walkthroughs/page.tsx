import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  CURRENT_VERSION,
  RELEASED_DAYS_LABEL,
  PLAYTIME_VALUE,
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "Хаб прохождений The Freak Circus — гайды по дням, руты и концовки | Русский",
  description:
    "Гайды по The Freak Circus от Neko Bueno на русском: прохождения Дня 1 и Дня 2, информация о рутах персонажей, подтверждённые детали концовки «Missing» и советы сообщества.",
  keywords: [
    "The Freak Circus прохождение",
    "The Freak Circus гайд",
    "гайд по Дню 1",
    "гайд по Дню 2",
    "гайд по рутам",
    "гайд по концовкам",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ru/walkthroughs",
  },
  openGraph: {
    title:
      "Хаб прохождений The Freak Circus — гайды по дням, руты и концовки",
    description:
      "Гайды по The Freak Circus — прохождения Дня 1 и Дня 2, информация о рутах персонажей и подтверждённые детали концовок.",
    type: "website",
    url: "https://freak-circus.com/ru/walkthroughs",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Хаб прохождений The Freak Circus — гайды по дням, руты и концовки",
    description:
      "Гайды по The Freak Circus — прохождения Дня 1 и Дня 2, информация о рутах персонажей и подтверждённые детали концовок.",
  },
};

export default function RuWalkthroughsPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero-walkthroughs.webp" alt="" className="w-full h-full object-cover opacity-40" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-surface/30 to-surface" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-6">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
              Хаб прохождений
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Хаб прохождений The Freak Circus
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            Гайды сообщества для The Freak Circus — визуальной новеллы
            психологического хоррора 18+ от Neko Bueno. Текущая версия{" "}
            {CURRENT_VERSION} — доступны {RELEASED_DAYS_LABEL}. День 3
            запланирован.
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Версия
              </span>
              <span className="font-display text-primary">{CURRENT_VERSION}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Выпущенные дни
              </span>
              <span className="font-display text-primary">{RELEASED_DAYS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Оценка времени
              </span>
              <span className="font-display text-primary">
                {PLAYTIME_VALUE} (по данным сообщества)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Unverified Content Banner */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="medium" />
      </div>

      {/* Quick Navigation */}
      <section className="py-12 px-4 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Гайды по дням",
              desc: "Гайды сообщества для Дня 1 и Дня 2 (выпущены)",
              href: "#day-guides",
              icon: "calendar_today",
            },
            {
              title: "Гайды по рутам",
              desc: "Руты Pierrot и Harlequin — рут The Doctor в разработке",
              href: "#route-guides",
              icon: "route",
            },
            {
              title: "Информация о концовках",
              desc: "Подтверждённая концовка «Missing» и что известно о запланированных",
              href: "#ending-guides",
              icon: "flag",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass-card p-8 hover:border-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </span>
              <h3 className="font-display text-xl text-on-surface mb-2">
                {card.title}
              </h3>
              <p className="text-on-surface/60 text-sm">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Day Guides — Only Day 1 & 2 */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="day-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Гайды по дням
            </h2>
            <span className="text-primary">★★★★★</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                day: "DAY 1",
                title: "Улица и первое знакомство",
                image: "/ticket-taker-cafe.png",
                chars: ["Ticket Taker", "Doctor", "Pierrot"],
                events: ["Сцена в кафе", "Розовый билет", "Первая встреча с Pierrot и Harlequin", "Знакомство с Ticket Taker"],
                href: "/ru/walkthroughs/day-1",
                cta: "Начать гайд (EN) →",
                verified: true,
              },
              {
                day: "DAY 2",
                title: "Шатры и руты",
                image: "/ticket-taker-mirror-scene.png",
                chars: ["Pierrot", "Harlequin", "Jester", "Doctor", "Ticket Taker"],
                events: ["Руты шатров", "Легенда о Columbina", "Сцена с зеркалом", "Истории Jester / Doctor / Ticket Taker"],
                href: "/ru/walkthroughs/day-2",
                cta: "Продолжить (EN) →",
                verified: true,
              },
              {
                day: "DAY 3",
                title: "Запланирован — ещё не выпущен",
                image: "/ticket-taker-entrance.png",
                chars: ["Пока неизвестно"],
                events: ["Более высокие ставки", "Блокировка рутов", "Развязка концовок"],
                href: "/ru/day-3",
                cta: "После выхода",
                verified: false,
              },
            ].map((d) => (
              <Link
                key={d.day}
                href={d.href}
                className={`glass-card overflow-hidden hover:border-primary transition-colors group ${!d.verified ? 'opacity-60' : ''}`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.day} — ${d.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-surface/90 px-3 py-1">
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                      {d.day}
                    </span>
                  </div>
                  {!d.verified && (
                    <div className="absolute top-3 right-3 bg-red-900/80 px-2 py-1">
                      <span className="font-mono text-[9px] text-red-300 uppercase">
                        Не выпущено
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-on-surface mb-2">
                    {d.title}
                  </h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Персонажи
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.chars.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Ключевые события
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.events.join(", ")}
                      </span>
                    </div>
                  </div>
                  <span className="text-primary font-mono text-xs uppercase hover:underline">
                    {d.cta}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Route Guides — Only confirmed routes */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="route-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Гайды по рутам
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            В The Freak Circus есть руты персонажей, которые ветвятся в
            зависимости от ваших решений. Pierrot и Harlequin — два основных
            рута. The Doctor и Jester появляются в контенте Дня 2. Конкретные
            механики рутов, приведённые ниже, основаны на сообщениях
            сообщества и могут быть не полностью точными.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Рут Pierrot",
                desc: "Меланхоличный клоун. День 1 раскрывает его уязвимость; День 2 углубляет отношения. По сообщениям сообщества, возможно несколько путей к концовке.",
                href: "/ru/walkthroughs/pierrot-main-route",
                verified: true,
              },
              {
                name: "Рут Harlequin",
                desc: "Соблазнительный соперник. Содержит агрессивные и комедийные ветки диалогов. Плохая концовка «Missing» связана с этим рутом.",
                href: "/ru/walkthroughs/harlequin-true-route",
                verified: true,
              },
            ].map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="glass-card p-6 hover:border-primary transition-colors"
              >
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {route.name}
                </h3>
                <p className="text-on-surface/60 text-sm mb-3">{route.desc}</p>
                <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                  ◐ Сообщество — гайд доступен (EN)
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Info */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="ending-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Информация о концовках
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/ru/endings"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                &quot;Missing&quot; — подтверждённая плохая концовка
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                Единственная концовка, подтверждённая по названию. Связана с
                рутом Harlequin. Это концовка, которую большинство игроков
                встречают первой.
              </p>
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                ✓ ПОДТВЕРЖДЕНО
              </span>
            </Link>
            <Link
              href="/walkthroughs/all-endings-guide"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                Гайд по всем концовкам (EN)
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                {ENDINGS_BAD} подтверждено · {ENDINGS_PLANNED} запланировано
                (пока не в игре) — что нам известно о каждой концовке и как её
                найти.
              </p>
              <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                Смотреть гайд (EN)
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Tips — Only verified tips */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-on-surface uppercase tracking-widest">
              Советы сообщества
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Сохраняйтесь часто",
                desc: "Сохраняйтесь перед важными выборами в диалогах. Некоторые ветки отрезают доступ к другим путям.",
              },
              {
                title: "Разговаривайте со всеми",
                desc: "День 2 знакомит с Jester, The Doctor и Ticket Taker — поговорите со всеми, чтобы увидеть их контент.",
              },
              {
                title: "Несколько прохождений",
                desc: `В текущей версии ${ENDINGS_CONFIRMED} подтверждённая концовка («Missing»). Разработчик указала ${ENDINGS_PLANNED} запланированных концовок на itch.io, но ни одна пока не реализована. Возможно, вы захотите пройти игру несколько раз, чтобы исследовать разные руты.`,
              },
            ].map((tip) => (
              <div key={tip.title} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {tip.title}
                </h3>
                <p className="text-on-surface/60 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            Связанные гайды
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "Персонажи", href: "/ru/characters" },
              { label: "Концовки", href: "/ru/endings" },
              { label: "Теории", href: "/ru/theories" },
              { label: "Архив лора", href: "/ru/lore" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface/50 text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 18 сентября 2026.
          </p>
          <div className="flex gap-5 font-mono text-[0.6rem] tracking-widest uppercase">
            <Link href="/ru/" className="text-primary hover:opacity-80">
              ← НАЗАД НА ГЛАВНУЮ /RU/
            </Link>
            <Link href="/walkthroughs" className="text-on-surface/50 hover:text-on-surface">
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
