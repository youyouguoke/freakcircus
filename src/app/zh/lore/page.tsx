import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE, ZH_LEGEND } from "@/i18n/zh";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  PLAYTIME_VALUE,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "怪胎马戏团剧情百科 — The Freak Circus 历史、符号、时间线与隐藏含义 | 中文",
  description:
    "怪胎马戏团（The Freak Circus）关于 Neko Bueno 作品 The Freak Circus 的故事，我们已经掌握了什么：经核实的剧情设定、角色关联、恐怖马戏团（Circus of Horrors）背景、Day 1 与 Day 2 的剧情元素，以及 Columbina 的传说。官方确认信息与社区推测严格分开。",
  keywords: [
    "The Freak Circus 剧情",
    "The Freak Circus 故事",
    "The Freak Circus 世界观",
    "The Freak Circus 时间线",
    "The Freak Circus 符号",
    "The Freak Circus 含义",
    "Columbina 传说",
    "Pierrot Harlequin 恩怨",
    "马戏团 镜子 场景",
    "Day 3 什么时候出",
    "The Freak Circus 是讲什么的",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/lore" },
};

const timeline = [
  {
    label: "Day 1 — 街道与初遇",
    desc: "玩家角色先后遇到 Pierrot 和 Harlequin。故事从一家咖啡馆开始：玩家在这里收到一张粉色门票。Ticket Taker 和 The Doctor 也在这一天登场。",
    verified: true,
  },
  {
    label: "Day 2 — 帐篷与路线",
    desc: "故事转入以帐篷为单位的路线结构。Columbina 的传说在此揭晓，解释了 Pierrot 与 Harlequin 为何互为宿敌。Jester、The Doctor 和 Ticket Taker 的戏份大幅增加。镜子场景是本章的关键剧情节点。",
    verified: true,
  },
  {
    label: "Columbina 的传说",
    desc: "Columbina 是一位已故角色，被 Harlequin 杀害。她的死亡是推动 Pierrot 与 Harlequin 恩怨的核心事件，也是目前已确认的最重要的一条剧情设定。",
    verified: true,
  },
  {
    label: "Day 3 — 已规划（未发布）",
    desc: "Day 3 已确认在开发计划中。开发者表示剧本已完成、程序部分正在推进，但尚未发布。",
    verified: false,
  },
];

const symbols = [
  {
    name: "粉色门票",
    desc: "Day 1 咖啡馆场景中首次出现。门票是玩家进入马戏团的契机。除推动剧情外，它的颜色与更深层的含义尚不清楚。",
    verified: true,
  },
  {
    name: "镜子",
    desc: "Day 2 的镜子场景已被多个 YouTube 实况视频确认存在，是关键剧情节点。社区普遍将其解读为自我审视或二重性的象征——这属于推测。",
    verified: true,
  },
  {
    name: "马戏团帐篷",
    desc: "Day 2 引入以帐篷为单位的路线结构，每顶帐篷承载不同角色的剧情。帐篷构成了分支叙事的骨架。",
    verified: true,
  },
  {
    name: "面具（社区推测）",
    desc: "有社区成员注意到游戏中角色带有面部彩绘或面具。这是否超出角色设计的象征意义，目前未经证实。",
    verified: false,
  },
];

const storyElements = [
  { title: "咖啡馆（Day 1）", desc: "故事的起点：玩家在这里收到粉色门票，并第一次接触马戏团的世界。" },
  { title: "马戏团入口", desc: "Ticket Taker 在此迎接玩家。这一过渡标志着从日常生活坠入马戏团。" },
  { title: "帐篷路线（Day 2）", desc: "Day 2 的分支内容以不同帐篷组织，每顶帐篷承载不同角色的故事。" },
  { title: "镜子场景（Day 2）", desc: "已被多个 YouTube 实况确认存在的关键剧情节点，其叙事意义仍在社区讨论中。" },
  { title: "Columbina 的传说（Day 2）", desc: "已确认剧情设定的核心拼图——解释了 Pierrot 与 Harlequin 为何互为宿敌。" },
];

const characterLore = [
  {
    name: "Pierrot",
    role: "主要角色（Day 1）",
    desc: "忧郁的小丑。典型的病娇（yandere）——占有欲与执念极深。他与 Harlequin 的恩怨由 Columbina 的传说驱动。",
    points: ["Day 1 咖啡馆/街道场景中登场", "Pierrot-Harlequin 恩怨的核心人物", "Day 2 帐篷路线进一步深化他的故事"],
    href: "/zh/characters/pierrot",
  },
  {
    name: "Harlequin",
    role: "主要角色（Day 1）",
    desc: "危险的对手。善于操纵、执念深重。他杀害了 Columbina，是整个故事核心冲突的来源。",
    points: ["Day 1 以 Pierrot 宿敌的身份登场", "坏结局“Missing”与他的路线相关", "Columbina 的传说揭示了他与她之死的关系"],
    href: "/zh/characters/harlequin",
  },
  {
    name: "The Doctor",
    role: "Day 2 角色",
    desc: "Day 2 登场的马戏团医生。在帐篷路线的恐怖场景中，与 Ticket Taker 一同出现。",
    points: ["Day 2 帐篷路线中登场", "Day 2 更新新增的三位角色之一", "社区猜测他掌握隐藏情报——未经证实"],
    href: "/zh/characters/doctor",
  },
  {
    name: "Jester",
    role: "Day 2 角色",
    desc: "Day 2 登场的说书人型角色，属于帐篷路线内容的一部分。",
    points: ["与 The Doctor、Ticket Taker 一同在 Day 2 登场", "在帐篷路线中被描述为说书人"],
    href: "/zh/characters/jester",
  },
  {
    name: "Ticket Taker",
    role: "Day 1-2 角色",
    desc: "Day 1 咖啡馆场景中最早登场的角色，Day 2 帐篷路线中戏份扩大。",
    points: ["Day 1 中玩家遇到的第一个角色", "Day 1 与 Day 2 内容中均有出场"],
    href: "/zh/characters/ticket-taker",
  },
];

const verifiedFacts = [
  { fact: `游戏版本：${CURRENT_VERSION}`, source: "itch.io" },
  { fact: "Day 1 与 Day 2 已发布，Day 3 已规划", source: "itch.io" },
  { fact: `${CHARACTERS_COUNT} 位主要角色：${MAIN_CHARACTERS.join("、")}`, source: "VNDB" },
  { fact: "Columbina 已死亡——被 Harlequin 杀害", source: "YouTube 实况视频" },
  { fact: `${ENDINGS_CONFIRMED} 个已确认结局：“Missing”（坏结局）`, source: "YouTube 实况视频" },
  { fact: `开发者列出 ${ENDINGS_PLANNED} 个规划结局（尚未实装）`, source: "itch.io" },
  { fact: "Columbina 的传说解释了 Pierrot-Harlequin 恩怨", source: "YouTube、wiki" },
  { fact: "镜子场景存在于 Day 2", source: "YouTube（24 万+ 播放）" },
];

const questions = [
  {
    q: "Columbina 的传说是什么？",
    a: "Columbina 是一位被 Harlequin 杀害的已故角色。她的死亡解释了 Pierrot 与 Harlequin 之间的恩怨，是目前已确认的最重要的一条剧情设定。",
    verified: true,
  },
  {
    q: "马戏团是真实存在的地方吗？",
    a: "游戏把马戏团呈现为故事内的真实场景。它是否具有更深的形而上含义，目前只是未经证实的社区推测。",
    verified: false,
  },
  {
    q: "4 个规划结局分别是什么？",
    a: "开发者在 itch.io 上列出了 4 个规划结局：Pierrot 的结局、Harlequin 的结局、主角（Protagonist）的结局，以及“All together”（主角与 Pierrot、Harlequin 同在）。当前版本均未实装。",
    verified: true,
  },
  {
    q: "Day 3 会揭示更多剧情吗？",
    a: "Day 3 已规划但未发布。开发者表示剧本已完成、程序部分正在推进。具体内容细节尚未官方披露。",
    verified: true,
  },
  {
    q: "角色会记住之前的游玩过程吗？",
    a: "这是未经证实的社区推测。有玩家报告多周目后对话出现变化，但没有任何隐藏的记忆机制被确认存在。",
    verified: false,
  },
  {
    q: "镜子场景有什么含义？",
    a: "Day 2 的镜子场景已被确认存在。其更深层的叙事意义仍在社区讨论之中。",
    verified: false,
  },
];

const exploreLinks = [
  { label: "角色介绍", desc: "认识每一位马戏团成员", href: "/zh/characters" },
  { label: "结局", desc: "关于结局的已知信息", href: "/zh/endings" },
  { label: "攻略", desc: "Day 1 与 Day 2 指南", href: "/zh/walkthroughs" },
  { label: "下载", desc: "获取游戏", href: "/zh/download" },
  { label: "常见问题", desc: "FAQ 与快速答案", href: "/zh/faq" },
  { label: "理论", desc: "社区推测与调查", href: "/zh/theories" },
  { label: "在线试玩", desc: "在浏览器中游玩", href: "/zh/play-online" },
  { label: "投稿", desc: "提交理论、修正与发现", href: "/zh/contribute" },
  { label: "资源", desc: "可嵌入图表、社交素材与链接资产", href: "/zh/resources" },
  { label: "Day 3 状态", desc: "Day 3 的官方状态、路线图与时间表", href: "/zh/day-3-release-date" },
];

const archiveIndex = [
  {
    title: "角色",
    items: [
      { name: "Pierrot", href: "/zh/characters/pierrot" },
      { name: "Harlequin", href: "/zh/characters/harlequin" },
      { name: "The Doctor", href: "/zh/characters/doctor" },
      { name: "Jester", href: "/zh/characters/jester" },
      { name: "Ticket Taker", href: "/zh/characters/ticket-taker" },
    ],
  },
  {
    title: "结局",
    items: [
      { name: "Missing（已确认）", href: "/zh/endings" },
      { name: "全部结局概览", href: "/zh/endings" },
    ],
  },
  {
    title: "剧情",
    items: [
      { name: "镜厅", href: "/zh/lore/mirror-hall" },
      { name: "创世神话", href: "/lore/founding-myth" },
      { name: "面具仪式", href: "/lore/mask-ceremony" },
      { name: "首场马戏团大火", href: "/lore/first-circus-fire" },
      { name: "寂静离场", href: "/lore/silent-exit" },
    ],
  },
  {
    title: "理论",
    items: [
      { name: "Pierrot Remembers", href: "/zh/theories/pierrot-remembers-routes" },
      { name: "全部理论", href: "/zh/theories" },
    ],
  },
];

export default function ZhLore() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE ARCHIVE · 剧情档案
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">剧情百科</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            关于 The Freak Circus 的故事我们已经掌握了什么——Neko Bueno 开发的 18+
            心理恐怖视觉小说。你扮演一名被拖入恐怖马戏团（Circus of Horrors）的咖啡馆店员。
          </p>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">2</div>
              <div className="font-label text-xs text-faint-paper uppercase">已发布天数</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{CHARACTERS_COUNT}</div>
              <div className="font-label text-xs text-faint-paper uppercase">主要角色</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">◐</div>
              <div className="font-label text-xs text-faint-paper uppercase">流程约 {PLAYTIME_VALUE}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">故事结构：目前已知</h2>
        <p className="text-faint-paper text-sm mb-8">
          The Freak Circus 没有公开的官方游戏内时间线。以下是社区来源已核实的故事结构信息。
        </p>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.label}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ 已确认" : "◐ 已规划"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">符号与母题</h2>
        <p className="text-faint-paper text-sm mb-8">
          社区识别出的 The Freak Circus 中反复出现的视觉与叙事元素。除特别注明外，解读均为推测。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {symbols.map((s) => (
            <div key={s.name} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{s.name}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    s.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {s.verified ? "✓ 已确认" : "🧠 推测"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">关键剧情元素</h2>
        <p className="text-faint-paper text-sm mb-8">社区来源已确认的关键剧情元素。</p>
        <div className="space-y-4">
          {storyElements.map((doc, i) => (
            <div key={doc.title} className="border border-dark-border p-5 flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-archive text-base mb-1">{doc.title}</h3>
                <p className="text-faint-paper text-xs leading-relaxed">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">角色与剧情</h2>
        <p className="text-faint-paper text-sm mb-8">
          基于已核实社区来源的各角色在故事中的定位。完整角色介绍见{" "}
          <Link href="/zh/characters/" className="text-circus-red hover:opacity-80">
            /zh/characters/
          </Link>
          。
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {characterLore.map((c) => (
            <Link key={c.name} href={c.href} className="border border-dark-border p-6 hover:border-circus-red transition-colors flex flex-col">
              <h3 className="font-archive text-lg mb-1">{c.name}</h3>
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red uppercase mb-3">{c.role}</div>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1 mt-auto">
                {c.points.map((item) => (
                  <li key={item} className="text-faint-paper text-xs flex items-start gap-2 leading-relaxed">
                    <span className="text-circus-red mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <h3 className="font-archive text-lg text-faint-paper mb-1">Columbina</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper uppercase mb-3">已故 · 故事背景</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              马戏团过往故事中的关键人物。已确认：她在游戏剧情开始前被 Harlequin
              杀害。她的死亡是整个 Pierrot-Harlequin 恩怨的根源，也是最重要的已确认剧情设定。
            </p>
            <p className="text-circus-red text-xs mt-4">✓ 已确认</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">已核实事实</h2>
        <p className="text-faint-paper text-sm mb-8">经多个来源交叉核实的 The Freak Circus 事实。</p>
        <div className="grid md:grid-cols-2 gap-4">
          {verifiedFacts.map((item) => (
            <div key={item.fact} className="border border-dark-border p-4 flex items-start gap-3">
              <span className="text-circus-red mt-0.5">✓</span>
              <div>
                <span className="text-faint-paper text-sm">{item.fact}</span>
                <div className="font-label text-[0.55rem] tracking-widest text-faint-paper/60 mt-1 uppercase">
                  来源：{item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">剧情问题</h2>
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.q}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ 已确认" : "🧠 推测"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">继续探索</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <h3 className="font-archive text-base mb-1">{link.label}</h3>
              <p className="text-faint-paper text-xs">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">档案索引</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {archiveIndex.map((section) => (
            <div key={section.title}>
              <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-faint-paper text-sm hover:text-paper transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5">
          <p className="text-faint-paper text-xs leading-relaxed mb-4">
            证据图例：
            {ZH_LEGEND.map((l) => (
              <span key={l.label} className="inline-block mr-3">
                {l.icon} {l.label}
              </span>
            ))}
          </p>
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest mt-4">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link href="/lore/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
