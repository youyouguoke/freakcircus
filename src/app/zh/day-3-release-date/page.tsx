import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "怪诞马戏团 Day 3 出了吗？还没 —— 发布状态与时间线 | 中文",
  description:
    "还没 —— The Freak Circus（怪诞马戏团）Day 3 尚未公开发布，官方也未公布任何发布日期。查看最新开发状态、官方更新与时间线。警惕第三方假下载与假版本号。",
  keywords: [
    "怪诞马戏团 Day 3 发布日期",
    "Freak Circus Day 3 release date",
    "Freak Circus v0.3",
    "Day 3 发布",
    "怪诞马戏团 更新",
    "Day 3 确认",
    "怪诞马戏团 开发进度",
    "Day 3 状态",
  ],
  openGraph: {
    title: "怪诞马戏团 Day 3 出了吗？还没 —— 发布状态与时间线",
    description:
      "还没 —— The Freak Circus Day 3 尚未公开发布，官方也未公布任何发布日期。查看最新开发状态、官方更新与时间线。",
    type: "article",
    url: "https://freak-circus.com/zh/day-3-release-date",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "怪诞马戏团 Day 3 出了吗？还没 —— 发布状态与时间线",
    description:
      "还没 —— The Freak Circus Day 3 尚未公开发布，官方也未公布任何发布日期。查看最新开发状态、官方更新与时间线。",
  },
  alternates: {
    canonical: "https://freak-circus.com/zh/day-3-release-date",
  },
};

const LAST_VERIFIED = "2026-12-30";

/* 验证状态徽标：全站统一口径（与 src/lib/site-facts 的分类一致） */
const badge = {
  confirmed: "bg-primary/15 text-primary border-primary/40",
  unknown: "bg-surface-container text-on-surface-variant border-outline/30",
  unverified: "bg-blood/10 text-blood border-blood/40",
  theory: "bg-tertiary/10 text-tertiary border-tertiary/40",
} as const;

type BadgeKind = keyof typeof badge;

function StatusBadge({ kind, children }: { kind: BadgeKind; children: React.ReactNode }) {
  return (
    <span className={`font-[JetBrains_Mono] text-[11px] px-2 py-0.5 border whitespace-nowrap ${badge[kind]}`}>
      {children}
    </span>
  );
}

const faqData = [
  {
    q: "怪诞马戏团 Day 3 的发布日期是什么时候？",
    a: "官方尚未公布任何发布日期。开发者没有给出具体日期、beta 测试窗口或 Day 3 的可游玩版本。",
  },
  {
    q: "Day 3 确认会出吗？",
    a: "Day 3 正在积极开发中 —— 这一点由开发者公开的路线图和每周博客更新确认。但「开发中」不等于「已发布」或「已公布日期」。",
  },
  {
    q: "Day 3 有 beta 吗？",
    a: "封闭 beta 正在进行：开发者于 2026 年 10 月 29 日确认首批 beta 测试已启动，10 月 30 日的周报描述了修复 beta 各部分的工作。目前没有公开 beta 报名、测试窗口或构建版本。",
  },
  {
    q: "我现在能玩到 Day 3 吗？",
    a: `不能。目前没有任何公开的 Day 3 版本、beta 或抢先体验。当前公开版本是 ${CURRENT_VERSION}。任何声称提供 Day 3 下载、APK 或泄露版本的网站都未经证实，可能存在安全风险。`,
  },
  {
    q: "我的存档能继承到 Day 3 吗？",
    a: "开发者尚未确认存档兼容性的细节。按视觉小说的一般做法，存档可能可以继承，但这并不保证。",
  },
  {
    q: "Day 3 会包含什么内容？",
    a: "官方尚未公布任何内容清单。社区猜测包括新结局、扩充的角色路线和 Ticket Taker 的故事线 —— 但这些都没有得到确认。",
  },
  {
    q: "YouTube 上的 Day 3 视频是真的吗？",
    a: "不是。截至最近一次核查，不存在任何公开的 Day 3 版本。声称展示 Day 3 内容、泄露画面或已解锁场景的 YouTube 视频，使用的是伪造、修改或推测性的内容。",
  },
  {
    q: "等 Day 3 的时候我该做什么？",
    a: `先玩当前的 ${CURRENT_VERSION} 版本。当前版本有 1 个已确认结局（Missing）。开发者还规划了 ${ENDINGS_PLANNED} 个追加结局，但都尚未实装。阅读设定档案，并在每个重要选项前存档。`,
  },
];

/* 发布状态表：条目/状态/依据 */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "Day 3 发布日期", kind: "unknown", status: "未公布", note: "开发者从未在任何时间点给出日期" },
  { item: "公开可玩版本", kind: "unknown", status: "无", note: `itch.io 仍提供 ${CURRENT_VERSION}（${RELEASED_DAYS_LABEL}）` },
  { item: "官方发布声明", kind: "unknown", status: "未作出", note: "官方渠道没有任何发布公告" },
  { item: "开发进度", kind: "confirmed", status: "Day 3 beta 测试中（2026 年 10 月起）", note: "开发者 2026-10-29 帖文 + 周报 2026-11-27（一条路线画面/对白/音效跑通、一个新增结局完成）+ 2026-12-11 编程进度更新（仅编程接近一半）+ 2026-12-19 整体进度周报（更新「已完成一半」—— 一切运行正常、仅剩少量美术；已含两个 bad endings）" },
  { item: "公开 beta", kind: "unknown", status: "不可用", note: "仅限封闭 beta；未公布报名或测试窗口" },
  { item: "「第三章」可用性", kind: "unknown", status: "未确认", note: "「第三章」是社区对同一次 Day 3 更新的称呼" },
];

const officiallyConfirmed = [
  "这次更新由唯一创作者积极开发中（正典澄清帖，2026-10-05）。",
  "更新剧本已完成；剩余工作是编程和美术（路线图 + 2026 年中以来的周报）。",
  "封闭 beta 正在进行：首批 beta 测试于 2026-10-29 之前启动；2026-10-30 当周的工作用于修复 beta 各部分的正确性与呈现（官方帖文，2026-10-29 / 2026-10-30）。",
  "Day 3 beta 大约覆盖这次更新内容的 30–40% —— 这是开发者自己的范围估计，不是时间表（周报，2026-10-16）。",
  "开发者希望今年内某个时间发布这次更新，但明确表示无法承诺日期（官方 AMA，2026-08-28）。",
  `当前公开版本为 ${CURRENT_VERSION}，含 1 个已确认结局（Missing）；还规划了 ${ENDINGS_PLANNED} 个追加结局，但尚未实装（官方 FAQ 规划 + 游戏内核实）。`,
  "只有官方博客和官方社交媒体才算正典确认；管理员的个人博客不算（开发者声明，2026-10-05）。",
];

/* 辟谣观察：针对说法给证据，不点名任何网站 */
const misinformationWatch = [
  {
    claim: "「Day 3 完整下载」或 Day 3 APK 文件",
    evidence: `不存在任何公开的 Day 3 版本；唯一合法的发布渠道是官方 itch.io 页面，目前仍提供 ${CURRENT_VERSION}（核查于 ${LAST_VERIFIED}）。未经授权的副本通常捆绑广告软件。`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "不实 / 不安全",
  },
  {
    claim: "Day 3 泄露实机画面或已解锁场景视频",
    evidence: "在不存在公开或泄露版本的情况下，标注为 Day 3 的画面不可能来自真实游戏。该领域常见伪造、修改或推测性内容。",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "非真实游戏画面",
  },
  {
    claim: "社交媒体上流传的具体 Day 3 发布日期",
    evidence: "开发者表示没有时间表，无法承诺日期（官方 AMA，2026-08-28）。任何未经官方渠道发布的具体日期都不是来自开发者。",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "非官方",
  },
  {
    claim: "详细的 Day 3 机制、数值与结局攻略",
    evidence: "封闭 beta 仅覆盖更新内容的约 30–40%（开发者估计，2026-10-16），对话仍在定稿中（2026-10-30）。发布前出现的完整机制攻略属于推测，不是核实。",
    verdict: "theory" as BadgeKind,
    verdictLabel: "推测",
  },
  {
    claim: "「Day 3 已取消 / 已弃坑」",
    evidence: "与 2026-12-19 为止的每周开发更新以及进行中的封闭 beta 相矛盾（官方帖文）。",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "已被推翻",
  },
];

const officialSources = [
  {
    name: "官方 itch.io 页面",
    url: "https://garula.itch.io/the-freak-circus",
    note: "当前公开版本、文件与唯一合法的下载渠道。",
  },
  {
    name: "官方 itch.io devlog",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "发布帖文与版本公告，直接来自开发者。",
  },
  {
    name: "官方 TFC Blog",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "Day 3 每周开发更新与开发者声明，发布于创作者官方 Tumblr（@freakcircusofhorrors）。",
  },
  {
    name: "开发者社交账号",
    url: null,
    note: "创作者 Tumblr 路线图与官方 X 账号。按开发者声明（2026-10-05），这些是正典确认渠道。",
  },
];

const changeLog = [
  {
    date: "2026-12-30",
    change: "核查来源：新增 2026-12-23「Quick note about Lolja!」（Lolja 国际订单逐一邮件核对；买 2 送 1 促销加赠海报至 2027-01-07）、2026-12-25 节日帖（团队节日祝福，无开发信息）、2026-12-26 创作者 Patreon 帖（「Sorry guys」：周报顺延至周三 12 月 30 日，承诺届时大量展示）与 2026-12-29「Last call before the curtain falls~」（官方桌垫活动 12 月 31 日截单）。另核查 Patreon sitemap：最新动态为 2026-12-24「Echoes of the past - Doctor」番外与 2026-12-29「Echoes of the Past - vote」投票，无开发帖。官方 itch.io 仍提供 v0.2（四个文件）；devlog 未变；创作者 Bluesky 最新帖为 2026-12-16。状态不变：无发布日期、无公开版本。",
    source: "官方 TFC Blog（2026-12-23、2026-12-25、2026-12-29）、创作者 Patreon（2026-12-26）、Patreon sitemap、官方 itch.io 页面与 devlog",
    reason: "按计划对官方渠道进行每周核查。",
  },
  {
    date: "2026-12-23",
    change: "核查来源：新增官方博客周报 2026-12-19（「More update - Day 3」：更新整体「已完成一半」—— 一切运行正常、仅剩少量美术；两个 bad endings、新增转场与文字特效；代码至少 2,314 行、新图 30+ 张；AMA 在商店问题解决前暂停）、2026-12-18 Harlequin「Echoes of the past」番外（Patreon 投票获胜者）、2026-12-21「Official translators results #2」（新增孟加拉语/韩语/西语/土耳其语译者，官方译者语言合计 17 种，其余申请继续开放）与 2026-12-21「Prorrogação!」（Lolja 周边促销延长至 2027-01-07）。官方 itch.io 仍提供 v0.2（四个文件）；devlog 未变；创作者 Bluesky 最新帖为 2026-12-16。状态不变：无发布日期、无公开版本。",
    source: "官方 TFC Blog（2026-12-18、2026-12-19、2026-12-21 两帖）、创作者 Bluesky（2026-12-16）、官方 itch.io 页面与 devlog",
    reason: "按计划对官方渠道进行每周核查。",
  },
  {
    date: "2026-12-16",
    change: "核查官方来源；新增官方博客 2026-11-27 周报（一条路线的画面、对白与音效联动跑通；剧本新增一个已 100% 完成的结局；转向另一条路线；开场与姓名输入可用）、2026-12-04 帖文（确认隔周更新节奏、商店测试中、Harlequin 赢得 Patreon 投票、筹备抽奖）与 2026-12-11 简报（仅编程进度接近一半；先编程对白后画美术，暂多为黑屏对话），以及创作者 Bluesky 2026-12-13 桌垫抽奖（6 名获奖者，免费参与，巴西时间 12 月 20 日截止）。itch.io 仍提供 v0.2 四个文件，devlog 无变化。状态不变：无发布日期，无公开构建。",
    source: "官方 TFC Blog（2026-11-27、2026-12-04、2026-12-11）、创作者 Bluesky（2026-12-13）、官方 itch.io 页面与 devlog",
    reason: "定期周度核查官方渠道。",
  },
  {
    date: "2026-11-25",
    change: "核查官方来源；新增官方博客 2026-11-20 简报（本次更新进展显著；周边商店支付集成出问题、测试中；承诺下周发带图详细更新）与创作者 Bluesky 2026-11-24 回归（官宣与 EpicDesk / SnowDay Media 合作的官方 TFC 桌垫——两款设计，售至 12 月 31 日，两款同购 8 折；恢复每周五规律发帖）。状态不变：无发布日期，无公开构建。",
    source: "官方 TFC Blog（2026-11-20 简报）、创作者 Bluesky（2026-11-24）",
    reason: "定期周度核查官方渠道。",
  },
  {
    date: "2026-11-18",
    change: "核查官方来源；新增官方博客节奏条目 —— 2026-11-13（停电/网络延迟通知）与 2026-11-17（Patreon 角色投票番外「Echoes of the Past」填补延期空档；进度周报仍待发布）。状态不变：无发布日期，无公开构建。",
    source: "官方 TFC Blog（2026-11-13 通知、2026-11-17 帖文）",
    reason: "定期周度核查官方渠道。",
  },
  {
    date: "2026-11-05",
    change: "页面重构为发布追踪器：核查状态页头、发布状态表、倒序已核实更新、谣言观察与本变更日志。",
    source: "编辑（本站）",
    reason: "让核查状态与更新历史更明确；自上次来源核查以来没有新的官方事实。",
  },
  {
    date: "2026-11-04",
    change: "核查来源；状态未变：无发布日期、无公开版本。新增 2026-10-29 封闭 beta 声明与 2026-10-30 周报。",
    source: "官方 TFC Blog（2026-10-29 帖文，2026-10-30 周报）",
    reason: "按周例行核查官方渠道。",
  },
  {
    date: "2026-11-07",
    change: "核查官方来源；新增 4 条已核实时间线条目（2026-11-06、2026-10-30、2026-10-23、2026-10-16，均来自官方 TFC Blog Weekly Update）；开发进度更新为 Day 3 beta 测试中（2026 年 10 月起）。",
    source: "官方 TFC Blog（Weekly Update，经官方博客 RSS 核查）",
    reason: "按周例行核查官方渠道。",
  },
];

const timelineEvents = [
  {
    date: "2025 年初",
    signal: "官方 itch.io 页面注明故事还会再延续一个游戏内天数，仍在开发中",
    source: "官方 itch.io 页面",
    status: "官方 —— 确认开发方向",
  },
  {
    date: "2025 年中",
    signal: "社区讨论升温；玩家开始在 itch.io 评论区和社交平台询问 Day 3",
    source: "itch.io 评论区、Reddit、Tumblr",
    status: "社区观察 —— 不是发布信号",
  },
  {
    date: "2025 年末",
    signal: "与创作者相关的笔记提到新更新剧本的进展",
    source: "创作者 Tumblr",
    status: "进度信号 —— 不是公开版本或日期",
  },
  {
    date: "2026 年初",
    signal: "创作者确认新更新剧本已完成；正在进行代码修复和小 bug 清理",
    source: "创作者 Tumblr / 社区转述",
    status: "进度信号 —— 比没有消息更强，但不是发布日期",
  },
  {
    date: "2026 年中",
    signal: "YouTube 视频和 Shorts 使用「Day 3 泄露」或「已解锁场景」标题",
    source: "YouTube",
    status: "未经证实的社区内容 —— 不能证明存在可玩版本",
  },
  {
    date: "2026-07-08",
    signal: `核查官方 itch.io 页面、devlog 与创作者 Tumblr。itch.io 仍显示公开的 ${CURRENT_VERSION} 文件；最新可见的 devlog 是一条中文语言更新，并非 Day 3 发布通知`,
    source: "官方 itch.io + devlog + 创作者 Tumblr",
    status: "未确认任何官方公开 Day 3 版本",
  },
  {
    date: "2026-07-10",
    signal: "官方 TFC Blog 称代码清理后下一次更新的开发已经开始；首期 Day 3 开发周报在 Patreon 上线",
    source: "官方 TFC Blog",
    status: "确认开发进展 —— 不是可玩版本公告",
  },
  {
    date: "2026-07-17",
    signal: "公开周报称 Day 3 剧本仍处于早期阶段，新增数张立绘、更新两张背景，一段漫长的咖啡馆场景正在制作中",
    source: "官方 TFC Blog",
    status: "确认公开开发细节 —— 不是可玩版本公告",
  },
  {
    date: "2026-07-24",
    signal: "公开周报称咖啡馆场景已有相当部分完成编程；还需几张简单立绘，可能先用临时占位图，这些立绘可能在 beta 测试后再补完",
    source: "官方 TFC Blog",
    status: "确认编程进展 —— 不是公开 beta 或发布日期",
  },
  {
    date: "核查于 2026-08-03",
    signal: "创作者路线图清单显示剧本写作、剧本修订和旧代码/bug 修复已完成；「开始为更新编程」是下一个未完成节点",
    source: "创作者 Tumblr 路线图",
    status: "确认里程碑清单 —— 仅为进度，不是发布或日期",
  },
  {
    date: "2026-08-07",
    signal: "周报：又新增了一小段内容；用粗测版本验证分支场景可用；模糊处理的分支路线图在不断扩大 —— 选项可以改变场景，有时甚至改变对话本身；咖啡馆场景已有多个变体",
    source: "官方 TFC Blog",
    status: "确认编程进展 —— 不是可玩版本公告",
  },
  {
    date: "2026-08-14",
    signal: "周报：对话编程进展良好；下一步是确定新素材 —— 至少两张新图加背景改动；预告了一个开发者最喜欢的 upcoming 场景，并承诺公布截图",
    source: "官方 TFC Blog",
    status: "确认编程进展 —— 不是可玩版本公告",
  },
  {
    date: "2026-08-22",
    signal: "周报：全部咖啡馆对话已调整，场景为节奏做了打磨；损坏的选项分支已重建，不影响其他选项；开发者表示还没到「咖啡馆最有趣的部分」",
    source: "官方 TFC Blog",
    status: "确认打磨/重构进展 —— 不是可玩版本公告",
  },
  {
    date: "2026-08-28",
    signal: "AMA 帖：开发者表示这次更新的 beta 测试占用了大量时间；希望能在今年内的某个时间发布更新，但明确无法做任何承诺",
    source: "官方 TFC Blog（AMA 2，第 24 部分）",
    status: "官方发布窗口表述 —— 是期望，不是日期或保证",
  },
  {
    date: "2026-08-29",
    signal: "周报：开发者整周都在处理商店和游戏本身，开头部分进展良好；大量对话翻译与配置；为 Harlequin、Pierrot 和 Jester 确定了新立绘，并分享了截图",
    source: "官方 TFC Blog",
    status: "确认美术/编程进展 —— 不是可玩版本公告",
  },
  {
    date: "2026-09-04",
    signal: "博客通知：当周没有 AMA 或周报（博客团队公告，不是开发里程碑）",
    source: "官方 TFC Blog 通知",
    status: "仅节奏说明 —— 双向均无信号",
  },
  {
    date: "2026-09-12",
    signal: "周报：休息了几天后回归；编程、调整与修复进展良好；正在攻克一个选项与分支极多的复杂段落，测试可能需要更久；已到达开发者最喜欢的段落之一（承诺下周放截图）；背景与立绘已修复；Doctor 的立绘修复计划在他的场景推进到之后再做",
    source: "官方 TFC Blog",
    status: "确认编程进展 —— 不是可玩版本公告",
  },
  {
    date: "2026-09-18",
    signal: "周报：其中一条路线已接近完全可用；修复了视觉 bug 和对话错误；至少启动了 3-4 张新占位草图，部分场景有多个变体；开发者解释了为什么单个 bug（例如某个 boss 立绘拒绝出现）可能需要数天才能修复",
    source: "官方 TFC Blog",
    status: "确认编程/美术进展 —— 不是可玩版本或发布日期公告",
  },
  {
    date: "2026-09-25",
    signal: "周报：咖啡馆场景的选项需要更多打磨，因此编程推进到了下一个场景；计划更多草图和新背景，背景可能由合作者负责，开发者专注立绘与编程；开发者称已完成 beta 测试计划内容的一半左右（自评估计，不是时间表）；本周又因一次 Google Play 非法上传而延误 —— 开发者计划推出官方付费的 Google Play 移动版，上线时会公布",
    source: "官方 TFC Blog",
    status: "确认进展 + beta 范围表述 —— 一半进度估计不是 beta 或发布日期",
  },
  {
    date: "2026-10-03",
    signal: "开发者以留言代替周报：本周因工作繁忙暂停更新；尽管新场景需要新美术，编程仍在稳步前进；公布新的官方日韩 X 账号（@FreakCircusJPKR）；提到巴西粉丝的相关安排尚未确定；发布了一篇新的官方漫画（开发者称其为悲伤的一篇）",
    source: "官方 TFC Blog（「Just a Hi!」）",
    status: "节奏说明 + 进展表述 —— 不是可玩版本或发布日期公告",
  },
  {
    date: "2026-10-05",
    signal: "开发者声明：确认他仍是 TFC 的唯一创作者和开发者；澄清正典边界 —— 只有官方博客和官方社交媒体才算正典确认，管理员的个人博客不算官方；说明马戏团成员彼此像家人一样相处，没有血缘关系，除涉及 MC 的组合外角色之间没有恋爱关系；提供支持邮箱（support@garulastudio.com）",
    source: "官方 TFC Blog（「Neko here」）",
    status: "官方正典澄清声明 —— 确认唯一的活跃开发者，不是发布信号",
  },
  {
    date: "2026-10-09",
    signal: "周报：开发者本周专注于编程和商店部分，没有新美术可展示（正在使用占位图）；解释了「先粗后精」的编程流程（场景先按草图编程，美术和打磨在场景确定后进行）；决定新增一个简要提及 Columbina 的极短场景；将尽快设计 Columbina，让闪回场景有清晰的剪影轮廓，同时不透露过多细节；还在为巴西粉丝社区准备一些东西",
    source: "官方 TFC Blog（「Weekly Quick Update - Day3」）",
    status: "确认编程/内容进展 —— 不是可玩版本或发布日期公告",
  },
  {
    date: "2026-10-16",
    signal: "周报（较短）：开发者因一段压力较大的时期休息了几天以恢复健康；Day 3 beta 的一个部分已完成 —— 在可以进行测试之前，只剩另一条选项路线和启用玩家姓名输入选项；beta 覆盖了这次更新大约 30–40% 的内容；通报了 Pierrot 毛绒玩具的仿冒品，官方商店仍为 Gimme Swag",
    source: "官方 TFC Blog（「Weekly Update! - Day3」）",
    status: "确认 beta 进展表述 —— beta 的一个部分接近可供测试者体验，不是公开 beta 或发布日期",
  },
  {
    date: "2026-10-23",
    signal: "周报：玩家姓名输入 bug 仍未解决，暂时通过跳过该部分绕过；beta 将包含的大部分内容已完成并可运行；只剩少量调整，之后将加入承接 Day 2 和 Day 3 先前选项的变量；开发者强调 beta 准备工作（在一切就绪前先让选项可用）是最耗时的环节之一；为背景添加了互动细节以增强氛围",
    source: "官方 TFC Blog（「Weekly Update! - Day3」）",
    status: "确认 beta 进展表述 —— beta 大部分内容可运行，不是公开 beta 或发布日期",
  },
  {
    date: "2026-10-29",
    signal: "开发者社区帖（「Hellu!」）：首批 beta 测试已在进行中，开发者表示很快可以推进到游戏的其余部分 —— 被称为迈向这次更新的又一大步；帖子还包含一份反对欺凌的社区行为声明",
    source: "官方 TFC Blog（创作者帖）",
    status: "确认封闭 beta 表述 —— beta 测试进行中不是公开 beta 或发布日期",
  },
  {
    date: "2026-10-30",
    signal: "周报：本周用于修复 beta 的各个部分，确保一切正常运行且呈现清晰；部分占位图将保留到后续工作，但 beta 基础已就位，开发者预计剩余工作会快得多；部分角色对话尚未完全定稿，可能会有改动",
    source: "官方 TFC Blog（「Weekly Update! - Day3」）",
    status: "确认 beta 打磨表述 —— 封闭 beta 进行中，不是公开 beta 或发布日期",
  },
  {
    date: "2026-11-06",
    signal: "开发者：Day 3 beta 测试已开始；正在修复首批 beta 构建发现的问题；新增 Columbina 场景；新场景过渡动画含强烈抖动效果（将调低）。",
    source: "官方 TFC Blog Weekly Update",
    status: "已核实",
  },
  {
    date: "2026-11-13",
    signal: "博客通知（管理团队）：开发者遇到网络连接问题（停电），本周帖文——包括周报——将延迟发布",
    source: "官方 TFC Blog 通知",
    status: "仅节奏说明 —— 无开发信号",
  },
  {
    date: "2026-11-17",
    signal: "官方博客发布角色回忆番外（「Echoes of the Past」，Patreon 角色投票系列），填补停电延期空档；帖文称延期的帖文预计次日发布；11 月的进度周报仍未发布",
    source: "官方 TFC Blog",
    status: "番外内容＋节奏说明 —— 不是进度周报，也不是发布信号",
  },
  {
    date: "2026-11-20",
    signal: "官方博客「Quick Update!」简报：本次更新进展显著；周边商店支付集成出现问题、正在测试；预告将给巴西粉丝社区的消息；周末计划再发一篇「Echoes of the Past」番外；承诺「下周」发布带图的详细更新",
    source: "官方 TFC Blog（Quick Update!）",
    status: "简报／节奏说明 —— 详细周报仍待发布；非发布信号",
  },
  {
    date: "2026-11-24",
    signal: "创作者 Bluesky 停更约 5 个月后恢复发帖（连发 3 条）：官宣与 EpicDesk、SnowDay Media 合作的官方 TFC 桌垫——两款设计，售至 12 月 31 日，两款同购 8 折；首个实物样品已收到；创作者表示将恢复每周五规律发帖",
    source: "创作者 Bluesky（@nekoblackcat）",
    status: "官方周边消息＋社交账号回归 —— 无 Day 3 发布信号",
  },
  {
    date: "2026-11-27",
    signal: "周报（Bluesky 于 2026-11-28 UTC 同步）：整周赶工完成其中一条路线；画面、对白与音效终于联动跑通；剧本扩充新增一个已 100% 完成的结局；接下来制作另一条路线；类似 Day 2 的开场介绍与玩家姓名输入已可用；承诺近期再次展示路线图",
    source: "官方 TFC Blog（「Weekly Update 💚」）",
    status: "确认路线/结局进展 —— 单个结局或路线段落完成不等于整次更新完成、公开构建或发布日期",
  },
  {
    date: "2026-12-04",
    signal: "官方博客帖文（「Hello again everyone!」）：确认按隔周节奏更新，下周带来新消息；周边商店已进入测试阶段，正在修复问题；Harlequin 赢得本周 Patreon 投票，将制作其「Echoes of the Past」番外；正筹备 EpicDesk/SnowDay 抽奖活动",
    source: "官方 TFC Blog",
    status: "节奏说明＋社区/周边动态 —— 无 Day 3 发布信号",
  },
  {
    date: "2026-12-11",
    signal: "「Small update」简报：本周遇到挫折且比平时忙；因先编程对白再制作美术，暂无新图（目前多为黑屏对话）；预计下周有更多展示；「就编程而言，非常接近整个游戏的一半进度」；预告周日的惊喜",
    source: "官方 TFC Blog（「Small update」）",
    status: "确认编程进展 —— 一半进度的估计仅指编程，不代表整体完成度、公开构建或发布日期",
  },
  {
    date: "2026-12-13",
    signal: "创作者 Bluesky（连发 3 条）：官宣 EpicDesk × SnowDay Media 桌垫抽奖 —— 6 名获奖者各任选一款官方桌垫/游戏垫（「Welcome to the Show」或「Double Trouble」）；Gleam 免费参与，巴西时间 12 月 20 日 23:59 截止（兑现 12-11 帖预告的周日惊喜）",
    source: "创作者 Bluesky（@nekoblackcat）",
    status: "官方周边/社区活动 —— 无 Day 3 开发或发布信号",
  },
  {
    date: "2026-12-18",
    signal: "官方博客发布 Patreon 投票选出的番外「Echoes of the past - Harlequin」（即 2026-12-05 宣布的投票获胜者），延续不影响主线的角色过去篇系列",
    source: "官方 TFC Blog",
    status: "番外内容 —— 无 Day 3 进展或发布信号",
  },
  {
    date: "2026-12-19",
    signal: "周报（「More update - Day 3」）：开发者首次表示更新整体「已经完成一半」—— 一切运行正常，只剩少量美术待完成；本次更新现有两个 bad endings、新增转场与文字特效；代码已至少 2,314 行、新图超过 30 张；每条路线与选择都有各自后果；AMA 在商店问题解决前继续暂停（这是首次「整体过半」表述 —— 12-11 的过半说法仅指编程）",
    source: "官方 TFC Blog（「More update - Day 3」）",
    status: "确认整体进度 —— 「完成一半」不等于全部完成、公开构建或发布日期",
  },
  {
    date: "2026-12-21",
    signal: "官方博客发布「Official translators results #2」：新增孟加拉语、韩语、西班牙语、土耳其语 4 位官方译者，官方译者语言合计 17 种；其余语言申请继续开放（译者扩容或为 Day 3 多语言更新铺路 —— 非日期信号）",
    source: "官方 TFC Blog（mod yucu）",
    status: "官方团队/社区动态 —— 无 Day 3 进展或发布信号",
  },
  {
    date: "2026-12-21",
    signal: "官方博客帖文（「Prorrogação!」）：Lolja 官方周边促销（买 2 件 T 恤送 1 件加赠海报）延长至 2027 年 1 月 7 日（周边运营）",
    source: "官方 TFC Blog",
    status: "官方周边动态 —— 无 Day 3 进展或发布信号",
  },
  {
    date: "2026-12-23",
    signal: "官方博客通知（「Quick note about Lolja!」）：Lolja 对国际订单逐一经邮件核对（姓名/收货地址/证件）后再发货；买 2 送 1 T 恤促销（码 GANHECAMISETA）加赠海报持续至 2027-01-07（周边物流）",
    source: "官方 TFC Blog",
    status: "官方周边动态 —— 无 Day 3 进展或发布信号",
  },
  {
    date: "2026-12-25",
    signal: "官方博客节日帖（「As the year draws to a close…」）：团队节日祝福并感谢社区；无开发或发布信息（团队帖，mod darth）",
    source: "官方 TFC Blog（mod darth）",
    status: "节日/社区帖 —— 无开发或发布信号",
  },
  {
    date: "2026-12-26",
    signal: "创作者 Patreon 帖（「Sorry guys」）：周报顺延 —— 创作者事务繁重无法当天整理，改为周三 12 月 30 日发布，承诺「届时有很多东西可展示」（发帖顺延，非游戏更新本身延期）",
    source: "创作者 Patreon（Neko Bueno）",
    status: "节奏说明 —— 周报顺延至 12-30；非发布或延期信号",
  },
  {
    date: "2026-12-29",
    signal: "官方博客帖文（「Last call before the curtain falls~」）：最后提醒官方桌垫/键鼠垫活动（与 EpicDesk、SnowDay Media 合作，「Welcome to the Show」/「Double Trouble」两设计）12 月 31 日截止，之后不再返场（周边截单）",
    source: "官方 TFC Blog",
    status: "官方周边动态 —— 无 Day 3 进展或发布信号",
  },
];

export default function ZhDay3ReleaseDatePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + 核查状态 */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">状态核查</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">粉丝维护</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">核查优先</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 3 发布追踪器
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            怪诞马戏团 Day 3 出了吗？有发布日期吗？最新已核实的消息是什么？三个问题，一页回答 —— 已确认的事实与社区推测严格分开。
          </p>

          {/* 核查状态卡 */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">核查状态</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                最近核查：{LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              尚未官方公布。
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              没有发布日期、没有公开 beta、没有可玩的 Day 3 版本。当前公开版本仍是 {CURRENT_VERSION}（{RELEASED_DAYS_LABEL}）。封闭 beta 正在进行中。
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              我们追踪官方公告，并把已确认信息与社区推测分开。上方的日期只在我们完成对官方来源的真实核查后才会更新 —— 绝不会为了制造「新鲜度」而改动。
            </p>
          </div>
        </div>
      </section>

      {/* Subscribe for Day 3 Notification */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* 发布状态 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">发布状态</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            每一行回答一个具体问题。任何没有官方来源支撑的内容都标记为 <StatusBadge kind="unknown">未公布</StatusBadge> 或 <StatusBadge kind="theory">推测</StatusBadge> —— 我们不用猜测填补空白。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">条目</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">状态</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">依据</th>
                </tr>
              </thead>
              <tbody>
                {releaseStatusRows.map((row) => (
                  <tr key={row.item} className="border-b border-outline/10">
                    <td className="p-4 text-foreground font-bold">{row.item}</td>
                    <td className="p-4">
                      <StatusBadge kind={row.kind}>{row.status}</StatusBadge>
                    </td>
                    <td className="p-4 text-on-surface-variant text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 还没日期？接下来可以做什么 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">还没日期？接下来可以做什么</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            大多数来访者只需要一个答案：Day 3 尚未被官方公开确认为可玩状态。别再翻传言页了 —— 按你的目标选一个行动。
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/zh/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">立即游玩</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">玩当前版本</h3>
              <p className="text-on-surface-variant text-sm">通过官方渠道游玩 {CURRENT_VERSION} 版本（{RELEASED_DAYS_LABEL}）。请勿使用 APK、镜像站或转载下载。</p>
            </Link>
            <Link href="/zh/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">补完</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">解锁全部结局</h3>
              <p className="text-on-surface-variant text-sm">1 个已确认结局（Missing）。开发者规划了 {ENDINGS_PLANNED} 个追加结局，但都尚未实装。在每个重要选项前存档，为后续更新做好准备。</p>
            </Link>
            <Link href="/zh/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">准备</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">设置存档文件</h3>
              <p className="text-on-surface-variant text-sm">为每条路线分别存档。社区成员推测存在一个追踪玩家历史的隐藏计数器，但这一点未经证实。</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 官方已确认的内容 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">官方已确认的内容</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            仅收录可追溯至官方来源的陈述，每条都注明依据。
          </p>
          <ul className="space-y-3">
            {officiallyConfirmed.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 bg-surface-container border border-outline/20 p-4">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-on-surface text-sm leading-relaxed">{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 最新已核实更新（倒序） */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">最新已核实更新</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            倒序排列 —— 最新在前。每条记录日期、信号、来源及其应有的权重。
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[...timelineEvents].reverse().map((event, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {event.date}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">{event.signal}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-on-surface-variant text-xs">来源：{event.source}</span>
                  <span className="text-on-surface-variant text-xs">状态：{event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 谣言观察 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">谣言观察</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            针对流传中的常见说法，与可核实的证据对照。我们针对说法本身，不点名任何网站。
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">证据</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 在哪里查看官方消息 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">在哪里查看官方消息</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            只有这些渠道发布的声明我们才视为已确认。无法追溯到此处的说法一律保持未证实。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {officialSources.map((s) => (
              <div key={s.name} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-foreground font-bold mb-2">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {s.name} ↗
                    </a>
                  ) : (
                    s.name
                  )}
                </h3>
                <p className="text-on-surface-variant text-sm">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 变更日志 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">变更日志</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            本页面的改动、时间与原因。顶部的「最近核查」日期只在有真实来源核查记录于此处时才会变动。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">日期</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">变更</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">来源</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">原因</th>
                </tr>
              </thead>
              <tbody>
                {[...changeLog].reverse().map((row, i) => (
                  <tr key={i} className="border-b border-outline/10 align-top">
                    <td className="p-3 font-[JetBrains_Mono] text-xs text-primary whitespace-nowrap">{row.date}</td>
                    <td className="p-3 text-on-surface text-xs">{row.change}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.source}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 常见问题 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">常见问题</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <details key={i} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">expand_more</span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 相关指南 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">相关指南</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/zh/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 2 攻略 →</Link>
            <Link href="/day-3" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 3 预览 →</Link>
            <Link href="/zh/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">全部结局 →</Link>
            <Link href="/zh/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">角色 →</Link>
            <Link href="/zh/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
          </div>
        </div>
      </section>

      {/* Footer note bar */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 11 月 7 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link
              href="/day-3-release-date"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="zh" />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                mainEntity: faqData.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />

    </main>
  );
}
