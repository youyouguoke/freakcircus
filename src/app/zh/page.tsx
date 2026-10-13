import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_LEGEND, ZH_FOOTER_NOTE } from "@/i18n/zh";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_EYES,
  HARLEQUIN_HEIGHT,
  ITCH_IO_URL,
  MAIN_CHARACTERS,
  PIERROT_EYES,
  PIERROT_HEIGHT,
  PLANNED_ENDINGS_LIST,
  PLAYTIME_VALUE,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "怪诞马戏团（The Freak Circus）中文指南 — 下载、角色与攻略",
  description:
    "怪诞马戏团（The Freak Circus）中文指南：这是一款游戏而不是电影——游戏介绍、Windows / macOS / Linux / Android 官方下载、角色、结局与 Day 3 的真实开发状态。中文是游戏官方语言之一。粉丝制作，来源可溯。",
  keywords: [
    "The Freak Circus 中文",
    "The Freak Circus 下载",
    "怪诞马戏团 游戏",
    "The Freak Circus Day 3",
    "The Freak Circus 攻略",
    "恐怖视觉小说",
  ],
  openGraph: {
    title: "怪诞马戏团（The Freak Circus）中文指南 — 下载、角色与攻略",
    description:
      "The Freak Circus 中文指南：官方下载、角色、结局与 Day 3 状态。粉丝制作，来源可溯。",
    type: "website",
    url: "https://freak-circus.com/zh",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — 中文指南" }],
  },
  alternates: { canonical: "https://freak-circus.com/zh" },
};

const taskCards = [
  {
    title: "下载与安装",
    desc: "Windows、macOS、Linux 和 Android（官方 APK）。只从 itch.io 下载——没有第三方镜像。",
    href: "/zh/download/",
    cta: "前往下载",
  },
  {
    title: "攻略指南",
    desc: "Day 1 和 Day 2 完整攻略、结局解析与存档机制说明。",
    href: "/zh/guides/",
    cta: "查看指南",
  },
  {
    title: "角色介绍",
    desc: "Pierrot、Harlequin、The Doctor、Jester、Ticket Taker 和 Columbina——哪些是官方确认，哪些只是玩家推测。",
    href: "/zh/characters/",
    cta: "查看角色",
  },
  {
    title: "常见问题",
    desc: "是游戏还是电影？免费吗？有中文吗？时长多少？直接看答案。",
    href: "/zh/faq/",
    cta: "查看 FAQ",
  },
];

const spoilerFreeQuestions = [
  "这是什么类型的游戏？",
  "先玩哪条路线？",
  "单周目流程多长？",
  "免费吗？",
  "该期待什么（无剧透）",
];

const latestUpdates = [
  {
    date: "2026 年 9 月",
    tag: "周边",
    title: "官方周边 — Pierrot 毛绒玩偶与合作",
    desc: "Garula 公布了官方怪诞马戏团周边，包括限时 Pierrot 毛绒玩偶。通过 itch.io 页面发售。",
    href: "https://garula.itch.io/the-freak-circus/devlog/1585532/official-merch-plush-and-partnership",
    source: "itch.io devlog",
    external: true,
  },
  {
    date: "2026 年 8 月",
    tag: "站点更新",
    title: "全站内容核实完成",
    desc: "角色页、理论、背景 lore 与结局已与 itch.io 官方数据交叉核对。杜撰内容已移除。所有页面现使用一致、经核实的信息。",
    href: "/zh/endings/",
    source: "站点更新",
    external: false,
  },
];

const popularPages = [
  {
    num: "01",
    title: "Pierrot 角色指南",
    desc: "Pierrot 完整解析——忧郁的小丑，两条主要角色路线之一。",
    href: "/zh/characters/pierrot/",
    tag: "角色",
  },
  {
    num: "02",
    title: "Harlequin 角色指南",
    desc: "Pierrot 的诱惑型对手。已确认「Missing」坏结局的所在地。",
    href: "/zh/characters/harlequin/",
    tag: "角色",
  },
  {
    num: "03",
    title: "Missing 结局指南",
    desc: "当前版本中唯一已确认的结局。触发条件与剧情细节。",
    href: "/zh/endings/",
    tag: "结局",
  },
  {
    num: "04",
    title: "Day 1 攻略",
    desc: "社区版 Day 1 攻略——角色登场、咖啡馆场景与初次遭遇。",
    href: "/zh/walkthroughs/day-1/",
    tag: "攻略",
  },
  {
    num: "05",
    title: "Columbina — 已故背景角色",
    desc: "不可游玩。被 Harlequin 所杀。她的故事通过 Day 2 的 Columbina 传说讲述。",
    href: "/zh/characters/columbina/",
    tag: "LORE",
  },
  {
    num: "06",
    title: "社区理论",
    desc: "玩家对跨周目对话、循环理论与角色动机的分析。多数仍未被证实。",
    href: "/zh/theories/",
    tag: "理论",
  },
];

const characters = [
  {
    name: "Pierrot",
    role: "小丑",
    caseFile: "01",
    image: "/Pierrot.jpg",
    accent: "var(--pierrot)",
    status: "✓ 已确认",
    desc: `${PIERROT_HEIGHT}，${PIERROT_EYES}色眼睛。安静的占有欲型 yandere。通常是玩家遇到的第一个角色路线。已规划结局但尚未实装。`,
    href: "/zh/characters/pierrot/",
  },
  {
    name: "Harlequin",
    role: "表演者",
    caseFile: "02",
    image: "/Harlequin.jpg",
    accent: "var(--harlequin)",
    status: "✓ 已确认",
    desc: `${HARLEQUIN_HEIGHT}，${HARLEQUIN_EYES}色眼睛。Pierrot 的诱惑型对手。杀死了 Columbina。已确认「Missing」坏结局的所在地。`,
    href: "/zh/characters/harlequin/",
  },
  {
    name: "The Doctor",
    role: "医生",
    caseFile: "03",
    image: "/Doctor.jpg",
    accent: "var(--doctor)",
    status: "✓ 已确认",
    desc: "Day 2 角色。马戏团医生，持有医疗档案。是否有独立路线或结局尚未证实。",
    href: "/zh/characters/doctor/",
  },
  {
    name: "Jester",
    role: "弄臣",
    caseFile: "04",
    image: "/Jester2.png",
    accent: "var(--jester)",
    status: "△ 未证实",
    desc: "Day 2 角色。在叙事边缘活动——观察、评论，说着带有双关含义的台词。",
    href: "/zh/characters/jester/",
  },
  {
    name: "Ticket Taker",
    role: "守门人",
    caseFile: "05",
    image: "/tickettaker.jpg",
    accent: "var(--ticket-taker)",
    status: "✓ 已确认",
    desc: "Day 1 中玩家遇到的第一个角色。马戏团门口神秘的哨兵。",
    href: "/zh/characters/ticket-taker/",
  },
];

const aboutCards = [
  {
    title: "什么是怪诞马戏团？",
    content:
      "怪诞马戏团（The Freak Circus）是 Neko Bueno 开发的一款 18+ 心理恐怖视觉小说。一名咖啡馆店员被拖进一个巡回马戏团——恐怖马戏团（Circus of Horrors）——执念、对抗与生存在此碰撞。游戏没有传统的 jump scare——它用沉默、重复，以及「角色们知道得比他们应有的更多」这一逐渐觉醒的认识来堆积恐惧。",
    extra: "本粉丝档案收录所有经多方核实的信息，并把已确认事实与推测明确分开。",
  },
  {
    title: "这款游戏为什么有效",
    content:
      "与多数恐怖视觉小说不同，怪诞马戏团用重复与沉默营造心理压力。社区玩家在争论游戏是否会跨周目追踪玩家行为——有人报告重复游玩后对话发生变化，但这仍未被证实。",
    extra: "游戏是否真的「记得」你之前的选择，还是只是玩家的感知，是社区最活跃的争论之一。",
  },
  {
    title: "有多少个结局？",
    content: `当前版本（${CURRENT_VERSION}）有 ${ENDINGS_CONFIRMED} 个已确认结局：「Missing」（坏结局）。开发者在 itch.io 上列出了 ${ENDINGS_PLANNED} 个规划结局，但都尚未实装。`,
    link: { label: "查看全部结局", href: "/zh/endings/" },
  },
  {
    title: "在哪里玩",
    content: `官方来源是 itch.io（${ITCH_IO_URL}）。社区玩家报告 ${RELEASED_DAYS_LABEL} 合计流程约 ${PLAYTIME_VALUE}。18+ 心理恐怖分级。`,
    link: { label: "下载 / 游玩", href: "/zh/download/" },
  },
];

const archiveNavSections = [
  { title: "玩家指南", desc: "从你想做的事开始。", href: "/zh/guides/", icon: "🎪" },
  { title: "角色", desc: "全部六位角色的档案卷宗。", href: "/zh/characters/", icon: "📋" },
  { title: "结局", desc: "每个结局，均已核实并编目。", href: "/zh/endings/", icon: "🎭" },
  { title: "攻略", desc: "每条路线，每个选项都有记录。", href: "/zh/walkthroughs/", icon: "🗺️" },
  { title: "Day 3 状态", desc: "哪些已确认，哪些仍未知。", href: "/zh/day-3-release-date/", icon: "🎫" },
];

const theories = [
  {
    id: "T_03",
    title: "Columbina 之死驱动一切",
    status: "◐ 部分已证实",
    desc: "Columbina 传说已确认出现在 Day 2，解释了 Pierrot 与 Harlequin 的对抗起源：Harlequin 杀死了 Columbina——这是驱动整个故事的核心事件。",
    href: "/zh/theories/",
  },
  {
    id: "T_05",
    title: "Pierrot 记得之前的周目",
    status: "△ 未证实",
    desc: "有玩家报告重复游玩后 Pierrot 的对话会发生变化。关于具体存档机制（例如隐藏计数器）的说法仍未被证实，属于社区推测。",
    href: "/zh/theories/pierrot-remembers-routes/",
  },
  {
    id: "T_06",
    title: "马戏团是一个循环",
    status: "🧠 推测",
    desc: "认为整个马戏团以循环方式运转、角色保留跨周期的记忆碎片。尚无官方确认。",
    href: "/zh/theories/",
  },
];

const faqs = [
  {
    q: "The Freak Circus 是电影吗？",
    a: "不是。它是一款游戏：由 Neko Bueno 开发的 18+ 心理恐怖视觉小说。如果你在找“那部电影”，你要找的其实就是 itch.io 上的官方游戏。",
  },
  {
    q: "在哪里下载？",
    a: `只在 itch.io 官方页面（${ITCH_IO_URL}）。任何提供 APK 或安装器的网站都是非官方镜像——可能塞了旧版本或修改版。`,
  },
  {
    q: "Day 3 什么时候出？",
    a: "没有官方日期。在 2026 年 8 月 28 日的 AMA 中，开发者表示希望“今年之内”发布这次更新，但这只是期望而非承诺。官方博客 2026 年 9 月 18 日的周报称：有一条路线已基本可玩。",
  },
  {
    q: "The Freak Circus 是什么类型的游戏？",
    a: (
      <>
        怪诞马戏团是 Neko Bueno 开发的一款独立心理恐怖视觉小说，包含 yandere 主题、黑暗元素与选项驱动的叙事。因成人主题被评为 18+。{" "}
        <Link href="/zh/faq/" className="text-circus-red hover:underline">
          完整游戏概览 →
        </Link>
      </>
    ),
  },
  {
    q: "The Freak Circus 免费吗？",
    a: (
      <>
        是的，怪诞马戏团在 itch.io 上免费提供。可以直接在浏览器中运行，无需下载或安装。{" "}
        <Link href="/zh/play-online/" className="text-circus-red hover:underline">
          立即游玩 →
        </Link>
      </>
    ),
  },
  {
    q: "The Freak Circus 有多少个结局？",
    a: (
      <>
        当前版本有 {ENDINGS_CONFIRMED} 个已确认结局（「Missing」）。开发者在 itch.io 上列出了{" "}
        {ENDINGS_PLANNED} 个规划结局，但都尚未实装。{" "}
        <Link href="/zh/endings/" className="text-circus-red hover:underline">
          查看结局 →
        </Link>
      </>
    ),
  },
  {
    q: "Pierrot 是谁？",
    a: (
      <>
        Pierrot 是一名 {PIERROT_HEIGHT} 的表演者，{PIERROT_EYES}色眼睛，被描述为「安静的
        yandere」。在主角替他挡开袭击者之后，他开始对主角产生执念。{" "}
        <Link href="/zh/characters/pierrot/" className="text-circus-red hover:underline">
          完整角色解析 →
        </Link>
      </>
    ),
  },
  {
    q: "Harlequin 是谁？",
    a: (
      <>
        Harlequin 是一名 {HARLEQUIN_HEIGHT} 的男性表演者，{HARLEQUIN_EYES}色眼睛。他是 Pierrot
        的对手，并杀死了 Columbina（Pierrot 从前的搭档）。{" "}
        <Link href="/zh/characters/harlequin/" className="text-circus-red hover:underline">
          完整角色解析 →
        </Link>
      </>
    ),
  },
  {
    q: "已确认的坏结局是什么？",
    a: (
      <>
        「Missing」是唯一被独立确认的结局（Day 1）。社区攻略报告称，在 Day 1
        开场对峙时选择「什么也不做」即可触发。{" "}
        <Link href="/zh/endings/" className="text-circus-red hover:underline">
          结局详情 →
        </Link>
      </>
    ),
  },
  {
    q: "游戏结构是怎样的？",
    a: "游戏采用以「Day」划分的结构：Day 1（街头开场、初次选择）、Day 2（帐篷路线、Columbina 传说、新角色）、Day 3（开发中）。Day 1 的选择会影响 Day 2 中可进入的结局。",
  },
  {
    q: "Columbina 是谁？",
    a: (
      <>
        Columbina 是一名已故角色——Pierrot 从前的搭档。她被 Harlequin 杀死（下毒并吃掉）。她{" "}
        <strong className="text-paper">不是</strong> 可玩角色，只出现在背景故事中。{" "}
        <Link href="/zh/characters/columbina/" className="text-circus-red hover:underline">
          背景 lore 详情 →
        </Link>
      </>
    ),
  },
  {
    q: "这个档案站无剧透吗？",
    a: "不是。本档案面向已经开始探索游戏的玩家。请先至少完成一条路线再来浏览。",
  },
];

const archiveIndexSections = [
  {
    title: "角色",
    items: [
      { name: "Pierrot", href: "/zh/characters/pierrot/" },
      { name: "Harlequin", href: "/zh/characters/harlequin/" },
      { name: "The Doctor", href: "/zh/characters/doctor/" },
      { name: "Jester", href: "/zh/characters/jester/" },
      { name: "Ticket Taker", href: "/zh/characters/ticket-taker/" },
    ],
  },
  {
    title: "结局",
    items: [
      { name: "Missing（已确认）", href: "/zh/endings/" },
      { name: "全部结局总览", href: "/zh/endings/" },
    ],
  },
  {
    title: "Lore",
    items: [
      { name: "创世神话 (EN)", href: "/lore/founding-myth" },
      { name: "镜之厅", href: "/zh/lore/mirror-hall/" },
      { name: "面具仪式 (EN)", href: "/lore/mask-ceremony" },
      { name: "第一场马戏团大火 (EN)", href: "/lore/first-circus-fire" },
      { name: "沉默出口 (EN)", href: "/lore/silent-exit" },
    ],
  },
  {
    title: "理论",
    items: [
      { name: "Pierrot 记得之前的周目", href: "/zh/theories/pierrot-remembers-routes/" },
      { name: "全部理论", href: "/zh/theories/" },
    ],
  },
];

export default function ZhLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            非官方指南 · 粉丝制作 · 官方来源：ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">中文指南</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus 是一款由 <strong className="text-paper">Neko Bueno</strong>{" "}
            开发的 18+ 心理恐怖视觉小说。它不是电影也不是剧集：是一款通过 itch.io 发行的游戏。当前版本为{" "}
            <strong className="text-paper">{CURRENT_VERSION}</strong>，包含 Day 1 和 Day 2。Day 3
            尚未发布。
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ DAY 1 + DAY 2", `◐ ≈${PLAYTIME_VALUE}（社区报告）`, "18+ · 免费"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/zh/download/" className="btn-archive btn-archive--filled">
              下载游戏
            </Link>
            <Link href="/zh/guides/" className="btn-archive btn-archive--ghost">
              查看攻略
            </Link>
          </div>
        </div>
      </section>

      {/* 无剧透新手指引（对应 EN SpoilerFreeGuide） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-circus-red/20 p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="font-label text-[0.55rem] text-circus-red mb-4">新玩家简报</p>
              <h2 className="font-archive text-2xl md:text-3xl text-paper mb-4">
                从这里开始，无剧透
              </h2>
              <p className="text-faint-paper text-sm mb-6 leading-relaxed">
                第一次接触怪诞马戏团？这份快速入门指南讲清这款游戏是什么、先玩哪条路线、流程多长、该期待什么——不泄露剧情细节或结局条件。
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/zh/characters/pierrot/" className="btn-archive btn-archive--filled">
                  从 PIERROT 开始
                </Link>
                <Link href="/zh/characters/" className="btn-archive btn-archive--ghost">
                  认识角色阵容
                </Link>
              </div>
              <p className="text-dim-paper text-xs mt-4">
                注意：本档案的其余部分包含完整剧透。请先至少完成一条路线再继续探索。
              </p>
            </div>
            <div className="md:w-56 shrink-0">
              <div className="space-y-2.5">
                {spoilerFreeQuestions.map((q) => (
                  <div key={q} className="flex items-center gap-2.5">
                    <span className="text-circus-red text-xs">▸</span>
                    <span className="text-faint-paper text-sm">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 你需要什么（保留原有） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">你需要什么？</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 最新动态（对应 EN LatestDiscoveries） */}
      <section className="border-y border-dark-border">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-archive text-2xl text-paper mb-8">最新动态</h2>
          <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
            {latestUpdates.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                target={d.external ? "_blank" : undefined}
                rel={d.external ? "noopener noreferrer" : undefined}
                className="block border border-dark-border p-6 hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[0.6rem] text-faint-paper">{d.date}</span>
                  <span className="font-mono text-[0.6rem] px-2 py-0.5 border border-dark-border text-circus-red">
                    {d.tag}
                  </span>
                </div>
                <h3 className="font-archive text-base text-paper mb-2">{d.title}</h3>
                <p className="text-faint-paper text-sm">{d.desc}</p>
                <p className="text-dim-paper text-[0.65rem] font-label tracking-widest mt-3">来源：{d.source}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 热门页面（对应 EN PopularPages） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-2xl md:text-3xl text-paper mb-8">热门页面</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPages.map((page) => (
            <Link
              key={page.num}
              href={page.href}
              className="group border border-dark-border p-5 hover:border-circus-red transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[0.65rem] text-faint-paper">{page.num}</span>
                <span className="font-mono text-[0.6rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                  {page.tag}
                </span>
              </div>
              <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors mb-2">
                {page.title}
              </h3>
              <p className="text-faint-paper text-xs leading-relaxed">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 结局（对应 EN EndingHubPreview） */}
      <section className="border-y border-dark-border">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <div className="mb-10">
            <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-circus-red" />
              结局目录
            </p>
            <h2 className="font-archive text-3xl md:text-4xl text-paper">结局</h2>
            <p className="text-faint-paper text-sm mt-3 max-w-lg">
              {ENDINGS_CONFIRMED} 个已确认结局。开发者在 itch.io 上列出了 {ENDINGS_PLANNED}{" "}
              个规划结局（尚未实装）。
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/zh/endings/" className="group block">
              <div className="border border-dark-border h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-label text-[0.55rem] px-2 py-0.5 border border-blood-red/30 text-blood-red">
                    坏结局
                  </span>
                  <span className="ml-auto font-label text-[0.5rem] px-1.5 py-0.5 border border-status-confirmed/30 text-status-confirmed">
                    ✓ 已确认
                  </span>
                </div>
                <h3 className="font-archive text-lg text-paper mb-3 group-hover:text-circus-red transition-colors duration-300">
                  Missing
                </h3>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">
                  当前版本中唯一已确认的结局。玩家角色失踪，再未被找到。与 Harlequin 路线相关。
                </p>
                <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                  了解更多{" "}
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
              </div>
            </Link>

            <div className="border border-dark-border p-6">
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 inline-block mb-4">
                规划中 — 尚未实装
              </div>
              <ul className="space-y-2">
                {PLANNED_ENDINGS_LIST.map((name) => (
                  <li key={name} className="text-faint-paper text-sm flex items-center gap-2">
                    <span className="text-amber-400">📋</span> {name}
                  </li>
                ))}
              </ul>
              <p className="text-dim-paper text-xs mt-4">来源：itch.io「What is planned?」</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/zh/endings/" className="btn-archive">
              查看结局详情
            </Link>
          </div>
        </div>
      </section>

      {/* 角色阵容（对应 EN MainCharacters） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="mb-10">
          <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            角色卷宗
          </p>
          <h2 className="font-archive text-3xl md:text-4xl text-paper">角色阵容</h2>
          <p className="text-faint-paper text-sm mt-3 max-w-lg">
            怪诞马戏团的 {CHARACTERS_COUNT} 名主要角色：{MAIN_CHARACTERS.join("、")}
            。Columbina 是已故背景角色，不可游玩。
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {characters.map((char) => (
            <Link key={char.name} href={char.href} className="group block">
              <div
                className="border border-dark-border relative overflow-hidden h-full transition-all duration-300 group-hover:border-circus-red/40"
                style={{ borderLeft: `3px solid ${char.accent}` }}
              >
                <div className="flex items-center justify-between mb-4 px-5 pt-5">
                  <span className="font-label text-[0.55rem] text-faint-paper">档案 {char.caseFile}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5"
                    style={
                      char.status.startsWith("✓")
                        ? {
                            color: "var(--status-confirmed)",
                            border: "1px solid rgba(76,175,110,0.3)",
                            background: "rgba(76,175,110,0.08)",
                          }
                        : {
                            color: "var(--status-unverified)",
                            border: "1px solid rgba(138,128,120,0.3)",
                            background: "rgba(138,128,120,0.08)",
                          }
                    }
                  >
                    {char.status}
                  </span>
                </div>

                <div className="relative mb-4 overflow-hidden px-5">
                  <img src={char.image} alt={char.name} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent mx-5" />
                </div>

                <div className="px-5 pb-5">
                  <h3
                    className="font-archive text-xl mb-0.5 transition-colors duration-300"
                    style={{ color: char.accent }}
                  >
                    {char.name}
                  </h3>
                  <p className="font-label text-[0.6rem] text-faint-paper mb-3">{char.role}</p>
                  <p className="text-faint-paper text-xs leading-relaxed mb-4">{char.desc}</p>
                  <div
                    className="font-label text-[0.6rem] flex items-center gap-2 transition-colors duration-300"
                    style={{ color: char.accent }}
                  >
                    查看档案
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 角色关系（对应 EN CharacterRelationshipMap） */}
      <section className="border-y border-dark-border">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-archive text-2xl md:text-3xl text-paper mb-4">角色关系</h2>
          <p className="text-faint-paper text-sm mb-8">来自游戏剧情的已确认关联</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/zh/characters/" className="group">
              <div className="border border-dark-border p-6 hover:border-circus-red transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs text-circus-red">Pierrot</span>
                  <span className="text-faint-paper">↔️</span>
                  <span className="font-mono text-xs text-circus-red">Harlequin</span>
                  <span className="ml-auto font-mono text-[0.65rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                    对手
                  </span>
                </div>
                <p className="text-faint-paper text-sm mb-2">
                  Day 2 的 Columbina 传说揭示了两人对抗的起源：Harlequin 杀死了 Columbina——Pierrot
                  从前的搭档。这是驱动整个故事的核心冲突。
                </p>
                <span className="font-mono text-[0.65rem] text-status-confirmed">
                  ✓ 来源：Day 2 Columbina 传说（已核实）
                </span>
              </div>
            </Link>
          </div>
          <p className="text-faint-paper text-xs mt-6">
            其他角色关系（The Doctor、Jester、Ticket Taker）尚未被独立核实，因此不在此列出。
          </p>
        </div>
      </section>

      {/* 关于游戏（对应 EN AboutTheGame） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-2xl text-paper mb-8">关于游戏</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {aboutCards.map((card) => (
            <div key={card.title} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-3">{card.title}</h3>
              <p className="text-faint-paper text-sm mb-3 leading-relaxed">{card.content}</p>
              {card.extra && <p className="text-dim-paper text-xs leading-relaxed">{card.extra}</p>}
              {card.link && (
                <Link
                  href={card.link.href}
                  className="text-circus-red font-mono text-xs hover:underline mt-3 inline-block"
                >
                  {card.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 游戏现状（保留原有，对应 EN TrustSection） */}
      <section className="border-y border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">游戏现状</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">版本</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ 官方来源：itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">已开放天数</p>
              <p className="font-archive text-2xl">Day 1 和 Day 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ 已确认（Day 2 于 2025 年 12 月 3 日发布）</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">流程时长</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ 社区报告（Day 1 + Day 2）</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">结局</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} 个已实装 · {ENDINGS_PLANNED} 个规划中
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ 「Missing」已在游戏中；其余 {ENDINGS_PLANNED} 个尚未实装
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">DAY 3</span>
              没有官方日期。2026-08-28 AMA：开发者希望“今年之内”发布更新（期望，不是承诺）。2026-09-18
              周报：一条路线已基本可玩。目前没有公开 build，也没有开放 beta。
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ 中文（简体）是游戏官方语言之一（另有英语和巴西葡萄牙语）——可以直接用中文游玩。此外还有玩家自发翻译的西班牙语、俄语和印尼语版本。
          </p>
        </div>
      </section>

      {/* 档案导航（对应 EN QuickNav） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="mb-10">
          <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            档案索引
          </p>
          <h2 className="font-archive text-3xl md:text-4xl text-paper">浏览档案</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {archiveNavSections.map((s) => (
            <Link key={s.title} href={s.href} className="group block">
              <div className="border border-dark-border h-full text-center p-5 transition-all duration-300 group-hover:border-circus-red/40">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-archive text-lg text-paper mb-2 group-hover:text-circus-red transition-colors">
                  {s.title}
                </h3>
                <p className="text-faint-paper text-xs mb-4 leading-relaxed">{s.desc}</p>
                <span className="font-label text-[0.55rem] text-circus-red">浏览 →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 社区理论（对应 EN TrendingTheories） */}
      <section className="border-y border-dark-border">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <div className="mb-10">
            <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-circus-red" />
              理论数据库
            </p>
            <h2 className="font-archive text-3xl md:text-4xl text-paper">社区理论</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {theories.map((t) => (
              <Link key={t.id} href={t.href} className="group block">
                <div className="border border-dark-border h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-label text-[0.55rem] text-faint-paper">{t.id}</span>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {t.status}
                    </span>
                  </div>
                  <h3 className="font-archive text-base text-paper mb-3 group-hover:text-circus-red transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    查看理论{" "}
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/zh/theories/" className="btn-archive">
              查看全部理论
            </Link>
          </div>
        </div>
      </section>

      {/* 证据标注图例（保留原有） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">我们如何标注证据</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          本指南的每条信息都带标签。没有确认的事情我们会明说——不会当成事实呈现。
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {ZH_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 常见问题（保留原有 + 对照 EN FAQSection 扩写） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">常见问题</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 档案索引（对应 EN ArchiveIndex） */}
      <section className="border-y border-dark-border">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <div className="mb-10">
            <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-circus-red" />
              完整索引
            </p>
            <h2 className="font-archive text-3xl md:text-4xl text-paper">档案索引</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {archiveIndexSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">
                  {section.title.toUpperCase()}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-faint-paper text-sm hover:text-paper transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 页脚说明（保留原有） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/" className="text-circus-red hover:opacity-80">
              英文版（完整）
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              官方 ITCH.IO
            </a>
            <Link href="/zh/contribute" className="text-faint-paper hover:text-paper">
              纠错
            </Link>
          </div>
        </div>
      </section>

      {/* CTA（对应 EN FinalCTA） */}
      <section className="relative py-24 md:py-36 overflow-hidden flex flex-col items-center justify-center text-center border-t border-dark-border">
        <div className="absolute inset-0 z-0">
          <img src="/hero-corridor.jpg" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/50 to-void-black" />
        </div>
        <div className="relative z-10 px-4">
          <div className="font-label text-circus-red text-[0.6rem] mb-6 flex items-center justify-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            机密
            <span className="inline-block w-8 h-px bg-circus-red" />
          </div>
          <h2 className="font-archive text-4xl md:text-6xl text-paper mb-4 leading-tight">
            档案<span className="text-circus-red">恭候</span>
          </h2>
          <p className="text-faint-paper text-sm md:text-base max-w-md mx-auto mb-8">
            每条路线都藏着另一个故事。每个结局都揭示另一个秘密。
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/zh/characters/" className="btn-archive btn-archive--filled">
              进入档案
            </Link>
            <Link href="/zh/download/" className="btn-archive btn-archive--ghost">
              下载游戏
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="zh" />
      <Footer />
    </main>
  );
}
