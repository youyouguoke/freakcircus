import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { ENDINGS_BAD, ENDINGS_PLANNED, ENDINGS_STATUS_SENTENCE, ENDINGS_TOTAL, LAST_VERIFIED_LABEL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "全结局指南 — The Freak Circus（怪诞马戏团）结局信息 (2026) | 中文",
  description: `关于 The Freak Circus（怪诞马戏团）结局的已知信息。目前共 ${ENDINGS_TOTAL} 个结局：${ENDINGS_BAD} 个已确认坏结局（"Missing"），以及 ${ENDINGS_PLANNED} 个规划中结局。只有 "Missing" 一个结局被确认了名称。`,
  keywords: [
    "The Freak Circus 全结局",
    "The Freak Circus 结局指南",
    "The Freak Circus Missing 结局",
    "The Freak Circus 结局攻略",
    "怪诞马戏团 结局",
  ],
  openGraph: {
    title: "全结局指南 — The Freak Circus（怪诞马戏团）结局信息",
    description: "关于 The Freak Circus 结局的已知信息。只有 'Missing' 被确认了名称。",
    type: "article",
    url: "https://freak-circus.com/zh/walkthroughs/all-endings-guide",
  },
  alternates: {
    canonical: "https://freak-circus.com/zh/walkthroughs/all-endings-guide",
  },
};

export default function ZhAllEndingsGuidePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero-endings.webp" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-4 block">
            结局指南
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            全结局指南
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-6 leading-relaxed">
            {ENDINGS_STATUS_SENTENCE} 规划中结局没有任何解锁步骤。
          </p>
        </div>
      </section>

      {/* Unverified Banner */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="high" />
      </div>

      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Summary */}
          <section>
            <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
              结局总览
            </h2>
            <div className="glass-card p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-display text-3xl text-primary">{ENDINGS_TOTAL}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">当前版本中的结局</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-green-500">{ENDINGS_BAD}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">坏结局（已命名）</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-yellow-500">{ENDINGS_PLANNED}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">规划中结局（未实装）</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-on-surface/30">—</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">真结局 / 隐藏结局</div>
                </div>
              </div>
              <p className="text-on-surface/50 text-xs mt-4 text-center">
                来源：开发者官方声明——当前 {ENDINGS_BAD} 个坏结局，另有 {ENDINGS_PLANNED} 个规划中结局
              </p>
            </div>
          </section>

          {/* Confirmed Ending */}
          <section>
            <h2 className="font-display text-2xl text-green-500 uppercase tracking-widest mb-4">
              ✓ 已确认的结局
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <h3 className="font-display text-xl text-on-surface mb-2">&quot;Missing&quot; — 坏结局</h3>
              <div className="space-y-3 text-on-surface/70 text-sm">
                <p>
                  YouTube 上有多个 &quot;Bad End&quot;（坏结局）场景视频。
                </p>
                <p>
                  <strong>达成方式：</strong>据结局登记表，&quot;Missing&quot; 是 Day 1 的坏结局，
                  触发方式为在 Day 1 开场对峙中选择「什么都不做」（do nothing）。
                </p>
                <p>
                  <strong>相关路线：</strong>Harlequin 路线——这是大多数玩家首次游玩时会遇到的结局。
                </p>
                <p>
                  <strong>剧情内容：</strong>我们团队尚未独立验证该结局叙事内容的具体细节。
                  社区报告将其描述为 Harlequin 故事线的一个黑暗收尾。
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href="/endings" className="font-mono text-xs text-primary uppercase hover:underline">
                  查看结局页面 →
                </Link>
              </div>
            </div>
          </section>

          {/* Planned Endings */}
          <section>
            <h2 className="font-display text-2xl text-yellow-500 uppercase tracking-widest mb-4">
              规划中结局（尚未实装）
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500">
              <p className="text-on-surface/70 text-sm mb-4">
                开发者在 itch.io 上列出了 <strong>{ENDINGS_PLANNED} 个规划中结局</strong>（Pierrot&apos;s、Harlequin&apos;s、Protagonist&apos;s
                和 &quot;All together&quot;），但<strong>当前游戏版本中均未实装</strong>。开发者原话：
                &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
                （剧本仍在创作中，因此结局尚未完全规划好。）
                你在别处看到的任何具体结局名称都未经验证，可能是社区猜测或杜撰。
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Pierrot's ending",
                    status: "规划中（游戏内暂无）",
                    note: "列于 itch.io 的 'What is planned?'（后续规划）栏目下。",
                  },
                  {
                    label: "Harlequin's ending",
                    status: "规划中（游戏内暂无）",
                    note: "列于 itch.io 的 'What is planned?'（后续规划）栏目下。",
                  },
                  {
                    label: "Protagonist's ending",
                    status: "规划中（游戏内暂无）",
                    note: "列于 itch.io 的 'What is planned?'（后续规划）栏目下。",
                  },
                  {
                    label: "All together",
                    status: "规划中（游戏内暂无）",
                    note: "主角（MC）同时与 Pierrot 和 Harlequin。列于 itch.io。",
                  },
                ].map((ending) => (
                  <div key={ending.label} className="bg-surface/50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-on-surface">{ending.label}</span>
                      <span className="font-mono text-[9px] text-yellow-500 uppercase">{ending.status}</span>
                    </div>
                    <p className="text-on-surface/50 text-xs">{ending.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What We Don't Know */}
          <section>
            <h2 className="font-display text-2xl text-on-surface/60 uppercase tracking-widest mb-4">
              目前仍未知晓的信息
            </h2>
            <div className="glass-card p-6">
              <ul className="space-y-3 text-on-surface/60 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>{ENDINGS_PLANNED} 个规划中结局的具体细节（均未实装，因此不存在解锁步骤）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>达成每个规划中结局所需的确切选项组合（实装之后）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>是否存在需要 100% 完成度才能解锁的 &quot;真&quot; 结局</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Day 3 发售时会新增多少个结局</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>游戏文件中被挖掘出的内容在正常游玩时是否真的可触发</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Sources */}
          <section>
            <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
              信息来源
            </h2>
            <div className="text-on-surface/40 text-xs space-y-1">
              <p>• itch.io（garula）—— 官方下载与游戏信息</p>
              <p>• YouTube —— 社区通关视频与结局验证</p>
              <p>• YouTube —— 多个 &quot;Bad End&quot; 与 &quot;Good End&quot; 场景视频证实了结局的存在</p>
              <p>• 最近核实时间：{LAST_VERIFIED_LABEL}</p>
            </div>
          </section>
        </div>
      </article>

      {/* ZH footer bar */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pb-16">
        <div className="border border-outline/10 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface/50 text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 10 月 8 日。
          </p>
          <div className="flex gap-5 font-mono text-[10px] uppercase tracking-widest">
            <Link href="/zh/walkthroughs" className="text-primary hover:underline">
              ← 中文攻略索引
            </Link>
            <Link href="/walkthroughs/all-endings-guide" className="text-on-surface/50 hover:text-on-surface">
              English Version
            </Link>
          </div>
        </div>
      </div>

      <ContinueExploring />
      <Footer />
    </main>
  );
}
