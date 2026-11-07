import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot 结局 — 已知信息 | 怪诞马戏团中文资料站",
  description:
    "怪诞马戏团（The Freak Circus）中与 Pierrot 相关的结局信息。目前只有“Missing”一个结局被官方确认；开发者还公布了 4 个规划中的结局，但均未实装，也没有任何细节。",
  keywords: [
    "Pierrot 结局",
    "怪诞马戏团 Pierrot 结局",
    "Pierrot 路线结局",
  ],
  alternates: {
    canonical: "https://freak-circus.com/zh/characters/pierrot-endings",
  },
  openGraph: {
    title: "Pierrot 结局 — 已知信息 | 怪诞马戏团中文资料站",
    description:
      "怪诞马戏团（The Freak Circus）中与 Pierrot 相关的结局信息。目前只有“Missing”一个结局被官方确认；开发者还公布了 4 个规划中的结局，但均未实装，也没有任何细节。",
    type: "website",
    url: "https://freak-circus.com/zh/characters/pierrot-endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot 结局 — 已知信息 | 怪诞马戏团中文资料站",
    description:
      "怪诞马戏团（The Freak Circus）中与 Pierrot 相关的结局信息。目前只有“Missing”一个结局被官方确认；另有 4 个规划中的结局尚未实装。",
  },
};

export default function ZhPierrotEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            角色结局 // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot 结局
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            怪诞马戏团（The Freak Circus）中目前已知的、与 Pierrot 相关的结局信息。
          </p>

          <div className="bg-red-950/30 border-circus-red/40 border rounded-lg px-4 py-3 mb-6">
            <p className="font-[JetBrains_Mono] text-xs font-bold text-paper mb-1">
              🔴 未经核实的内容
            </p>
            <p className="text-paper/70 text-xs leading-relaxed">
              本页包含的游戏数据未经官方来源或交叉数据库确认。下方的结局名称、路线细节和角色信息可能属于推测、社区报告或存在偏差。目前仅有“Missing”坏结局（Day 1）已被独立核实。
            </p>
            <p className="text-paper/50 text-[10px] mt-2 font-[JetBrains_Mono]">
              来源：VNDB · itch.io · YouTube · 最后核实：2026 年 8 月
            </p>
          </div>

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">已确认信息</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      当前版本共有 {ENDINGS_CONFIRMED} 个已确认结局（“Missing”）。开发者在 itch.io 上公布了 {ENDINGS_PLANNED} 个规划中的结局，但都尚未实装。
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>开发者公布的 4 个规划中结局包含「Pierrot’s ending」，但均未实装，也没有任何细节</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>规划中结局的触发条件、路线与内容完全未知——因为根本还不存在</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">✗</span>
                    <span>此前列出的结局名称（&quot;Open Ending B&quot;、&quot;Open Ending C&quot;）未经核实，已被移除</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">社区报告（未证实）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• 部分玩家报告称，Pierrot 路线中的不同对话选项会导致不同结果</li>
                  <li>• 社区成员描述了“安慰”与“告白”类型的选项分支，但具体细节未经核实</li>
                  <li>• 是否存在与特定条件绑定的“隐藏”结局，目前未知</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">信息来源</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• 最后核实：2026 年 8 月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/characters/pierrot" className="font-mono text-xs text-primary uppercase hover:underline">← Pierrot 角色页（EN）</Link>
            <Link href="/endings" className="font-mono text-xs text-secondary uppercase hover:underline">所有结局（EN）→</Link>
          </div>

          <div className="mt-12 border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/zh/" className="text-primary hover:underline">
                ← 返回中文首页
              </Link>
              <Link href="/characters/pierrot-endings" className="text-on-surface/40 hover:text-paper">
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
