import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_LEGEND, ZH_FOOTER_NOTE } from "@/i18n/zh";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED, ITCH_IO_URL, PLAYTIME_VALUE } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "怪胎马戏团（The Freak Circus）中文指南 — 下载、角色与攻略",
  description:
    "怪胎马戏团（The Freak Circus）中文指南：这是一款游戏而不是电影——游戏介绍、Windows / macOS / Linux / Android 官方下载、角色、结局与 Day 3 的真实开发状态。中文是游戏官方语言之一。粉丝制作，来源可溯。",
  keywords: [
    "The Freak Circus 中文",
    "The Freak Circus 下载",
    "怪胎马戏团 游戏",
    "The Freak Circus Day 3",
    "The Freak Circus 攻略",
    "恐怖视觉小说",
  ],
  openGraph: {
    title: "怪胎马戏团（The Freak Circus）中文指南 — 下载、角色与攻略",
    description:
      "The Freak Circus 中文指南：官方下载、角色、结局与 Day 3 状态。粉丝制作，来源可溯。",
    type: "website",
    url: "https://freak-circus.com/zh",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — 中文指南" }],
  },
  alternates: { canonical: "https://freak-circus.com/zh" },
};

const taskCards = [
  {
    title: "下载与安装",
    desc: "Windows、macOS、Linux 和 Android（官方 APK）。只从 itch.io 下载——没有第三方镜像。",
    href: "/zh/download/",
    cta: "前往下载",
  },
  {
    title: "攻略指南",
    desc: "Day 1 和 Day 2 完整攻略、结局解析与存档机制说明。",
    href: "/zh/guides/",
    cta: "查看指南",
  },
  {
    title: "角色介绍",
    desc: "Pierrot、Harlequin、The Doctor、Jester、Ticket Taker 和 Columbina——哪些是官方确认，哪些只是玩家推测。",
    href: "/zh/characters/",
    cta: "查看角色",
  },
  {
    title: "常见问题",
    desc: "是游戏还是电影？免费吗？有中文吗？时长多少？直接看答案。",
    href: "/zh/faq/",
    cta: "查看 FAQ",
  },
];

const faqs = [
  {
    q: "The Freak Circus 是电影吗？",
    a: "不是。它是一款游戏：由 Neko Bueno 开发的 18+ 心理恐怖视觉小说。如果你在找“那部电影”，你要找的其实就是 itch.io 上的官方游戏。",
  },
  {
    q: "在哪里下载？",
    a: `只在 itch.io 官方页面（${ITCH_IO_URL}）。任何提供 APK 或安装器的网站都是非官方镜像——可能塞了旧版本或修改版。`,
  },
  {
    q: "Day 3 什么时候出？",
    a: "没有官方日期。在 2026 年 8 月 28 日的 AMA 中，开发者表示希望“今年之内”发布这次更新，但这只是期望而非承诺。官方博客 2026 年 9 月 18 日的周报称：有一条路线已基本可玩。",
  },
];

export default function ZhLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            非官方指南 · 粉丝制作 · 官方来源：ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">中文指南</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus 是一款由 <strong className="text-paper">Neko Bueno</strong>{" "}
            开发的 18+ 心理恐怖视觉小说。它不是电影也不是剧集：是一款通过 itch.io 发行的游戏。当前版本为{" "}
            <strong className="text-paper">{CURRENT_VERSION}</strong>，包含 Day 1 和 Day 2。Day 3
            尚未发布。
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ DAY 1 + DAY 2", `◐ ≈${PLAYTIME_VALUE}（社区报告）`, "18+ · 免费"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/zh/download/" className="btn-archive btn-archive--filled">
              下载游戏
            </Link>
            <Link href="/zh/guides/" className="btn-archive btn-archive--ghost">
              查看攻略
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">你需要什么？</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">游戏现状</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">版本</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ 官方来源：itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">已开放天数</p>
              <p className="font-archive text-2xl">Day 1 和 Day 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ 已确认（Day 2 于 2025 年 12 月 3 日发布）</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">流程时长</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ 社区报告（Day 1 + Day 2）</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">结局</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} 个已实装 · {ENDINGS_PLANNED} 个规划中
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ “Missing”已在游戏中；其余 {ENDINGS_PLANNED} 个尚未实装
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">DAY 3</span>
              没有官方日期。2026-08-28 AMA：开发者希望“今年之内”发布更新（期望，不是承诺）。2026-09-18
              周报：一条路线已基本可玩。目前没有公开 build，也没有开放 beta。
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ 中文（简体）是游戏官方语言之一（另有英语和巴西葡萄牙语）——可以直接用中文游玩。此外还有玩家自发翻译的西班牙语、俄语和印尼语版本。
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">我们如何标注证据</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          本指南的每条信息都带标签。没有确认的事情我们会明说——不会当成事实呈现。
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {ZH_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">常见问题</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-16">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/" className="text-circus-red hover:opacity-80">
              英文版（完整）
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              官方 ITCH.IO
            </a>
            <Link href="/zh/contribute" className="text-faint-paper hover:text-paper">
              纠错
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="zh" />
      <Footer />
    </main>
  );
}
