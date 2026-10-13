import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { ENDINGS_CONFIRMED, ENDINGS_TOTAL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--jester)";

export const metadata: Metadata = {
  title: "Jester（The Freak Circus）— 角色指南与路线状态 | 怪胎马戏团",
  description:
    "Jester 是怪胎马戏团（The Freak Circus）Day 2 中的角色，目前没有已确认的可玩路线或结局。查看已知出场、已核实状态与社区报告。",
  keywords: [
    "The Freak Circus Jester",
    "怪胎马戏团 Jester",
    "Jester 角色指南",
    "The Freak Circus 角色",
  ],
  openGraph: {
    title: "Jester（The Freak Circus）— 角色指南与路线状态",
    description:
      "Jester 是怪胎马戏团（The Freak Circus）Day 2 中的角色，目前没有已确认的可玩路线或结局。查看已知出场、已核实状态与社区报告。",
    type: "article",
    url: "https://freak-circus.com/zh/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/zh/characters/jester" },
};

const profile = {
  role: "THE TRICKSTER",
  status: "UNKNOWN",
  route: "NOT CONFIRMED",
};

/* ─── Day 2 sightings ─── */
const day2Sightings = [
  {
    scene: "社区报告的目击记录",
    detail:
      "玩家报告在多个 Day 2 场景中遇到过 Jester，包括镜厅（Mirror Hall）的倒影与边缘性出场。具体场景细节与机制尚未对照当前游戏版本核实。",
    badge: "UNVERIFIED",
  },
  {
    scene: "叙事层面的存在",
    detail:
      "Jester 似乎存在于其他角色故事线的边缘，以评论而非直接行动的方式出现。这究竟是独立路线，还是整体叙事结构的一部分，尚未确认。",
    badge: "UNVERIFIED",
  },
];

/* ─── Character connections ─── */
const connections = [
  {
    name: "Ticket Taker",
    href: "/characters/ticket-taker",
    relation: "推测性关联",
    detail:
      "社区成员推测 Jester 与 Ticket Taker 之间可能存在关联，因为两者都出现在其他角色路线的边缘。两者是同一存在、相互关联，还是完全独立，均未证实。",
    badge: "UNVERIFIED",
  },
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "未经证实的互动",
    detail:
      "部分社区报告暗示 Jester 与 The Doctor 可能在 Day 2 内容中存在互动。任何关联的性质与意义均未证实。",
    badge: "UNVERIFIED",
  },
  {
    name: "Columbina",
    href: "/zh/characters/columbina",
    relation: "背景故事引用",
    detail:
      "Jester 可能引用或与 Columbina 的背景故事存在关联。这是否构成有意义的叙事关联，或仅为偶然，尚未证实。",
    badge: "UNVERIFIED",
  },
  {
    name: "Harlequin",
    href: "/characters/harlequin",
    relation: "未经证实的动态",
    detail:
      "社区成员对 Jester 与 Harlequin 之间的关系有过推测。是畏惧、顺从、竞争，还是并无特殊动态，均未证实。",
    badge: "UNVERIFIED",
  },
];

/* ─── Evidence matrix rows ─── */
const evidenceRows = [
  {
    fact: "Jester 在 Day 2 更新中作为新的可互动角色被引入",
    status: "VERIFIED" as const,
    detail:
      "官方开发日志“Almost there!”（2025 年 11 月）：Day 2 更新正式引入 Ticket Taker、Jester 和 The Doctor，Jester 被列为新的可互动角色。Day 2 发布于 2025-12-03。核对于 2026-09-18。",
  },
  {
    fact: "Jester 出现在 Day 1 “Missing”坏结局场景中",
    status: "SUPPORTED" as const,
    detail:
      "开发日志称玩家可能记得三人组“来自 Day 1 的 Missing 坏结局”；据两份独立的 Day 1 攻略，Missing 结局早于 Day 2。核对于 2026-09-18。",
  },
  {
    fact: "Jester 没有与专属路线绑定的已确认结局",
    status: "VERIFIED" as const,
    detail:
      "itch.io“Current Features”列出 v0.2 中恰好有 1 个坏结局（Day 1 的 “Missing” 结局），并计划 4 个结局；没有任何 Jester 路线结局已实现。核对于 2026-09-18。",
  },
  {
    fact: "社区报告的 Day 2 目击记录（镜厅倒影、边缘性出场）",
    status: "COMMUNITY" as const,
    detail: "来自多份独立玩家报告，但尚未对照当前游戏版本核实。社区报告。",
  },
  {
    fact: "游戏数据中存在标注为“JESTER_ROUTE”的占位对话文件，但内容为空",
    status: "COMMUNITY" as const,
    detail:
      "如本案卷所述，基于社区数据挖掘；开发者仅将该路线列为“planned（计划中）”，未给出目标日期。社区报告。",
  },
  {
    fact: "Jester 可能是马戏团的中心操盘手 / 对循环有所察觉",
    status: "THEORY" as const,
    detail: "来自隐晦对话的解释性推测；官方未发表任何说法。",
  },
];

const evidenceBadge: Record<string, { label: string; cls: string }> = {
  VERIFIED: {
    label: "✓ 已确认",
    cls: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  },
  SUPPORTED: {
    label: "◐ 社区报告",
    cls: "text-status-likely border-status-likely/30 bg-status-likely/8",
  },
  COMMUNITY: {
    label: "◐ 社区报告",
    cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  },
  UNVERIFIED: {
    label: "△ 未证实",
    cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  },
  THEORY: {
    label: "🧠 推测",
    cls: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  },
};

function Badge({ level }: { level: string }) {
  const info = evidenceBadge[level] ?? evidenceBadge.UNVERIFIED;
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border whitespace-nowrap ${info.cls}`}>
      {info.label}
    </span>
  );
}

const faqData = [
  {
    question: "Jester 在 The Freak Circus 中是谁？",
    answer:
      "Jester 活动于叙事边缘——观察、评论，并说出充满双关、为理论推演提供养料的台词。与其他角色不同，Jester 没有已确认的路线，只是出现在其他角色故事的余光之中。部分社区成员推测 Jester 可能是马戏团的中心操盘手，但这仍未被证实。",
  },
  {
    question: "Jester 有路线吗？",
    answer:
      "当前版本中没有 Jester 的已确认路线。社区数据挖掘者发现了标注为“JESTER_ROUTE”的占位对话文件，但它们是空的。开发者将 Jester 与 Ticket Taker、The Doctor 和 Boss 一同列为当前不可攻略的角色。",
  },
  {
    question: "Jester 和 Ticket Taker 是同一个人吗？",
    answer:
      "社区争论仍在继续。一些理论家认为 Jester 和 Ticket Taker 是同一存在的不同形态——他们指出两者的对话模式存在重叠，且都出现在其他角色路线的边缘。另一些人则认为两者是角色分工各自独立的实体。官方没有任何确认。可查看完整的 Ticket Taker 角色页进行对比。",
  },
  {
    question: "Day 2 中 Jester 会发生什么？",
    answer:
      "数个 Day 2 场景以边缘但引人注目的方式出现 Jester。社区报告描述了 Jester 出现在镜厅倒影中、Jester 在屏幕上时 UI 文本出现乱码，以及紫色帐篷中一场揭示 Columbina 背景故事元素的木偶戏。⚠️ 这些细节来自多份社区报告，尚未对照当前游戏版本独立核实。",
  },
  {
    question: "Jester 是反派或敌役吗？",
    answer:
      "证据不足以把 Jester 归类为简单的敌役。虽然部分社区来源把 Jester 描述为马戏团的“领袖”或“大反派”，但这些说法来自未经核实的第三方维基，且它们在性别、外貌等基本细节上相互矛盾。Jester 的台词确实带有操控性的潜台词，但 The Freak Circus 里每个角色都是如此。“敌役”这个标签是社区的解读，并非已确认的叙事事实。",
  },
  {
    question: "Jester 长什么样？",
    answer:
      "开发者尚未公布任何官方确认的视觉描述。社区来源的描述相互冲突——有人描述为紫色眼睛和深色长发，另一些人描述的则完全不同。游戏内立绘是一个戴面具的身影，但除此之外的细节，在对照官方角色图或开发者声明核实之前都不可靠。",
  },
  {
    question: "Jester 与其他角色是什么关系？",
    answer:
      "Jester 已确认的互动非常有限。Jester 以边缘方式出现在其他角色的场景中，进行评论而非直接行动。社区理论认为 Jester 与特定角色存在关联——The Doctor（战略上的一致）、Harlequin（Harlequin 可能畏惧或顺从于 Jester）、Ticket Taker（可能共享同一身份）。⚠️ 大部分关系细节都属于推测，来源仅为 1-2 份社区报告。",
  },
  {
    question: "Jester 会打破第四面墙吗？",
    answer:
      "一些玩家将 Jester 的台词解读为元认知——比如“那个正在看着的人”“是你选择来到这里的”这类台词可能指向玩家而非主角。这究竟构成真正的打破第四面墙，还是 Jester 骗子人设的谜语式讲话，存在争议且未经证实。",
  },
  {
    question: "Jester 知道时间循环吗？",
    answer:
      "社区成员注意到 Jester 的台词中包含“又来了？”“你总是在这里开始”这类可能暗示对循环有所察觉的语句。然而，这究竟代表真实的循环意识，还是 Jester 骗子人设的一部分，尚未证实。与 Pierrot 不同，Jester 从未明确说过自己记得过去的游玩过程。",
  },
  {
    question: "Jester 的路线什么时候加入游戏？",
    answer:
      "官方尚未公布任何时间表。Day 3 状态页面将 Jester 的路线列为“planned（计划中）”，没有目标日期。占位文件表明开发者已开始初步工作，但空的对话树说明该路线并未在积极开发中。官方信息发布后我们会更新本页面。",
  },
  {
    question: "Jester 的面具象征什么？",
    answer:
      "面具是贯穿 The Freak Circus 的反复出现的意象，与“面具之下是同一张脸”理论相关——即所有角色可能都是同一存在的碎片。Jester 的面具是所有角色中最遮蔽面容的，理论家们将其解读为要么隐藏着最重要的身份，要么最没有什么可隐藏。完整解析请查看 Lore Archive 的符号学分析。",
  },
  {
    question: "The Freak Circus 有多少个结局？",
    answer: `The Freak Circus 共有 ${ENDINGS_TOTAL} 个记录在案的结局——${ENDINGS_CONFIRMED} 个已确认，${ENDINGS_TOTAL - ENDINGS_CONFIRMED} 个未核实。Jester 没有任何与专属路线相关的已确认结局。完整结局列表请查看 Endings Archive。`,
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "首页", item: "https://freak-circus.com/zh" },
        { "@type": "ListItem", position: 2, name: "角色", item: "https://freak-circus.com/zh/characters" },
        { "@type": "ListItem", position: 3, name: "Jester", item: "https://freak-circus.com/zh/characters/jester" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

const decisionLinks = [
  {
    label: "查看路线信息",
    href: "/walkthroughs/day-2",
    note: "Jester 作为可互动角色被引入的 Day 2 内容",
  },
  {
    label: "查看结局状态",
    href: "/guides/endings",
    note: "全游戏已确认与计划中的结局",
  },
  {
    label: "Day 1 攻略",
    href: "/walkthroughs/day-1",
    note: "Jester 首次出现的 “Missing” 坏结局背景",
  },
  {
    label: "提交证据",
    href: "/zh/contribute",
    note: "帮助我们核实关于该角色的说法",
  },
];

export default function ZhJesterPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/jester-hero-new.webp"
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
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                案卷 05
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                JESTER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                {profile.role}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-unverified border border-status-unverified/30 bg-status-unverified/8">
                  状态：未知
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  路线：未确认
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {[
                { label: "角色", value: "骗子（Trickster）" },
                { label: "存在方式", value: "边缘性" },
                { label: "路线", value: "未确认" },
                { label: "意识", value: "★★★★☆" },
              ].map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {i.label}
                  </div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS JESTER ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span
                  className="inline-block w-6 h-px"
                  style={{ background: accent }}
                />
                对象分析
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Jester 是谁？
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  速答
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Jester</strong> 活动于叙事的边缘——观察、评论，
                  并说出充满双关、为理论推演提供养料的台词。与其他角色不同，Jester
                  没有已确认的路线，只是出现在其他角色故事的余光之中。
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester 是 The Freak Circus 中最神秘的人物。当其他角色都有明确的路线与结局时，
                Jester 存在于页边——短暂出现在其他角色的场景中，留下隐晦的评论，
                然后在玩家能进一步接触之前就消失。部分社区成员推测 Jester
                可能是马戏团的中心操盘手，但这仍未被证实。
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/jester-hero-new.webp"
                  alt="Jester 角色立绘"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    对象立绘
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ DAY 2 SIGHTINGS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              实地报告
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Day 2 目击记录与已知场景
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              社区报告的 Day 2 中 Jester 出场的场景。这些信息来自多份独立玩家报告，
              但尚未对照当前游戏版本独立核实。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {day2Sightings.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <Badge level={s.badge} />
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ CHARACTER PROFILE ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              对象档案
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              角色档案
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  社区评估
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      循环意识
                    </div>
                    <p className="text-faint-paper text-sm">
                      社区成员报告称 Jester 可能表现出对循环的察觉，但这未经证实。
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      威胁等级
                    </div>
                    <p className="text-faint-paper text-sm">
                      Jester 的威胁等级尚不明确——有人认为 Jester 无害，也有人认为 Jester 可能很危险。
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      第四面墙意识
                    </div>
                    <p className="text-faint-paper text-sm">
                      部分玩家将 Jester 的台词解读为元认知，但这仍属于未经证实的推测。
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  分类数据
                </div>
                <div className="space-y-4">
                  {[
                    { l: "代号", v: "Jester" },
                    { l: "分类", v: "未知" },
                    { l: "角色", v: "骗子 / 观察者" },
                    { l: "路线状态", v: "未确认" },
                    { l: "已知关联", v: "所有角色（边缘性）" },
                  ].map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CHARACTER CONNECTIONS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              关系网络图
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              角色关联
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Jester 与其他角色之间已知或理论上推测的关系。置信等级反映有多少独立来源佐证该关联。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {connections.map((c) => (
                <Link
                  key={c.name}
                  href={c.href}
                  className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                      {c.name}
                    </div>
                    <Badge level={c.badge} />
                  </div>
                  <div className="font-label text-[0.55rem] text-faint-paper">
                    {c.relation}
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {c.detail}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    查看角色档案 →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              证据矩阵
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              我们到底知道什么？
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                事实 / 状态 — 点击展开查看依据
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <Badge level={r.status} />
                        <span className="text-faint-paper text-xs">[+]</span>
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

        {/* ═══ 相关理论 ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              理论关联
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              相关理论
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              社区中引用或依赖 Jester 行为与出场的理论。理论条目统一收录在理论中心页面。
            </p>
            <div className="grid md:grid-cols-3 gap-4" />
          </div>
        </section>

        {/* ═══ ALL ENDINGS ═══ */}
        <section className="bg-archive-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              结局状态
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              全部结局
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  无已确认结局
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester 没有任何与专属路线绑定的已确认结局。游戏数据中存在标注为
                “JESTER_ROUTE” 的占位对话文件，但内容为空。开发者将 Jester
                的路线列为“planned（计划中）”，未给出目标日期。
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circus 全角色共有 {ENDINGS_TOTAL} 个记录在案的结局
                （{ENDINGS_CONFIRMED} 个已确认）。完整列表请查看{" "}
                <Link
                  href="/endings"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Endings Archive
                </Link>
                。
              </p>
            </div>
          </div>
        </section>

        {/* ═══ RELATED FILES ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              相关档案
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { l: "全部角色", h: "/characters" },
                { l: "Ticket Taker", h: "/ticket-taker" },
                { l: "全部理论", h: "/theories" },
                { l: "Endings Archive", h: "/endings" },
                { l: "Lore Archive", h: "/lore" },
                { l: "攻略", h: "/walkthroughs" },
              ].map((lnk) => (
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
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              从这里我可以做什么？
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
                    <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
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
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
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

        {/* ═══ FOOTER NOTE ═══ */}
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
                <Link href="/characters/jester" className="text-faint-paper hover:text-paper">
                  ENGLISH VERSION
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>

      <ContinueExploring lang="zh" />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }} />
    </main>
  );
}
