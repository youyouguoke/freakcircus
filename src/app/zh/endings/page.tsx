import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import {
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_TOTAL,
  PLANNED_ENDINGS_LIST,
  CURRENT_VERSION,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const endingsFaqData = [
  {
    question: "The Freak Circus 一共有多少个结局？",
    answer: `当前版本共有 ${ENDINGS_TOTAL} 个已确认结局：${ENDINGS_BAD} 个坏结局（"Missing"）。开发者计划了 ${ENDINGS_PLANNED} 个额外结局（${PLANNED_ENDINGS_LIST.join("、")}），但这些尚未实装。开发者表示："the script is still a work in progress, so no endings are fully planned yet."（剧本仍在创作中，因此结局尚未完全定稿。）`,
  },
  {
    question: "The Freak Circus 的真结局是什么？",
    answer:
      "目前没有任何一个结局被公认为真结局。开发者尚未确认官方结局。",
  },
  {
    question: "已确认的坏结局是什么？",
    answer:
      '"Missing" 是当前版本中唯一确认存在的结局，属于坏结局（Bad Ending）。具体触发条件尚未经独立核实。',
  },
  {
    question: "计划中的结局在 demo 里能玩到吗？",
    answer: `不能。${ENDINGS_PLANNED} 个计划结局（Pierrot's、Harlequin's、Protagonist's 和 "All together"）列在官方 itch.io 页面的 "What is planned?" 栏目下，但当前 ${CURRENT_VERSION} 版本尚未实装。`,
  },
  {
    question: "以后会有更多结局吗？",
    answer:
      "会。开发者已列出 4 个具体计划结局和 Day 3 内容。但开发者同时注明 \"the script is still a work in progress, so no endings are fully planned yet.\"（剧本仍在创作中，结局尚未完全定稿。）",
  },
];

const endingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: endingsFaqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "怪诞马戏团 The Freak Circus 结局指南 — 全部结局、路线与解锁条件 | 中文",
  description:
    "怪诞马戏团 The Freak Circus 结局指南：当前版本 1 个已确认结局“Missing”（坏结局），另有 4 个开发者计划结局尚未实装。含路线分析、社区发现与时间线。",
  keywords: [
    "The Freak Circus 结局",
    "怪诞马戏团结局",
    "The Freak Circus endings",
    "Missing 结局",
    "The Freak Circus 攻略",
    "Pierrot ending",
    "Harlequin ending",
    "true ending",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/endings" },
};

const tocSections = [
  { name: "已确认结局", href: "#confirmed" },
  { name: "计划结局（未实装）", href: "#planned" },
  { name: "结局分析", href: "#explained" },
];

const discoveries = [
  {
    title: "“Missing”结局获确认",
    desc: "社区核实确认“Missing”是游戏中唯一有名字的结局。",
    tags: ["已确认", "坏结局"],
    source: "YouTube 实况",
  },
  {
    title: "1 个已确认 + 4 个计划结局",
    desc: "当前版本有 1 个已确认坏结局（“Missing”）。开发者计划了另外 4 个结局（Pierrot's、Harlequin's、Protagonist's、All together），但表示 \"the script is still a work in progress, so no endings are fully planned yet.\"。",
    tags: ["已确认", "开发者声明"],
    source: "itch.io",
  },
  {
    title: "Day 2 镜厅场景",
    desc: "多个 YouTube 实况确认 Day 2 存在镜厅场景（Mirror Scene），它似乎是关键剧情节点。",
    tags: ["已确认", "Day 2"],
    source: "YouTube（24 万+ 播放）",
  },
  {
    title: "Columbina 已死亡",
    desc: "社区来源确认 Columbina 是已故角色（被 Harlequin 杀害），不是可攻略路线。",
    tags: ["已确认", "背景设定"],
    source: "YouTube 实况",
  },
];

const timelineEvents = [
  { date: "2024", event: "The Freak Circus 首次发布 — Day 1 内容上线" },
  { date: "2024-25", event: "Day 2 更新发布 — 新增帐篷路线、新角色（Jester、Doctor、Ticket Taker）和 Columbina 传说" },
  { date: "2025", event: "社区确认“Missing”为坏结局名称" },
  { date: "2025-26", event: "开发者在 itch.io 列出 4 个计划结局（Pierrot's、Harlequin's、Protagonist's、All together）" },
  { date: "2026", event: "Day 3 已计划但尚未发布" },
];

const routeConfirmed = [
  <>“<strong>Missing</strong>” — 坏结局，与 Harlequin 路线相关</>,
  <>开发者列出的 <strong>4 个计划结局</strong>（尚未实装）</>,
  <>主要角色路线为 <strong>Pierrot 和 Harlequin</strong></>,
  <><strong>Day 1</strong> 完成主要角色的初次登场</>,
  <><strong>Day 2</strong> 包含帐篷路线与 Columbina 传说</>,
];

const routeUnverified = [
  <>哪个具体结局对应哪条路线</>,
  <>是否存在需要 100% 完成度的“真结局”</>,
  <>每个结局的确切选项组合</>,
  <>Doctor 和 Jester 是否有专属结局</>,
  <>Day 3 会为结局结构增加什么</>,
];

const guides = [
  { name: "Missing 结局 — 触发方法", href: "/endings" },
  { name: `全部 ${ENDINGS_TOTAL} 个结局一览`, href: "/endings" },
  { name: "Day 1 流程攻略", href: "/walkthroughs/pierrot-main-route" },
  { name: "Day 2 流程攻略", href: "/walkthroughs" },
  { name: "存档点与数据指南", href: "/walkthroughs/save-guide" },
];

const exploreItems = [
  { label: "角色介绍", href: "/zh/characters/", icon: "🎭", description: "认识马戏团里的每一位演员" },
  { label: "流程攻略", href: "/walkthroughs", icon: "🎮", description: "逐日、逐选项的攻略（EN）" },
  { label: "中文攻略首页", href: "/zh/guides/", icon: "🧭", description: "按需求查找中文指南" },
  { label: "背景设定", href: "/zh/lore", icon: "📖", description: "时间线、符号与隐藏含义" },
  { label: "下载", href: "/zh/download/", icon: "⬇️", description: "从 itch.io 获取官方 demo" },
  { label: "Day 3 状态", href: "/zh/day-3-release-date", icon: "📅", description: "Day 3 的官方进度与路线图" },
];

export default function ZhEndings() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(endingsJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            {ENDINGS_CONFIRMED} 个已确认结局 + {ENDINGS_PLANNED} 个计划结局
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            怪诞马戏团结局指南
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Freak Circus Endings — What We Know So Far
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Neko Bueno 制作的怪诞马戏团（The Freak Circus）当前有 {ENDINGS_CONFIRMED} 个已确认结局：
            “Missing”（坏结局）。开发者计划了 {ENDINGS_PLANNED} 个额外结局
            （Pierrot&apos;s、Harlequin&apos;s、Protagonist&apos;s 和 &quot;All together&quot;），
            但这些都尚未实装。开发者表示：&quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            （剧本仍在创作中，结局尚未完全定稿。）
          </p>
        </div>
      </section>

      {/* Unverified banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <span className="text-circus-red font-label tracking-widest">⚠ 未证实内容较多 · 高风险</span>
            <span className="mx-2">—</span>
            除“Missing”外，网上流传的结局名称均未获官方确认。本页把已确认信息与推测严格分开。
          </p>
        </div>
      </section>

      {/* Step-by-step guides banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/walkthroughs/all-endings-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">STEP-BY-STEP · EN</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">全结局解锁指南</div>
            <p className="text-faint-paper text-sm mt-1">每个结局的详细流程攻略 —— 逐步讲解（英文）</p>
          </Link>
          <Link href="/walkthroughs/save-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">必读 · EN</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">存档点与数据指南</div>
            <p className="text-faint-paper text-sm mt-1">关键存档位置、隐藏计数器与多周目策略（英文）</p>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <h2 className="font-label text-xs tracking-widest text-faint-paper mb-4">本页目录</h2>
        <div className="flex flex-wrap gap-3">
          {tocSections.map((s) => (
            <Link key={s.name} href={s.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 px-3 py-1 border border-dark-border transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Confirmed ending comparison table */}
      <section id="confirmed" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">已确认结局</h2>
        <p className="text-faint-paper text-sm mb-8">
          目前仅有 {ENDINGS_CONFIRMED} 个结局经多个来源独立核实。
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left p-3 text-paper">结局</th>
                <th className="text-left p-3 text-paper">类型</th>
                <th className="text-left p-3 text-paper">触发条件</th>
                <th className="text-left p-3 text-paper">来源</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-border">
                <td className="p-3 text-paper font-bold">Missing</td>
                <td className="p-3">
                  <span className="font-label text-[0.6rem] tracking-widest px-2 py-1 border border-circus-red text-circus-red">坏结局</span>
                </td>
                <td className="p-3 text-faint-paper text-xs">
                  与 Harlequin 路线相关。玩家角色失踪。具体触发条件尚未经独立核实（已知与 Day 1 开场对峙中的 “Do nothing” 选项相关）。
                </td>
                <td className="p-3 text-faint-paper text-xs">YouTube</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 border border-dark-border p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <strong className="text-paper">注意：</strong>开发者在 itch.io 上列出了 4 个计划结局
            （Pierrot&apos;s、Harlequin&apos;s、Protagonist&apos;s、All together），但当前版本均未实装。开发者表示
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            网上出现的除“Missing”之外的任何结局名称都属于未证实的猜测。
          </p>
        </div>
      </section>

      {/* Ending archive grid */}
      <section id="archive" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-8">
          // 结局档案 — 找到 {ENDINGS_TOTAL} 个已确认结局
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">已确认结局</div>
            <h3 className="font-archive text-lg text-paper mb-2">Missing</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">坏结局</div>
            <p className="text-faint-paper text-sm mb-4">
              玩家角色失踪，再未被找到。与 Harlequin 路线相关。具体触发条件尚未经独立核实。
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">来源</div>
              <p className="text-faint-paper text-xs">YouTube 实况（2026 年 5 月核实）</p>
            </div>
          </div>
        </div>

        <div id="planned" className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">⚠ {ENDINGS_PLANNED} 个计划结局 — 尚未实装</div>
          <p className="text-faint-paper text-sm leading-relaxed">
            开发者在 itch.io 上列出了 4 个计划结局：<strong>Pierrot&apos;s ending</strong>、<strong>Harlequin&apos;s ending</strong>、
            <strong> Protagonist&apos;s ending</strong> 和 <strong>&quot;All together&quot;</strong>（主角同时与 Pierrot 和 Harlequin）。
            但开发者同时表示：&quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            <strong>这些结局在当前 {CURRENT_VERSION} 版本中都不存在。</strong>
          </p>
          <p className="text-faint-paper text-xs mt-3">
            来源：itch.io（garula.itch.io/the-freak-circus）— &quot;What is planned?&quot; 栏目
          </p>
        </div>
      </section>

      {/* Ending analysis */}
      <section id="explained" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">结局分析</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl">
          当前版本仅确认了“Missing”一个结局，另有 4 个结局在计划中但尚未实装。
        </p>

        <div className="space-y-6 mb-12">
          <div className="border border-dark-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-archive text-lg text-paper">Missing（坏结局）</h3>
              <span className="font-label text-[0.55rem] tracking-widest text-green-500">已确认</span>
            </div>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
              关联角色：Harlequin
            </div>
            <p className="text-faint-paper text-sm mb-3">
              当前版本中唯一确认存在的结局。社区报告将其描述为 Harlequin 故事线的黑暗收尾：玩家角色失踪。
              具体剧情细节尚未经独立核实。
            </p>
            <p className="text-faint-paper text-xs italic">
              这是大多数玩家首次游玩 Harlequin 路线时会遇到的结局。
            </p>
          </div>
        </div>

        <div className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">⚠ 计划结局 — 尚未在游戏中出现</div>
          <p className="text-faint-paper text-sm mb-4">
            开发者在官方 itch.io 页面的 &quot;What is planned?&quot; 栏目下列出了 4 个计划结局。
            开发者同时表示：&quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
          </p>
          <ul className="space-y-2">
            {PLANNED_ENDINGS_LIST.map((name) => (
              <li key={name} className="flex items-center gap-3 text-faint-paper text-sm">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red">PLANNED</span>
                {name}
              </li>
            ))}
          </ul>
          <p className="text-faint-paper text-xs mt-4">
            来源：itch.io（garula.itch.io/the-freak-circus）— &quot;What is planned?&quot; 栏目
          </p>
        </div>
      </section>

      {/* Route graph */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">关于结局路线，我们知道什么</h2>
        <p className="text-faint-paper text-sm mb-8">
          路线与结局的精确对应关系尚未完全核实。以下是社区来源已确认的信息：
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-green-500 mb-3">✓ 已确认</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeConfirmed.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-yellow-500 mb-3">? 未证实</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeUnverified.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">?</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-dark-border border-l-circus-red p-6">
          <h3 className="font-archive text-lg text-paper mb-2">为什么我们没有路线图</h3>
          <p className="text-faint-paper text-sm leading-relaxed">
            与许多视觉小说不同，The Freak Circus 的完整路线树从未被公开整理。
            游戏仍在积极开发中（当前版本 {CURRENT_VERSION}），Day 3 尚未发布。
            社区成员分享过部分发现，但没有任何一份全面的“路线—结局”对照表经独立核实。
          </p>
        </div>
      </section>

      {/* Community discoveries */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">社区发现</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {discoveries.map((d, i) => (
            <div key={i} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {d.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-green-500 border border-dark-border px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-label text-[0.55rem] text-faint-paper">{d.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">时间线</h2>
        <div className="space-y-4">
          {timelineEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-20">{e.date}</span>
              <span className="text-faint-paper text-sm">{e.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">结局常见问题</h2>
        <div className="space-y-4">
          {endingsFaqData.map((faq, i) => (
            <details key={i} className="border border-dark-border p-6 group">
              <summary className="font-archive text-lg text-paper cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <span className="text-circus-red text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-faint-paper text-sm leading-relaxed mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Popular guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">结局指南</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link key={i} href={guide.href} className="border border-dark-border p-4 hover:border-circus-red/60 transition-colors">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">指南 · EN</div>
              <div className="text-paper text-sm font-medium">{guide.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Archive index */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-10">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            完整索引
          </div>
          <h2 className="font-archive text-3xl md:text-4xl text-paper">
            档案索引
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-label text-[0.6rem] tracking-widest text-paper mb-4 pb-2 border-b border-dark-border">角色</h3>
            <ul className="space-y-2">
              <li><Link href="/zh/characters/pierrot" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot</Link></li>
              <li><Link href="/zh/characters/harlequin" className="text-faint-paper text-sm hover:text-paper transition-colors">Harlequin</Link></li>
              <li><Link href="/zh/characters/doctor" className="text-faint-paper text-sm hover:text-paper transition-colors">The Doctor</Link></li>
              <li><Link href="/zh/characters/jester" className="text-faint-paper text-sm hover:text-paper transition-colors">Jester</Link></li>
              <li><Link href="/zh/characters/ticket-taker" className="text-faint-paper text-sm hover:text-paper transition-colors">Ticket Taker</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-label text-[0.6rem] tracking-widest text-paper mb-4 pb-2 border-b border-dark-border">结局</h3>
            <ul className="space-y-2">
              <li><Link href="/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">Missing（已确认）</Link></li>
              <li><Link href="/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">全部结局一览</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-label text-[0.6rem] tracking-widest text-paper mb-4 pb-2 border-b border-dark-border">世界观</h3>
            <ul className="space-y-2">
              <li><Link href="/lore/founding-myth" className="text-faint-paper text-sm hover:text-paper transition-colors">创世神话</Link></li>
              <li><Link href="/zh/lore/mirror-hall" className="text-faint-paper text-sm hover:text-paper transition-colors">镜厅</Link></li>
              <li><Link href="/lore/mask-ceremony" className="text-faint-paper text-sm hover:text-paper transition-colors">面具仪式</Link></li>
              <li><Link href="/lore/first-circus-fire" className="text-faint-paper text-sm hover:text-paper transition-colors">初代马戏团大火</Link></li>
              <li><Link href="/lore/silent-exit" className="text-faint-paper text-sm hover:text-paper transition-colors">静默退场</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-label text-[0.6rem] tracking-widest text-paper mb-4 pb-2 border-b border-dark-border">推测</h3>
            <ul className="space-y-2">
              <li><Link href="/zh/theories/pierrot-remembers-routes" className="text-faint-paper text-sm hover:text-paper transition-colors">“Pierrot 记得”路线推测</Link></li>
              <li><Link href="/zh/theories" className="text-faint-paper text-sm hover:text-paper transition-colors">全部推测</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Continue exploring */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-6">继续探索</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors group">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors">{item.label}</h3>
                  <p className="text-faint-paper text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 10 月 8 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link href="/endings" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
