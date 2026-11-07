import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import {
  CHARACTERS_COUNT,
  CHARACTER_PROFILES,
  DAY2_RELEASE_DATE,
  ENDINGS_BAD,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  PLANNED_ENDINGS_LIST,
  type CharacterProfile,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const BIRTHDAY_LABEL_RU = "официально не раскрыт";

function FactCell({ value }: { value?: string }) {
  if (value) {
    return (
      <span className="text-paper">
        {value} <span className="text-green-500" title="Подтверждено официальным источником или несколькими источниками">✓</span>
      </span>
    );
  }
  return <span className="text-faint-paper/60">{BIRTHDAY_LABEL_RU}</span>;
}

const FACT_COLUMNS: { key: keyof CharacterProfile | "birthday"; label: string }[] = [
  { key: "height", label: "Рост" },
  { key: "eyes", label: "Глаза" },
  { key: "gender", label: "Пол" },
  { key: "archetype", label: "Архетип" },
  { key: "birthday", label: "День рождения" },
];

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
    "Columbina The Freak Circus",
    "Цирк уродов персонажи",
    "руты The Freak Circus",
    "концовки персонажей",
    "отношения персонажей",
    "теории персонажей",
    "рост персонажей freak circus",
    "дни рождения персонажей freak circus",
    "имена персонажей freak circus",
  ],
  openGraph: {
    title: "Персонажи The Freak Circus — Pierrot, Harlequin, The Doctor и другие | Русский",
    description:
      "Пять главных персонажей The Freak Circus: руты, концовки, отношения, теории сообщества и ответы на частые вопросы — с разделением фактов и домыслов.",
    type: "website",
    url: "https://freak-circus.com/ru/characters",
    siteName: "Freak Circus Hub",
  },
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

        {/* ── ТАБЛИЦА ФАКТОВ О ПЕРСОНАЖАХ (данные из site-facts CHARACTER_PROFILES) ── */}
        <div className="mt-16">
          <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-4">
            {"// ФАКТЫ О ПЕРСОНАЖАХ — ПОДТВЕРЖДЕНО vs ОФИЦИАЛЬНО НЕ РАСКРЫТО"}
          </div>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">РОСТ, ГЛАЗА И ДНИ РОЖДЕНИЯ — ЧТО ИЗ ЭТОГО ПОДТВЕРЖДЕНО</h2>
          <p className="text-faint-paper text-sm mb-6 max-w-3xl">
            По фанатским вики ходят выдуманные дни рождения, возрасты и параметры персонажей. Эта таблица включает
            только информацию, прослеживаемую до официального или множественного источника, — всё остальное честно
            помечено как <em>официально не раскрыт</em>, без домыслов. Данные взяты из единого реестра фактов сайта.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-dark-border">
              <thead>
                <tr className="border-b border-dark-border bg-void-black/70">
                  <th className="p-3 text-left font-label text-[0.55rem] tracking-widest text-faint-paper uppercase">Персонаж</th>
                  {FACT_COLUMNS.map((c) => (
                    <th key={c.label} className="p-3 text-left font-label text-[0.55rem] tracking-widest text-faint-paper uppercase">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHARACTER_PROFILES.map((ch) => (
                  <tr key={ch.id} className="border-b border-dark-border/60">
                    <td className="p-3">
                      <Link href={`/ru/characters/${ch.id}`} className="text-paper font-bold hover:text-circus-red transition-colors">
                        {ch.name}
                      </Link>
                      <span className="block text-faint-paper/60 text-xs">{ch.role}</span>
                    </td>
                    {FACT_COLUMNS.map((c) => (
                      <td key={c.label} className="p-3 text-xs">
                        {c.key === "birthday" ? (
                          <span className="text-faint-paper/60">{BIRTHDAY_LABEL_RU}</span>
                        ) : (
                          <FactCell value={ch[c.key] as string | undefined} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-faint-paper/60 text-xs mt-4">
            Дни рождения ни одного персонажа официально не раскрыты. Если вы нашли официальный источник — отправьте его через{" "}
            <Link href="/ru/contribute" className="text-circus-red hover:underline">страницу контрибуции</Link>.
          </p>
        </div>

        {/* ═══ ОТНОШЕНИЯ МЕЖДУ ПЕРСОНАЖАМИ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            СВЯЗИ ВНУТРИ ЦИРКА
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">ОТНОШЕНИЯ МЕЖДУ ПЕРСОНАЖАМИ</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Ключевые пары и их документированные связи. Метки — по тому же реестру фактов, что и на английской версии.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                pair: "Pierrot ↔ Harlequin",
                desc: "Центральное соперничество игры. Легенда о Columbina во Дне 2 объясняет его причину: Harlequin убил Columbina, и это движущий конфликт сюжета.",
                verified: true,
              },
              {
                pair: "Pierrot ↔ Columbina",
                desc: "Смерть Columbina значительно влияет на Pierrot. Характер их отношений до её смерти полностью не подтверждён.",
                verified: true,
              },
              {
                pair: "Harlequin ↔ Columbina",
                desc: "Harlequin убил Columbina. Это самая значимая подтверждённая сюжетная точка в игре.",
                verified: true,
              },
              {
                pair: "The Doctor ↔ Ticket Taker",
                desc: "Оба появляются в рутах палаток Дня 2. Есть ли между ними более глубокая связь — непроверенные домыслы сообщества.",
                verified: false,
              },
              {
                pair: "Jester ↔ все персонажи",
                desc: "Jester появляется в рутах палаток Дня 2 вместе с другими персонажами. Его конкретные связи плохо задокументированы.",
                verified: false,
              },
            ].map((r, i) => (
              <div key={i} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-archive text-sm">{r.pair}</h3>
                  <span className="font-label text-[0.55rem] tracking-widest text-circus-red">
                    {r.verified ? "✓ ПОДТВЕРЖДЕНО" : "△ НЕ ПОДТВЕРЖДЕНО"}
                  </span>
                </div>
                <p className="text-faint-paper text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ИНТЕРЕС СООБЩЕСТВА ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ЧТО ОБСУЖДАЮТ ИГРОКИ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">ИНТЕРЕС СООБЩЕСТВА</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            По обсуждениям в сообществе и просмотрам на YouTube. Оценки ◐ — сообщения сообщества, не официальная статистика.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { char: "Pierrot", interest: "Самый обсуждаемый — центральная фигура легенды о Columbina и соперничества Pierrot–Harlequin." },
              { char: "Harlequin", interest: "Второй по обсуждаемости — здесь находится подтверждённая плохая концовка «Missing»." },
              { char: "Columbina", interest: "Высокий интерес, несмотря на смерть персонажа: её легенда движет сюжетом." },
              { char: "The Doctor", interest: "Умеренный интерес — хоррор-сцены Дня 2 активно обсуждаются." },
              { char: "Jester", interest: "Растущий интерес — роль рассказчика во Дне 2, задокументирован меньше остальных." },
              { char: "Ticket Taker", interest: "Умеренный интерес — первый встреченный персонаж; значение розового билета активно обсуждается." },
            ].map((item, i) => (
              <div key={i} className="border border-dark-border p-4 flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 mt-0.5">
                  ◐ {item.char}
                </span>
                <span className="text-faint-paper text-xs leading-relaxed">{item.interest}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ РУТЫ ПЕРСОНАЖЕЙ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ПО ДНЯМ И ВЕТКАМ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">РУТЫ ПЕРСОНАЖЕЙ</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Подтверждённые руты и персонажи Дня 2 в The Freak Circus. Полные русские гайды по каждому персонажу уже готовы.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                desc: "Меланхоличный клоун. Представлен в Дне 1; его история углубляется во Дне 2 через руты палаток и легенду о Columbina.",
                href: "/ru/characters/pierrot",
                status: "✓ ПОДТВЕРЖДЁННЫЙ РУТ",
              },
              {
                name: "Harlequin",
                desc: "Соблазняющий соперник. Ему принадлежит подтверждённая плохая концовка «Missing». Ветки диалогов — от агрессивных до комедийных.",
                href: "/ru/characters/harlequin",
                status: "✓ ПОДТВЕРЖДЁННЫЙ РУТ",
              },
              {
                name: "The Doctor",
                desc: "Доктор цирка, представленный во Дне 2. Появляется в хоррор-сценах палаток вместе с Ticket Taker.",
                href: "/ru/characters/doctor",
                status: "ПЕРСОНАЖ ДНЯ 2",
              },
              {
                name: "Jester",
                desc: "Персонаж-рассказчик, представленный во Дне 2. Часть контента рутов палаток.",
                href: "/ru/characters/jester",
                status: "ПЕРСОНАЖ ДНЯ 2",
              },
            ].map((r) => (
              <div key={r.name} className="border border-dark-border p-6">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5">
                  {r.status}
                </span>
                <h3 className="font-archive text-xl mt-3 mb-2">{r.name}</h3>
                <p className="text-faint-paper text-sm mb-4 leading-relaxed">{r.desc}</p>
                <Link href={r.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
                  ОТКРЫТЬ ПЕРСОНАЖА →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ КОНЦОВКИ ПЕРСОНАЖЕЙ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ЧТО ИЗВЕСТНО О КОНЦОВКАХ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">КОНЦОВКИ ПЕРСОНАЖЕЙ</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            В текущей версии {ENDINGS_CONFIRMED} подтверждённая концовка («Missing», День 1). Разработчица перечислила{" "}
            {ENDINGS_PLANNED} запланированные концовки ({PLANNED_ENDINGS_LIST.join(", ")}), но ни одна пока не реализована.
          </p>
          <div className="border border-dark-border divide-y divide-dark-border">
            {[
              {
                char: "Pierrot",
                text: `Среди ${ENDINGS_PLANNED} запланированных концовок есть «Pierrot's ending», но в текущей версии не реализована ни одна. Конкретные условия неизвестны.`,
                status: "✓ ПОДТВЕРЖДЕНО",
              },
              {
                char: "Harlequin",
                text: `Плохая концовка «Missing» (${ENDINGS_BAD}, День 1) подтверждена и связана с его рутом. Среди запланированных — «Harlequin's ending».`,
                status: "✓ ПОДТВЕРЖДЕНО",
              },
              {
                char: "The Doctor",
                text: "Подтверждённых концовок нет; не входит в число 4 запланированных, объявленных разработчицей.",
                status: "△ НЕ ПОДТВЕРЖДЕНО",
              },
              {
                char: "Jester",
                text: "Подтверждённых концовок нет. День 3 может добавить контент, связанный с Jester.",
                status: "△ НЕ ПОДТВЕРЖДЕНО",
              },
            ].map((e, i) => (
              <div key={i} className="p-5 flex items-start gap-4 flex-wrap">
                <span className="font-archive text-sm shrink-0 w-28">{e.char}</span>
                <span className="text-faint-paper text-sm leading-relaxed flex-1 min-w-[200px]">{e.text}</span>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red shrink-0">{e.status}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ТЕОРИИ СООБЩЕСТВА ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ФАНАТСКИЕ РАЗБОРЫ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">ТЕОРИИ СООБЩЕСТВА</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Фанатские теории о персонажах. Ни одна не подтверждена разработчицей — все помечены 🧠 ТЕОРИЯ.
          </p>
          <div className="space-y-4">
            {[
              {
                char: "Pierrot",
                theory:
                  "Некоторые игроки сообщают об изменениях в диалогах после нескольких прохождений — это породило теорию «осведомлённости о повторных прохождениях». Скрытая механика не проверена.",
              },
              {
                char: "Harlequin",
                theory:
                  "Сообщество описывает систему выбора «агрессивный vs комедийный». Приводит ли она к разным концовкам — не проверено.",
              },
              {
                char: "The Doctor",
                theory:
                  "Есть предположение, что Doctor обладает мета-осведомлённостью об игре. Основание — его роль наблюдателя во Дне 2, но ни один конкретный диалог не проверен.",
              },
              {
                char: "Columbina",
                theory:
                  "Её смерть подтверждена. Есть ли у её истории дополнительные слои (например, она наблюдает «оттуда») — непроверенная спекуляция.",
              },
            ].map((t, i) => (
              <div key={i} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <span className="font-archive text-sm">{t.char}</span>
                  <span className="font-label text-[0.55rem] tracking-widest text-circus-red">🧠 ТЕОРИЯ</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.theory}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ САМЫЕ ЧАСТЫЕ ВОПРОСЫ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ЧТО ИЩУТ В ПОИСКЕ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">САМЫЕ ЧАСТЫЕ ВОПРОСЫ</h2>
          <div className="space-y-4">
            {[
              {
                q: `Сколько персонажей в The Freak Circus?`,
                a: `${CHARACTERS_COUNT} главных персонажей: Pierrot, Harlequin, Jester, The Doctor и Ticket Taker. Columbina — погибший персонаж, упомянутый в лоре.`,
              },
              {
                q: "Pierrot — злодей?",
                a: "Pierrot описан как яндере — одержимый и собственнический. «Злодей» ли он — вопрос интерпретации. Его поведение движимо легендой о Columbina.",
              },
              {
                q: "Harlequin — мужчина или женщина?",
                a: "Harlequin — мужчина. Подтверждено VNDB.",
              },
              {
                q: "Что случилось с Columbina?",
                a: "Columbina была убита Harlequin. Подтверждено несколькими источниками; это центральное событие, движущее соперничеством Pierrot и Harlequin.",
              },
              {
                q: "Есть ли рут у The Doctor?",
                a: "The Doctor появляется в рутах палаток Дня 2. Есть ли у него отдельный играбельный рут со своими концовками — не проверено.",
              },
              {
                q: "Появятся ли новые персонажи в Дне 3?",
                a: "День 3 запланирован, но не выпущен. Добавит ли он новых персонажей или разовьёт существующих — неизвестно.",
              },
            ].map((item, i) => (
              <div key={i} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{item.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ FAQ ПО ПЕРСОНАЖАМ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            КОРОТКИЕ ОТВЕТЫ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">FAQ ПО ПЕРСОНАЖАМ</h2>
          <div className="space-y-4">
            {[
              {
                q: "Кто главные персонажи?",
                a: `Pierrot и Harlequin — два главных персонажа Дня 1. The Doctor, Jester и Ticket Taker добавлены в обновлении Дня 2 (${DAY2_RELEASE_DATE}). Columbina — погибший персонаж (не играбельный).`,
              },
              {
                q: "Columbina играбельна?",
                a: "Нет. Columbina — погибший персонаж, убитый Harlequin. Её история рассказывается через легенду о Columbina во Дне 2.",
              },
              {
                q: "Сколько концовок у каждого персонажа?",
                a: `По имени подтверждена только «Missing» (связана с Harlequin). Всего в игре ${ENDINGS_CONFIRMED} подтверждённая концовка; разработчица перечислила ${ENDINGS_PLANNED} запланированные, но они не реализованы.`,
              },
              {
                q: "С кого начать?",
                a: "Pierrot и Harlequin доступны с Дня 1. В сообществе нет консенсуса, с кого начинать — оба рута спроектированы как входные точки.",
              },
              {
                q: "Добавит ли День 3 новых персонажей?",
                a: "День 3 запланирован, но не выпущен. Добавит ли он новых персонажей или расширит существующих — неизвестно.",
              },
            ].map((faq, i) => (
              <div key={i} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{faq.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ РЕКОМЕНДАЦИИ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            СВЯЗИ, КОТОРЫЕ МОЖНО БЫЛО ПРОПУСТИТЬ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">СМОТРИ ТАКЖЕ</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Перекрёстные рекомендации между персонажами.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                from: "Pierrot",
                text: "Если нравится Pierrot, читай:",
                links: [
                  { name: "Гайд по Harlequin", href: "/ru/characters/harlequin" },
                  { name: "Гайд по The Doctor", href: "/ru/characters/doctor" },
                ],
              },
              {
                from: "Harlequin",
                text: "Если нравится Harlequin, читай:",
                links: [
                  { name: "Гайд по Pierrot", href: "/ru/characters/pierrot" },
                  { name: "Гайд по The Doctor", href: "/ru/characters/doctor" },
                ],
              },
              {
                from: "The Doctor",
                text: "Если нравится The Doctor, читай:",
                links: [
                  { name: "Гайд по Pierrot", href: "/ru/characters/pierrot" },
                  { name: "Гайд по Harlequin", href: "/ru/characters/harlequin" },
                ],
              },
            ].map((rec) => (
              <div key={rec.from} className="border border-dark-border p-6">
                <p className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">{rec.text}</p>
                <div className="flex flex-wrap gap-3">
                  {rec.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ОБ ЭТОМ АРХИВЕ ═══ */}
        <section className="py-12 border-t border-dark-border text-center">
          <p className="font-archive text-lg mb-2">ОБ ЭТОМ АРХИВЕ</p>
          <p className="text-faint-paper text-sm max-w-2xl mx-auto mb-4">
            Freak Circus Hub — фанатский архив, документирующий персонажей, концовки, теории и скрытые руты, открытые сообществом. Русская версия страницы синхронизирована с тем же реестром проверенных фактов.
          </p>
          <p className="font-label text-[0.6rem] tracking-widest text-faint-paper">
            ОБНОВЛЕНО: СЕНТЯБРЬ 2026
          </p>
        </section>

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

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
