import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--ticket-taker)";

const ZH_ENDINGS_STATUS_SENTENCE = `当前版本共有 ${ENDINGS_CONFIRMED} 个已确认结局（"Missing"）。开发者在 itch.io 上列出了 ${ENDINGS_PLANNED} 个计划中的结局，但尚未实装任何一项。`;

export const metadata: Metadata = {
  title: "Ticket Taker — 怪胎马戏团（The Freak Circus）角色指南与路线状态 | 中文",
  description:
    "Ticket Taker 是玩家首先在怪胎马戏团（The Freak Circus）入口处遇到的神秘守门人。查看已确认出场、Day 1–2 相关信息以及当前路线状态。",
  keywords: [
    "The Freak Circus Ticket Taker",
    "Ticket Taker 指南",
    "怪胎马戏团 角色",
    "检票员",
    "角色分析",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/characters/ticket-taker" },
};

/* ─── 现场报告 ─── */
const fieldReports = [
  {
    scene: "社区报告的目击",
    detail:
      "有玩家报告在马戏团入口以及与镜子相关的场景中遇到过 Ticket Taker。这些遭遇究竟代表一条专属路线，还是整体叙事结构的一部分，尚未证实。",
    confidence: "unverified",
  },
  {
    scene: "镜子场景",
    detail:
      "有社区成员描述过一个场景：玩家看到自己戴着 Ticket Taker 的面具。这究竟是已确认的游戏机制，还是玩家的解读，尚未在当前版本中得到核实。",
    confidence: "unverified",
  },
];

/* ─── 人物关系 ─── */
const connections = [
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "未确认的联系",
    detail:
      "两个角色都出现在 Day 2 的内容中。他们之间是否存在更深的叙事联系，属于未经证实的社区猜想。",
    confidence: "unverified",
  },
  {
    name: "Jester",
    href: "/characters/jester",
    relation: "推测的联系",
    detail:
      "有社区成员猜测 Ticket Taker 与 Jester 之间可能存在联系，因为两者都出现在其他角色路线的边缘。他们是否是同一实体、有所关联，还是完全独立，尚未证实。",
    confidence: "unverified",
  },
  {
    name: "全部角色",
    href: "/characters",
    relation: "叙事存在感",
    detail:
      "Ticket Taker 似乎存在于马戏团叙事的边界上。这究竟构成与所有角色的联系，还是一种独立的叙事功能，尚未证实。",
    confidence: "unverified",
  },
];

const badgeCls =
  "font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8";

/* ─── 证据矩阵 ─── */
const evidenceRows = [
  {
    fact: "在 Day 2 更新（2025-12-03 发布）中被正式引入",
    status: "VERIFIED",
    label: "✓ 已确认",
    cls: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      '官方开发日志 "Almost there!"（2025 年 11 月）：Day 2 更新正式引出 Ticket Taker，与 Jester 和 The Doctor 一同登场。Day 2 发布日期 2025-12-03，依据站点事实记录。来源：devlog-almost-there、site-facts。核对于 2026-09-18。',
  },
  {
    fact: "出现在 Day 1 \"Missing\" 坏结局场景中",
    status: "SUPPORTED",
    label: "◐ 社区报告",
    cls: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      '同一篇开发日志提到玩家"可能还记得" Ticket Taker 来自 Missing 坏结局；依据两份独立的 Day 1 攻略，Missing 是唯一已确认的 Day 1 结局。来源：devlog-almost-there、guide-day1-missing。核对于 2026-09-18。',
  },
  {
    fact: "没有与 Ticket Taker 专属路线相关联的已确认结局",
    status: "VERIFIED",
    label: "✓ 已确认",
    cls: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      'itch.io "Current Features" 列出 v0.2 恰好有 1 个坏结局；全站结局状态为 1 个已确认（"Missing"，Day 1）+ 4 个计划中。不存在任何已实装的 Ticket Taker 路线结局。来源：itch-page。核对于 2026-09-18。',
  },
  {
    fact: "在马戏团入口以及与镜子相关的场景中被遇到",
    status: "COMMUNITY",
    label: "◐ 社区报告",
    cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail:
      "来自本页的玩家报告（现场报告部分）。未经独立核实，开发者也未置评。社区报告。",
  },
  {
    fact: "与 Jester 或 The Doctor 存在同一身份或更深层的联系",
    status: "THEORY",
    label: "🧠 推测",
    cls: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail:
      "社区猜想，记录于本页的人物关系部分。官方没有任何表态。",
  },
  {
    fact: "对玩家或游戏结构具有元认知",
    status: "THEORY",
    label: "🧠 推测",
    cls: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail:
      "基于该角色\"边界\"定位的解读性猜想。官方没有任何表态。",
  },
  {
    fact: "Ticket Taker 是否拥有专属路线",
    status: "UNKNOWN",
    label: "△ 未证实",
    cls: "text-faint-paper border-dark-border bg-dark-border/20",
    detail:
      "档案标注 ROUTE: NOT CONFIRMED；没有任何官方来源确认或否认 v0.2 中存在专属路线。核对于 2026-09-18。",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Ticket Taker 在 The Freak Circus 中是谁？",
    answer:
      "Ticket Taker 是一个出现在 The Freak Circus 叙事边界的角色。有社区成员报告在马戏团入口和与镜子相关的场景中遇到过 Ticket Taker。Ticket Taker 是否拥有专属路线、特定结局或更深的叙事意义，尚未证实。",
  },
  {
    question: "Ticket Taker 有专属路线吗？",
    answer:
      "Ticket Taker 是否拥有包含特定结局的专属可玩路线，尚未证实。社区成员对隐藏机制有所猜测，但不存在任何独立核实。开发者未确认过 Ticket Taker 路线。",
  },
  {
    question: "Ticket Taker 和 The Doctor 有联系吗？",
    answer:
      "两个角色都出现在 Day 2 的内容中。他们之间是否有更深的联系，属于未经证实的社区猜想。关于共享外貌特征或声音模式的说法均未证实。",
  },
  {
    question: "Ticket Taker 和 Jester 是同一个角色吗？",
    answer:
      "社区争论仍在继续。一些理论者认为 Ticket Taker 和 Jester 是同一实体的不同形态；另一些人则认为他们是角色各异、职责独立的两个实体。官方没有任何确认。",
  },
  {
    question: "镜子场景是什么？",
    answer:
      "有社区成员描述过一个场景：玩家看到自己戴着 Ticket Taker 的面具。这究竟是已确认的游戏机制，还是玩家的解读，尚未在当前版本中得到核实。一些玩家将其与时间循环理论联系起来，但这种联系同样属于推测。",
  },
  {
    question: "Ticket Taker 有结局吗？",
    answer: `${ZH_ENDINGS_STATUS_SENTENCE} 是否有结局专门与 Ticket Taker 相关，尚未证实。完整结局列表请见结局档案（Endings Archive）。`,
  },
  {
    question: "Ticket Taker 长什么样？",
    answer:
      "开发者尚未公布任何官方确认的视觉描述。游戏内立绘显示的是一个与马戏团入口相关联的身影，除此之外的具体细节均未证实。",
  },
  {
    question: "Ticket Taker 在故事中扮演什么角色？",
    answer:
      "Ticket Taker 似乎在叙事中扮演着边界或门槛角色。这一角色是否具有更深层的意义、元叙事含义，或与其他角色的联系，属于未经证实的社区猜想。",
  },
];

export default function ZhTicketTakerPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ 首屏 ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/tickettaker-hero-new.webp"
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
                档案 06
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                TICKET TAKER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                守门人
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  状态：活跃
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  路线：未确认
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {[
                { label: "角色", value: "守门人" },
                { label: "存在感", value: "边界" },
                { label: "路线", value: "未确认" },
                { label: "认知度", value: "★★★★☆" },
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

        {/* ═══ 角色解析 ═══ */}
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
                Ticket Taker 是谁？
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  快速答案
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Ticket Taker</strong>{" "}
                  是一个出现在 The Freak Circus
                  叙事边界的角色。有社区成员报告在马戏团入口和与镜子相关的场景中遇到过
                  Ticket Taker。Ticket Taker
                  是否拥有专属路线、特定结局或更深的叙事意义，尚未证实。
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Ticket Taker
                存在于叙事的边缘——在门槛时刻出现，而不是出现在专属的故事序列中。一些社区成员猜测他与
                Jester 或 The Doctor
                存在联系，但这些联系仍属于未经证实的猜想。
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/tickettaker-hero-new.webp"
                  alt="Ticket Taker 立绘"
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

        {/* ═══ 现场报告 ═══ */}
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
              现场报告
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              社区目击场景
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              由社区报告、涉及 Ticket Taker
              的场景。这些场景来自玩家报告，但未经独立核实，未在当前游戏版本中确认。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {fieldReports.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <span className={badgeCls}>△ 未证实</span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 角色档案 ═══ */}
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
                      叙事角色
                    </div>
                    <p className="text-faint-paper text-sm">
                      Ticket Taker
                      似乎在叙事中扮演着边界或门槛角色。这一角色是否具有更深层的意义，尚未证实。
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      认知度
                    </div>
                    <p className="text-faint-paper text-sm">
                      一些玩家将 Ticket Taker
                      的定位解读为对玩家的元认知，但这仍属于未经证实的猜想。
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
                    { l: "代号", v: "Ticket Taker" },
                    { l: "分类", v: "马戏团实体" },
                    { l: "角色", v: "守门人" },
                    { l: "已确认结局", v: "无" },
                    { l: "已知出场", v: "Day 1 入口、Day 2 内容" },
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

        {/* ═══ 人物关系 ═══ */}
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
              关系网络
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              人物关系
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Ticket Taker 与其他角色之间的推测关系。所有联系均属于未经证实的社区猜想。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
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
                    <span className={badgeCls}>△ 未证实</span>
                  </div>
                  <div className="font-label text-[0.55rem] text-faint-paper">
                    {c.relation}
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {c.detail}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    查看档案 →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 证据矩阵 ═══ */}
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
                事实 / 状态 — 点击行查看依据
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${r.cls}`}
                        >
                          {r.label}
                        </span>
                        <span className="text-faint-paper text-xs group-open:hidden">
                          +
                        </span>
                        <span className="text-faint-paper text-xs hidden group-open:inline">
                          −
                        </span>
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

        {/* ═══ 全部结局 ═══ */}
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
              结局状态
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              全部结局
            </h2>
            <div
              className="archive-card"
              style={{ borderLeft: `3px solid ${accent}` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  无已确认结局
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Ticket Taker
                没有任何与专属路线相关联的已确认结局。是否有结局专门与
                Ticket Taker 相关，尚未证实。
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circus 目前共记录 {ENDINGS_TOTAL}{" "}
                个结局（已确认 {ENDINGS_CONFIRMED}{" "}
                个）。完整列表请见{" "}
                <Link
                  href="/endings"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  结局档案
                </Link>
                。
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 粉丝理论 ═══ */}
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
              理论关联
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              粉丝理论
            </h2>
            <div
              className="archive-card"
              style={{ borderLeft: `3px solid ${accent}` }}
            >
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                社区成员对 Ticket Taker
                在叙事中的角色提出了各种猜想，包括时间循环、与其他角色的同一身份，以及元叙事意义等理论。这些理论是否正确，尚未证实。
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                完整的社区理论列表请见{" "}
                <Link
                  href="/zh/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  理论中心
                </Link>
                。
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 相关档案 ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-4"
              style={{ color: accent }}
            >
              相关档案
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { l: "全部角色", h: "/characters" },
                { l: "The Doctor", h: "/characters/doctor" },
                { l: "Jester", h: "/characters/jester" },
                { l: "全部理论", h: "/theories" },
                { l: "全部结局", h: "/endings" },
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

        {/* ═══ 下一步 ═══ */}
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
              从这里还能去哪里？
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              继续你的调查
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  label: "查看路线信息",
                  href: "/walkthroughs/day-2",
                  note: "Ticket Taker 被正式引出的 Day 2 内容",
                },
                {
                  label: "Day 1 攻略",
                  href: "/walkthroughs/day-1",
                  note: "\"Missing\" 坏结局的背景",
                },
                {
                  label: "查看结局状态",
                  href: "/guides/endings",
                  note: "全游戏已确认与计划中的结局",
                },
                {
                  label: "提交证据",
                  href: "/zh/contribute",
                  note: "帮助我们核实关于该角色的说法",
                },
              ].map((l) => (
                <Link key={l.href + l.label} href={l.href} className="group block">
                  <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                        {l.label}
                      </span>
                      <span className="text-circus-red text-sm">→</span>
                    </div>
                    <p className="text-faint-paper text-xs mt-2 leading-relaxed">
                      {l.note}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 常见问题 ═══ */}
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

        {/* ═══ 页脚注释条 ═══ */}
        <section className="bg-archive-black px-4 md:px-12 pb-12">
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
                  href="/characters/ticket-taker"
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
