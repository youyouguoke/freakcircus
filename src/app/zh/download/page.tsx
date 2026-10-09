import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { ITCH_IO_URL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "下载怪胎马戏团（The Freak Circus）— Windows、macOS、Linux 和 Android 官方渠道",
  description:
    "如何安全下载怪胎马戏团（The Freak Circus）：itch.io 官方页面、Windows / macOS / Linux / Android（APK）各平台版本、逐步安装教程，以及对非官方镜像的警告。",
  keywords: [
    "The Freak Circus 下载",
    "The Freak Circus APK",
    "The Freak Circus Android",
    "The Freak Circus itch.io",
    "The Freak Circus 免费",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/download" },
};

const platforms = [
  {
    name: "Windows",
    note: "在 itch.io 官方页面下载 Windows build。如果 Windows Defender / SmartScreen 弹出警告，请确认文件来自 garula.itch.io。",
  },
  {
    name: "macOS",
    note: "itch.io 提供 macOS build。如果 macOS 提示“未识别的开发者”，打开前请确认文件来源。",
  },
  {
    name: "Linux",
    note: "itch.io 提供 Linux build。下载后请检查可执行权限。",
  },
  {
    name: "Android（APK）",
    note: "itch.io 提供官方 APK。安装方法：仅为这一个文件临时开启“允许安装未知来源应用”，安装完成后立刻关闭。不要使用任何第三方 APK。",
  },
];

const steps = [
  "打开 itch.io 上的游戏官方页面（链接如下）。这是唯一的官方来源。",
  "点击“Download”，选择平台：Windows、macOS、Linux 或 Android。",
  "游戏免费（可自愿支持开发者）。下载不需要账号。",
  "运行下载的文件。Windows / macOS 可能弹出安全警告——独立游戏常见，但每次都要确认来源是 itch.io。",
  "Android 上：临时开启“未知来源”安装官方 APK，装完立刻关掉。",
];

const warnings = [
  "不存在官方镜像站。任何提供“The Freak Circus APK”或安装器的网站都可能夹带旧版本、修改版或恶意软件。",
  "游戏因心理恐怖内容评级 18+。",
  "当前版本为 v0.2（Prototype）：Day 1 和 Day 2。Day 3 尚未发布——任何声称有“完整 Day 3”的网站都不要信。",
];

export default function ZhDownload() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            唯一官方来源 · ITCH.IO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">下载 THE FREAK CIRCUS</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            Windows、macOS、Linux 和 Android（官方 APK）。免费。只从{" "}
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-circus-red hover:opacity-80">
              garula.itch.io
            </a>{" "}
            下载——开发者 Neko Bueno 的官方页面。
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="btn-archive btn-archive--filled">
              打开官方 ITCH.IO
            </a>
            <Link href="/zh/faq/" className="btn-archive btn-archive--ghost">
              常见问题
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red mb-8">平台</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {platforms.map((p) => (
            <div key={p.name} className="border border-dark-border p-6">
              <h2 className="font-archive text-xl mb-3">{p.name}</h2>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">{p.note}</p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
              >
                在 ITCH.IO 下载 ↗
              </a>
            </div>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">安装步骤</p>
        <ol className="max-w-3xl space-y-4 mb-12">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4 border border-dark-border p-5">
              <span className="font-archive text-circus-red text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-faint-paper text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <p className="font-label text-circus-red mb-8">下载前必读</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {warnings.map((w) => (
            <p key={w} className="border border-circus-red/40 bg-circus-red/5 p-4 text-sm text-faint-paper leading-relaxed">
              ⚠ {w}
            </p>
          ))}
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link href="/download" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
