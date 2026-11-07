import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Концовки и маршруты — The Freak Circus: подтверждённые и запланированные | Русская версия",
  description:
    "Все концовки The Freak Circus с указанием статуса: 1 подтверждённая концовка («Missing», День 1) и 4 запланированные концовки из официального списка разработчицы. На каждой карточке — связанный персонаж, доказательства триггера и источник.",
  keywords: [
    "концовки The Freak Circus",
    "гайд по концовкам The Freak Circus",
    "маршруты The Freak Circus",
    "концовка Missing The Freak Circus",
    "сколько концовок в The Freak Circus",
  ],
  openGraph: {
    title: "Концовки и маршруты — The Freak Circus: подтверждённые и запланированные",
    description:
      "1 подтверждённая концовка («Missing», День 1) + 4 запланированные концовки. На каждой карточке — статус, персонаж, доказательства триггера и источник.",
    type: "website",
    url: "https://freak-circus.com/ru/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Концовки и маршруты — The Freak Circus: подтверждённые и запланированные",
    description:
      "1 подтверждённая концовка («Missing», День 1) + 4 запланированные концовки, каждая со статусом, персонажем, доказательствами триггера и источником.",
  },
  alternates: { canonical: "https://freak-circus.com/ru/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusLabel: Record<string, string> = {
  CONFIRMED: "Подтверждено",
  PLANNED: "Запланировано",
  UNVERIFIED: "Не проверено",
  UNKNOWN: "Неизвестно",
};

const characterLinks: Record<string, string> = {
  pierrot: "/ru/characters/pierrot",
  harlequin: "/ru/characters/harlequin",
  mc: "/ru/characters",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

const endingsStatusSentence = `В текущей версии игры ${ENDINGS_CONFIRMED} подтверждённая концовка («Missing»). Разработчица перечислила ${ENDINGS_PLANNED} запланированные концовки на itch.io, но ни одна из них пока не реализована.`;

export default function RuGuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          ГАЙД ДЛЯ ИГРОКА / КОНЦОВКИ И МАРШРУТЫ
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Какие концовки существуют — и какие из них настоящие?
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">КОРОТКИЙ ОТВЕТ</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{endingsStatusSentence}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "Концовка без публичного названия"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {statusLabel[e.status] ?? e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">СВЯЗАННЫЙ ПЕРСОНАЖ</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {e.characterId}
                      </Link>
                    ) : (
                      (e.characterId ?? "Не привязана")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">ТРИГГЕР</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Прохождения от сообщества сообщают: она срабатывает, если выбрать «Do nothing» (ничего не делать) в начальной сцене-конфронтации Дня 1."
                      : "Независимой проверки нет."}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">ДОКАЗАТЕЛЬСТВА</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Официальный девлог (до Дня 2) + два независимых прохождения Дня 1. День контента: День 1."
                      : "Указана разработчицей в официальном разделе itch.io «What is planned?» (что запланировано). Ещё не реализована в текущей версии игры."}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/ru/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  ПОЛНЫЙ АРХИВ КОНЦОВОК  →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          Наш{" "}
          <Link href="/endings" className="text-circus-red hover:underline">реестр концовок</Link>{" "}
          отслеживает {ENDING_REGISTRY.length} концовки. У запланированных концовок нет данных
          о триггерах и маршрутах, потому что их пока не существует — мы не будем их выдумывать.
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            КАК СВЯЗАНЫ КОНЦОВКИ
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            Концовка → Персонаж → Маршрут → Доказательства
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "КОНЦОВКА", desc: "Какие исходы существуют и их статус", href: "/ru/guides/endings", current: true },
              { step: "ПЕРСОНАЖ", desc: "Кто связан с каждым исходом", href: "/ru/characters" },
              { step: "МАРШРУТ", desc: "Как достичь их в Дне 1 и Дне 2", href: "/ru/walkthroughs" },
              { step: "ДОКАЗАТЕЛЬСТВА", desc: "Какой источник подтверждает каждое утверждение", href: "/ru/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-10">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 12 октября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ (RU)
            </Link>
            <Link href="/guides/endings" className="text-faint-paper hover:text-paper">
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
