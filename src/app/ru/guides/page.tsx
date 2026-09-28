import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { RU_FOOTER_NOTE } from "@/i18n/ru";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Гайды по The Freak Circus — прохождения, концовки, сохранения | Русский",
  description:
    "Гайды по The Freak Circus на русском: прохождения Дня 1 и Дня 2, как получить концовку «Missing», как работает сохранение и гайды по персонажам. С уровнями доказательности.",
  keywords: [
    "The Freak Circus гайд",
    "The Freak Circus прохождение",
    "The Freak Circus концовки",
    "The Freak Circus Missing",
    "The Freak Circus сохранение",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/guides/" },
};

const intents = [
  {
    title: "ХОЧУ ИГРАТЬ",
    desc: "Официальное скачивание для Windows, macOS, Linux и Android, с правилами безопасности.",
    href: "/ru/download/",
    cta: "Скачать",
    lang: null,
  },
  {
    title: "Я ИГРАЮ",
    desc: "Полные прохождения Дня 1 и Дня 2 — выбор за выбором.",
    href: "/walkthroughs/",
    cta: "Открыть прохождения",
    lang: "en",
  },
  {
    title: "ХОЧУ КОНЦОВКУ",
    desc: "Как получить подтверждённую концовку «Missing» и какие концовки запланированы.",
    href: "/guides/endings/",
    cta: "Гайд по концовкам",
    lang: "en",
  },
  {
    title: "ХОЧУ ПОЗНАКОМИТЬСЯ С ПЕРСОНАЖЕМ",
    desc: "Pierrot, Harlequin, The Doctor, Jester и Ticket Taker: что подтверждено, а что — теория.",
    href: "/ru/characters/",
    cta: "Персонажи",
    lang: null,
  },
  {
    title: "ХОЧУ ЗНАТЬ, ЧТО ДАЛЬШЕ",
    desc: "Реальный статус Дня 3: без официальной даты, с последними заявлениями разработчицы.",
    href: "/ru/day-3/",
    cta: "Статус Дня 3",
    lang: null,
  },
];

export default function RuGuides() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ГАЙДЫ · СДЕЛАНЫ ФАНАТАМИ · С ИСТОЧНИКАМИ
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">ГАЙДЫ ПО ИГРЕ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Что вам нужно? В каждом гайде подтверждённое отделено от того, что сообщает только сообщество. Гайды с
            меткой <span className="text-circus-red">EN</span> — на английском (подробные прохождения пока не переведены).
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {intents.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors flex items-center gap-2">
                {card.title}
                {card.lang && (
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5">
                    {card.lang}
                  </span>
                )}
              </h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="border border-dark-border p-5 mb-12">
          <p className="font-label text-circus-red text-xs tracking-widest mb-3">КОНЦОВКА «MISSING» — КРАТКО</p>
          <p className="text-faint-paper text-sm leading-relaxed">
            Это единственная концовка в текущей версии игры. Происходит на{" "}
            <strong className="text-paper">Дне 1</strong>: в начальной сцене выберите{" "}
            <strong className="text-paper">«Do nothing»</strong> (ничего не делать). Это плохая концовка. Остальные 4
            концовки (Pierrot, Harlequin, протагонист и общая) анонсированы разработчицей, но{" "}
            <strong className="text-paper">ещё не добавлены в игру</strong>.{" "}
            <Link href="/guides/endings/" className="text-circus-red hover:opacity-80">
              Полный гайд по концовкам (EN) →
            </Link>
          </p>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 23 сентября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НА ГЛАВНУЮ (RU)
            </Link>
            <Link href="/guides/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <LanguageSwitcher current="ru" />
    </main>
  );
}
