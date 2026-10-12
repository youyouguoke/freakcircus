import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Персонажи The Freak Circus — Pierrot, Harlequin, The Doctor и другие | Русский",
  description:
    "Пять главных персонажей The Freak Circus: Pierrot, Harlequin, The Doctor, Jester и Ticket Taker, а также Columbina. Что подтверждено официальными источниками — отдельно от теорий сообщества.",
  keywords: [
    "The Freak Circus персонажи",
    "Pierrot The Freak Circus",
    "Harlequin The Freak Circus",
    "The Doctor The Freak Circus",
    "Jester The Freak Circus",
    "Ticket Taker",
    "Цирк уродов персонажи",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/characters" },
};

const characters = [
  {
    name: "Pierrot",
    archetype: "Тихий яндере",
    status: "✓ Подтверждено",
    desc: "Тихий, наблюдательный и глубоко собственнический. Говорит не больше необходимого, но его присутствие невозможно игнорировать. Рост: 198 см. Глаза золотые.",
    enHref: "/ru/characters/pierrot",
  },
  {
    name: "Harlequin",
    archetype: "Соблазняющий соперник",
    status: "✓ Подтверждено",
    desc: "Харизматичный соперник, превращающий каждое взаимодействие в опасное испытание. Ядовито-зелёные глаза. Связан с концовкой «Missing» Дня 1.",
    enHref: "/ru/characters/harlequin",
  },
  {
    name: "The Doctor",
    archetype: "Доктор цирка",
    status: "✓ Подтверждено",
    desc: "Появляется в сцене концовки «Missing» (День 1) и в рутах медпункта во Дне 2. Полная роль пока раскрывается.",
    enHref: "/ru/characters/doctor",
  },
  {
    name: "Jester",
    archetype: "Шут",
    status: "✓ Подтверждено",
    desc: "Один из пяти главных персонажей. Появляется вместе с The Doctor и Ticket Taker в сцене «Missing». Детали его рута пока не подтверждены.",
    enHref: "/ru/characters/jester",
  },
  {
    name: "Ticket Taker",
    archetype: "Кассир",
    status: "✓ Подтверждено",
    desc: "Пятый главный персонаж. Его личный рут — один из наименее задокументированных сообществом: большая часть того, что ходит по сети — спекуляции.",
    enHref: "/ru/characters/ticket-taker",
  },
];

export default function RuCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5 ГЛАВНЫХ ПЕРСОНАЖЕЙ + COLUMBINA
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">ПЕРСОНАЖИ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            В игре пять главных персонажей. Полные гайды на русском по каждому (с матрицей доказательств) уже готовы —{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              или смотри полный архив на английском
            </Link>.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((c) => (
            <div key={c.name} className="border border-dark-border p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-archive text-xl">{c.name}</h2>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 shrink-0">
                  {c.archetype}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.desc}</p>
              <p className="text-faint-paper text-xs mt-4">{c.status}</p>
              <Link
                href={c.enHref}
                className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
              >
                ПОЛНЫЙ ГАЙД →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">Columbina</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                Погибшая
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              Ключевой персонаж прошлого цирка. Подтверждено: её убил Harlequin до событий игры. Не является главным
              играбельным персонажем — часть истории.
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ Подтверждено</p>
            <Link
              href="/ru/characters/columbina"
              className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
            >
              ПОЛНЫЙ ГАЙД →
            </Link>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 23 сентября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ (RU)
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
