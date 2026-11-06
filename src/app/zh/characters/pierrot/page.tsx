import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { PLAYTIME_LABEL, CURRENT_VERSION, PIERROT_HEIGHT, PIERROT_EYES, PIERROT_ARCHETYPE } from '@/lib/site-facts';
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--pierrot)";

export const metadata: Metadata = {
  title: "Pierrot 角色深挖 — 怪诞马戏团（The Freak Circus）角色与路线指南 | 中文",
  description:
    "Pierrot 是怪诞马戏团（The Freak Circus）的两位主角之一。了解他的 Day 1–2 路线、已确认事实、结局状态，以及他与 Harlequin 恩怨背后的故事。",
  keywords: [
    "The Freak Circus Pierrot",
    "怪诞马戏团 Pierrot",
    "Pierrot 角色",
    "Pierrot 路线攻略",
    "沉默的病娇",
    "198cm",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/characters/pierrot" },
  openGraph: {
    title: "Pierrot 角色深挖 — 怪诞马戏团（The Freak Circus）| 中文指南",
    description:
      "Pierrot 是怪诞马戏团（The Freak Circus）的两位主角之一。了解他的 Day 1–2 路线、已确认事实、结局状态，以及他与 Harlequin 恩怨背后的故事。",
    type: "website",
    url: "https://freak-circus.com/zh/characters/pierrot",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot 角色档案与路线指南 | 怪诞马戏团（The Freak Circus）中文",
    description:
      "Pierrot 角色档案：198cm，金色的眼睛，沉默的病娇。两位主角路线之一。",
  },
};

const charNavItems = [
  { label: "档案", href: "#profile" },
  { label: "路线", href: "#route" },
  { label: "结局", href: "#endings" },
  { label: "性格", href: "#personality" },
  { label: "推测", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const quickStats = [
  { label: "身高", value: PIERROT_HEIGHT },
  { label: "眼睛", value: `金色 ${PIERROT_EYES}` },
  { label: "结局", value: "0 已确认（1 规划中）" },
  { label: "原型", value: `沉默的病娇 ${PIERROT_ARCHETYPE}` },
  { label: "生日", value: "未官方公开" },
];

const routeVerified = [
  "Pierrot 是两位主角路线之一（另一位是 Harlequin）",
  "Day 1 登场，Day 2 帐篷路线中剧情深入",
  "Day 2 的 Columbina 传说解释了他与 Harlequin 的恩怨",
  `社区玩家报告两天合计流程约为 ${PLAYTIME_LABEL}`,
];

const routeUnverified = [
  "当前版本中 Pierrot 是否有多条结局路线：未知",
  "具体的对话触发条件与场景编号尚未经独立核实",
  "「会记住周目的对话」是否存在：社区内仍有争议",
];

const personalityTraits = [
  {
    title: "安静且观察力强",
    text: "Pierrot 的默认状态是安静观察。他只观察、不参与，说话只说碎片般的短句，对玩家选择的反应也是延迟的情绪回应。官方描述为「安静、观察力强，且占有欲极强」。",
  },
  {
    title: "占有欲式依恋",
    text: "当玩家与其他角色互动时，Pierrot 的对话会发生变化。他会提及玩家的缺席、质疑他们的忠诚，并在后续场景中可能直接质问玩家与其他角色的关系。",
  },
  {
    title: "病娇倾向",
    text: "社区分析指出了经典的病娇模式：最初的温柔掩盖着强迫性行为，情感依赖逐渐演变为控制。这属于社区解读。",
  },
  {
    title: "被 Columbina 传说驱动",
    text: "Day 2 的 Columbina 传说为 Pierrot 的行为提供了背景。因为 MC 长得像 Columbina（被 Harlequin 杀害），Pierrot 把他的执念转移到了 MC 身上。",
  },
];

const evidenceRows = [
  {
    fact: "Pierrot 是两位主角路线之一（与 Harlequin 并列），Day 1 登场",
    status: "VERIFIED",
    statusLabel: "✓ 已确认",
    detail:
      "两份独立的 Day 1 攻略都经过了 Day 1 的 Pierrot/Harlequin 内容。来源：guide-day1-missing。核实于 2026-09-18。",
    style: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  },
  {
    fact: "Day 2 的 Columbina 传说解释了他与 Harlequin 的恩怨（Columbina 被 Harlequin 杀害）",
    status: "SUPPORTED",
    statusLabel: "◐ 社区报告",
    detail:
      "Day 2 帐篷内容已由官方开发日志确认（Day 2 更新发布于 2025-12-03，来源：devlog-almost-there）；传说叙事本身记录于本页面及社区攻略中，并非直接引自官方来源。核实于 2026-09-18。",
    style: "text-status-likely border-status-likely/30 bg-status-likely/8",
  },
  {
    fact: "当前版本有 1 个已确认结局（\"Missing\"）外加 4 个规划中的结局；Pierrot 自己的结局属于规划中、尚未实现",
    status: "VERIFIED",
    statusLabel: "✓ 已确认",
    detail:
      "itch.io 官方页面：v0.2 Prototype 在当前特性下列出 1 个坏结局，规划中结局 4 个；Pierrot 的结局出现在「What is planned?」栏目下。来源：itch-page。与 site-facts 中的 ENDINGS_STATUS_SENTENCE 一致。核实于 2026-09-18。",
    style: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  },
  {
    fact: "唯一已确认的结局 \"Missing\"（Day 1）属于 Harlequin 路线，而非 Pierrot 路线",
    status: "SUPPORTED",
    statusLabel: "◐ 社区报告",
    detail:
      "两份独立的 Day 1 攻略确认 \"Missing\" 结局由 Day 1 的选择触发，且 Day 2 没有结局。来源：guide-day1-missing。核实于 2026-09-18。",
    style: "text-status-likely border-status-likely/30 bg-status-likely/8",
  },
  {
    fact: "Pierrot 的对话可能在重复游玩中发生变化（周目感知行为）",
    status: "COMMUNITY",
    statusLabel: "◐ 社区报告",
    detail: "仅有社区报告——未经独立核实，开发者也未对此表态。",
    style: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  },
  {
    fact: "隐藏的计数器或存档机制驱动 Pierrot 的行为",
    status: "THEORY",
    statusLabel: "🧠 推测",
    detail:
      "解读性猜想（例如特定的内存偏移量），没有可复现的证据，官方也未作任何表态。",
    style: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  },
];

const communityTips = [
  "在重大对话选择前存档——有些选择可能会把你锁定进特定路线",
  "注意 Day 2 的 Columbina 传说，它提供了关键背景",
  "Day 1 确立了 Pierrot 与 Harlequin 的对立关系——谨慎选择",
  "多周目可能会展现不同的对话变化（未经证实）",
];

const theories = [
  {
    title: "Pierrot 记得之前的周目",
    status: "UNVERIFIED",
    statusLabel: "△ 未证实",
    desc: "有玩家报告 Pierrot 的对话在重复游玩后会发生变化。关于具体存档机制的说法（例如 0x4A20 处的隐藏计数器）属于未经证实的社区猜想。完整社区讨论见 /theories。",
    amber: false,
  },
  {
    title: "Columbina 之死驱动着一切",
    status: "PARTIALLY VERIFIED",
    statusLabel: "◐ 部分确认",
    desc: "已确认 Columbina 传说出现在 Day 2。它解释了 Pierrot 与 Harlequin 之间的恩怨：Harlequin 杀害了 Pierrot 的前搭档 Columbina。这是驱动整个故事的核心事件。",
    amber: true,
  },
];

const relatedLinks = [
  { label: "Harlequin 角色", href: "/characters/harlequin" },
  { label: "Columbina（已故）", href: "/zh/characters/columbina" },
  { label: "全部结局", href: "/endings" },
  { label: "推测合集", href: "/zh/theories" },
  { label: "Pierrot 路线攻略", href: "/walkthroughs/pierrot-main-route" },
];

const decisionLinks = [
  { label: "查看路线攻略", href: "/walkthroughs/pierrot-main-route", note: "Pierrot 路线逐步攻略" },
  { label: "查看结局状态", href: "/guides/endings", note: "全游戏已确认 vs 规划中的结局" },
  { label: "相关攻略", href: "/walkthroughs/day-2", note: "Columbina 传说出现的 Day 2 帐篷路线" },
  { label: "提交证据", href: "/zh/contribute", note: "帮助我们核实关于该角色的说法" },
];

const faqData = [
  {
    question: "Pierrot 是谁？",
    answer:
      "Pierrot 是一位身高 198cm、金瞳的表演者，被描述为沉默的病娇。在 MC 替正在发马戏团传单的他挡下袭击者之后，他开始对 MC 产生执念。",
  },
  {
    question: "Pierrot 和 Harlequin 之间发生了什么？",
    answer:
      "Pierrot 刺了 Harlequin 5 刀。Harlequin 杀害并吃掉了 Columbina（Pierrot 的前搭档）。因为 MC 长得像 Columbina，Pierrot 对 MC 产生了执念。",
  },
  {
    question: "Pierrot 记得之前的周目吗？",
    answer:
      "一些玩家报告说，Pierrot 的对话在重复游玩后似乎会变化，可能会提及之前的选择。但这尚未经独立核实，关于具体存档机制（如隐藏计数器）的说法都属于未经证实的社区猜想。",
  },
  {
    question: "Pierrot 有已确认的结局吗？",
    answer:
      "没有。当前版本中唯一已确认的结局是 \"Missing\"（与 Harlequin 路线相关）。开发者在 itch.io 上列出了为 Pierrot 规划的一个结局，但尚未实现。",
  },
  {
    question: "Pierrot 是病娇吗？",
    answer:
      "社区分析指出 Pierrot 表现出病娇倾向——占有欲、保护欲、情感依赖，并在玩家与其他角色互动时升级。这属于社区解读，并非官方标签。",
  },
];

export default function ZhPierrotPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* 移动端静态锚点导航 */}
        <nav className="sticky-char-nav md:hidden">
          <div className="flex">
            {charNavItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* ═══ 首屏 ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/pierrot-hero.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="opacity-100 translate-y-0 transition-all duration-1000">
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                档案编号 01
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                PIERROT
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                小丑
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  状态：活跃
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  路线：可用
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl opacity-100 translate-y-0 transition-all duration-1000 delay-300">
              {quickStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {item.label}
                  </div>
                  <div className="text-paper text-sm font-medium">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 animate-fade-in-slow"
            style={{ animationDelay: "1.5s" }}
          >
            <span className="font-label text-dim-paper text-[0.5rem] tracking-[0.3em]">
              下滑
            </span>
            <div className="w-px h-6 bg-gradient-to-b from-dim-paper to-transparent" />
          </div>
        </section>

        {/* ═══ 谁是 PIERROT ═══ */}
        <section
          id="profile"
          className="bg-void-black py-20 md:py-28 px-4 md:px-12"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-5 gap-8 md:gap-12">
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
                  谁是 Pierrot？
                </h2>
                <div
                  className="archive-card mb-6"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div
                    className="font-label text-[0.55rem] mb-2"
                    style={{ color: accent }}
                  >
                    快速回答
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">
                    <strong className="text-paper">Pierrot</strong>
                    是一位身高 198cm、金瞳的表演者，被描述为沉默的病娇。在
                    MC
                    替他挡下袭击者之后，他开始对 MC
                    产生执念。他的前搭档 Columbina 被 Harlequin
                    杀害（下毒并吃掉）。开发者为 Pierrot
                    规划了专属结局，但尚未实现。
                  </p>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">
                  Pierrot 是怪诞马戏团（The Freak
                  Circus）的两位主角之一，Day 1
                  登场。官方描述为安静、观察力强、占有欲极强。Day 2 的
                  Columbina 传说揭示了他与 Harlequin 恩怨背后的往事。
                </p>
                <p className="text-faint-paper text-sm leading-relaxed">
                  部分社区成员报告，Pierrot
                  的对话可能在不同周目之间发生变化，暗示可能存在「周目感知」行为。但具体机制（如隐藏计数器）仍属未经证实的社区猜想。
                </p>
              </div>
              <div className="md:col-span-2">
                <div className="relative overflow-hidden">
                  <img
                    src="/pierrot-hero.webp"
                    alt="Pierrot 肖像"
                    className="w-full object-cover img-cinematic"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="font-label text-[0.5rem] text-faint-paper">
                      对象肖像
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 路线概览 ═══ */}
        <section
          id="route"
          className="bg-archive-black py-20 md:py-28 px-4 md:px-12"
        >
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              路线数据
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              Pierrot 的路线
            </h2>
            <div className="space-y-4 max-w-3xl">
              <div
                className="archive-card"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  ✓ 已确认
                </div>
                <ul className="space-y-2 text-faint-paper text-sm">
                  {routeVerified.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div
                className="archive-card"
                style={{ borderLeft: "3px solid var(--status-unverified)" }}
              >
                <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                  △ 未证实
                </div>
                <ul className="space-y-2 text-faint-paper text-sm">
                  {routeUnverified.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 结局 ═══ */}
        <section
          id="endings"
          className="bg-void-black py-20 md:py-28 px-4 md:px-12"
        >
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
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Pierrot 的结局
            </h2>

            <div
              className="archive-card mb-6"
              style={{ borderLeft: `3px solid ${accent}` }}
            >
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-3">
                规划中——尚未加入游戏
              </div>
              <h3 className="font-archive text-lg text-paper mb-2">
                Pierrot 的结局
              </h3>
              <p className="text-faint-paper text-sm leading-relaxed">
                开发者在官方 itch.io 页面的「What is
                planned?」栏目下列出了为 Pierrot
                规划的一个结局。该结局在当前 {CURRENT_VERSION}{" "}
                版本中<strong>尚未实现</strong>
                。开发者还表示：「剧本仍在创作中，所以结局都还没有完全定下来。」
              </p>
              <p className="text-dim-paper text-xs mt-3">
                来源：itch.io（garula.itch.io/the-freak-circus）
              </p>
            </div>

            <div
              className="archive-card"
              style={{ borderLeft: "3px solid var(--status-unverified)" }}
            >
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                备注
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                当前版本中唯一已确认存在的结局是 \&quot;Missing\&quot;
                （坏结局），它属于 <strong>Harlequin</strong>{" "}
                路线，而非 Pierrot 路线。Pierrot
                的路线在当前版本中是否有任何结局：未证实。
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 性格分析 ═══ */}
        <section
          id="personality"
          className="bg-archive-black py-20 md:py-28 px-4 md:px-12"
        >
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              行为分析
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              性格分析
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((trait) => (
                <div key={trait.title} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">
                    {trait.title}
                  </h3>
                  <p className="text-faint-paper text-sm leading-relaxed">
                    {trait.text}
                  </p>
                </div>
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
                事实 / 状态——点击展开依据
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((row) => (
                  <details key={row.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {row.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          data-evidence-status={row.status}
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${row.style}`}
                        >
                          {row.statusLabel}
                        </span>
                        <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden">
                          [+]
                        </span>
                        <span
                          className="font-label text-[0.55rem] hidden group-open:inline"
                          style={{ color: accent }}
                        >
                          [−]
                        </span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {row.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 社区攻略提示 ═══ */}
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
              社区攻略提示
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              游玩 Pierrot 路线
            </h2>
            <div className="grid md:grid-cols-2 gap-3 max-w-3xl">
              {communityTips.map((step, i) => (
                <div
                  key={step}
                  className="archive-card flex items-start gap-3 py-3 px-4"
                >
                  <span
                    className="font-label text-[0.5rem] shrink-0 mt-0.5"
                    style={{ color: accent }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-faint-paper text-sm">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 相关推测 ═══ */}
        <section
          id="theories"
          className="bg-archive-black py-20 md:py-28 px-4 md:px-12"
        >
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              社区推测
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              相关推测
            </h2>
            <div className="space-y-4">
              {theories.map((t) => (
                <div
                  key={t.title}
                  className="archive-card"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">
                      {t.title}
                    </h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.amber
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      {t.statusLabel}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">
                    {t.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/zh/theories"
                className="font-label text-[0.55rem] text-primary hover:underline"
              >
                查看全部推测 →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ 相关档案 ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              相关档案
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 接下来做什么 ═══ */}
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
              接下来我能做什么？
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              继续你的调查
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {decisionLinks.map((l) => (
                <Link
                  key={l.href + l.label}
                  href={l.href}
                  className="group block"
                >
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

        {/* ═══ FAQ ═══ */}
        <section
          id="faq"
          className="bg-archive-black py-20 md:py-28 px-4 md:px-12"
        >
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
              {faqData.map((f) => (
                <details key={f.question} className="group archive-card">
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
      </article>

      {/* 页脚注释条 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link
              href="/characters/pierrot"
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
