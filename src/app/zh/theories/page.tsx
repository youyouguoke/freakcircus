import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "The Freak Circus（怪诞马戏团）理论推测中心 — 社区理论、时间线与隐藏剧情 | 中文",
  description:
    "The Freak Circus（怪诞马戏团）社区理论汇总：Pierrot 循环理论、Doctor 觉醒理论、Columbina 传说、时间线异常与社区调查。全部为玩家推测，未经开发者确认，逐条附证据与可信度说明。",
  keywords: [
    "The Freak Circus 理论",
    "怪诞马戏团 理论",
    "社区理论",
    "Columbina 传说",
    "Pierrot 理论",
    "Doctor 理论",
    "时间线推测",
    "粉丝理论",
  ],
  alternates: {
    canonical: "https://freak-circus.com/zh/theories",
  },
};

const theories = [
  {
    id: "T_01",
    title: "Pierrot 与 Harlequin 是一体两面",
    status: "SPECULATION",
    character: "Pierrot / Harlequin",
    desc: "部分玩家推测 Pierrot 和 Harlequin 代表同一性格的两侧——一个把痛苦内化，一个把痛苦外化。Day 2 中的 Columbina 传说为此提供了一定支撑，但仍属于未证实的推测。",
    tags: ["角色理论", "未证实"],
  },
  {
    id: "T_02",
    title: "马戏团是一个循环",
    status: "SPECULATION",
    character: "全员",
    desc: "部分玩家认为游戏的结构（Day 1 → Day 2 → 结局 → 重开）暗示了叙事循环。这究竟是游戏机制还是游戏内现象尚不可知。没有任何官方来源确认或否认这一点。",
    tags: ["元理论", "未证实"],
  },
  {
    id: "T_03",
    title: "Columbina 之死驱动一切",
    status: "PARTIALLY VERIFIED",
    character: "Columbina",
    desc: "Columbina 传说已确认存在于 Day 2，并解释了 Pierrot 与 Harlequin 之间的竞争关系。但她死亡的具体细节、以及这段剧情在竞争关系之外的叙事意义，尚未经独立核实。",
    tags: ["设定理论", "部分已核实"],
  },
  {
    id: "T_04",
    title: "The Doctor 知道的比他表现出来的更多",
    status: "SPECULATION",
    character: "The Doctor",
    desc: "社区成员推测 The Doctor 对游戏事件具有“元认知”。依据是他在 Day 2 内容中扮演观察者角色。目前没有任何已核实的具体台词或游戏数据支持他存在打破第四面墙的行为。",
    tags: ["角色理论", "未证实"],
  },
  {
    id: "T_05",
    title: "4 个规划结局构成某种模式",
    status: "SPECULATION",
    character: "全员",
    desc: `开发者列出了 ${ENDINGS_PLANNED} 个规划结局（尚未实装），部分玩家推测它们可能代表对马戏团的不同主题回应（接受、拒绝、超越）。这纯属推测——没有任何官方来源为这些结局命名或描述过内容。`,
    tags: ["结局理论", "未证实"],
  },
  {
    id: "T_06",
    title: "Day 3 将揭示真相",
    status: "SPECULATION",
    character: "全员",
    desc: "Day 3 已确认在规划中但尚未发布。部分玩家期待它能解答 Day 1 和 Day 2 遗留的问题。开发者表示剧本已完成、编程正在进行中，但具体内容细节尚未官方披露。",
    tags: ["未来内容", "未证实"],
  },
];

const theoryConnections = [
  { from: "Columbina 之死", to: "Pierrot-Harlequin 竞争关系", relation: "解释（已核实）" },
  { from: "Pierrot-Harlequin 竞争关系", to: "多结局理论", relation: "暗示" },
  { from: "Day 2 帐篷路线", to: "角色专属结局", relation: "支撑" },
  { from: "4 个规划结局（尚未实装）", to: "路线专属结局理论", relation: "蕴含" },
  { from: "Day 3 规划中", to: "更多结局将到来", relation: "开发者已确认" },
];

const knownFacts = [
  { category: "角色", fact: "Pierrot 与 Harlequin 是两位主角（Day 1）" },
  { category: "角色", fact: "Jester、Doctor、Ticket Taker 在 Day 2 登场" },
  { category: "设定", fact: "Columbina 已死亡 —— 被 Harlequin 杀害" },
  { category: "设定", fact: "Columbina 传说解释了 Pierrot 与 Harlequin 的竞争关系" },
  { category: "结局", fact: "1 个已确认结局：“Missing”（坏结局）" },
  { category: "结局", fact: `itch.io 上列出 ${ENDINGS_PLANNED} 个规划结局（Pierrot 的、Harlequin 的、主角的、全员一起）—— 尚未实装` },
  { category: "结构", fact: `${RELEASED_DAYS_LABEL} 已发布，Day 3 在规划中` },
  { category: "结构", fact: `当前版本 ${CURRENT_VERSION}，仍在积极开发中` },
];

const unverifiedClaims = [
  {
    claim: "隐藏存档机制",
    status: "△ 未证实",
    desc: "部分玩家声称游戏通过存档文件中的隐藏计数器在多周目之间追踪数据。关于具体偏移量（例如“0x4A20 处的隐藏计数器”）的说法属于社区猜想，没有任何独立核实。",
  },
  {
    claim: "打破第四面墙的台词",
    status: "△ 未证实",
    desc: "有报告称角色会提到玩家（而非主角）或之前的周目。可能是记错的台词，也可能是社区以讹传讹。",
  },
  {
    claim: "数据挖掘出的未使用内容",
    status: "△ 未证实",
    desc: "有人声称未使用的游戏文件中含有被砍的结局、隐藏路线或开发者留言。目前没有任何已核实的数据挖掘结果被公开发布。",
  },
  {
    claim: "多周目之间场景结构变化",
    status: "△ 未证实",
    desc: "部分玩家报告多次游玩后游戏环境会发生变化。这可能是确认偏误，也可能是真实存在的隐藏机制。",
  },
];

const symbols = [
  {
    title: "镜子",
    desc: "Day 2 中的镜子场景是已确认的剧情节点。社区成员将镜子解读为自我审视、身份二元性以及 Pierrot-Harlequin 竞争关系的象征。",
  },
  {
    title: "粉色门票",
    desc: "粉色门票出现在 Day 1 的咖啡馆场景中。除作为剧情道具外，它的意义尚不可知。社区关于颜色象征的猜测均未获证实。",
  },
  {
    title: "马戏团帐篷",
    desc: "Day 2 引入了基于帐篷的路线分支。每个帐篷似乎包含不同的角色内容。帐篷是否在其叙事功能之外另有象征意义，尚不可知。",
  },
  {
    title: "Columbina 传说",
    desc: "Columbina 的故事是游戏中已确认的元素里象征意味最浓的部分。她死于 Harlequin 之手，驱动着核心冲突，被社区解读为“失落的纯真”的象征。",
  },
];

const openQuestions = [
  "4 个规划结局分别是什么？",
  "游戏是否会在多周目之间追踪玩家行为？",
  "Day 3 会为故事补充什么内容？",
  "是否存在需要完成所有路线才能触发的“真结局”？",
  "Day 2 镜子场景的叙事意义是什么？",
  "是否还有尚未被发现的隐藏机制？",
];

const timelineEvents = [
  { year: "2024", event: "The Freak Circus 首次发布 —— Day 1 内容开放，包含 Pierrot 与 Harlequin" },
  { year: "2024-25", event: "Day 2 更新 —— 新增帐篷路线、Columbina 传说，以及 Jester/Doctor/Ticket Taker 角色" },
  { year: "2025", event: "社区确认“Missing”为唯一已命名结局" },
  { year: "2025-26", event: `开发者在 itch.io 上列出 ${ENDINGS_PLANNED} 个规划结局 —— 均未实装` },
  { year: "2026", event: "Day 3 已规划但尚未发布 —— 开发者表示剧本已完成、编程正在进行中" },
];

const discussions = [
  {
    topic: "4 个规划结局分别是什么？",
    desc: `讨论度最高的问题。开发者在 itch.io 上列出了 ${ENDINGS_PLANNED} 个规划结局（Pierrot 的、Harlequin 的、主角的、全员一起）。当前版本中均未实装。`,
  },
  {
    topic: "镜子场景的意义",
    desc: "Day 2 的镜子场景已确认存在。社区成员就其叙事意义、以及是否藏有隐藏机制争论不休。",
  },
  {
    topic: "对 Day 3 的期待",
    desc: "Day 3 已确认为规划中，社区正在猜测它会带来哪些新内容、新结局和剧情揭示。",
  },
  {
    topic: "Columbina 的完整故事",
    desc: "Columbina 之死虽已确认，但她故事的完整细节及其对游戏叙事的影响，仍是社区调查的主题。",
  },
];

const endings = [
  { name: "Missing（坏结局）", href: "/zh/endings", status: "CONFIRMED" },
  { name: "Pierrot 的结局", href: "/zh/endings", status: "PLANNED" },
  { name: "Harlequin 的结局", href: "/zh/endings", status: "PLANNED" },
  { name: "主角的结局", href: "/zh/endings", status: "PLANNED" },
  { name: "全员一起", href: "/zh/endings", status: "PLANNED" },
];

const faqs = [
  {
    q: "有理论被开发者确认过吗？",
    a: `没有。开发者没有直接确认或否认过任何社区理论。游戏仍在积极开发中（${CURRENT_VERSION}），Day 3 已规划但尚未发布。`,
  },
  {
    q: "Pierrot 会记得之前的周目吗？",
    a: "这属于未证实的社区理论。部分玩家报告多周目后 Pierrot 的台词会发生变化，但没有任何隐藏计数器或记忆机制经独立核实。关于具体存档偏移量的说法均未获确认。",
  },
  {
    q: "Columbina 传说是什么？",
    a: "Columbina 传说已确认出现在 Day 2 中。它解释了 Pierrot 与 Harlequin 竞争关系的背景故事。Columbina 是被 Harlequin 杀害的已故角色。这一点已由 YouTube 实况视频核实。",
  },
  {
    q: "Day 3 会回答未解的问题吗？",
    a: "Day 3 已确认在规划中但尚未发布。开发者表示剧本已完成、编程正在进行中，具体内容细节尚未官方披露。它是否会解答社区的疑问尚不可知。",
  },
  {
    q: "游戏有多少个结局？",
    a: `当前版本有 ${ENDINGS_CONFIRMED} 个已确认结局：“Missing”（坏结局）。开发者在 itch.io 上列出了 ${ENDINGS_PLANNED} 个规划结局（Pierrot 的、Harlequin 的、主角的、全员一起），但都尚未实装。开发者表示：“剧本仍在制作中，因此结局尚未完全定稿。”`,
  },
];

export default function ZhTheoriesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-theories.webp"
            alt=""
            className="w-full h-full object-cover opacity-30"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-6">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
              理论推测中心 · Theories Hub
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            怪诞马戏团理论推测
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            The Freak Circus（怪诞马戏团）的社区理论 —— Neko Bueno 开发的
            18+ 心理恐怖视觉小说。以下没有任何一条被开发者确认。Day 3
            已规划但尚未发布。
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="text-center">
              <div className="font-display text-3xl text-primary">6</div>
              <div className="font-mono text-xs text-on-surface/40 uppercase">
                社区理论
              </div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl text-yellow-500">1</div>
              <div className="font-mono text-xs text-on-surface/40 uppercase">
                部分已核实
              </div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl text-on-surface/30">0</div>
              <div className="font-mono text-xs text-on-surface/40 uppercase">
                开发者确认
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Content Banner */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="low" />
      </div>

      {/* Featured Theory */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-primary mb-4">
            精选理论
          </div>
          <h2 className="font-display text-2xl md:text-3xl text-on-surface mb-4">
            Columbina 之死是关键
          </h2>
          <div className="font-mono text-xs text-yellow-500 mb-6">
            ◐ 部分已核实
          </div>
          <p className="text-on-surface/60 text-sm mb-6">
            唯一有部分已核实支撑的理论：已确认 Day 2 中的 Columbina
            传说解释了 Pierrot 与 Harlequin
            之间的竞争关系。Columbina 被 Harlequin
            杀害，这一事件驱动着游戏的核心冲突。
          </p>
          <div className="glass-card p-6">
            <h3 className="font-display text-lg text-on-surface mb-3">
              我们已知的部分
            </h3>
            <ul className="space-y-2 text-on-surface/60 text-sm">
              <li>• Columbina 是已故角色 —— 开发者已确认</li>
              <li>• Columbina 传说出现在 Day 2 —— 已由 YouTube 实况视频确认</li>
              <li>• 它解释了 Pierrot 与 Harlequin 为何是对手 —— 多个来源已确认</li>
              <li>• 她死亡的具体细节及更广泛的叙事意义仍未获核实</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Community Theories Grid */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest mb-4">
            社区理论
          </h2>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            关于 The Freak Circus
            的粉丝理论。以下没有任何一条被开发者确认，全部是基于游玩观察的社区推测。
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {theories.map((t) => (
              <div key={t.id} className="glass-card p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-primary">{t.id}</span>
                  <span
                    className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 ${
                      t.status === "PARTIALLY VERIFIED"
                        ? "text-yellow-500 bg-yellow-900/20"
                        : "text-on-surface/40 bg-surface/50"
                    }`}
                  >
                    {t.status === "PARTIALLY VERIFIED"
                      ? "◐ 部分已核实"
                      : "🧠 社区理论"}
                  </span>
                </div>
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {t.title}
                </h3>
                <div className="font-mono text-xs text-on-surface/40 mb-3">
                  对象：{t.character}
                </div>
                <p className="text-on-surface/60 text-sm mb-4">{t.desc}</p>
                <div className="flex gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[8px] text-on-surface/30 bg-surface/50 px-2 py-0.5 uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theory Connections */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
            理论关联
          </h2>
          <p className="text-on-surface/50 text-sm mb-8">
            主流社区理论之间的相互关系。所有关联均属推测。
          </p>
          <div className="glass-card p-6">
            <div className="space-y-4">
              {theoryConnections.map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-on-surface/60 flex-1 text-right">{c.from}</span>
                  <span className="font-mono text-[9px] text-primary px-2 py-0.5 bg-primary/10 shrink-0">{c.relation}</span>
                  <span className="text-on-surface/60 flex-1">{c.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Actually Know */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
            我们实际知道什么
          </h2>
          <p className="text-on-surface/50 text-sm mb-8">
            关于 The Freak Circus 的已核实事实 —— 它们是社区理论的依据。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {knownFacts.map((item, i) => (
              <div key={i} className="glass-card p-4 flex items-start gap-3">
                <span className="font-mono text-[9px] text-green-500 bg-green-900/20 px-2 py-0.5 uppercase shrink-0">✓ {item.category}</span>
                <span className="text-on-surface/60 text-sm">{item.fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unverified Claims */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
            未证实声明
          </h2>
          <p className="text-on-surface/50 text-sm mb-8">
            在社区中流传、但未经独立核实的说法。请对它们保持怀疑。
          </p>
          <div className="space-y-4">
            {unverifiedClaims.map((item, i) => (
              <div key={i} className="glass-card p-6 border-l-4 border-l-yellow-500/30">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-display text-lg text-on-surface">{item.claim}</h3>
                  <span className="font-mono text-[9px] text-yellow-500 uppercase">{item.status}</span>
                </div>
                <p className="text-on-surface/50 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Symbol Analysis */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
            符号分析
          </h2>
          <p className="text-on-surface/50 text-sm mb-8">
            社区在 The Freak Circus 中识别出的反复出现的符号。所有解读均属推测。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {symbols.map((s, i) => (
              <div key={i} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">{s.title}</h3>
                <p className="text-on-surface/60 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Questions */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
            开放问题
          </h2>
          <p className="text-on-surface/50 text-sm mb-8">
            关于 The Freak Circus 尚未得到解答、社区仍在调查的问题。
          </p>
          <div className="space-y-4">
            {openQuestions.map((q, i) => (
              <div key={i} className="glass-card p-4 flex items-center gap-3">
                <span className="font-mono text-xs text-on-surface/30">Q{i + 1}</span>
                <span className="text-on-surface/60 text-sm">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Timeline */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            已验证时间线
          </h2>
          <div className="space-y-4">
            {timelineEvents.map((e, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-mono text-xs text-primary shrink-0 w-16">{e.year}</span>
                <span className="text-on-surface/60 text-sm">{e.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Discussion */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
            社区讨论
          </h2>
          <p className="text-on-surface/50 text-sm mb-8">
            The Freak Circus 社区在 Reddit（r/TheFreakCircus）、YouTube 和 Discord
            上十分活跃。以下是主要讨论话题：
          </p>
          <div className="space-y-4">
            {discussions.map((item, i) => (
              <div key={i} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">{item.topic}</h3>
                <p className="text-on-surface/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Endings */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
            相关结局
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {endings.map((e) => (
              <Link key={e.name} href={e.href} className="glass-card p-4 hover:border-primary/50 transition-colors flex items-center justify-between">
                <span className="font-display text-sm text-on-surface">{e.name}</span>
                <span className={`font-mono text-[9px] uppercase ${e.status === "CONFIRMED" ? "text-green-500" : "text-amber-400"}`}>
                  {e.status === "CONFIRMED" ? "✓ 已确认" : "规划中"}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Submit a New Investigation */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            提交新调查
          </h2>
          <div className="glass-card p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-mono text-xs text-on-surface/50 block mb-2">理论标题</label>
                <input type="text" className="w-full bg-surface border border-outline/20 p-3 text-on-surface focus:border-primary focus:outline-none" placeholder="输入理论标题…" />
              </div>
              <div>
                <label className="font-mono text-xs text-on-surface/50 block mb-2">涉及角色</label>
                <input type="text" className="w-full bg-surface border border-outline/20 p-3 text-on-surface focus:border-primary focus:outline-none" placeholder="哪位角色？" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-mono text-xs text-on-surface/50 block mb-2">可信度</label>
                <select className="w-full bg-surface border border-outline/20 p-3 text-on-surface focus:border-primary focus:outline-none">
                  <option>社区普遍接受</option>
                  <option>存在争议</option>
                  <option>未证实</option>
                  <option>已损坏 / 存疑</option>
                </select>
              </div>
              <div>
                <label className="font-mono text-xs text-on-surface/50 block mb-2">触发条件（如适用）</label>
                <input type="text" className="w-full bg-surface border border-outline/20 p-3 text-on-surface focus:border-primary focus:outline-none" placeholder="循环次数、路线要求…" />
              </div>
            </div>
            <div className="mb-6">
              <label className="font-mono text-xs text-on-surface/50 block mb-2">证据摘要</label>
              <textarea className="w-full bg-surface border border-outline/20 p-3 text-on-surface focus:border-primary focus:outline-none h-32 resize-none" placeholder="描述你的证据与观察…"></textarea>
            </div>
            <button className="px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-surface transition-colors font-mono text-sm uppercase">
              提交调查
            </button>
          </div>
        </div>
      </section>

      {/* Theories FAQ */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            理论常见问题
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-3">
                  {faq.q}
                </h3>
                <p className="text-on-surface/60 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theories Footer */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="font-mono text-xs px-3 py-1 border border-outline/30 text-on-surface/50">
              BRANCH_09
            </span>
            <span className="font-mono text-xs px-3 py-1 border border-outline/30 text-on-surface/50">
              LOOP_FAILED
            </span>
          </div>

          <h2 className="font-display text-3xl md:text-5xl text-primary mb-4">
            有些理论解释得过头了
          </h2>

          <p className="text-on-surface/50 mb-8 max-w-2xl mx-auto">
            继续调查 The Freak Circus
            档案中埋藏的隐藏路线、重开异常与心理模式。
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Link
              href="/zh/lore"
              className="px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-surface transition-colors font-mono text-sm uppercase"
            >
              继续调查
            </Link>
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            相关指南
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "攻略中心", href: "/zh/walkthroughs" },
              { label: "角色介绍", href: "/zh/characters" },
              { label: "结局", href: "/zh/endings" },
              { label: "设定档案", href: "/zh/lore" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer note bar */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link
              href="/theories"
              className="text-faint-paper hover:text-paper"
            >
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
