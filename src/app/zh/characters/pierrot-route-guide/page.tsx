import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot 路线指南 — 社区攻略 | The Freak Circus（怪诞马戏团）中文",
  description:
    "The Freak Circus（怪诞马戏团）Pierrot 路线的社区攻略。涵盖 Day 1 的初登场、Day 2 的剧情展开，以及社区对 Pierrot 故事线已发现的内容。",
  keywords: [
    "Pierrot 路线",
    "Pierrot 攻略",
    "The Freak Circus Pierrot",
    "怪诞马戏团 Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/zh/characters/pierrot-route-guide",
  },
};

export default function ZhPierrotRouteGuidePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot 路线指南
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            The Freak Circus（怪诞马戏团）Pierrot 路线的社区攻略。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                概览
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot 是 The Freak Circus 两位主要角色之一，在 Day 1
                中以沉默、忧郁的形象登场。他的路线是两条主要故事线之一（另一条是
                Harlequin）。Day 2 通过帐篷路线和 Columbina
                传说进一步深化了他的角色塑造。
              </p>
              <p className="text-on-surface-variant text-sm">
                游戏设有多个结局——目前已确认 1 个坏结局（&quot;Missing&quot;）。开发者已规划
                4 个追加结局（Pierrot&apos;s、Harlequin&apos;s、Protagonist&apos;s、All
                together），但都尚未实装。社区普遍认为
                Pierrot 的路线至少与其中一个未开放结局相关，但具体触发条件尚未得到独立核实。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                已确认的事实
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot 在 Day 1 中与 Harlequin 一同登场</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>他被描述为 &quot;yandere&quot;（病娇）型角色——执着且占有欲强</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Day 2 揭示了 Columbina 传说，解释了他与 Harlequin 的 rivalry（对立关系）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Day 2 包含与 Pierrot 相关的帐篷剧情场景</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>他的路线关联多个结局（具体名称尚未确认）</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                社区提示（未经核实）
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 在重要对话选项前存档——某些选项可能把你锁定进特定路线</li>
                  <li>• 社区成员提到 Day 1 中存在 &quot;comfort&quot;（安慰）与 &quot;confess&quot;（坦白）类型的选项分支</li>
                  <li>• Day 2 的帐篷内容似乎是 Pierrot 故事发展的关键</li>
                  <li>• 可能需要多周目才能看全所有与 Pierrot 相关的内容</li>
                  <li>• Columbina 传说为理解 Pierrot 提供了重要背景</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                信息来源
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube 通关视频（Tiffany L.、MrClockWorks）——Day 1 与 Day 2 内容确认</p>
                <p>• 最近核实时间：2026 年 8 月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 攻略中心
            </Link>
            <Link href="/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Pierrot 角色页 →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/zh/" className="text-circus-red hover:opacity-80">
                ← 返回中文首页
              </Link>
              <Link href="/characters/pierrot-route-guide" className="text-faint-paper hover:text-paper">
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
