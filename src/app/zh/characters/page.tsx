import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE, ZH_LEGEND } from "@/i18n/zh";
import {
  CHARACTERS_COUNT,
  CHARACTER_PROFILES,
  DAY2_RELEASE_DATE,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  type CharacterProfile,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const BIRTHDAY_LABEL_ZH = "未官方公开";

function FactCell({ value }: { value?: string }) {
  if (value) {
    return (
      <span className="text-paper">
        {value} <span className="text-green-500" title="经官方或多来源核实">✓</span>
      </span>
    );
  }
  return <span className="text-faint-paper/60">未官方公开</span>;
}

const FACT_COLUMNS: { key: keyof CharacterProfile | "birthday"; label: string }[] = [
  { key: "height", label: "身高" },
  { key: "eyes", label: "眼睛" },
  { key: "gender", label: "性别" },
  { key: "archetype", label: "原型" },
  { key: "birthday", label: "生日" },
];

export const metadata: Metadata = {
  title: "怪诞马戏团（The Freak Circus）角色介绍 — Pierrot、Harlequin、The Doctor 等",
  description:
    "怪诞马戏团（The Freak Circus）五位主要角色：Pierrot、Harlequin、The Doctor、Jester 和 Ticket Taker，以及 Columbina。官方确认信息与社区推测严格分开。",
  keywords: [
    "The Freak Circus 角色",
    "Pierrot The Freak Circus",
    "Harlequin The Freak Circus",
    "The Doctor The Freak Circus",
    "Jester The Freak Circus",
    "Ticket Taker",
    "怪诞马戏团 角色身高",
    "怪诞马戏团 角色生日",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/characters" },
};

const characters = [
  {
    name: "Pierrot",
    archetype: "沉默的病娇",
    status: "✓ 已确认",
    desc: "安静、观察力强，占有欲极强。话很少，但存在感无法忽视。身高 198 cm。金色的眼睛。",
    enHref: "/zh/characters/pierrot",
  },
  {
    name: "Harlequin",
    archetype: "危险的对手",
    status: "✓ 已确认",
    desc: "魅力十足的对手，把每次互动都变成危险的试探。毒绿色的眼睛。与 Day 1 的“Missing”结局相关。",
    enHref: "/zh/characters/harlequin",
  },
  {
    name: "The Doctor",
    archetype: "马戏团医生",
    status: "✓ 已确认",
    desc: "出现在“Missing”结局（Day 1）和 Day 2 医疗帐篷路线中。他的完整设定仍在开发中。",
    enHref: "/zh/characters/doctor",
  },
  {
    name: "Jester",
    archetype: "小丑帮成员",
    status: "✓ 已确认",
    desc: "五位主要角色之一。与 The Doctor、Ticket Taker 一同出现在“Missing”场景。其个人路线详情：尚未确认。",
    enHref: "/zh/characters/jester",
  },
  {
    name: "Ticket Taker",
    archetype: "检票员",
    status: "✓ 已确认",
    desc: "第五位主要角色。他的专属路线是社区记录最少的一条——网上流传的很多内容都是猜测。",
    enHref: "/zh/characters/ticket-taker",
  },
];

// 各角色已确认 / 未确认信息（对照 EN CharacterCards 的 verified/unverified 列表）
const characterNotes: Record<
  string,
  { verified: string[]; unverified: string[] }
> = {
  Pierrot: {
    verified: [
      "Day 1 中作为两位主要角色之一登场",
      "沉默的病娇——对玩家执念极深、占有欲极强",
      "与 Harlequin 的敌对由 Columbina 传说驱动",
      "Day 2 帐篷路线深化了他的故事",
      "YouTube：已确认存在 \u201cGood Pierrot ending\u201d",
      "YouTube：Pierrot 撞见玩家与 Harlequin 在一起时会出现嫉妒场景",
    ],
    unverified: [
      "◐ 社区报告：多周目后对话会发生变化",
      "△ \u201cMissing\u201d 之外的具体结局条件",
    ],
  },
  Harlequin: {
    verified: [
      "Day 1 中作为 Pierrot 的对手登场",
      "杀害了 Columbina——驱动核心冲突",
      "\u201cMissing\u201d 坏结局与其路线相关",
      "Day 2 帐篷路线扩展了他的故事（YouTube：\u201cHarlequin Tent Scene\u201d）",
      "男性（VNDB 确认）",
    ],
    unverified: [
      "◐ 社区报告：存在 \u201caggressive vs comedic\u201d 选项系统",
      "△ \u201cMissing\u201d 之外的具体结局条件",
    ],
  },
  "The Doctor": {
    verified: [
      "Day 2 帐篷路线中登场",
      "Day 2 更新新增的三名角色之一",
      "与 Ticket Taker 一同出现在帐篷恐怖场景中",
    ],
    unverified: [
      "🧠 社区推测：他可能具有对游戏的 meta-awareness 或隐藏知识",
      "△ 是否有专属路线或特定结局",
    ],
  },
  Jester: {
    verified: [
      "与 The Doctor、Ticket Taker 一同在 Day 2 登场",
      "在帐篷路线中被描述为说书人",
      "YouTube：\u201cTwo Yandere Jesters\u201d 视频（10 万+ 播放）确认其登场",
    ],
    unverified: [
      "🧠 社区推测：他可能具有 meta-awareness",
      "△ 是否有专属路线或结局",
    ],
  },
  "Ticket Taker": {
    verified: [
      "Day 1 中玩家在咖啡馆遇到的第一个角色",
      "Day 1 与 Day 2 内容中均有登场",
      "将粉色门票交给玩家",
      "与 The Doctor 一同出现在 Day 2 帐篷路线中",
    ],
    unverified: [
      "△ 镜像场景是否有隐藏机制",
      "△ 是否有专属路线",
    ],
  },
};

// 角色关系（对照 EN CharacterRelationships）
const relationships = [
  {
    pair: "Pierrot ↔ Harlequin",
    desc: "游戏的核心对立。Day 2 的 Columbina 传说揭示了二人敌对的原因——Harlequin 杀害了 Columbina，这是驱动整个故事的核心冲突。",
    verified: true,
  },
  {
    pair: "Pierrot ↔ Columbina",
    desc: "Columbina 之死对 Pierrot 影响极大。她去世前二人的关系性质尚未完全确认。",
    verified: true,
  },
  {
    pair: "Harlequin ↔ Columbina",
    desc: "Harlequin 杀害了 Columbina。这是游戏中最重要的已确认情节点。",
    verified: true,
  },
  {
    pair: "The Doctor ↔ Ticket Taker",
    desc: "两人均出现在 Day 2 帐篷路线中。是否存在更深层的关联，属于未经证实的社区推测。",
    verified: false,
  },
  {
    pair: "Jester ↔ 所有角色",
    desc: "Jester 在 Day 2 帐篷路线中与其他角色共同登场。他的具体关系几乎没有记录。",
    verified: false,
  },
];

// 社区关注度（对照 EN CharacterPopularity）
const interest = [
  { char: "Pierrot", text: "讨论度最高——Columbina 传说与 Pierrot-Harlequin 对立的核心人物。" },
  { char: "Harlequin", text: "讨论度第二——已确认 \u201cMissing\u201d 坏结局的归属路线。" },
  { char: "Columbina", text: "虽已去世但关注度很高——她的传说驱动着整个故事。" },
  { char: "The Doctor", text: "关注度中等——Day 2 恐怖场景引发讨论。" },
  { char: "Jester", text: "关注度上升中——Day 2 的说书人角色，记录比其他角色少。" },
  { char: "Ticket Taker", text: "关注度中等——玩家遇到的第一个角色，粉色门票的含义仍在争论。" },
];

// 角色路线（对照 EN CharacterRouteHub）
const routes = [
  {
    name: "Pierrot",
    status: "路线已确认",
    desc: "忧郁的小丑。Day 1 登场，故事通过 Day 2 的帐篷路线与 Columbina 传说深化。",
    href: "/zh/characters/pierrot",
  },
  {
    name: "Harlequin",
    status: "路线已确认",
    desc: "危险的对手。拥有已确认的 \u201cMissing\u201d 坏结局。存在 aggressive 与 comedic 对话分支。",
    href: "/zh/characters/harlequin",
  },
  {
    name: "The Doctor",
    status: "Day 2 角色",
    desc: "Day 2 登场的马戏团医生。与 Ticket Taker 一同出现在帐篷恐怖场景中。",
    href: "/zh/characters/doctor",
  },
  {
    name: "Jester",
    status: "Day 2 角色",
    desc: "Day 2 登场的说书人角色。属于帐篷路线内容的一部分。",
    href: "/zh/characters/jester",
  },
];

// 角色结局（对照 EN CharacterEndingsHub；结局数以 site-facts 为准）
const endingsRows = [
  {
    name: "Pierrot",
    text: `开发者已计划 ${ENDINGS_PLANNED} 个结局，但当前版本均未实装。具体条件未知。`,
  },
  {
    name: "Harlequin",
    text: "已确认 \u201cMissing\u201d 坏结局。开发者还公布了一个 Harlequin 的规划结局，但尚未实装，也没有任何细节。",
  },
  {
    name: "The Doctor",
    text: "尚无已确认结局，也不在开发者公布的 4 个规划结局之列。",
  },
  {
    name: "Jester",
    text: "尚无已确认结局。Day 3 可能会加入 Jester 专属内容。",
  },
];

// 社区推测（对照 EN CharacterTheories）
const theories = [
  {
    char: "Pierrot",
    text: "部分玩家报告多周目后对话会发生变化，猜测存在\u201c周目感知\u201d机制——但尚无隐藏机制被证实。",
  },
  {
    char: "Harlequin",
    text: "社区成员描述存在 \u201caggressive vs comedic\u201d 选项系统。是否会导向不同结局，未证实。",
  },
  {
    char: "The Doctor",
    text: "有人推测 The Doctor 对游戏本身具有 meta-awareness。依据是他在 Day 2 中的旁观者角色，但尚无具体对话被证实。",
  },
  {
    char: "Columbina",
    text: "她的死亡已确认。她的故事是否还有其他层次（例如她在彼岸注视）属于未证实的猜测。",
  },
];

// 延伸探索（对照 EN CharacterRecommendations）
const recommendations = [
  {
    from: "Pierrot",
    text: "如果你喜欢 Pierrot，可以读：",
    links: [
      { name: "Harlequin 指南", href: "/zh/characters/harlequin" },
      { name: "The Doctor 指南", href: "/zh/characters/doctor" },
    ],
  },
  {
    from: "Harlequin",
    text: "如果你喜欢 Harlequin，可以读：",
    links: [
      { name: "Pierrot 指南", href: "/zh/characters/pierrot" },
      { name: "The Doctor 指南", href: "/zh/characters/doctor" },
    ],
  },
  {
    from: "The Doctor",
    text: "如果你喜欢 The Doctor，可以读：",
    links: [
      { name: "Pierrot 指南", href: "/zh/characters/pierrot" },
      { name: "Harlequin 指南", href: "/zh/characters/harlequin" },
    ],
  },
];

// 最常见问题（对照 EN MostSearchedQuestions）
const questions = [
  {
    q: "The Freak Circus 有多少个角色？",
    a: `${CHARACTERS_COUNT} 位主要角色：Pierrot、Harlequin、Jester、The Doctor 和 Ticket Taker。Columbina 是剧情中提及的已故角色。`,
  },
  {
    q: "Pierrot 是反派吗？",
    a: "Pierrot 被设定为病娇（yandere）角色——执念深、占有欲强。是否算\u201c反派\u201d取决于解读。他的行为由 Columbina 传说驱动。",
  },
  {
    q: "Harlequin 是男性还是女性？",
    a: "Harlequin 是男性。VNDB 已确认。",
  },
  {
    q: "Columbina 发生了什么？",
    a: "Columbina 被 Harlequin 杀害。多个来源已确认，这是驱动 Pierrot-Harlequin 对立的核心事件。",
  },
  {
    q: "The Doctor 有专属路线吗？",
    a: "The Doctor 出现在 Day 2 帐篷路线中。是否有可游玩的专属路线及特定结局，尚未证实。",
  },
  {
    q: "Day 3 会有更多角色吗？",
    a: "Day 3 已计划但尚未发布。是否会加入新角色尚不清楚。",
  },
];

// 角色常见问题（对照 EN CharacterFAQ）
const faqs = [
  {
    q: "主要角色有哪些？",
    a: "Pierrot 与 Harlequin 是 Day 1 登场的两位主要角色。The Doctor、Jester 和 Ticket Taker 在 Day 2 更新中加入。Columbina 是已故角色（不可操作）。",
  },
  {
    q: "Columbina 可操作吗？",
    a: "不可以。Columbina 是被 Harlequin 杀害的已故角色。她的故事通过 Day 2 的 Columbina 传说讲述。",
  },
  {
    q: "每个角色有多少个结局？",
    a: `只有 \u201cMissing\u201d（与 Harlequin 相关，Day 1 开场对峙中选择什么都不做可触发）被按名字确认，共 ${ENDINGS_CONFIRMED} 个。开发者还公布了 ${ENDINGS_PLANNED} 个规划中的结局，但均未实装，也没有任何细节。所谓「未命名 / 开放式结局」类别并不存在。`,
  },
  {
    q: "应该从哪个角色开始？",
    a: "Pierrot 和 Harlequin 从 Day 1 起都可接触。社区对从谁开始没有共识——两条路线都被设计为入口。",
  },
  {
    q: "Day 3 会加入新角色吗？",
    a: "Day 3 已计划但尚未发布。它会加入新角色还是扩展现有角色，尚不清楚。",
  },
];

export default function ZhCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5 位主要角色 + COLUMBINA
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">角色介绍</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            游戏共有五位主要角色。每个角色的完整指南（含证据矩阵）{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              中文完整版已上线
            </Link>{" "}
            ——这里先给出已核实的基本信息。
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((c) => (
            <div key={c.name} className="border border-dark-border p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-archive text-xl">{c.name}</h2>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 shrink-0">
                  {c.archetype}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.desc}</p>
              {characterNotes[c.name] && (
                <div className="mt-4 space-y-3 text-xs">
                  <div>
                    <p className="font-label text-[0.55rem] tracking-widest text-green-500 mb-1.5">
                      ✓ 已确认
                    </p>
                    <ul className="space-y-1">
                      {characterNotes[c.name].verified.map((v, i) => (
                        <li key={i} className="text-faint-paper leading-relaxed flex gap-2">
                          <span className="text-green-500 shrink-0">•</span>
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-label text-[0.55rem] tracking-widest text-yellow-500 mb-1.5">
                      △ 未确认信息
                    </p>
                    <ul className="space-y-1">
                      {characterNotes[c.name].unverified.map((u, i) => (
                        <li key={i} className="text-faint-paper/70 leading-relaxed flex gap-2">
                          <span className="text-yellow-500 shrink-0">•</span>
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
              <p className="text-faint-paper text-xs mt-4">{c.status}</p>
              <Link
                href={c.enHref}
                className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
              >
                查看完整指南 →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">Columbina</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                已故
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              马戏团过去故事中的关键人物。已确认：她在游戏剧情开始前被 Harlequin 杀害。她不是可操作的主要角色——属于故事背景。
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ 已确认</p>
          </div>
        </div>

        {/* ── 证据分级图例 ── */}
        <div className="mt-16 flex flex-wrap gap-x-6 gap-y-2">
          {ZH_LEGEND.map((l) => (
            <span key={l.icon} className="text-faint-paper text-xs flex items-center gap-2">
              <span>{l.icon}</span>
              <span>{l.label}</span>
            </span>
          ))}
        </div>

        {/* ── 角色事实对照表（数据来自 site-facts CHARACTER_PROFILES）── */}
        <div className="mt-16">
          <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-4">
            {"// 角色事实 —— 已确认 vs 未官方公开"}
          </div>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">身高、眼睛与生日——到底哪些是已确认的</h2>
          <p className="text-faint-paper text-sm mb-6 max-w-3xl">
            粉丝维基上流传着为角色编造生日、年龄与体型的说法。本表只收录可溯源至官方或多来源的信息——其余一律标注为
            <em>未官方公开</em>，不用猜测填充。事实数据来自全站统一的事实登记表。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-dark-border">
              <thead>
                <tr className="border-b border-dark-border bg-void-black/70">
                  <th className="p-3 text-left font-label text-[0.55rem] tracking-widest text-faint-paper uppercase">角色</th>
                  {FACT_COLUMNS.map((c) => (
                    <th key={c.label} className="p-3 text-left font-label text-[0.55rem] tracking-widest text-faint-paper uppercase">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHARACTER_PROFILES.map((ch) => (
                  <tr key={ch.id} className="border-b border-dark-border/60">
                    <td className="p-3">
                      <Link href={`/zh/characters/${ch.id}`} className="text-paper font-bold hover:text-circus-red transition-colors">
                        {ch.name}
                      </Link>
                      <span className="block text-faint-paper/60 text-xs">{ch.role}</span>
                    </td>
                    {FACT_COLUMNS.map((c) => (
                      <td key={c.label} className="p-3 text-xs">
                        {c.key === "birthday" ? (
                          <span className="text-faint-paper/60">{BIRTHDAY_LABEL_ZH}</span>
                        ) : (
                          <FactCell value={ch[c.key] as string | undefined} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-faint-paper/60 text-xs mt-4">
            开发者从未官方公开过任何角色的生日。如果你找到了官方来源，请通过投稿页面提交。
          </p>
        </div>

        {/* ── 角色关系（对照 EN CharacterRelationships）── */}
        <div className="mt-12">
          <h2 className="font-archive text-2xl md:text-3xl mb-3">角色关系</h2>
          <p className="text-faint-paper text-sm mb-6">基于已核实来源的关键角色关系。</p>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((r, i) => (
              <div key={i} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-archive text-sm">{r.pair}</h3>
                  <span
                    className={`font-label text-[0.55rem] tracking-widest ${
                      r.verified ? "text-green-500" : "text-yellow-500"
                    }`}
                  >
                    {r.verified ? "✓ 已确认" : "△ 未证实"}
                  </span>
                </div>
                <p className="text-faint-paper text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── 社区关注度（对照 EN CharacterPopularity）── */}
        <div className="mt-16">
          <h2 className="font-archive text-2xl md:text-3xl mb-3">社区关注度</h2>
          <p className="text-faint-paper text-sm mb-6">
            基于社区讨论与 YouTube 播放量。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {interest.map((item, i) => (
              <div key={i} className="border border-dark-border p-4 flex items-start gap-3">
                <span className="font-label text-xs text-circus-red shrink-0">{item.char}</span>
                <span className="text-faint-paper text-xs leading-relaxed">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── 角色路线（对照 EN CharacterRouteHub）── */}
        <div className="mt-16">
          <h2 className="font-archive text-2xl md:text-3xl mb-3">角色路线</h2>
          <p className="text-faint-paper text-sm mb-6">
            The Freak Circus 中已确认的角色路线与 Day 2 角色。The Doctor、Jester 和
            Ticket Taker 于 Day 2 更新（{DAY2_RELEASE_DATE}）加入。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {routes.map((r) => (
              <div key={r.name} className="border border-dark-border p-6 flex flex-col">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 self-start mb-3">
                  {r.status}
                </span>
                <h3 className="font-archive text-xl mb-2">{r.name}</h3>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{r.desc}</p>
                <Link
                  href={r.href}
                  className="font-label text-[0.6rem] tracking-widest text-circus-red mt-4 hover:opacity-80"
                >
                  查看角色 →
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* ── 角色结局（对照 EN CharacterEndingsHub）── */}
        <div className="mt-16">
          <h2 className="font-archive text-2xl md:text-3xl mb-3">角色结局</h2>
          <p className="text-faint-paper text-sm mb-6">
            当前版本共 {ENDINGS_CONFIRMED} 个已确认结局（&quot;Missing&quot;），开发者已公布{" "}
            {ENDINGS_PLANNED} 个计划结局，但均未实装。
          </p>
          <div className="border border-dark-border p-6 space-y-4">
            {endingsRows.map((row) => (
              <div key={row.name} className="flex items-start gap-3">
                <span className="font-label text-xs text-circus-red shrink-0 w-24">{row.name}</span>
                <span className="text-faint-paper text-sm leading-relaxed">{row.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── 社区推测（对照 EN CharacterTheories）── */}
        <div className="mt-16">
          <h2 className="font-archive text-2xl md:text-3xl mb-3">社区推测</h2>
          <p className="text-faint-paper text-sm mb-6">
            玩家社区的角色相关推测。均未经开发者确认。
          </p>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-label text-xs text-circus-red">{t.char}</span>
                  <span className="font-label text-[0.55rem] tracking-widest text-yellow-500">
                    🧠 推测
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── 延伸探索（对照 EN CharacterRecommendations）── */}
        <div className="mt-16">
          <h2 className="font-archive text-2xl md:text-3xl mb-3">延伸探索</h2>
          <p className="text-faint-paper text-sm mb-6">跨角色推荐——发现你可能错过的关联。</p>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.from} className="border border-dark-border p-6">
                <p className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">
                  {rec.text}
                </p>
                <div className="flex flex-wrap gap-3">
                  {rec.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 最常见问题（对照 EN MostSearchedQuestions）── */}
        <div className="mt-16">
          <h2 className="font-archive text-2xl md:text-3xl mb-6">最常见问题</h2>
          <div className="space-y-4">
            {questions.map((item, i) => (
              <div key={i} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{item.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── 角色常见问题（对照 EN CharacterFAQ）── */}
        <div className="mt-16">
          <h2 className="font-archive text-2xl md:text-3xl mb-6">角色常见问题</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{faq.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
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
