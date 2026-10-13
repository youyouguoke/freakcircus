import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot 路线指南 — 社区攻略 | The Freak Circus（怪胎马戏团）中文",
  description:
    "The Freak Circus（怪胎马戏团）Pierrot 路线的社区攻略。涵盖 Day 1 的初登场、Day 2 的剧情展开，以及社区对 Pierrot 故事线已发现的内容。",
  keywords: [
    "Pierrot 路线指南",
    "Pierrot 攻略",
    "The Freak Circus Pierrot",
    "怪胎马戏团 Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/zh/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Pierrot 路线指南 — 社区攻略 | The Freak Circus（怪胎马戏团）中文",
    description:
      "The Freak Circus（怪胎马戏团）Pierrot 路线的社区攻略。涵盖 Day 1 的初登场、Day 2 的剧情展开，以及社区对 Pierrot 故事线已发现的内容。",
    type: "website",
    url: "https://freak-circus.com/zh/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot 路线指南 — 社区攻略 | The Freak Circus（怪胎马戏团）中文",
    description:
      "The Freak Circus（怪胎马戏团）Pierrot 路线的社区攻略。涵盖 Day 1 的初登场、Day 2 的剧情展开及社区发现。",
  },
};

export default function ZhPierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot 路线
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            忧郁的小丑——The Freak Circus（怪胎马戏团）两条主要角色路线之一。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">概览</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot 在 Day 1 中以沉默、忧郁的形象登场。他的路线是游戏中两条主要故事线之一（另一条是
                Harlequin）。Day 2 通过帐篷路线和 Columbina
                传说进一步深化了他的角色塑造，揭示了 Pierrot 与 Harlequin
                之间 rivalry（对立关系）的来龙去脉。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">已知信息（已确认）</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot 是 Day 1 中登场的两位主要角色之一</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>他被描述为 &quot;yandere&quot;（病娇）型角色——执着且占有欲强</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Day 2 揭示了 Columbina 传说，解释了 Pierrot 与 Harlequin 之间的对立</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>他的路线关联多个结局（具体名称尚未确认）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>他在 Day 1 的剧情中与 Harlequin 一同登场</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">社区报告（未经核实）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  以下内容来自社区成员报告，未经独立核实。具体对话选项、场景名称和机制可能不准确。
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• 社区成员提到存在影响关系走向的对话选项</li>
                  <li>• 有玩家在 Day 1 报告了 &quot;comfort&quot;（安慰）与 &quot;confess&quot;（坦白）类型的选项</li>
                  <li>• 据传 Day 2 包含与 Pierrot 相关的帐篷场景</li>
                  <li>• 具体的决策点数量和分支路径数量未知</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">提示</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 在重要对话选项前存档——某些选项可能把你锁定在其他路线之外</li>
                  <li>• 先完成 Day 1 才能解锁 Day 2 的帐篷内容</li>
                  <li>• 留意 Day 2 的 Columbina 传说——它为理解 Pierrot 的行为提供了背景</li>
                  <li>• 可能需要多周目才能看全所有与 Pierrot 相关的内容</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">信息来源</h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• YouTube 通关视频（Tiffany L.、MrClockWorks）——Day 1 与 Day 2 内容确认</p>
                <p>• 最近核实时间：2026 年 8 月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/zh/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 攻略中心
            </Link>
            <Link href="/zh/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Pierrot 角色页 →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/zh/walkthroughs" className="text-circus-red hover:opacity-80">
                ← 中文攻略中心
              </Link>
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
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
