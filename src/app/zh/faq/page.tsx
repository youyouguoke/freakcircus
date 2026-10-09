import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ITCH_IO_URL, PLAYTIME_VALUE } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "怪胎马戏团（The Freak Circus）常见问题 FAQ — 中文答疑",
  description:
    "怪胎马戏团（The Freak Circus）中文 FAQ：这是游戏不是电影、在哪免费下载、支持哪些平台、流程多长、结局、存档、有没有中文、Day 3 什么时候出。",
  keywords: [
    "The Freak Circus 问题",
    "The Freak Circus FAQ",
    "The Freak Circus 免费",
    "The Freak Circus 电影还是游戏",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/faq" },
};

const faqs = [
  {
    q: "The Freak Circus 是电影吗？",
    a: "不是。它是一款游戏：由 Neko Bueno 开发的 18+ 心理恐怖视觉小说。如果你在找“那部电影”，你要找的其实就是 itch.io 上的官方游戏。",
  },
  {
    q: "游戏免费吗？",
    a: "免费。在 itch.io 官方页面可以免费下载，也可以自愿支持开发者。任何收费或强制注册的网站都是多余的——而且可疑。",
  },
  {
    q: "支持哪些平台？",
    a: "Windows、macOS、Linux 和 Android（官方 APK），全部通过 itch.io。itch.io 页面还提供浏览器直接游玩的版本。安装指南：/zh/download/。",
  },
  {
    q: "流程有多长？",
    a: `◐ 根据社区报告，Day 1 + Day 2 合计约 ${PLAYTIME_VALUE}。这是估算值，不是官方数据。`,
  },
  {
    q: "有多少个结局？",
    a: `当前版本实装了 ${ENDINGS_CONFIRMED} 个结局（“Missing”：Day 1 开场选择“Do nothing”即可触发的坏结局）。开发者已公布另外 ${ENDINGS_PLANNED} 个结局，但都还没实装。`,
  },
  {
    q: "存档机制是怎样的？",
    a: "◐ 社区报告：浏览器版使用本地存储；PC 版存档在游戏目录下（Ren'Py 引擎）。具体细节（存档槽数量、跨版本兼容性）未确认。详细指南：/guides/save-resume/（英文）。",
  },
  {
    q: "游戏有中文吗？",
    a: "✓ 有：中文（简体）是游戏官方语言之一（另有英语和巴西葡萄牙语）——可以直接用中文游玩。此外还有玩家自发翻译的西班牙语、俄语和印尼语版本。",
  },
  {
    q: "Day 3 什么时候出？",
    a: "没有官方日期。2026-08-28 AMA：开发者希望“今年之内”发布更新，属于期望而非承诺。2026-09-18 周报：一条路线已基本可玩。完整状态页：/day-3-release-date（英文）。",
  },
  {
    q: "从别的网站下载 APK 安全吗？",
    a: `不安全。唯一官方来源是 ${ITCH_IO_URL}。APK 镜像站可能提供旧版或修改版。如果你已经从别处下载过，请对照官方页面的文件名。`,
  },
];

export default function ZhFaq() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            常见问题 · 复核于 2026-09-30
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">FAQ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            直接给答案，全部带证据标签：<span className="text-circus-red">✓ 已确认</span>、{" "}
            <span className="text-circus-red">◐ 社区报告</span>。
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-4 mb-12">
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

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">{ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。</p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link href="/faq" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
