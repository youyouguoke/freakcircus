import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { HARLEQUIN_HEIGHT, HARLEQUIN_EYES, HARLEQUIN_GENDER, HARLEQUIN_ARCHETYPE } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--harlequin)";

export const metadata: Metadata = {
  title: "Harlequin — 怪诞马戏团（The Freak Circus）角色指南：“Missing”结局与路线",
  description:
    "Harlequin 是怪诞马戏团（The Freak Circus）的两位主要角色之一，也是与已确认结局“Missing”相关的路线角色。查看已核实事实、Day 1–2 出场信息与路线情报。",
  keywords: [
    "The Freak Circus Harlequin",
    "怪诞马戏团 Harlequin",
    "Harlequin 角色指南",
    "Harlequin 路线",
    "The Freak Circus 角色",
    "Missing 结局",
  ],
  openGraph: {
    title: "Harlequin — 怪诞马戏团（The Freak Circus）角色指南：“Missing”结局与路线",
    description:
      "Harlequin 是怪诞马戏团（The Freak Circus）的两位主要角色之一，也是与已确认结局“Missing”相关的路线角色。查看已核实事实、Day 1–2 出场信息与路线情报。",
    type: "article",
    url: "https://freak-circus.com/zh/characters/harlequin",
  },
  alternates: { canonical: "https://freak-circus.com/zh/characters/harlequin" },
};

const profile = {
  role: "表演者 THE PERFORMER",
  status: "ACTIVE",
  route: "AVAILABLE",
  endings: "已确认 1 个（Missing）+ 规划中 1 个",
};

const heroStats = [
  { label: "身高", value: HARLEQUIN_HEIGHT },
  { label: "眼睛", value: `毒绿色 ${HARLEQUIN_EYES}` },
  { label: "结局", value: profile.endings },
  { label: "性别", value: `男 ${HARLEQUIN_GENDER}` },
  { label: "原型", value: `魅惑的对手 ${HARLEQUIN_ARCHETYPE}` },
  { label: "生日", value: "未官方公开" },
];

const verifiedFacts = [
  {
    title: "Harlequin 是两位主要角色之一",
    desc: "在 Day 1 与 Pierrot 一同登场，是游戏中两条主要角色路线之一。",
  },
  {
    title: "结局“Missing”与 Harlequin 相关",
    desc: "这是任何官方或 wiki 来源中唯一按名字确认的结局。社区报告与 YouTube 实况视频均可佐证。",
  },
  {
    title: "Harlequin 杀死了 Columbina",
    desc: "Harlequin 毒死了 Columbina 并吃掉了她（Pierrot 的前搭档）。这是推动 Pierrot 与 Harlequin 对立的核心事件。",
  },
  {
    title: "Day 2 帐篷剧情存在",
    desc: "Harlequin 在 Day 2 有帐篷场景。具体触发条件与对话分支尚未核实。",
  },
];

const unverifiedReports = [
  {
    title: "“You again”轮回对话",
    desc: "有玩家报告在重复游玩时听到 Harlequin 说“You again”。这句台词是真实游戏内容还是社区杜撰，尚未核实。",
  },
  {
    title: "挑衅型 vs 滑稽型选项系统",
    desc: "社区成员描述对话选项会在 playful 与 aggressive 语气之间切换。这些选项是否导向不同结果，尚未核实。",
  },
  {
    title: "多条结局路径",
    desc: "Harlequin 的路线在当前版本中（除已确认的“Missing”之外）是否有多条结局，尚属未知。",
  },
];

const evidenceRows: {
  fact: string;
  status: "VERIFIED" | "SUPPORTED" | "COMMUNITY" | "UNVERIFIED";
  statusLabel: string;
  statusClass: string;
  detail: string;
}[] = [
  {
    fact: "两位主要角色之一，自 v0.2 原型的 Day 1 起就存在",
    status: "VERIFIED",
    statusLabel: "✓ 已确认",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "itch.io 官方页面列出了含 Day 1 内容的 v0.2 原型；Harlequin 自 Day 1 起与 Pierrot 一同登场。来源：itch-page。核查于 2026-09-18。",
  },
  {
    fact: "在 Day 2 有帐篷场景",
    status: "VERIFIED",
    statusLabel: "✓ 已确认",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "Day 2 于 2025-12-03 正式发布，本页记录了 Harlequin 的 Day 2 帐篷内容。核查于 2026-09-18。",
  },
  {
    fact: "杀死了 Columbina（下毒并吃掉她），是与 Pierrot 对立的起源",
    status: "SUPPORTED",
    statusLabel: "◐ 社区报告",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "通过 Day 2（2025-12-03 发布）的 Columbina 传说在游戏中呈现；除游戏本体外无开发者声明。核查于 2026-09-18。",
  },
  {
    fact: "itch.io 上列有一个 Harlequin 的规划结局",
    status: "VERIFIED",
    statusLabel: "✓ 已确认",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "itch.io 的“What is planned?”部分列出了 Harlequin 结局；当前版本尚未实装。来源：itch-page。核查于 2026-09-18。",
  },
  {
    fact: "男性，187cm，毒绿色眼睛",
    status: "SUPPORTED",
    statusLabel: "◐ 社区报告",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "本页引用的外形细节（性别依据 VNDB 列表，非官方开发者来源）。社区报告；未经官方材料独立核实。",
  },
  {
    fact: "结局“Missing”与 Harlequin 的路线相关",
    status: "COMMUNITY",
    statusLabel: "◐ 社区报告",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail:
      "本站的 walkthrough 页面将该关联描述为社区观察；无官方来源确认此关联。来源：本站 guide/社区报告。",
  },
  {
    fact: "轮回感知——“You again”台词与重复游玩时变化的对话",
    status: "UNVERIFIED",
    statusLabel: "△ 未证实",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "仅玩家报告；该台词是真实游戏内容还是社区杜撰，尚未核实。社区报告。",
  },
];

const endings = [
  {
    name: "Missing（坏结局）",
    type: "CONFIRMED",
    typeLabel: "已确认 CONFIRMED",
    confirmed: true,
    desc: "唯一按名字确认的结局。与 Harlequin 的路线相关。多数玩家会在首次通关时遇到。",
  },
  {
    name: "Harlequin 结局（规划中）",
    type: "PLANNED",
    typeLabel: "规划中 PLANNED",
    confirmed: false,
    desc: "开发者列入 itch.io 的“What is planned?”部分。当前版本尚未实装。",
  },
];

const personalityTraits = [
  {
    title: "混乱能量",
    desc: "Harlequin 的对话在滑稽搞笑与真正的威胁之间不可预测地切换。玩家永远无法确定自己面对的是哪一个版本。",
  },
  {
    title: "危险的对手",
    desc: "被描述为“一个魅力十足的对手，把每次互动都变成危险的试探”。她与 Pierrot 争夺玩家的注意力。",
  },
  {
    title: "由 Columbina 传说驱动",
    desc: "Day 2 的 Columbina 传说揭示 Harlequin 杀死了 Columbina（下毒并吃掉了她）。该事件是 Pierrot 与 Harlequin 对立的起源。",
  },
  {
    title: "男性角色",
    desc: "Harlequin 为男性（VNDB 确认）。由于“危险的对手”这一描述，部分社区成员最初误以为其性别相反。",
  },
];

const theories = [
  {
    title: "Harlequin 记得之前的轮回",
    status: "UNVERIFIED",
    statusLabel: "△ 未证实",
    partial: false,
    desc: "部分玩家报告重复游玩时对话会发生变化。Harlequin 是否具有类似 Pierrot 的“轮回感知”，尚未核实。",
  },
  {
    title: "Columbina 之死驱动一切",
    status: "PARTIALLY VERIFIED",
    statusLabel: "◐ 部分证实",
    partial: true,
    desc: "Columbina 传说确认出现在 Day 2。Harlequin 杀死了 Columbina，这解释了与 Pierrot 的核心对立。这是关于游戏叙事结构支持度最高的理论。",
  },
];

const relatedLinks = [
  { l: "Pierrot 角色", h: "/characters/pierrot" },
  { l: "Columbina（已故）", h: "/characters/columbina" },
  { l: "全部结局", h: "/endings" },
  { l: "理论推测", h: "/theories" },
  { l: "Harlequin 路线 Walkthrough", h: "/walkthroughs/harlequin-true-route" },
];

const decisionLinks = [
  {
    label: "查看路线情报",
    href: "/walkthroughs/harlequin-true-route",
    note: "Harlequin 路线与 Missing 结局背景的社区 walkthrough",
  },
  {
    label: "查看结局状态",
    href: "/guides/endings",
    note: "全游戏已确认与规划中的结局对照",
  },
  {
    label: "相关 Walkthrough",
    href: "/walkthroughs/day-1",
    note: "Day 1 中导向“Missing”坏结局的选项",
  },
  {
    label: "提交证据",
    href: "/zh/contribute",
    note: "帮助我们核实关于本角色的各种说法",
  },
];

const faqData = [
  {
    question: "怪诞马戏团（The Freak Circus）里的 Harlequin 是谁？",
    answer:
      "Harlequin 是怪诞马戏团（The Freak Circus）的两位主要角色之一，在 Day 1 作为 Pierrot 的危险对手登场。他被描述为善于操控、执念深重，与玩家角色形成三角关系。",
  },
  {
    question: "Harlequin 相关结局有哪些？",
    answer:
      "已确认的坏结局“Missing”与 Harlequin 的路线相关，这是任何官方来源中唯一按名字确认的结局。开发者还公布了一个 Harlequin 的规划结局，但尚未实装，也没有任何细节。所谓「开放式结局」类别并不存在。",
  },
  {
    question: "Harlequin 可以攻略吗？",
    answer:
      "Harlequin 是怪诞马戏团（The Freak Circus）的主要角色路线之一。游戏根据玩家选择产生分支，Harlequin 的路线是与 Pierrot 并列的主要故事线之一。",
  },
  {
    question: "镜子场景（Mirror Scene）是什么？",
    answer:
      "镜子场景是 Day 2 的关键剧情节点，多个 YouTube 实况视频确认其存在。它似乎是涉及 Pierrot 与 Harlequin 对立的剧情转折点。",
  },
  {
    question: "Harlequin 与 Pierrot 是什么关系？",
    answer:
      "Harlequin 与 Pierrot 是对手。Day 2 的 Columbina 传说揭示了他们敌意的背景故事。这份对立是游戏的核心剧情元素。",
  },
];

export default function ZhHarlequinPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/harlequin-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div>
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span className="inline-block w-8 h-px" style={{ background: accent }} /> 档案编号 02
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                HARLEQUIN
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                {profile.role}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  状态：{profile.status}
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  路线：{profile.route}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
              {heroStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {item.label}
                  </div>
                  <div className="text-paper text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                对象分析
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Harlequin 是谁？
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  快速回答
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Harlequin</strong>
                  身高 187cm，有一双毒绿色的眼睛。她是 Pierrot
                  的危险对手，也是与已确认坏结局“Missing”相关的角色。Harlequin
                  杀死了 Columbina（下毒并吃掉了她），这是推动 Pierrot 与 Harlequin
                  对立的核心事件。
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Harlequin 是怪诞马戏团（The Freak Circus）的两位主要角色之一，在 Day 1
                登场。她被描述为一个魅力十足的对手，把每次互动都变成危险的试探。Day 2
                的 Columbina 传说揭示了她与 Pierrot 冲突的背景故事。
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                已确认的结局“Missing”与 Harlequin
                的路线相关。开发者还在 itch.io 上列出了 Harlequin
                的一个规划结局，但尚未实装。
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/harlequin-hero-new.webp"
                  alt="Harlequin 角色立绘"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">对象肖像</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ VERIFIED FACTS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              已核实事实
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              我们确切知道的
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {verifiedFacts.map((fact, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="font-label text-[0.55rem] mb-2 text-status-confirmed">
                    ✓ 已确认
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{fact.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{fact.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ UNVERIFIED ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              未核实报告
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              社区报告
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500 mb-6">
              <p className="text-on-surface/60 text-sm">
                以下细节来自社区成员报告，未经独立核实。
              </p>
            </div>
            <div className="space-y-4">
              {unverifiedReports.map((r, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{ borderLeft: "3px solid var(--status-unverified)" }}
                >
                  <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                    △ 未证实
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              证据矩阵
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              我们到底确切知道什么？
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                事实 / 状态 — 点击一行查看依据
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${r.statusClass}`}
                          data-evidence-status={r.status}
                        >
                          {r.statusLabel}
                        </span>
                        <span className="text-faint-paper text-xs group-open:hidden">+</span>
                        <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ ENDINGS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              结局目录
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Harlequin 路线的结局
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {endings.map((e, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{
                    borderLeft: `3px solid ${e.confirmed ? "var(--status-confirmed)" : "var(--status-likely)"}`,
                  }}
                >
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{
                      color: e.confirmed ? "var(--status-confirmed)" : "var(--status-likely)",
                      border: `1px solid ${e.confirmed ? "rgba(76,175,110,0.3)" : "rgba(196,154,60,0.3)"}`,
                      background: e.confirmed
                        ? "rgba(76,175,110,0.08)"
                        : "rgba(196,154,60,0.08)",
                    }}
                  >
                    {e.typeLabel}
                  </span>
                  <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-dim-paper text-xs mt-6">
              来源：itch.io（garula.itch.io/the-freak-circus）——“Current Features”与“What is
              planned?”
            </p>
          </div>
        </section>

        {/* ═══ PERSONALITY ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              行为分析
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              性格分析
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ THEORIES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              社区理论
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              相关理论
            </h2>
            <div className="space-y-4">
              {theories.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.partial
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      {t.statusLabel}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/zh/theories" className="font-label text-[0.55rem] text-primary hover:underline">
                查看全部理论 →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ RELATED ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              相关档案
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
                <Link
                  key={lnk.h}
                  href={lnk.h}
                  className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
                >
                  {lnk.l}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ DECISION LINKS ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              从这里还能做什么？
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              继续你的调查
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {decisionLinks.map((l) => (
                <Link key={l.href + l.label} href={l.href} className="group block">
                  <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                        {l.label}
                      </span>
                      <span className="text-circus-red text-sm">→</span>
                    </div>
                    {l.note && (
                      <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              常见问题
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              问答
            </h2>
            <div className="space-y-3">
              {faqData.map((f, i) => (
                <details key={i} className="group archive-card">
                  <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                    <span className="pr-4">{f.question}</span>
                    <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                      [+]
                    </span>
                    <span
                      className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                      style={{ color: accent }}
                    >
                      [−]
                    </span>
                  </summary>
                  <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                    {f.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-void-black px-4 md:px-12 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <p className="text-faint-paper text-xs leading-relaxed">
                {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
              </p>
              <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
                <Link href="/zh/" className="text-circus-red hover:opacity-80">
                  ← 返回中文首页
                </Link>
                <Link
                  href="/characters/harlequin"
                  className="text-faint-paper hover:text-paper"
                >
                  ENGLISH VERSION
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>

      <ContinueExploring lang="zh" />
      <Footer />
    </main>
  );
}
