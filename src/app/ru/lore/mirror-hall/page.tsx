import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Сцена с зеркалом — ключевой момент Дня 2 | Freak Circus Hub (Русский)",
  description:
    "Сцена с зеркалом в The Freak Circus День 2 — что мы знаем об этом подтверждённом моменте сюжета и интерпретации сообщества.",
  keywords: [
    "The Freak Circus сцена с зеркалом",
    "зеркало День 2 The Freak Circus",
    "лор The Freak Circus",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ru/lore/mirror-hall",
  },
  openGraph: {
    title: "Сцена с зеркалом — ключевой момент Дня 2 | Freak Circus Hub (Русский)",
    description:
      "Сцена с зеркалом в The Freak Circus День 2 — что мы знаем об этом подтверждённом моменте сюжета и интерпретации сообщества.",
    type: "article",
    url: "https://freak-circus.com/ru/lore/mirror-hall",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Сцена с зеркалом — ключевой момент Дня 2 | Freak Circus Hub (Русский)",
    description:
      "Сцена с зеркалом в The Freak Circus День 2 — что мы знаем об этом подтверждённом моменте сюжета и интерпретации сообщества.",
  },
};

const confirmedFacts = [
  <>Сцена с зеркалом есть в Дне 2 — подтверждена несколькими прохождениями на YouTube (240K+ просмотров, по данным сообщества)</>,
  <>Судя по всему, это ключевой поворотный момент сюжета</>,
  <>Это часть контента маршрута шатра Дня 2</>,
];

const communityReads = [
  <>Некоторые участники сообщества интерпретируют зеркало как символ самоанализа или двойственности</>,
  <>Другие связывают его с соперничеством Pierrot-Harlequin и темой идентичности</>,
  <>Есть ли у зеркала скрытая механика (например, разные отражения в зависимости от выборов) — не проверено</>,
  <>Конкретные номера сцен и технические детали, сообщаемые участниками сообщества, независимо не подтверждены</>,
];

export default function RuMirrorHallPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            LORE // СЦЕНА_С_ЗЕРКАЛОМ
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Сцена с зеркалом
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Ключевой момент сюжета во Дне 2 The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">✓ ПОДТВЕРЖДЕНО — Что мы знаем</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                {confirmedFacts.map((fact, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">△ НЕ ПРОВЕРЕНО — Интерпретации сообщества</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  {communityReads.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">△</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">Источники</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube — Tiffany L. &quot;The Freak Circus (Day 1 &amp; 2) Full Walkthrough&quot; (240K просмотров, по данным сообщества)</p>
                <p>• YouTube — MrClockWorks &quot;The Freak Circus Day 2 All Routes&quot; (170K просмотров, по данным сообщества)</p>
                <p>• Последняя проверка: август 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {RU_FOOTER_NOTE} Проверено 13 октября 2026.
            </p>
            <div className="flex gap-5 font-mono text-xs uppercase">
              <Link href="/ru/" className="text-primary hover:underline">
                ← НА ГЛАВНУЮ (RU)
              </Link>
              <Link href="/theories" className="text-secondary hover:underline">
                ТЕОРИИ СООБЩЕСТВА (EN) →
              </Link>
              <Link href="/lore/mirror-hall" className="text-on-surface-variant hover:underline">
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
