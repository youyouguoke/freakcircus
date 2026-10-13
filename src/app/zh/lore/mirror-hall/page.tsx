import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "镜厅场景解析 — 怪胎马戏团（The Freak Circus）Day 2 关键剧情 | 中文",
  description:
    "怪胎马戏团（The Freak Circus）The Freak Circus Day 2 的镜厅场景（Mirror Scene）——关于这一已确认剧情节点我们知道了什么，以及社区的各种解读。",
  keywords: [
    "The Freak Circus 镜厅",
    "Day 2 镜子场景",
    "The Freak Circus 背景设定",
    "Mirror Scene The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/lore/mirror-hall" },
};

const confirmedFacts = [
  <>镜厅场景存在于 Day 2 —— 由多个 YouTube 实况视频确认（24 万+ 播放）</>,
  <>它似乎是剧情中的关键转折点</>,
  <>它属于 Day 2 帐篷路线内容的一部分</>,
];

const communityReads = [
  <>部分社区成员认为镜子象征自我审视或二元对立</>,
  <>另一些人把它与 Pierrot-Harlequin 之争和身份主题联系起来</>,
  <>镜子是否藏有隐藏机制（例如根据选项显示不同倒影）尚未经核实</>,
  <>社区成员报告的具体场景编号与技术细节未经独立确认</>,
];

export default function ZhMirrorHall() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE // 镜厅场景
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            镜厅场景
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Mirror Scene — Day 2 Key Story Moment
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            The Freak Circus Day 2 中的一个关键剧情节点。
          </p>
        </div>
      </section>

      {/* Unverified notice */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            △ 本页同时包含已确认事实与社区解读，两者已明确分开标注。分级与英文版一致，未做升级定性。
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-12">
          {/* Verified */}
          <div>
            <h2 className="font-archive text-2xl mb-4">已确认信息</h2>
            <ul className="space-y-3">
              {confirmedFacts.map((fact, i) => (
                <li key={i} className="flex items-start gap-2 text-faint-paper text-sm leading-relaxed">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Unverified community readings */}
          <div>
            <h2 className="font-archive text-2xl mb-4">社区解读（未核实）</h2>
            <div className="border border-dark-border border-l-4 border-l-yellow-500 p-6">
              <ul className="space-y-3 text-faint-paper text-sm leading-relaxed">
                {communityReads.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-0.5">△</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sources */}
          <div>
            <h2 className="font-label text-faint-paper text-xs tracking-widest uppercase mb-4">
              来源
            </h2>
            <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
              <p>• YouTube — Tiffany L. &quot;The Freak Circus (Day 1 &amp; 2) Full Walkthrough&quot;（24 万播放）</p>
              <p>• YouTube — MrClockWorks &quot;The Freak Circus Day 2 All Routes&quot;（17 万播放）</p>
              <p>• 最后核实：2026 年 8 月</p>
            </div>
          </div>
        </div>

        {/* Footer bar */}
        <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 8 月。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/lore" className="text-circus-red hover:opacity-80">
              ← 返回背景设定
            </Link>
            <Link href="/zh/theories" className="text-faint-paper hover:text-paper">
              社区推测 →
            </Link>
            <Link href="/lore/mirror-hall" className="text-faint-paper hover:text-paper">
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
