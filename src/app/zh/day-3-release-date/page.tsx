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
  title: "怪胎马戏团 Day 3 出了吗？还没 —— 发布状态与时间线 | 中文",
  description:
    "还没 —— The Freak Circus（怪胎马戏团）Day 3 尚未公开发布，官方也未公布任何发布日期。查看最新开发状态、官方更新与时间线。警惕第三方假下载与假版本号。",
  keywords: [
    "怪胎马戏团 Day 3 发布日期",
    "Freak Circus Day 3 release date",
    "Freak Circus v0.3",
    "Day 3 发布",
    "怪胎马戏团 更新",
    "Day 3 确认",
    "怪胎马戏团 开发进度",
    "Day 3 状态",
  ],
  openGraph: {
    title: "怪胎马戏团 Day 3 出了吗？还没 —— 发布状态与时间线",
    description:
      "还没 —— The Freak Circus Day 3 尚未公开发布，官方也未公布任何发布日期。查看最新开发状态、官方更新与时间线。",
    type: "article",
    url: "https://freak-circus.com/zh/day-3-release-date",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "怪胎马戏团 Day 3 出了吗？还没 —— 发布状态与时间线",
    description:
      "还没 —— The Freak Circus Day 3 尚未公开发布，官方也未公布任何发布日期。查看最新开发状态、官方更新与时间线。",
  },
  alternates: {
    canonical: "https://freak-circus.com/zh/day-3-release-date",
  },
};

const faqData = [
  {
    q: "怪胎马戏团 Day 3 的发布日期是什么时候？",
    a: "官方尚未公布任何发布日期。开发者没有给出具体日期、beta 测试窗口或 Day 3 的可游玩版本。",
  },
  {
    q: "Day 3 确认会出吗？",
    a: "Day 3 正在积极开发中 —— 这一点由开发者公开的路线图和每周博客更新确认。但「开发中」不等于「已发布」或「已公布日期」。",
  },
  {
    q: "最新的开发进展是什么？",
    a: "截至 2026 年 9 月下旬，最新一期周报（9 月 25 日）称开发者已完成 Day 3 beta 测试计划内容的一半左右 —— 这是开发者自评的估计，不是时间表。咖啡馆场景的选项需要更多打磨，因此编程工作推进到了下一个场景，并计划新增草图和背景（背景可能由合作者负责，开发者专注立绘与编程）。开发者还表示，在又一次非法上传事件后，计划在 Google Play 推出官方付费版本，上线时会另行公布。在 8 月的 AMA 中，开发者表示 beta 测试占用了大量时间，希望能在今年内发布这次更新 —— 这是期望，不是承诺。目前没有公布任何官方发布日期、beta 测试窗口或公开版本。",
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
    a: "不是。截至 2026 年 8 月，不存在任何公开的 Day 3 版本。声称展示 Day 3 内容、泄露画面或已解锁场景的 YouTube 视频，使用的是伪造、修改或推测性的内容。",
  },
  {
    q: "等 Day 3 的时候我该做什么？",
    a: `先玩当前的 ${CURRENT_VERSION} 版本。当前版本有 1 个已确认结局（Missing）。开发者还规划了 ${ENDINGS_PLANNED} 个追加结局，但都尚未实装。阅读设定档案，并在每个重要选项前存档。`,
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
];

export default function ZhDay3ReleaseDatePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">状态核查</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">粉丝维护</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 3 发布日期
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            怪胎马戏团 Day 3 出了吗？本页汇总来自官方渠道、开发者路线图与已核实社区信号的全部信息 —— 当前版本 {CURRENT_VERSION}，Day 3 尚未发布。
          </p>

          {/* Quick Answer Box */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">快速回答</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              还没。Day 3 尚未被官方公开确认为可玩状态。
            </p>
            <p className="text-on-surface-variant text-sm">
              官方没有公布任何发布日期、beta 测试窗口或可玩版本。当前公开版本仍是 {CURRENT_VERSION}。请勿相信任何第三方「Day 3 下载」。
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

      {/* Current Status Table */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">当前状态</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <tbody>
                {[
                  { field: "已发布？", value: "尚未正式发布" },
                  { field: "最近核查的进展来源", value: "2026-10-07 —— 官方 TFC Blog 2026 年 10 月 3 日与 5 日的文章（暂停周的进展留言与开发者澄清声明）" },
                  { field: "官方来源解读", value: "10 月 3 日的留言代替周报：尽管新场景需要新美术，编程仍在稳步前进，但没有公布任何新版本、beta 或日期。在 10 月 5 日的声明中，开发者确认他仍是唯一的创作者和开发者，并澄清只有官方博客和官方社交媒体才算正典确认。截至 9 月 25 日：咖啡馆场景选项正在打磨，编程已推进到下一个场景；开发者估计已完成 beta 测试计划内容的一半左右（自评估计，不是时间表）。在 8 月 28 日的 AMA 中，开发者表示 beta 测试占用了大量时间，希望今年内发布更新，但不做任何承诺。没有公布任何发布日期、公开 beta 或可玩版本" },
                  { field: "已确认", value: "开发仍在积极进行。进度清单或周报不等于可玩版本、公开 beta 或发布日期公告" },
                  { field: "未确认", value: "确切发布日期、完整路线改动、结局影响、第三章措辞、公开版本时间、APK、镜像站与转载下载" },
                ].map((row) => (
                  <tr key={row.field} className="border-b border-outline/10">
                    <td className="p-4 text-foreground font-bold bg-surface-container/50 whitespace-nowrap">{row.field}</td>
                    <td className="p-4 text-on-surface-variant">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What to Do While Waiting */}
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

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Day 3 公开信号时间线</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            本时间线追踪与创作者相关及社区观察到的 Day 3 进展信号。每条都是一个公开信号，不是发布确认。
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {timelineEvents.map((event, i) => (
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

      {/* Rumor Warning */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">传言与未经证实内容警告</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-blood uppercase tracking-wider mb-3">⚠️ 未经证实</h3>
              <ul className="space-y-2 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> YouTube 上「Day 3 泄露」或「已解锁场景」视频</li>
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> 声称是 Day 3 的 APK 下载</li>
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> Play 商店或第三方转载的本游戏</li>
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> 没有官方来源的「已确认发布日期」说法</li>
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> 非官方渠道流出的截图或 CG 预览</li>
              </ul>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">✓ 已核实来源</h3>
              <ul className="space-y-2 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> 官方 itch.io 页面与 devlog</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> 官方 TFC Blog 每周更新</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> 创作者 Tumblr 路线图清单</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> Patreon 抢先体验更新（创作者关联）</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> 本页面（Freak Circus Hub）—— 信息源自以上渠道</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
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

      {/* Related Guides */}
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
            {ZH_FOOTER_NOTE} 复核于 2026 年 10 月 7 日。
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
