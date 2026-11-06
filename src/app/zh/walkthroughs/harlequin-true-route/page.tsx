import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ENDINGS_STATUS_SENTENCE,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
  currentBuildSummary,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Harlequin 路线指南 — 社区攻略 | The Freak Circus（怪诞马戏团）中文",
  description:
    "The Freak Circus（怪诞马戏团）Harlequin 路线的社区攻略。当前版本不存在&quot;真路线&quot;；Harlequin 的结局为规划中，唯一已确认的结局是 Day 1 坏结局 &quot;Missing&quot;（开场对峙选择「什么都不做」触发）。",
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
      "The Freak Circus（怪诞马戏团）Harlequin 路线的社区攻略。当前版本不存在&quot;真路线&quot;；Harlequin 的结局为规划中，唯一已确认的结局是 &quot;Missing&quot;。",
    type: "website",
    url: "https://freak-circus.com/zh/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harlequin 路线指南 — 社区攻略 | The Freak Circus（怪诞马戏团）中文",
    description: "Harlequin 路线的社区攻略。当前版本没有真路线；唯一已确认的结局是 &quot;Missing&quot;。",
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
          <p className="text-on-surface-variant text-lg mb-4">
            {HARLEQUIN_ARCHETYPE}（魅惑的对手）——
            Pierrot 的舞台对手，于 Day 1 登场。已确认的 &quot;Missing&quot; 坏结局出自这条路线。
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            {currentBuildSummary()} {ENDINGS_STATUS_SENTENCE} 在 {CURRENT_VERSION} 中<strong>不存在&quot;真路线&quot;或真结局</strong>：
            Harlequin 自己的结局被开发者列为规划中（{ENDINGS_PLANNED} 个规划中结局之一：
            {" "}{PLANNED_ENDINGS_LIST.join("、")}），且都未在当前版本中实装。
            唯一存在的结局是 &quot;Missing&quot;——Day 1 的坏结局。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">概览</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin 在 Day 1 中以 Pierrot 的对手身份登场。{HARLEQUIN_DESCRIPTION}
                {" "}Day 2 的 Columbina 传说为理解他与 Pierrot 冲突的背景提供了线索。
                注意：&quot;Missing&quot; 是 Day 1 的结局——结局登记表将其与 Harlequin 路线关联，
                但它在 Day 1 开场对峙时即触发，早于任何路线分支。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">已知信息（已核实）</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin 是两位主要角色之一，于 Day 1 登场（{HARLEQUIN_ARCHETYPE}）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot; 是 {ENDINGS_CONFIRMED} 个已确认结局——Day 1 坏结局，结局登记表将其与 Harlequin 路线关联</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot; 的触发方式：在 Day 1 开场对峙中选择「什么都不做」（Do nothing）（官方开发日志 + 两份独立攻略）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>官方 itch.io 页面列出了 {ENDINGS_PLANNED} 个规划中结局——包括 Harlequin 的结局——{CURRENT_VERSION} 中均未实装</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Day 2 的 Columbina 传说揭示了其与 Pierrot 冲突的背景故事</span>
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
                    当前版本中唯一实装的结局（{ENDINGS_CONFIRMED} / {ENDINGS_CONFIRMED + ENDINGS_PLANNED} 个规划总数）。
                  </p>
                  <p>
                    <strong>类型：</strong>坏结局，Day 1。
                  </p>
                  <p>
                    <strong>达成方式：</strong>在 Day 1 开场对峙中选择「什么都不做」（Do nothing）。
                    结局在马戏团结尾收束；Doctor、Jester 和 Ticket Taker 在其中出场——
                    由 Day 2 之前的官方开发日志 &quot;Almost there!&quot; 确认，并有两份独立玩家攻略佐证。
                  </p>
                  <p>
                    <strong>来源：</strong>官方 itch.io 页面（&quot;1 个坏结局&quot;）·
                    开发日志 &quot;Almost there!&quot;（2025 年 11 月）· 独立 Day 1 攻略。
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">社区报告（未经核实）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  以下细节来自社区成员报告（◐ 社区报告），未经官方来源或当前版本核对。请将其视为线索，而非事实：
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ 玩家报告称 Harlequin 的场景中存在挑衅（aggressive）与喜剧（comedic）两类对话选项</li>
                  <li>◐ 部分玩家描述了一种「喜剧 vs 挑衅」的选项系统——没有任何官方来源证实该机制</li>
                  <li>◐ 社区实况流程中描述了 Day 2 中以帐篷为背景、涉及 Harlequin 的场景</li>
                  <li>◐ Harlequin 的规划中结局在当前版本的游戏文件里是否已有触发数据：未知</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">提示</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 在 Day 1 开场对峙前存档——在那里「什么都不做」会进入 &quot;Missing&quot; 坏结局</li>
                  <li>• Day 1 和 Day 2 已发布；Day 3（以及所有规划中结局，包括 Harlequin 的）尚未推出——{CURRENT_VERSION} 中没有任何攻略能解锁它们</li>
                  <li>• 如果想在首周目避开 &quot;Missing&quot;，请在对峙中做出回应，而不是什么都不做</li>
                  <li>• 社区报告：在 Harlequin 的重要对话选项前存档，以防场景变体日后有影响——未经核实</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">信息来源</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• 官方 itch.io 页面（Garula）—— &quot;1 个坏结局&quot;、{ENDINGS_PLANNED} 个规划中结局</p>
                <p>• 开发日志 &quot;Almost there!&quot;（2025 年 11 月）—— &quot;Missing&quot; 早于 Day 2；Doctor / Jester / Ticket Taker 在其中出场</p>
                <p>• 两份独立玩家攻略 —— 佐证 &quot;什么都不做&quot; 触发方式</p>
                <p>• 最近核实时间：{LAST_VERIFIED_LABEL}</p>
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
