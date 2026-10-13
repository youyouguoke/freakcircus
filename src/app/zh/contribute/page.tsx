import { Metadata } from "next";
import Link from "next/link";
import { CURRENT_VERSION, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "为怪诞马戏团（The Freak Circus）档案库投稿 | 社区理论、攻略与勘误 | 中文",
  description:
    "一起扩充怪诞马戏团（The Freak Circus）档案库。投稿理论、勘误攻略、分享隐藏发现，或贡献流程攻略。社区让马戏团继续运转。",
  keywords: [
    "Freak Circus 投稿",
    "Freak Circus 社区",
    "提交理论",
    "粉丝理论",
    "Freak Circus wiki",
    "Freak Circus 勘误",
    "社区攻略",
  ],
  alternates: {
    canonical: "https://freak-circus.com/zh/contribute",
  },
};

const contributionTypes = [
  {
    icon: "🧩",
    title: "投稿理论",
    description:
      "对马戏团的世界观、角色关联或隐藏含义有自己的猜想？我们会刊出考据充分的粉丝理论，并注明完整署名。",
    examples: [
      "Columbina 与第一次马戏团大火的关联",
      "关于 The Doctor 真实身份的猜想",
      "为什么 Pierrot 能跨越循环保留记忆",
    ],
    link: "/zh/theories",
  },
  {
    icon: "📝",
    title: "勘误攻略",
    description:
      "在流程攻略、结局条件或角色分析中发现了错误？帮助我们保持档案库的准确性。",
    examples: [
      "攻略中列出的对话选项有误",
      "结局解锁条件已更新",
      "遗漏了隐藏触发条件",
    ],
    link: "/zh/walkthroughs",
  },
  {
    icon: "🔍",
    title: "分享发现",
    description:
      "在游戏文件中找到了隐藏内容、新秘密或未记录的互动？我们会核实后加入档案，并注明署名。",
    examples: [
      "当前版本中新发现的隐藏对话",
      "在游戏文件中找到的未使用立绘",
      "新发现的结局触发条件",
    ],
    link: "/zh/lore",
  },
  {
    icon: "📖",
    title: "撰写流程攻略",
    description:
      "对某条路线了如指掌？为我们尚未覆盖的角色路线撰写逐日攻略。",
    examples: [
      "Columbina 传说相关记录",
      "The Doctor 的隐藏文件指南",
      "关于 Ticket Taker 路线的推测",
    ],
    link: "/zh/walkthroughs",
  },
];

const communityStats = [
  { label: "社区理论", value: "25+" },
  { label: "结局变体", value: "14" },
  { label: "角色路线", value: "8+" },
  { label: "隐藏秘密", value: "40+" },
];

export default function ZhContributePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">投稿</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">核实</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">署名</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            马戏团需要你
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Freak Circus Hub 由社区共同维护。每一条理论、每一次勘误、每一项发现，都来自像你一样的玩家。提交你的发现，并在档案库中署名留名。
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {communityStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[Creepster] text-2xl text-primary">{stat.value}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Types */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">如何投稿</h2>
          <p className="text-on-surface-variant text-sm mb-10 max-w-2xl">
            选择你的投稿类型。所有投稿都会经过审核并署名。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contributionTypes.map((type) => (
              <div key={type.title} className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <div>
                    <h3 className="font-[Epilogue] text-xl font-bold text-foreground">{type.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{type.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">示例</div>
                  <ul className="space-y-1">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-on-surface-variant text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">›</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={type.link} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  查看相关页面 →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Guidelines */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">投稿规范</h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">必须提供证据</h3>
              <p className="text-on-surface-variant text-sm">
                所有投稿必须附证据：截图、游戏文件数据、视频时间戳或可复现的操作步骤。未经证实的说法会被标记为「调查中」，并完整署名为发现者。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">署名与归属</h3>
              <p className="text-on-surface-variant text-sm">
                贡献者将在相关页面上以名字（或昵称）署名。重大发现会在我们的「社区发现」板块重点展示。你保留对自己发现的完整所有权。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">剧透必须加标签</h3>
              <p className="text-on-surface-variant text-sm">
                所有结局细节、秘密条件和剧情揭示都必须加上剧透警告。我们在为全收集玩家记录一切的同时，也要保护第一次游玩的玩家。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">游戏版本</h3>
              <p className="text-on-surface-variant text-sm">
                报告发现时请注明游戏版本。补丁之间内容可能发生变化。当前已知版本：{CURRENT_VERSION}（最近核实于 {LAST_VERIFIED_LABEL}）。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">准备好投稿了吗？</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">
            把你的发现、理论或勘误发给我们的团队。我们会在 48 小时内审核每一份投稿。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@freak-circus.com?subject=Community Submission: [Your Topic]"
              className="px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors border-2 border-primary shadow-[4px_4px_0px_#000]"
            >
              通过邮件投稿
            </a>
            <Link
              href="/zh/faq"
              className="px-8 py-4 border border-outline/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-[JetBrains_Mono] text-sm uppercase"
            >
              阅读常见问题
            </Link>
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">加入社区</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Reddit</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                在 r/visualnovels 和 r/horrorgaming 参与讨论，与社区分享你的理论和发现。
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">r/visualnovels · r/horrorgaming</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tumblr</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                关注 #freakcircus 和 #the-freak-circus 标签，获取同人图、理论和社区内容。
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">#freakcircus · #visualnovel</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">YouTube</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                观看实况、理论视频和结局合集。也欢迎制作你自己的视频，并链接回本档案库。
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">实况视频 · 理论视频</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer note bar */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">{ZH_FOOTER_NOTE} 复核于 2026 年 10 月 8 日。</p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/zh/" className="text-primary hover:underline">
              ← 返回中文首页
            </Link>
            <Link href="/contribute" className="text-on-surface-variant hover:text-primary">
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
