import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";
import { currentBuildSummary, ENDING_REGISTRY } from "@/lib/site-facts";

const MISSING_ENDING = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Day 1 攻略 | 怪诞马戏团 — Pierrot 街头相遇、咖啡馆与马戏团",
  description:
    "《怪诞马戏团》（The Freak Circus）Day 1 攻略：Pierrot 街头相遇、咖啡馆场景、马戏团入口与 Day 1 结局。基于官方来源与社区报告。",
  keywords: [
    "怪诞马戏团 Day 1",
    "Day 1 攻略",
    "Pierrot 相遇",
    "咖啡馆场景",
    "马戏团入口",
    "第一天指南",
  ],
  openGraph: {
    title: "Day 1 攻略 | 怪诞马戏团 — Pierrot 街头相遇、咖啡馆与马戏团",
    description:
      "《怪诞马戏团》（The Freak Circus）Day 1 攻略：Pierrot 街头相遇、咖啡馆场景、马戏团入口。",
    type: "article",
    url: "https://freak-circus.com/zh/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/zh/walkthroughs/day-1",
  },
};

export default function ZhDay1Page() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              部分已验证
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              攻略
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 1 攻略
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            《怪诞马戏团》（The Freak Circus）的第 1 天——玩家与 Pierrot 的初遇、咖啡馆场景，以及他执念的开始。基于官方 itch.io 描述与社区报告。
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">快速答案</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Day 1 的核心是遇见 Pierrot——它还有一个已确认的结局：&quot;Missing&quot;。
            </p>
            <p className="text-on-surface-variant text-sm mb-2">
              Day 1 的核心事件是玩家与 Pierrot 的初遇——官方 itch.io 描述确认，正是在上班路上与他的相遇让他的执念开始。据本站结局登记表，Day 1 唯一已确认的结局是坏结局
              &quot;Missing&quot;，触发方式是在开场对峙中选择「什么都不做」（do nothing）。
            </p>
            <p className="text-on-surface-variant text-xs">
              {currentBuildSummary()} Day 3 的最新状态请见
              <Link href="/zh/day-3-release-date" className="text-primary hover:underline">
                Day 3 发布追踪页
              </Link>
              。
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>来源：</strong>garula.itch.io/the-freak-circus（官方 itch.io 页面）· 官方开发日志 &quot;Almost there!&quot;（2025 年 11 月）· 两份独立社区攻略（描述 &quot;Missing&quot; 触发方式）· 多份独立玩家报告。最后核实于 2026 年 11 月，依据本站事实登记表（来源核查于 2026-09-18）。
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Day 1 的核心流程（上班路上遇见 Pierrot、他的执念开始、Harlequin 作为舞台对手）已由官方 itch.io 描述确认。&quot;Missing&quot; 结局及其 &quot;do nothing&quot; 触发方式由官方开发日志加两份独立社区攻略确认。其余场景细节与对话选项均来自社区报告，未经游戏文件核对。
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ 已验证 — 官方核心
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              官方 itch.io 描述
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              中文译文：「你在一家咖啡馆工作。某天上班路上，命运让你与 Pierrot 相遇。他的执念就此开始。但他并非孤身一人——他的舞台对手也决定加入这场游戏……」
            </p>
            <p className="text-on-surface-variant text-xs">
              来源：garula.itch.io/the-freak-circus
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              官方开发日志 —— &quot;Missing&quot; 结局
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Alongside Pierrot and Harlequin, this update will properly introduce you to Ticket Taker, Jester, and the Doctor — you probably remember them from the &apos;Missing&apos; bad end.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              中文译文：「除了 Pierrot 和 Harlequin，本次更新还将正式向你介绍 Ticket Taker、Jester 和 the Doctor——你可能还记得他们出现在 &apos;Missing&apos; 坏结局里。」
            </p>
            <p className="text-on-surface-variant text-xs mb-3">
              来源：官方开发日志 &quot;Almost there!&quot;（Garula，2025 年 11 月）。这段文字证实 &quot;Missing&quot; 坏结局早于 Day 2 发布——即它是 Day 1 的结局——并且 Ticket Taker、Jester 和 the Doctor 都在其中出场。
            </p>
            <p className="text-on-surface-variant text-sm">
              触发方式：两份独立社区攻略描述了 Day 1 开场对峙——在此处选择「什么都不做」（do nothing）会进入 &quot;Missing&quot; 结局（结局登记表中的状态：{MISSING_ENDING?.status}）。
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>已确认事实：</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Day 1 核心 = 玩家在上班路上遇见 Pierrot，他的执念开始（官方 itch.io 描述）</li>
              <li>Harlequin 以 Pierrot 的「舞台对手」身份登场（官方 itch.io 描述）</li>
              <li>Day 1 唯一已确认的结局是坏结局 &quot;Missing&quot;，触发方式为开场对峙中选择「什么都不做」（官方开发日志 + 两份社区攻略）</li>
              <li>Ticket Taker、Jester 和 the Doctor 在 &quot;Missing&quot; 结局中出场（官方开发日志）；他们在 Day 2 更新中才被正式介绍</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            流程时间线
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            场景顺序基于多份独立玩家报告。具体对话与确切的场景边界可能有所出入。
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "早晨",
                title: "街头 — Pierrot 相遇",
                desc: "玩家正在上班路上，与 Pierrot 相遇——官方 itch.io 描述已确认这一点。社区攻略描述了开场对峙与选项：在此处选择「什么都不做」（do nothing）会触发 &quot;Missing&quot; 坏结局。",
                status: "官方 + 社区",
              },
              {
                time: "↓",
                title: "咖啡馆",
                desc: "如果玩家帮助了 Pierrot，社区报告描述他会一路跟到咖啡馆进行简短互动。具体对话内容（例如演出期间无法说话）未经核实。",
                status: "社区报告",
              },
              {
                time: "↓",
                title: "家中",
                desc: "社区报告描述玩家打烊回家、窗外出现一个身影（可能是 Pierrot），随后进入梦境片段。具体内容未经核实。",
                status: "社区报告",
              },
              {
                time: "↓",
                title: "马戏团入口",
                desc: "玩家凭票来到马戏团。社区报告描述 Ticket Taker 在入口处查票；官方开发日志确认 Ticket Taker 在 &quot;Missing&quot; 坏结局中出场。",
                status: "社区报告",
              },
              {
                time: "↓",
                title: "帐篷区",
                desc: "社区报告描述玩家可以探索不同颜色的帐篷，不同帐篷里有不同的角色和剧情线索。",
                status: "社区报告",
              },
              {
                time: "↓",
                title: "Pierrot 的演出",
                desc: "社区报告描述玩家在其中一顶帐篷里观看 Pierrot 表演。",
                status: "社区报告",
              },
              {
                time: "↓",
                title: "分支点",
                desc: "社区报告描述接受马戏团的食物是一个分支点；具体机制与结果未经核实（见下方「未证实」一节）。",
                status: "社区报告",
              },
              {
                time: "夜晚",
                title: "Day 1 结束",
                desc: "唯一已确认的 Day 1 结局是 &quot;Missing&quot;（坏结局，开场对峙中选择「什么都不做」触发）。社区报告描述了离开 Day 1 的其他方式，但除 &quot;Missing&quot; 外均无官方确认。",
                status: "官方（Missing）/ 社区（其他走向）",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  状态：{step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Day 1 出场的角色
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                role: "核心角色 — Day 1 主角",
                desc: "玩家与 Pierrot 的初遇是 Day 1 的中心事件。他的执念由此开始。",
                href: "/zh/characters/pierrot",
                status: "已确认（官方）",
              },
              {
                name: "Harlequin",
                role: "Pierrot 的舞台对手",
                desc: "以 Pierrot 竞争者的身份登场。官方描述提到「他的舞台对手也决定加入这场游戏」。",
                href: "/zh/characters/harlequin",
                status: "已确认（官方）",
              },
              {
                name: "Ticket Taker",
                role: "在 &quot;Missing&quot; 结局中出场；据报道出现在马戏团入口",
                desc: "社区报告描述他在马戏团入口查票。官方开发日志确认他在 &quot;Missing&quot; 坏结局中出场，并在 Day 2 更新中被正式介绍。",
                href: "/zh/characters/ticket-taker",
                status: "社区报告",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>注意：</strong>据官方开发日志 &quot;Almost there!&quot;，the Doctor——与 Jester、Ticket Taker 一起——出现在 Day 1 的 &quot;Missing&quot; 坏结局中，该结局早于 Day 2 发布。Day 2 更新正式介绍了这三位角色。详见
              <Link href="/zh/characters/doctor" className="text-primary hover:underline">The Doctor 角色页</Link>。
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ⚠️ 未证实 — 待确认
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                具体对话选项
              </h3>
              <p className="text-on-surface-variant text-sm">
                确切的对话选项（例如 &quot;Ask / Ignore / Stay Silent&quot;（询问 / 无视 / 保持沉默））及其具体的旗标（flag）机制未经游戏文件核对。社区报告只描述了大体的选择方向，确切文本与结果均未确认。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                梦境片段内容
              </h3>
              <p className="text-on-surface-variant text-sm">
                多名玩家报告家中场景之后有一个梦境片段，但其确切内容、以及是否随选择而变化，尚未验证。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                食物/分支点细节
              </h3>
              <p className="text-on-surface-variant text-sm">
                社区报告提到接受马戏团的食物是一个分支点，但具体机制与所有可能的结果均未验证。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            相关指南
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/zh/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Pierrot 角色 →</Link>
            <Link href="/zh/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Harlequin 角色 →</Link>
            <Link href="/zh/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 2 攻略 →</Link>
            <Link href="/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">全部结局 →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 10 月 8 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/walkthroughs" className="text-primary hover:underline">
              ← 返回中文攻略索引
            </Link>
            <Link href="/walkthroughs/day-1" className="text-on-surface-variant hover:underline">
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
