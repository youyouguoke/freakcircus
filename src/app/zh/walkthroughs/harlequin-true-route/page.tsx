import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Harlequin 路线指南 — 社区攻略 | The Freak Circus（怪诞马戏团）中文",
  description:
    "The Freak Circus（怪诞马戏团）Harlequin 路线的社区攻略。涵盖 Day 1 的初登场、已确认的 &quot;Missing&quot; 坏结局，以及社区对 Harlequin 故事线已发现的内容。",
  keywords: [
    "Harlequin 路线",
    "Harlequin 攻略",
    "The Freak Circus Harlequin",
    "怪诞马戏团 Harlequin",
    "Missing 结局",
  ],
  alternates: {
    canonical: "https://freak-circus.com/zh/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "Harlequin 路线指南 — 社区攻略 | The Freak Circus（怪诞马戏团）中文",
    description:
      "The Freak Circus（怪诞马戏团）Harlequin 路线的社区攻略。涵盖 Day 1 的初登场、已确认的 &quot;Missing&quot; 坏结局，以及社区对 Harlequin 故事线已发现的内容。",
    type: "website",
    url: "https://freak-circus.com/zh/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harlequin 路线指南 — 社区攻略 | The Freak Circus（怪诞马戏团）中文",
    description:
      "The Freak Circus（怪诞马戏团）Harlequin 路线的社区攻略。涵盖 Day 1 的初登场、&quot;Missing&quot; 坏结局与社区发现。",
  },
};

export default function ZhHarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // HARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Harlequin 路线指南
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            The Freak Circus（怪诞马戏团）中魅力十足的对手——两位主要角色路线之一。
            已确认的 &quot;Missing&quot; 坏结局就出自这条路线。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">概览</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin 在 Day 1 中以 Pierrot 的魅力对手身份登场。他作为一股竞争力量进入故事，
                构成了欲望、操控与心理张力交织的三角关系。他的路线是两条主要故事线之一（另一条是
                Pierrot）。已确认的坏结局 &quot;Missing&quot; 与 Harlequin 的路线相关联。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">已知信息（已核实）</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin 是 Day 1 中登场的两位主要角色之一</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>他被描述为富有魅力、善于操控且执着</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot; 坏结局已确认与他的路线相关联</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>YouTube 上的 &quot;Bad End&quot; 场景视频证实该结局确实存在</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>他与 Pierrot 的对立是剧情的核心元素，由 Columbina 传说推动</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">&quot;Missing&quot; — 已确认的坏结局</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">结局：&quot;Missing&quot;</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>状态：</strong> <span className="text-green-500">已确认</span>——
                    这是任何官方或 wiki 来源中唯一被点名确认的结局。
                  </p>
                  <p>
                    <strong>达成方式：</strong> 社区报告称，这是大多数玩家首次游玩
                    Harlequin 路线时遇到的常规结局。具体的选项触发条件尚未得到独立核实。
                  </p>
                  <p>
                    <strong>来源：</strong> YouTube 通关视频确认 &quot;Missing&quot; 是唯一有名字的结局。
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">社区报告（未经核实）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  以下细节来自社区成员的报告，尚未得到独立核实：
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• 玩家报告称 Harlequin 的场景中存在挑衅（aggressive）与喜剧（comedic）两类对话选项</li>
                  <li>• 据报道 Day 2 包含以帐篷为背景、涉及 Harlequin 的场景</li>
                  <li>• 部分玩家描述了一种「喜剧 vs 挑衅」的选项系统</li>
                  <li>• 除 &quot;Missing&quot; 之外，与 Harlequin 相关的结局确切数量未知</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">提示</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 在重要对话选项前存档——挑衅（aggressive）与喜剧（comedic）选项可能导致不同结果</li>
                  <li>• &quot;Missing&quot; 结局似乎是默认结局——尝试不同的选项组合以寻找其他分支</li>
                  <li>• 先完成 Day 1，才能解锁 Day 2 的帐篷内容</li>
                  <li>• 了解 Day 2 中的 Columbina 传说有助于理解 Harlequin 的动机</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">信息来源</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube 通关视频——&quot;Bad End&quot; 场景确认</p>
                <p>• 最近核实时间：2026 年 8 月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 返回攻略中心
            </Link>
            <Link href="/zh/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              Harlequin 角色页 →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {ZH_FOOTER_NOTE} 复核于 2026 年 10 月 8 日。
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/zh/walkthroughs" className="text-circus-red hover:opacity-80">
                ← 中文攻略中心
              </Link>
              <Link href="/walkthroughs/harlequin-true-route" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="zh" />
      <Footer />
    </main>
  );
}
