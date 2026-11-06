import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { LAST_VERIFIED_LABEL, PLAYTIME_LABEL, currentBuildSummary } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Day 2 攻略 | 怪诞马戏团 The Freak Circus — Doctor、Jester 与新角色 | 中文",
  description:
    "怪诞马戏团（The Freak Circus）Day 2 中文攻略：Doctor、Jester 与 Ticket Taker 的扩展剧情。帐篷内容、镜厅（Mirror Hall）、紫帐篷木偶戏与 Columbina 的身世揭露。",
  keywords: [
    "怪诞马戏团 Day 2",
    "Freak Circus day 2 攻略",
    "Doctor 出场",
    "Jester 目击",
    "紫帐篷",
    "Columbina 身世",
    "镜厅 Mirror Hall",
  ],
  openGraph: {
    title: "Day 2 攻略 | 怪诞马戏团 The Freak Circus — Doctor、Jester 与新角色",
    description:
      "Day 2 攻略：Doctor、Jester、Ticket Taker 剧情扩展。帐篷内容与 Columbina 身世揭露。",
    type: "article",
    url: "https://freak-circus.com/zh/walkthroughs/day-2",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/zh/walkthroughs/day-2",
  },
};

export default function ZhDay2Page() {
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
              部分已核实
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              攻略
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 2 攻略
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Day 2 引入了三位新角色——Doctor、Jester，以及戏份大幅扩展的 Ticket Taker。社区报告的内容包括帐篷场景、镜厅（Mirror Hall）出场与 Columbina 身世元素。本页为怪诞马戏团（The Freak Circus）Day 2 的中文攻略。
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">快速答案</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Day 2 新增了 Doctor、Jester，并扩展了 Ticket Taker 的剧情。
            </p>
            <p className="text-on-surface-variant text-sm">
              Day 2 是内容更新，正式引入 Doctor（马戏团医生）、Jester（恶作剧者/观察者），并扩展了 Ticket Taker 的角色。社区报告描述的内容包括帐篷场景、镜厅（Mirror Hall）出场，以及紫帐篷（Purple Tent）中据说揭露 Columbina 身世的木偶戏。
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>来源：</strong>官方开发日志 &quot;Almost there!&quot;（Garula，2025 年 11 月）· 与 /characters/doctor 和 /characters/jester 页面一致 · 社区实况流程报告。最后核实于 {LAST_VERIFIED_LABEL}。当前版本：{currentBuildSummary()}
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Day 2 更新引入 Doctor、Jester 并扩展 Ticket Taker，这一事实由官方开发日志确认，并与本站多个页面一致。具体场景细节来自社区报告，尚未逐行对照游戏文件核实。
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ 已核实 —— 确认新增角色
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Day 2 新增角色
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              官方开发日志（Garula，2025 年 11 月——&quot;Almost there!&quot;）确认，Day 2 更新正式介绍了三位角色，这与本站的角色页面一致：
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>The Doctor</strong> —— 马戏团医生，出现在帐篷剧情中</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Jester</strong> —— 恶作剧者/观察者，出现在支线场景中</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Ticket Taker</strong> —— 在 Day 1 &quot;Missing&quot; 坏结局中出场后，于 Day 2 被正式介绍</span>
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              跨页面一致性
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              以下页面中的信息相互一致：
            </p>
            <ul className="space-y-1 text-on-surface-variant text-sm mt-2">
              <li>• 官方开发日志 &quot;Almost there!&quot;（2025 年 11 月）——&quot;本次更新将正式向你介绍 Ticket Taker、Jester 和 the Doctor&quot;</li>
              <li>• /characters/doctor —— &quot;The Doctor 是 Day 2 更新新增的三位角色之一&quot;</li>
              <li>• /characters/jester —— &quot;Day 2 目击与已知场景&quot;</li>
              <li>• /ticket-taker —— Ticket Taker 出现在 Day 2 内容中</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Doctor Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Doctor —— Day 2 内容
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            状态：未证实 —— 具体场景细节待确认
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              The Doctor 出现在 Day 2 的帐篷恐怖场景中。The Doctor 是否拥有带特定结局的专属可玩路线，目前未获证实。社区成员对隐藏机制有所推测，但不存在独立核实。
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              完整的角色分析，请见 <Link href="/zh/characters/doctor" className="text-primary hover:underline">Doctor 角色页</Link>。
            </p>
          </div>
        </div>
      </section>

      {/* Jester Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Jester —— Day 2 目击记录
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            状态：社区报告 —— 多份独立玩家报告，未经当前版本核对
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "镜厅（Mirror Hall）出场",
                status: "社区报告",
                desc: "玩家报告即使 Jester 本人并未在场，镜厅中也会出现 Jester 的倒影；报告描述倒影会独立于玩家角色移动，但具体行为未经核实。",
              },
              {
                title: "UI 文本乱码",
                status: "社区报告",
                desc: "玩家报告 Jester 在画面中时，对话文本偶尔出现乱码字符或掉帧。这究竟是刻意设计还是渲染问题，尚未核实。",
              },
              {
                title: "紫帐篷 —— 木偶戏",
                status: "社区报告",
                desc: "社区报告描述紫帐篷（Purple Tent）中有一场揭露 Columbina 身世元素的木偶戏，Jester 似乎是操纵木偶的人。部分玩家报告进入帐篷的时机不对会错过这场戏。未经当前版本核对。",
              },
            ].map((scene) => (
              <div key={scene.title} className="archive-card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-sm font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {scene.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">{scene.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              ⚠️ 以上内容来自社区玩家报告，尚未对照当前游戏版本核实。完整的角色分析，请见 <Link href="/zh/characters/jester" className="text-primary hover:underline">Jester 角色页</Link>。
            </p>
          </div>
        </div>
      </section>

      {/* Columbina Backstory */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Columbina 身世 —— Day 2 中的相关线索
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            状态：社区报告 —— YouTube 实况流程与社区报告；与 /characters/columbina 页面一致
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              据报告，Day 2 内容涉及 Columbina 的身世。社区报告与 YouTube 实况描述了以下元素：
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• Columbina 是 Pierrot 昔日的搭档</li>
              <li>• Harlequin 毒杀了 Columbina 并吃掉了她</li>
              <li>• 她的遗言是 &quot;save me&quot;（救救我），Harlequin 误解了这句话，将其当作同意吞噬她</li>
              <li>• MC 与 Columbina 相貌相似，这正是 Pierrot 将执念转移到 MC 身上的原因</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              来源：YouTube 实况流程、社区报告——与 /characters/columbina 页面一致。未经游戏文件逐行核对。
            </p>
          </div>
        </div>
      </section>

      {/* Ticket Taker */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Ticket Taker —— Day 2 剧情扩展
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            状态：未证实 —— 具体机制待确认
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              官方开发日志（Garula，2025 年 11 月）确认，Day 2 更新正式介绍了 Ticket Taker——玩家此前在 Day 1 &quot;Missing&quot; 坏结局中已经见过他。Day 2 的具体机制与场景尚待核实。社区成员报告过与镜子相关的互动，但确切细节未获证实。
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              完整的角色分析，请见 <Link href="/zh/characters/ticket-taker" className="text-primary hover:underline">Ticket Taker 角色页</Link>。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            常见问题
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Day 2 会发生什么？",
                a: "Day 2 引入 Doctor、Jester，并扩展了 Ticket Taker 的角色。社区报告的内容包括 Jester 相关场景（镜厅倒影、报告中的 UI 文本乱码、紫帐篷木偶戏）以及 Columbina 身世元素。逐场景的完整顺序仍在核实中。",
              },
              {
                q: "Day 2 需要玩多久？",
                a: `社区报告估计 Day 1 + Day 2 合计约 ${PLAYTIME_LABEL}。目前没有单独核实过的 Day 2 时长。`,
              },
              {
                q: "The Doctor 在 Day 2 有专属路线吗？",
                a: "The Doctor 是否拥有带特定结局的专属可玩路线，目前未获证实。社区成员对隐藏机制有所推测，但不存在独立核实。这一点与 Doctor 角色页一致。",
              },
              {
                q: "Jester 和 Ticket Taker 是同一个存在吗？",
                a: "社区争论仍在继续。部分理论家认为他们是同一存在，另一些人则认为二者不同。官方没有任何一方的确认。完整讨论请见 Jester 与 Ticket Taker 角色页。",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">
                    expand_more
                  </span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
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
            <Link href="/zh/characters/doctor" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Doctor 角色 →</Link>
            <Link href="/zh/characters/jester" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jester 角色 →</Link>
            <Link href="/zh/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/zh/characters/columbina" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Columbina →</Link>
            <Link href="/walkthroughs/day-1" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 1 →</Link>
            <Link href="/zh/day-3-release-date" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 3 →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 mt-3 font-[JetBrains_Mono] text-xs">
            <Link href="/zh/walkthroughs" className="text-primary hover:underline">
              ← 返回中文攻略索引
            </Link>
            <Link href="/walkthroughs/day-2" className="text-on-surface-variant hover:underline">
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
