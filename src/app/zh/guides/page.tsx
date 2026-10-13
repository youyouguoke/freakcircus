import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "怪胎马戏团（The Freak Circus）攻略 — 流程、结局与存档",
  description:
    "怪胎马戏团（The Freak Circus）中文攻略：Day 1 和 Day 2 完整流程、如何达成“Missing”结局、存档机制、角色指南。全部带证据等级标注。",
  keywords: [
    "The Freak Circus 攻略",
    "The Freak Circus walkthrough",
    "The Freak Circus 结局",
    "The Freak Circus Missing 结局",
    "The Freak Circus 存档",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/guides" },
};

const intents = [
  {
    title: "我想下载",
    desc: "Windows、macOS、Linux 和 Android 官方下载，附安全提示。",
    href: "/zh/download/",
    cta: "去下载",
    lang: null,
  },
  {
    title: "我正在玩",
    desc: "Day 1 和 Day 2 完整流程攻略，逐个选项。",
    href: "/zh/walkthroughs",
    cta: "打开 walkthrough",
    lang: "en",
  },
  {
    title: "我想达成结局",
    desc: "如何达成已确认的“Missing”结局，以及哪些结局仍在规划中。",
    href: "/zh/guides/endings",
    cta: "结局指南",
    lang: "en",
  },
  {
    title: "我想了解角色",
    desc: "Pierrot、Harlequin、The Doctor、Jester 和 Ticket Taker：确认信息与玩家推测分开呈现。",
    href: "/zh/characters/",
    cta: "查看角色",
    lang: null,
  },
];

export default function ZhGuides() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            攻略 · 粉丝制作 · 来源可溯
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">游戏攻略</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            你需要什么？每篇攻略都把已核实信息和社区报告分开。标有{" "}
            <span className="text-circus-red">EN</span> 的指南为英文（详细流程攻略暂未有翻译）。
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
          <p className="font-label text-circus-red text-xs tracking-widest mb-3">“MISSING”结局 — 速览</p>
          <p className="text-faint-paper text-sm leading-relaxed">
            这是当前版本中唯一已实装的结局。发生在{" "}
            <strong className="text-paper">Day 1</strong>：在开场对峙中选择{" "}
            <strong className="text-paper">“Do nothing”（什么都不做）</strong>。这是一个坏结局。另外 4 个结局（
            Pierrot、Harlequin、主角线和一个组合结局）开发者已公布，但{" "}
            <strong className="text-paper">尚未在游戏中实装</strong>。{" "}
            <Link href="/zh/guides/endings" className="text-circus-red hover:opacity-80">
              完整结局指南（EN）→
            </Link>
          </p>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link href="/zh/guides" className="text-faint-paper hover:text-paper">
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
