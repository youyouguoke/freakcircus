import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { CURRENT_VERSION, ITCH_IO_URL, LAST_VERIFIED_LABEL, PLATFORMS } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Android 版安装教程 — The Freak Circus（怪胎马戏团）APK 下载与安装 | 中文",
  description:
    "在 Android 手机上安装 The Freak Circus（怪胎马戏团）：从 itch.io 官方页面下载 APK、开启“允许安装未知来源应用”、按步骤完成安装。附已知问题、常见问题与安全提示。",
  keywords: [
    "The Freak Circus Android",
    "The Freak Circus APK 下载",
    "The Freak Circus 安装",
    "怪胎马戏团 安卓",
    "怪胎马戏团 APK",
  ],
  openGraph: {
    title: "Android 版安装教程 — The Freak Circus（怪胎马戏团）APK 下载与安装",
    description: "从 itch.io 下载官方 APK，在你的 Android 手机上安装 The Freak Circus。",
    type: "website",
    url: "https://freak-circus.com/zh/android-installation",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Android 版安装教程 — The Freak Circus（怪胎马戏团）APK 下载与安装",
    description: "从 itch.io 下载官方 APK，在你的 Android 手机上安装。",
  },
  alternates: { canonical: "https://freak-circus.com/zh/android-installation" },
};

const fileInfo = [
  { label: "官方来源", value: "itch.io", href: ITCH_IO_URL },
  { label: "当前版本", value: CURRENT_VERSION },
  { label: "支持平台", value: PLATFORMS.join("、") },
  { label: "最近核实", value: LAST_VERIFIED_LABEL },
];

const steps = [
  {
    step: "01",
    title: "下载 APK",
    description: "打开 itch.io 官方页面，把 Android APK 文件下载到手机。",
  },
  {
    step: "02",
    title: "允许安装未知来源应用",
    description:
      "进入 设置 → 安全（或应用）→ 开启“允许安装未知来源应用”。具体路径因手机厂商而异。",
  },
  {
    step: "03",
    title: "安装 APK",
    description: "从通知栏或“下载”文件夹打开刚下载的文件，按提示完成安装。",
  },
  {
    step: "04",
    title: "启动并配置",
    description: "打开游戏，在设置中选择你偏好的语言。游戏进度保存在设备本地。",
  },
];

const knownIssues = [
  { issue: "Android 版名字输入 bug", status: "已知" },
  { issue: "Android 版文字超出屏幕", status: "已知" },
];

const faqs = [
  {
    question: "Android 版安装包有多大？",
    answer:
      "下载前请到 itch.io 官方页面查看当前文件大小。本站不会在每次更新后独立核实 APK 大小。",
  },
  {
    question: "iOS 能玩吗？",
    answer:
      "不能。The Freak Circus 目前没有 iOS 版。支持的平台是 Android、Windows、macOS 和 Linux。",
  },
  {
    question: "Android 版有 bug 吗？",
    answer:
      "有。Android 移植版存在已知问题，包括名字输入 bug 和部分屏幕尺寸下文字溢出的问题。开发者已确认这些问题。",
  },
];

export default function ZhAndroidInstallationPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-12 pt-32 md:pt-40 pb-12">
          <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            {CURRENT_VERSION} · 最近核实：{LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6">
            The Freak Circus Android 版
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            移动端安装指南。从 itch.io 下载官方 APK，安装到你的 Android 手机。
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive btn-archive--filled text-base py-3 px-8"
          >
            前往 itch.io 官方页面 →
          </a>
        </div>
      </section>

      {/* File Info + Installation Steps */}
      <section className="px-4 md:px-12 pb-12 max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {fileInfo.map((item) => (
            <div key={item.label} className="glass-card p-4">
              <div className="font-label text-[0.55rem] tracking-widest text-faint-paper mb-2">
                {item.label}
              </div>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-archive text-sm text-circus-red hover:opacity-80"
                >
                  {item.value}
                </a>
              ) : (
                <div className="font-archive text-sm text-paper">{item.value}</div>
              )}
            </div>
          ))}
        </div>

        <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
          安装步骤
        </h2>
        <div className="space-y-4 mb-12">
          {steps.map((s) => (
            <div key={s.step} className="glass-card p-6">
              <div className="flex items-start gap-4">
                <div className="font-archive text-2xl text-circus-red">{s.step}</div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-paper mb-1">{s.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Known Issues + Safety Notice */}
      <section className="px-4 md:px-12 pb-12 max-w-4xl mx-auto">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
          Android 版已知问题
        </h2>
        <div className="space-y-3 mb-8">
          {knownIssues.map((item) => (
            <div
              key={item.issue}
              className="flex justify-between items-center glass-card p-4"
            >
              <span className="text-faint-paper text-sm">{item.issue}</span>
              <span className="font-label text-[0.55rem] tracking-widest text-circus-red uppercase">
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <div className="glass-card p-6 border-circus-red/40">
          <div className="font-label text-[0.6rem] tracking-[0.25em] text-circus-red mb-2">
            安全提示
          </div>
          <p className="text-faint-paper text-sm leading-relaxed">
            只从 itch.io 官方页面下载 APK。从其他网站下载的版本可能被篡改或包含恶意软件。
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 md:px-12 pb-12 max-w-4xl mx-auto">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
          常见问题
        </h2>
        <div className="space-y-4 mb-12">
          {faqs.map((faq, i) => (
            <details key={i} className="group glass-card">
              <summary className="flex justify-between items-center p-6 cursor-pointer font-heading text-lg font-semibold text-paper list-none">
                <span>{faq.question}</span>
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <div className="p-6 pt-0 text-faint-paper text-sm border-t border-dark-border leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Related Pages */}
      <section className="px-4 md:px-12 pb-12 max-w-4xl mx-auto">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
          相关页面
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card p-6 hover:border-circus-red transition-colors">
            <h3 className="font-heading text-lg font-bold text-paper mb-2">全平台下载</h3>
            <p className="text-faint-paper text-sm mb-4">
              获取 Windows、macOS、Linux 和 Android 版本。
            </p>
            <Link
              href="/zh/download"
              className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
            >
              下载指南 →
            </Link>
          </div>
          <div className="glass-card p-6 hover:border-circus-red transition-colors">
            <h3 className="font-heading text-lg font-bold text-paper mb-2">浏览器在线游玩</h3>
            <p className="text-faint-paper text-sm mb-4">
              无需安装任何东西，直接在浏览器里运行。
            </p>
            <Link
              href="/zh/play-online"
              className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
            >
              在线游玩 →
            </Link>
          </div>
          <div className="glass-card p-6 hover:border-circus-red transition-colors">
            <h3 className="font-heading text-lg font-bold text-paper mb-2">常见问题</h3>
            <p className="text-faint-paper text-sm mb-4">
              关于游戏和本资料站的一般问题。
            </p>
            <Link
              href="/zh/faq"
              className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
            >
              查看 FAQ →
            </Link>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center py-12 glass-card mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-4">
            在 Android 上安装
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl mx-auto">
            从 itch.io 下载官方 APK，按上面的步骤操作。免费，无需注册。
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive btn-archive--filled text-base py-3 px-8"
          >
            前往 itch.io 官方页面 →
          </a>
        </div>

        {/* ZH footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 10 月 8 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link
              href="/android-installation"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="zh" />
      <Footer />
    </main>
  );
}
