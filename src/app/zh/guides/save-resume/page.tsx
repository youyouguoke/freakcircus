import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "存档与继续 — The Freak Circus（怪诞马戏团）存档文件、备份与迁移 | 中文",
  description:
    "怪诞马戏团 The Freak Circus 的存档机制：浏览器版存档与 Export Saves 备份、桌面端 Ren'Py 标准存档文件夹、Android 存档位置。每条结论都标注「已核实 / 社区报告 / 未知」。",
  keywords: [
    "The Freak Circus 存档",
    "The Freak Circus 存档位置",
    "The Freak Circus 备份",
    "The Freak Circus Export Saves",
    "怪诞马戏团 存档",
  ],
  openGraph: {
    title: "存档与继续 — The Freak Circus（怪诞马戏团）存档文件、备份与迁移",
    description:
      "浏览器存档、桌面存档文件夹与 Android 存档位置——每条结论都有证据等级标注，未知事项如实写明。",
    type: "website",
    url: "https://freak-circus.com/zh/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "存档与继续 — The Freak Circus（怪诞马戏团）存档文件、备份与迁移",
    description:
      "浏览器存档、桌面存档文件夹与 Android 存档位置——每条结论都有证据等级标注。",
  },
  alternates: { canonical: "https://freak-circus.com/zh/guides/save-resume" },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusKeyByLabel: Record<string, string> = {
  已核实: "VERIFIED",
  有依据: "SUPPORTED",
  社区报告: "COMMUNITY",
  未知: "UNKNOWN",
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
    claim: "本作以浏览器（HTML5）版本 + Windows、macOS、Linux 和 Android 独立下载版的形式，在官方 itch.io 页面发行。",
    status: "已核实",
    source: "itch.io 官方页面",
  },
  {
    claim: "游戏使用 Ren'Py 引擎，因此存档行为遵循 Ren'Py 惯例（游戏内 Save/Load 菜单、存档旁的 persistent 持久数据文件）。",
    status: "有依据",
    source: "多个社区来源一致；官方页面未明确说明",
  },
];

const browser = [
  "你的进度保存在浏览器本地存储（local storage）中——游戏没有账号系统，也没有云端同步。清除站点数据或更换浏览器会丢失存档，除非事先导出。",
  "随时使用游戏内 Save 菜单（存档菜单）写入存档槽位。",
  "备份方法：在浏览器版中打开左上角抽屉菜单，选择 Export Saves（导出存档）。会下载一个 savegames.zip，其中包含你的 .save 文件和 persistent 持久文件（记录已读文本与解锁状态）。",
  "恢复或迁移浏览器：使用 Import Saves（导入存档），选择你的 savegames.zip。",
];

const desktop = [
  "独立下载版的存档位于操作系统标准的 Ren'Py 文件夹：Windows — %APPDATA%/RenPy/<游戏文件夹>/；macOS — ~/Library/Application Support/RenPy/<游戏文件夹>/；Linux — ~/.local/share/RenPy/<游戏文件夹>/。",
  "具体的子文件夹名称因构建版本而异——请在 RenPy/ 目录下查找最近修改的文件夹。",
  "备份方法：把整个文件夹（含 persistent 文件）复制到安全位置。恢复方法：把它复制回原路径，然后使用游戏内 Load 菜单（读取菜单）。",
  "把浏览器存档迁移到桌面版：在浏览器版导出 savegames.zip，把其中的 .save 文件和 persistent 文件放入桌面版的 RenPy 存档文件夹，然后从 Load 菜单读取。",
];

const android = [
  "社区报告的 Android 存档路径：/Android/data/garula.thefreakcircus/files/saves/（包名与官方 itch.io APK 一致）。",
  "注意：在 Android 11 及以上版本中，由于 scoped storage（分区存储）机制，该路径在没有变通方法的情况下很难直接访问。Android 上的导出/备份方法尚未得到核实。",
];

const unknowns = [
  "官方的手动存档槽位与自动存档槽位数量（开发者未在文档中说明）。",
  "浏览器存档能否在不同游戏版本之间稳定迁移到桌面版。",
  "未来的 Day 3 版本能否读取当前 v0.2 版本的存档。",
];

export default function ZhSaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          玩家指南 / 存档与继续
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          在怪诞马戏团里，如何保证我的进度不丢？
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">速答</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            在浏览器版中，你的存档存放在浏览器本地存储里——请使用{" "}
            <strong>Export Saves（导出存档）</strong>（左上角抽屉菜单）下载一份备份。在桌面版中，
            存档位于操作系统标准的 Ren&rsquo;Py 文件夹里。Android 路径与存档槽位数量属于社区报告，
            官方并未文档化。
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          更正说明：早前某份粉丝存档指南（包括我们自己的旧版本）曾描述过「文件偏移 0x4A20
          处的隐藏计数器」和具体的存档槽位数量。我们未能通过任何来源核实这些说法，
          因此按照本站证据政策将它们移除。
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            已确认的事实
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">来源：{f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">浏览器版（HTML5）</h2>
            <StatusTag label="社区报告" />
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
            <h2 className="font-heading text-2xl text-paper font-bold">桌面版（Windows / macOS / Linux）</h2>
            <StatusTag label="社区报告" />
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
              依据：Ren&rsquo;Py 引擎的标准行为，已由社区在本作中观察验证（核查时间
              2026-06）。开发者尚未发布官方文档。
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="社区报告" />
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
            <h2 className="font-heading text-2xl text-paper font-bold">我们还不知道的事</h2>
            <StatusTag label="未知" />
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
              我们不用猜测来填补这些空白。如果你有可核实的证据，{" "}
              <Link href="/zh/contribute" className="text-circus-red hover:underline">欢迎提交 →</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">来源与复核</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• itch.io 官方页面（构建与平台）— 已核实</p>
            <p>• thefreakcircus.my 存档与备份指南（社区，2026-05）— 浏览器导出/导入步骤</p>
            <p>• freakcircusguide.click 存档位置参考（社区观察，核查于 2026-06）— Ren&rsquo;Py 标准路径</p>
            <p>• freakcircus.online 下载指南（社区）— Android 路径</p>
            <p>• 上次复核：2026-09-21</p>
          </div>
        </section>

        {/* ZH footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 10 月 8 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/guides/" className="text-circus-red hover:opacity-80">
              ← 返回中文攻略索引
            </Link>
            <Link href="/guides/save-resume/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </article>

      <ContinueExploring lang="zh" />
      <Footer />
    </main>
  );
}
