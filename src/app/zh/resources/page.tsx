import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "怪胎马戏团资源站 — 可嵌入图表、分享帖与链接目录 | 中文",
  description:
    "面向怪胎马戏团（The Freak Circus）内容创作者的免费可嵌入资源：结局图表、角色指南、分级列表和社交媒体卡片。欢迎链接回本档案站。",
  keywords: [
    "怪胎马戏团 资源",
    "The Freak Circus 嵌入",
    "The Freak Circus 图表",
    "The Freak Circus 分级列表",
    "The Freak Circus 信息图",
    "视觉小说 资源",
    "可嵌入 指南",
  ],
  openGraph: {
    title: "怪胎马戏团资源站 — 免费可嵌入内容",
    description:
      "面向内容创作者的免费可嵌入资源：结局图表、角色指南和社交媒体卡片。",
    type: "website",
    url: "https://freak-circus.com/zh/resources",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/zh/resources",
  },
};

const ZH_ENDINGS_STATUS_SENTENCE = `当前版本共有 ${ENDINGS_CONFIRMED} 个已确认结局（"Missing"）。开发者在 itch.io 上列出了 ${ENDINGS_PLANNED} 个计划中的结局，但尚未实装任何一项。`;

const embeddableCharts = [
  {
    title: "全结局总览",
    description: `The Freak Circus 经核实的结局信息：${ENDINGS_CONFIRMED} 个已确认结局（Missing），以及开发者公布的 ${ENDINGS_PLANNED} 个规划中结局。`,
    url: "https://freak-circus.com/endings",
    zhUrl: "/zh/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Endings Guide\">Freak Circus Endings Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["结局", "指南", "已确认"],
  },
  {
    title: "角色路线地图",
    description: "交互式角色关系地图，展示所有路线、依赖关系与隐藏关联。",
    url: "https://freak-circus.com/characters",
    zhUrl: "/zh/characters/",
    embedCode: `<a href=\"https://freak-circus.com/characters\" title=\"Freak Circus Character Guide\">Freak Circus Characters</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["角色", "路线", "地图"],
  },
  {
    title: "结局难度分级列表",
    description: "带核实状态的结局信息。仅“Missing”已确认——规划中的结局均有明确标注。",
    url: "https://freak-circus.com/endings",
    zhUrl: "/zh/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Ending Guide\">Ending Verification Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["结局", "核实", "指南"],
  },
  {
    title: "存档点指南",
    description: "所有路线的关键存档位置，附隐藏计数器机制说明。",
    url: "https://freak-circus.com/walkthroughs/save-guide",
    zhUrl: "/zh/guides/save-resume",
    embedCode: `<a href=\"https://freak-circus.com/walkthroughs/save-guide\" title=\"Freak Circus Save Guide\">Save Points Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["存档", "指南", "必备"],
  },
];

const socialCards = [
  {
    platform: "Reddit",
    title: "The Freak Circus 结局 — 哪些已确认、哪些仍在规划中",
    body: `我一直在跟踪 The Freak Circus 的结局情况。${ZH_ENDINGS_STATUS_SENTENCE}\n\n经核实的指南：https://freak-circus.com/endings\n\n这是一个粉丝维护的档案站，与开发者无关。欢迎指正！`,
    subreddit: "r/visualnovels",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus 会记录你的游玩过程吗？社区观察",
    body: "有玩家反馈，在 The Freak Circus 中反复游玩后对话似乎会发生变化。这究竟是有意设计的机制还是玩家的主观感受，目前尚无定论。\n\n社区观察：https://freak-circus.com/theories/pierrot-remembers-routes\n\n还有其他人注意到这个现象吗？游戏在 itch.io 上免费。",
    subreddit: "r/horrorgaming",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus — 关于 Pierrot 跨周目行为的社区分析",
    body: "我在多次游玩中记录了 Pierrot 的对话。有玩家报告对话出现了引用先前游玩过程的变化，但这尚未得到独立核实。\n\n社区分析：https://freak-circus.com/theories/pierrot-remembers-routes\n\n游戏在 itch.io 上免费，你可以亲自验证。",
    subreddit: "r/visualnovels",
  },
  {
    platform: "Tumblr",
    title: "The Freak Circus 结局 — 已核实指南：哪些已确认、哪些在规划中",
    body: `给好奇 The Freak Circus 结局的玩家：\n\n✅ ${ENDINGS_CONFIRMED} 个已确认结局（"Missing" — 坏结局）\n📋 开发者公布的 ${ENDINGS_PLANNED} 个规划中结局（尚未实装）\n⚠️ 游戏目前仍为 ${CURRENT_VERSION}\n\n经核实的指南：https://freak-circus.com/endings\n角色指南：https://freak-circus.com/characters\n\n#freakcircus #the-freak-circus #visualnovel #horrorgame #indiegame`,
    tags: ["freakcircus", "visualnovel", "horrorgame"],
  },
  {
    platform: "Tumblr",
    title: "怪胎马戏团角色分析 — 为什么 Pierrot 是最复杂的恐怖视觉小说主角",
    body: "The Freak Circus 里的 Pierrot 不只是一个悲伤的小丑——他是一个似乎能“记住”你跨周目选择的角色。社区记录了引用先前游玩过程的对话变化。\n\n完整分析：https://freak-circus.com/characters/pierrot\n\n这部作品的元叙事着实令人不安。游戏在 itch.io 上免费。\n\n#freakcircus #pierrot #visualnovel #horrorgame #characteranalysis",
    tags: ["freakcircus", "pierrot", "characteranalysis"],
  },
];

const quickLinks = [
  { label: "结局指南", href: "/zh/endings", enHref: "/endings", description: `${ENDINGS_CONFIRMED} 个已确认 + ${ENDINGS_PLANNED} 个规划中结局` },
  { label: "角色指南", href: "/zh/characters/", enHref: "/characters", description: "每个角色的路线攻略" },
  { label: "流程攻略", href: "/zh/walkthroughs", enHref: "/walkthroughs", description: "所有路线的逐日攻略" },
  { label: "剧情百科", href: "/zh/lore", enHref: "/lore", description: "时间线、符号与隐藏含义" },
  { label: "社区推测", href: "/zh/theories", enHref: "/theories", description: "粉丝调查与分析" },
  { label: "存档指南", href: "/zh/guides/save-resume", enHref: "/walkthroughs/save-guide", description: "关键存档位置与隐藏计数器" },
];

export default function ZhResourcesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[40vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">嵌入</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">分享</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">链接</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            链接与分享资源
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            面向内容创作者、百科编辑者和社区成员的免费可嵌入内容。链接回本档案站，帮助玩家找到他们需要的信息。
          </p>
        </div>
      </section>

      {/* Embeddable Charts */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">可嵌入图表与指南</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            复制以下 HTML 片段，即可把这些资源嵌入你的百科、博客或论坛帖子。我们唯一的要求是链接回 Freak Circus Hub。嵌入代码保留英文锚文本，便于在英文站点使用。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {embeddableCharts.map((chart) => (
              <div key={chart.title} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">{chart.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{chart.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {chart.tags.map((tag) => (
                    <span key={tag} className="font-[JetBrains_Mono] text-xs px-2 py-1 border border-outline/30 text-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-surface border border-outline/20 p-3 mb-4">
                  <code className="text-xs text-on-surface-variant break-all">{chart.embedCode}</code>
                </div>
                <Link href={chart.zhUrl} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  查看页面 →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Cards */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">现成分享帖</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            为 Reddit、Tumblr 和其他平台预写好的帖子。复制、按自己的经历修改后直接发布即可。
          </p>
          <div className="space-y-6">
            {socialCards.map((card) => (
              <div key={card.title} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-[JetBrains_Mono] text-xs px-3 py-1 bg-primary text-surface">{card.platform}</span>
                  {card.subreddit && (
                    <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{card.subreddit}</span>
                  )}
                </div>
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <div className="bg-surface border border-outline/20 p-4 mb-4">
                  <pre className="text-sm text-on-surface-variant whitespace-pre-wrap font-sans">{card.body}</pre>
                </div>
                {card.tags && (
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span key={tag} className="font-[JetBrains_Mono] text-xs text-primary">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">快速链接目录</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-surface-container border border-outline/20 p-4 hover:border-primary transition-colors group"
              >
                <div className="font-[JetBrains_Mono] text-xs text-primary mb-1">直达链接</div>
                <div className="font-[Epilogue] text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </div>
                <div className="text-on-surface-variant text-sm mt-1">{link.description}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mt-2 break-all">
                  freak-circus.com{link.enHref}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 10 月 8 日。
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/zh/" className="text-primary hover:underline">
              ← 返回中文首页
            </Link>
            <Link href="/resources" className="text-on-surface-variant hover:text-foreground">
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
