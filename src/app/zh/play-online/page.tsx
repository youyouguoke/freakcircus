import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import QuickPeek from "@/components/QuickPeek";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  LAST_VERIFIED_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "在线游玩 The Freak Circus（怪胎马戏团）— 官方 itch.io 渠道 | Freak Circus Hub",
  description:
    "通过官方 itch.io 渠道在线游玩 The Freak Circus（怪胎马戏团）：当前版本、平台、内容状态、安全提示，以及防剧透的新手上路指南。免费，浏览器直玩。",
  keywords: [
    "The Freak Circus 在线玩",
    "怪胎马戏团 在线玩",
    "The Freak Circus 官方渠道",
    "itch.io",
    "恐怖视觉小说",
    "浏览器游戏",
  ],
  openGraph: {
    title: "在线游玩 The Freak Circus（怪胎马戏团）— 官方 itch.io 渠道",
    description:
      "The Freak Circus 当前版本、平台、内容状态、安全提示与新手上路指南。",
    type: "website",
    url: "https://freak-circus.com/zh/play-online",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "在线游玩 The Freak Circus（怪胎马戏团）— 官方 itch.io 渠道",
    description: "The Freak Circus 当前版本、平台、内容状态与安全提示。",
  },
  alternates: {
    canonical: "https://freak-circus.com/zh/play-online",
  },
};

export default function ZhPlayOnline() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[60vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | 最后核实：{LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            在线游玩 The Freak Circus
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            直接在浏览器中体验官方 Demo，无需下载。因心理恐怖与令人不安的叙事内容，评级为 18+。
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ITCH_IO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
            >
              Play Official Demo →（游玩官方 Demo）
            </a>
            <Link
              href="/zh/download"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Download Game（下载游戏）
            </Link>
            <Link
              href="/zh/android-installation"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Android Installation（Android 安装）
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            关于这款游戏
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            The Freak Circus（怪胎马戏团）是一款 18+ 心理恐怖视觉小说，藏起来的比展示出来的更多。目前已发布的内容覆盖 {RELEASED_DAYS.join(" 和 ")}；Day 3 已列入计划。游戏采用选项驱动的场景，社区报告称存在某些“感知到重复游玩”的行为——但具体技术机制尚未经独立核实。
          </p>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            当前版本因心理恐怖与令人不安的叙事等成人主题评级 18+。路线结构仍在整理中；除非相关攻略页已确认，否则具体的路线完成度说法请视为社区报告。
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Free（免费）</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">价格</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">{PLAYTIME_VALUE}</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Demo 时长（社区报告）</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Browser（浏览器）</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">平台</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">18+</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">评级</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            如何游玩
          </h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                1. 选择你的路线
              </h3>
              <p className="text-on-surface-variant text-sm">
                从 Pierrot 的路线开始——它对新手最友好，并介绍了核心机制，包括对话选项系统和 comfort/confess（安慰/坦白）动态。Demo 还包含 Harlequin 路线的部分内容。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                2. 做出对话选择
              </h3>
              <p className="text-on-surface-variant text-sm">
                游戏中的对话选项会影响角色关系和路线结局。部分选项只在多次通关后才会出现。游戏似乎会记录游玩历史，但具体技术细节尚未经独立核实。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                3. 发现隐藏内容
              </h3>
              <p className="text-on-surface-variant text-sm">
                The Freak Circus 鼓励反复游玩。社区报告称角色可能会提及你之前的选择。Demo 包含 Day 1 和 Day 2 的内容，共 {ENDINGS_CONFIRMED} 个已确认结局。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            操作方式
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                键盘
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>推进文本</span>
                  <span className="font-[JetBrains_Mono] text-primary">Space / Enter</span>
                </div>
                <div className="flex justify-between">
                  <span>做出选择</span>
                  <span className="font-[JetBrains_Mono] text-primary">1 / 2 / 3 / 4</span>
                </div>
                <div className="flex justify-between">
                  <span>自动模式</span>
                  <span className="font-[JetBrains_Mono] text-primary">A</span>
                </div>
                <div className="flex justify-between">
                  <span>跳过模式</span>
                  <span className="font-[JetBrains_Mono] text-primary">Ctrl</span>
                </div>
                <div className="flex justify-between">
                  <span>保存 / 读取</span>
                  <span className="font-[JetBrains_Mono] text-primary">S / L</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                鼠标 / 触屏
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>推进文本</span>
                  <span className="font-[JetBrains_Mono] text-primary">Click / Tap（点击 / 轻点）</span>
                </div>
                <div className="flex justify-between">
                  <span>做出选择</span>
                  <span className="font-[JetBrains_Mono] text-primary">Click option（点击选项）</span>
                </div>
                <div className="flex justify-between">
                  <span>打开菜单</span>
                  <span className="font-[JetBrains_Mono] text-primary">Right-click（右键）</span>
                </div>
                <div className="flex justify-between">
                  <span>滚动回看</span>
                  <span className="font-[JetBrains_Mono] text-primary">Scroll wheel（滚轮）</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Demo 时长
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            社区玩家报告 {RELEASED_DAYS.join(" 和 ")}合计约 {PLAYTIME_VALUE}。当前版本共有 {ENDINGS_CONFIRMED} 个已确认结局（&quot;Missing&quot;）。开发者列出了 {ENDINGS_PLANNED} 个计划结局，但尚未实装。
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">DEMO 内容</div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• Day 1 和 Day 2 内容</li>
              <li>• Pierrot 和 Harlequin 路线</li>
              <li>• {ENDINGS_CONFIRMED} 个已确认结局（&quot;Missing&quot;）</li>
              <li>• Columbina 传说（背景故事，不可游玩）</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            在线游玩或下载
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            选择你想体验 Demo 的方式。浏览器版本即开即玩；可下载版本支持在 PC、Mac、Linux 和 Android 上离线游玩。两者都只能通过官方 itch.io 渠道获取——不存在第三方镜像，任何提供“完整版”或第三方 APK 的网站都可能夹带旧版本、修改版或恶意软件。
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                在浏览器中游玩
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                无需下载。进度会自动保存在浏览器中。
              </p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline"
              >
                Play Online →（在线游玩）
              </a>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                下载
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                从官方 itch.io 页面获取 Windows、macOS 或 Linux 版本。
              </p>
              <Link href="/zh/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Download Guide →（下载指南）
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Android
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                在 Android 上安装官方 APK，含分步安装教程和已知问题。
              </p>
              <Link href="/zh/android-installation" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Install on Android →（安装到 Android）
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            相关指南
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            玩过 Demo 之后，浏览这些指南来发现隐藏内容，并为完整版体验做好准备。
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                结局
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                所有已确认结局及解锁条件。Demo 中包含完整版才会完全解锁的结局预告。
              </p>
              <Link href="/zh/endings" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Browse Endings →（浏览结局）
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                角色
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                认识 5 位主要角色：Pierrot、Harlequin、The Doctor、Jester 和 Ticket Taker。Columbina 是背景故事中已故的角色。
              </p>
              <Link href="/zh/characters" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Explore Characters →（探索角色）
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                攻略
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                每个角色的分步路线攻略：完美对齐指南、隐藏触发位置和选项映射。
              </p>
              <Link href="/zh/walkthroughs" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                View Walkthroughs →（查看攻略）
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            准备好进入马戏团了吗？
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Demo 免费，直接在浏览器中运行。无需账号。进度自动保存。只从官方 itch.io 渠道游玩。
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Play Official Demo →（游玩官方 Demo）
          </a>
        </div>
      </section>

      <section className="bg-surface py-10 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 bg-surface-container p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 {LAST_VERIFIED_LABEL}。
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/zh/" className="text-primary hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link href="/play-online" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <QuickPeek theme="surface" />

      <ContinueExploring lang="zh" />
      <Footer />
    </main>
  );
}
