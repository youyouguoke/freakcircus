import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--columbina)";

export const metadata: Metadata = {
  title: "Columbina — 已故背景角色（不可攻略）| 怪诞马戏团（The Freak Circus）中文",
  description:
    "Columbina 是怪诞马戏团（The Freak Circus）中的已故角色，被 Harlequin 杀害。她没有可攻略路线，也没有任何结局。本页介绍她在背景故事中的作用，并更正此前的错误信息。",
  keywords: [
    "The Freak Circus Columbina",
    "怪诞马戏团 Columbina",
    "Columbina 已故",
    "Columbina 不可攻略",
    "Columbina 背景故事",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/characters/columbina" },
  openGraph: {
    title: "Columbina — 已故角色与背景故事分析 | 怪诞马戏团（The Freak Circus）中文",
    description:
      "Columbina 已故（被 Harlequin 杀害）。社区推测与背景故事分析。",
    type: "article",
    url: "https://freak-circus.com/zh/characters/columbina",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Columbina — 已故角色档案 | 怪诞马戏团（The Freak Circus）中文",
    description:
      "Columbina 已故（被 Harlequin 杀害）。无可攻略路线、无结局，仅存在于背景故事中。",
  },
};

const quickStats = [
  { label: "角色", value: "芭蕾舞者（背景故事）" },
  { label: "状态", value: "已故" },
  { label: "路线", value: "无" },
  { label: "结局", value: "0" },
];

const legendItems = [
  "Columbina 是 Pierrot 的前搭档",
  "Harlequin 下毒并吃掉了 Columbina",
  "她的遗言是「save me」，Harlequin 却将其误解为允许他吃掉她",
  "MC 与 Columbina 长得相像，这正是 Pierrot 把执念转移到 MC 身上的原因",
  "这段背景故事在 Day 2 的内容中被提及",
];

const correctionItems = [
  "「三周目对齐路线」— Columbina 没有可攻略路线",
  "「Columbina 的真相结局」— 不存在这样的结局",
  "「三周目后会出现第四扇门」— 编造的机制",
  "「跨路线感知」— 并非经证实的游戏功能",
  "状态标注为「ACTIVE」、路线标注为「AVAILABLE」— Columbina 已故",
];

const faqData = [
  {
    question: "Columbina 是谁？",
    answer:
      "Columbina 是怪诞马戏团（The Freak Circus）中的已故角色。她曾是 Pierrot 的搭档，被 Harlequin 杀害（下毒并吃掉）。她不是可玩角色——只出现在背景故事和回忆中。",
  },
  {
    question: "Columbina 是可攻略角色吗？",
    answer:
      "不是。Columbina 已故，在游戏剧情开始前就被 Harlequin 杀害了。她只出现在背景故事、回忆以及 Day 2 中提及的「Columbina 传说」里。",
  },
  {
    question: "Columbina 遭遇了什么？",
    answer:
      "根据开发者 AMA 和多个来源：Harlequin 下毒并吃掉了 Columbina。她的遗言是「save me」，Harlequin 却将其误解为允许他吃掉她。",
  },
  {
    question: "为什么 Pierrot 在意 MC？",
    answer:
      "因为 MC 与 Columbina 长得相像。Pierrot 把对 Columbina 的执念转移到了 MC 身上。",
  },
];

export default function ZhColumbinaPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ 首屏 ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/columbina-hero-new.png"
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
                档案编号 04
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                COLUMBINA
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                芭蕾舞者
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-corrupted border border-status-corrupted/30 bg-status-corrupted/8">
                  状态：已故
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  路线：无
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl opacity-100 translate-y-0 transition-all duration-1000 delay-300">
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
        </section>

        {/* ═══ 谁是 COLUMBINA ═══ */}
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
                谁是 Columbina？
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  ⚠️ 已故角色 — 不可攻略
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Columbina</strong>
                  是怪诞马戏团（The Freak Circus）中的已故角色。她曾是
                  Pierrot 的搭档，被 Harlequin 杀害（下毒并吃掉）。她
                  <strong className="text-paper">没有</strong>
                  可攻略路线，<strong className="text-paper">不会</strong>
                  作为可互动角色登场，也<strong className="text-paper">没有任何</strong>
                  相关结局。她只存在于背景故事以及 Day 2 中提及的「Columbina
                  传说」里。
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                此前，本站曾错误地把 Columbina
                呈现为拥有「三周目路线」和结局的可攻略角色。该错误已更正。Columbina
                是一个仅存在于背景故事中的角色，为 Pierrot 与 Harlequin
                的恩怨提供背景。
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/columbina-hero-new.png"
                  alt="Columbina 肖像"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    对象肖像（仅背景故事）
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Columbina 传说 ═══ */}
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
              COLUMBINA 的遭遇
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Columbina 传说
            </h2>
            <div
              className="archive-card"
              style={{ borderLeft: `3px solid ${accent}` }}
            >
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                根据社区来源和 YouTube 流程视频：
              </p>
              <ul className="space-y-2 text-faint-paper text-sm">
                {legendItems.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="text-muted-paper text-xs mt-4">
                来源：YouTube 流程视频、社区报告
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 更正说明 ═══ */}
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
              更正说明
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              本站此前的错误
            </h2>
            <div className="archive-card border border-red-500/30">
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                本页此前包含编造内容，包括：
              </p>
              <ul className="space-y-2 text-faint-paper text-sm">
                {correctionItems.map((item) => (
                  <li key={item}>❌ {item}</li>
                ))}
              </ul>
              <p className="text-muted-paper text-xs mt-4">
                这些错误已更正。Columbina
                是已故的背景故事角色，没有可攻略路线，也没有任何结局。
              </p>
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
              href="/characters/columbina"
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
