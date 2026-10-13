import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot 角色分析 — 社区讨论 | The Freak Circus（怪诞马戏团）中文",
  description:
    "社区对 The Freak Circus（怪诞马戏团）中 Pierrot 角色的分析。探讨他的病娇属性、与 Harlequin 的对立关系，以及 Columbina 传说。",
  keywords: [
    "Pierrot 理论",
    "Pierrot 角色分析",
    "The Freak Circus Pierrot",
    "怪诞马戏团 Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/zh/theories/pierrot-remembers-routes",
  },
  openGraph: {
    title: "Pierrot 角色分析 — 社区讨论 | The Freak Circus（怪诞马戏团）中文",
    description:
      "社区对 The Freak Circus（怪诞马戏团）中 Pierrot 角色的分析。探讨他的病娇属性、与 Harlequin 的对立关系，以及 Columbina 传说。",
    type: "article",
    url: "https://freak-circus.com/zh/theories/pierrot-remembers-routes",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot 角色分析 — 社区讨论 | The Freak Circus（怪诞马戏团）中文",
    description:
      "社区对 The Freak Circus（怪诞马戏团）中 Pierrot 角色的分析。探讨他的病娇属性、与 Harlequin 的对立关系，以及 Columbina 传说。",
  },
};

export default function ZhPierrotAnalysisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            COMMUNITY_ANALYSIS // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot — 社区分析
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            社区对 The Freak Circus（怪诞马戏团）中 Pierrot 角色的讨论与分析。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Pierrot 是谁？
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot 是 The Freak Circus（怪诞马戏团）的两位主要角色之一，于 Day 1
                中以沉默、忧郁的形象登场。他被描述为 &quot;yandere&quot;（病娇）型角色——对玩家角色表现出
                执着与占有欲。他的对手是 Harlequin，二人之间的冲突在 Day 2 中由
                Columbina 传说作出解释。
              </p>
              <p className="text-on-surface-variant text-sm">
                以上为来自官方来源与 YouTube 通关视频的已确认事实。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                已确认的角色特征
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>病娇（yandere）性格——执着、占有欲强、起初表现温和</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>与 Harlequin 的对立由 Columbina 传说驱动</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>于 Day 1 登场，剧情在 Day 2 帐篷路线中进一步深化</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>两条主要角色路线之一（与 Harlequin 并列）</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                社区理论（未证实）
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  以下为社区推测，均未经核实：
                </p>
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• 部分玩家报告，多次通关后 Pierrot 的对话会发生变化，暗示存在&quot;重玩感知&quot;机制——但尚无隐藏的计数器或记忆机制被独立验证</li>
                  <li>• 社区成员推测存在&quot;循环&quot;机制，即游戏会跨存档追踪玩家行为——此说法仍未被证实</li>
                  <li>• 关于具体存档偏移量（例如 &quot;0x4A20&quot;）和特定版本行为的断言，均属未经证实的社区报告</li>
                  <li>• Pierrot 是否存在&quot;真&quot;结局或隐藏路线，目前不得而知</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                信息来源
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• YouTube 通关视频——Day 1 与 Day 2 内容</p>
                <p>• 最近核实时间：2026 年 8 月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/zh/theories" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 返回理论中心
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
              <Link href="/zh/theories" className="text-circus-red hover:opacity-80">
                ← 中文理论中心
              </Link>
              <Link href="/theories/pierrot-remembers-routes" className="text-faint-paper hover:text-paper">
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
