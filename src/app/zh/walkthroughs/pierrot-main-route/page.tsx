import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  LAST_VERIFIED_LABEL,
  MAIN_CHARACTERS,
  PIERROT_ARCHETYPE,
  PIERROT_DESCRIPTION,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot 路线指南 — 社区攻略 | The Freak Circus（怪诞马戏团）中文",
  description: `The Freak Circus（怪诞马戏团）Pierrot 路线的社区攻略（${CURRENT_VERSION}）。开发者将 Pierrot 的结局列为规划中、尚未实装——当前版本只有 ${ENDINGS_CONFIRMED} 个已确认结局（&quot;Missing&quot;）。`,
  keywords: [
    "Pierrot 路线指南",
    "Pierrot 攻略",
    "The Freak Circus Pierrot",
    "怪诞马戏团 Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/zh/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Pierrot 路线指南 — 社区攻略 | The Freak Circus（怪诞马戏团）中文",
    description: `The Freak Circus（怪诞马戏团）Pierrot 路线的社区攻略。Pierrot 的结局为规划中，尚未在 ${CURRENT_VERSION} 中实装；唯一已确认的结局是 &quot;Missing&quot;。`,
    type: "website",
    url: "https://freak-circus.com/zh/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot 路线指南 — 社区攻略 | The Freak Circus（怪诞马戏团）中文",
    description: "Pierrot 路线的社区攻略。Pierrot 的结局为规划中、尚未实装——唯一已确认的结局是 'Missing'。",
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
          <p className="text-on-surface-variant text-lg mb-4">
            忧郁的小丑——The Freak Circus（怪诞马戏团）{CHARACTERS_COUNT} 位主要角色之一。
          </p>

          {/* 当前版本状态 —— 依据 ENDING_REGISTRY */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">当前版本（{CURRENT_VERSION}）：</strong>
              游戏中仅有 {ENDINGS_CONFIRMED} 个结局——&quot;{missingEnding?.name}&quot;（Day 1，坏结局）。
              Pierrot 自己的结局被开发者列为<strong>规划中、尚未实装</strong>。详见
              <Link href="/endings" className="text-primary hover:underline">
                结局页面
              </Link>
              或
              <Link href="/zh/day-3-release-date" className="text-primary hover:underline">
                后续更新追踪
              </Link>
              。
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">概览</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot 是 The Freak Circus（怪诞马戏团）{CHARACTERS_COUNT} 位主要角色之一（
                {MAIN_CHARACTERS.join("、")}）。他的原型是 &quot;{PIERROT_ARCHETYPE}&quot;——
                {PIERROT_DESCRIPTION}
                开发者在官方 itch.io 页面将 &quot;{pierrotEnding?.name}&quot; 列为 {ENDINGS_PLANNED} 个规划中结局之一，
                因此社区攻略把 Pierrot 视为两条主要角色路线之一（另一条是 Harlequin）。
                注意：按天推进 + 角色分支的路线结构是官方设定，但具体的分支布局开发者并未正式详述。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">已知信息（已确认）</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Pierrot 是游戏中的 {CHARACTERS_COUNT} 位主要角色之一（来源：官方网站 / itch.io）
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    他的官方原型是 &quot;{PIERROT_ARCHETYPE}&quot;——「安静、观察力强，且占有欲极强」（来源：thefreakcircus.my）
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    开发者已在官方 itch.io 页面将 &quot;{pierrotEnding?.name}&quot; 列为规划中（PLANNED）——当前版本尚未实装
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    {CURRENT_VERSION} 中唯一已确认的结局是 &quot;{missingEnding?.name}&quot;
                    （{missingEnding?.day}，坏结局）——结局登记表将其归于 Harlequin 路线，而非 Pierrot 路线
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    他在 Day 1 剧情中与 Harlequin 一同登场（来源：官方开发日志 &quot;Almost there!&quot;，2025 年 11 月）
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">规划中结局（尚未实装）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  官方 itch.io 页面在 &quot;What is planned?&quot;（后续规划）栏目下列出了 {ENDINGS_PLANNED} 个规划中结局。
                  这些都未包含在当前 {CURRENT_VERSION} 版本中——开发者注明剧本仍在创作中。
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} —— 规划中（PLANNED）</li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">社区报告（未经核实）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  以下内容来自社区成员报告，未经独立核实。具体对话选项、场景名称和机制可能不准确。
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• 社区成员描述了 Day 2 中涉及 Columbina 传说的场景，为 Pierrot 与 Harlequin 的关系提供背景——未经官方确认</li>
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
                  <li>• 保留好你的存档——开发者已将 Pierrot 的结局列为规划中，未来版本的分支可能会不同</li>
                  <li>• 当前版本仅包含 Day 1 和 Day 2 内容；再往后的一切都是规划，而非可玩内容</li>
                  <li>• 如果你想达成唯一已确认的结局（&quot;Missing&quot;，Day 1），触发方式（社区报告）请见结局页面</li>
                  <li>• 对待逐选项的详细攻略请保持谨慎——按天推进的结构之外的路线机制均属社区报告</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">信息来源</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• 官方 itch.io 页面（Garula）—— v0.2 版本状态、1 个已确认结局、{ENDINGS_PLANNED} 个规划中结局</p>
                <p>• 官方开发日志 &quot;Almost there!&quot;（2025 年 11 月）—— Pierrot 与 Harlequin 在 Day 1 剧情中登场</p>
                <p>• 社区玩家报告——未经核实的路线细节（对话选项、帐篷场景）</p>
                <p>• 最近核实时间：{LAST_VERIFIED_LABEL}</p>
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
