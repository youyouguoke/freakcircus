import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { RU_FOOTER_NOTE } from "@/i18n/ru";
import { CURRENT_VERSION } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Сохранение и продолжение — файлы сохранений, бэкапы и перенос в The Freak Circus | Русский",
  description:
    "Как работает сохранение в The Freak Circus: сохранения в браузере и бэкап через Export Saves, стандартные папки Ren'Py на десктопе, расположение сохранений на Android. Каждое утверждение помечено: подтверждено, сообщество сообщает или не проверено.",
  keywords: [
    "The Freak Circus сохранение",
    "The Freak Circus расположение сохранений",
    "The Freak Circus бэкап сохранений",
    "The Freak Circus Export Saves",
    "The Freak Circus продолжить игру",
  ],
  alternates: { canonical: "https://freak-circus.com/ru/guides/save-resume" },
  openGraph: {
    title: "Сохранение и продолжение — файлы сохранений, бэкапы и перенос в The Freak Circus",
    description:
      "Сохранения в браузере, папки сохранений на десктопе и расположение на Android — с метками доказательств у каждого утверждения и честно обозначенными неизвестными.",
    type: "website",
    url: "https://freak-circus.com/ru/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Сохранение и продолжение — файлы сохранений, бэкапы и перенос в The Freak Circus",
    description:
      "Сохранения в браузере, папки сохранений на десктопе и расположение на Android — с метками доказательств у каждого утверждения.",
  },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusKeyByLabel: Record<string, string> = {
  "✓ ПОДТВЕРЖДЕНО": "VERIFIED",
  "◐ ОБОСНОВАНО": "SUPPORTED",
  "◐ СООБЩЕСТВО": "COMMUNITY",
  "△ НЕ ПРОВЕРЕНО": "UNKNOWN",
};

function StatusTag({ label }: { label: string }) {
  const key = statusKeyByLabel[label] ?? "UNKNOWN";
  return (
    <span className={`font-label text-[0.55rem] px-2 py-0.5 border ${statusBadge[key] ?? statusBadge.UNKNOWN}`}>
      {label}
    </span>
  );
}

const confirmed = [
  {
    claim: "Игра распространяется как браузерная (HTML5) версия плюс отдельные загрузки для Windows, macOS, Linux и Android на официальной странице itch.io.",
    status: "✓ ПОДТВЕРЖДЕНО",
    source: "Официальная страница itch.io",
  },
  {
    claim: "Игра использует движок Ren'Py, поэтому поведение сохранений следует соглашениям Ren'Py (внутриигровые меню сохранения/загрузки и файл persistent рядом с сохранениями).",
    status: "◐ ОБОСНОВАНО",
    source: "Согласуется в нескольких источниках сообщества; не указано на официальной странице",
  },
];

const browser = [
  "Ваш прогресс хранится в памяти браузера — ни аккаунта, ни облачной синхронизации нет. Очистка данных сайта или смена браузера удалит сохранения, если вы их не экспортировали.",
  "Используйте игровое меню Save (сохранить), чтобы записывать слоты сохранений в любой момент.",
  "Чтобы сделать бэкап: откройте выдвижное меню в левом верхнем углу браузерной версии и выберите Export Saves (экспорт сохранений). Будет загружен savegames.zip с вашими файлами .save и файлом persistent (просмотренный текст и состояние разблокировок).",
  "Чтобы восстановить сохранения или перейти в другой браузер: используйте Import Saves (импорт сохранений) с вашим savegames.zip.",
];

const desktop = [
  "Отдельные (standalone) сборки хранят сохранения в стандартной папке Ren'Py вашей ОС: Windows — %APPDATA%/RenPy/<папка игры>/; macOS — ~/Library/Application Support/RenPy/<папка игры>/; Linux — ~/.local/share/RenPy/<папка игры>/.",
  "Точное имя подпапки зависит от сборки — ищите папку с самой последней датой изменения внутри RenPy/.",
  "Сделайте бэкап, скопировав всю папку (включая файл persistent) в безопасное место. Восстановите её, скопировав обратно и используя игровое меню Load (загрузить).",
  "Перенос сохранений из браузера в десктопную сборку: экспортируйте savegames.zip из браузера, поместите файлы .save и persistent в десктопную папку сохранений Ren'Py, затем загрузите через меню Load.",
];

const android = [
  "Сообщается, что сохранения на Android находятся в /Android/data/garula.thefreakcircus/files/saves/ (имя пакета совпадает с официальным APK с itch.io).",
  "Примечание: на Android 11+ этот путь трудно достичь без обходных приёмов из-за scoped storage (изолированного хранилища). Экспорт и бэкап на Android не проверены.",
];

const unknowns = [
  "Официальное число слотов ручного и автоматического сохранения (не задокументировано разработчицей).",
  "Надёжно ли сохранения из браузера переносятся в десктопные сборки между версиями игры.",
  `Будет ли будущая сборка Дня 3 читать сохранения текущей сборки (${CURRENT_VERSION}).`,
];

export default function RuSaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          ГАЙД ИГРОКА / СОХРАНЕНИЕ И ПРОДОЛЖЕНИЕ
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Как защитить свой прогресс?
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">КОРОТКИЙ ОТВЕТ</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            В браузерной версии сохранения живут в памяти браузера — используйте{" "}
            <strong>Export Saves</strong> (выдвижное меню в левом верхнем углу), чтобы скачать
            резервную копию. В десктопных сборках сохранения находятся в стандартной папке
            Ren&rsquo;Py вашей ОС. Пути на Android и число слотов сообщаются сообществом и официально
            не задокументированы.
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          Примечание об исправлении: более ранняя версия фанатского гайда по сохранениям (включая
          прежнюю версию нашего) описывала «скрытый счётчик по смещению 0x4A20 в файле» и конкретные
          числа слотов сохранения. Мы не смогли проверить это ни по одному источнику, поэтому эти
          утверждения удалены в соответствии с нашей политикой доказательств.
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            Что подтверждено
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">Источник: {f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Браузер (HTML5)</h2>
            <StatusTag label="◐ СООБЩЕСТВО" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {browser.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Desktop */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Десктоп (Windows / macOS / Linux)</h2>
            <StatusTag label="◐ СООБЩЕСТВО" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {desktop.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
            <p className="text-faint-paper text-xs mt-5 leading-relaxed">
              Основание: стандартное поведение движка Ren&rsquo;Py, наблюдаемое сообществом для этой
              игры (проверено 2026-06). Разработчица не публиковала официальной документации.
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="◐ СООБЩЕСТВО" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {android.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Unknowns */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Чего мы не знаем</h2>
            <StatusTag label="△ НЕ ПРОВЕРЕНО" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {unknowns.map((u) => (
                <li key={u} className="flex items-start gap-2 text-paper/70 text-sm leading-relaxed">
                  <span className="text-faint-paper mt-0.5">—</span>
                  <span>{u}</span>
                </li>
              ))}
            </ul>
            <p className="text-faint-paper text-xs mt-5">
              Мы не заполняем эти пробелы догадками. Если у вас есть проверяемые доказательства,{" "}
              <Link href="/contribute" className="text-circus-red hover:underline">пришлите их (EN) →</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">ИСТОЧНИКИ И ПРОВЕРКА</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• Официальная страница itch.io (сборки и платформы) — подтверждено</p>
            <p>• thefreakcircus.my гайд по сохранениям и бэкапам (сообщество, 2026-05) — шаги экспорта/импорта в браузере</p>
            <p>• freakcircusguide.click справка по расположению сохранений (наблюдения сообщества, проверено 2026-06) — стандартные пути Ren&rsquo;Py</p>
            <p>• freakcircus.online гайд по загрузке (сообщество) — путь на Android</p>
            <p>• Последняя проверка: 2026-09-21</p>
          </div>
        </section>

        {/* RU footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {RU_FOOTER_NOTE} Проверено 12 октября 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ru/" className="text-circus-red hover:opacity-80">
              ← НАЗАД К /RU/
            </Link>
            <Link href="/guides/save-resume" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </article>

      <ContinueExploring lang="ru" />
      <Footer />
    </main>
  );
}
