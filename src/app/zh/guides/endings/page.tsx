import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "怪诞马戏团 The Freak Circus 结局与路线 — 已确认 vs 规划中 | 中文",
  description:
    "The Freak Circus（怪诞马戏团）全部结局及状态：1 个已确认结局（\"Missing\"，Day 1）+ 4 个开发者官方公布的规划中结局。每张卡片标注关联角色、触发证据与来源。",
  keywords: [
    "The Freak Circus 结局",
    "怪诞马戏团 结局",
    "The Freak Circus 结局攻略",
    "The Freak Circus 路线",
    "The Freak Circus Missing 结局",
    "The Freak Circus 有几个结局",
  ],
  openGraph: {
    title: "结局与路线 — The Freak Circus 已确认 vs 规划中",
    description:
      "1 个已确认结局（\"Missing\"，Day 1）+ 4 个规划中结局。每张卡片标注状态、关联角色、触发证据与来源。",
    type: "website",
    url: "https://freak-circus.com/zh/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "结局与路线 — The Freak Circus 已确认 vs 规划中",
    description:
      "1 个已确认结局（\"Missing\"，Day 1）+ 4 个规划中结局，每张卡片标注状态、角色、触发证据与来源。",
  },
  alternates: { canonical: "https://freak-circus.com/zh/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusLabel: Record<string, string> = {
  CONFIRMED: "已确认",
  PLANNED: "规划中",
  UNVERIFIED: "未证实",
  UNKNOWN: "未知",
};

const characterLinks: Record<string, string> = {
  pierrot: "/zh/characters/pierrot",
  harlequin: "/zh/characters/harlequin",
  mc: "/zh/characters",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

const endingsStatusSentence = `当前版本共有 ${ENDINGS_CONFIRMED} 个已确认结局（\"Missing\"）。开发者在 itch.io 上公布了 ${ENDINGS_PLANNED} 个规划中结局，但均未在当前版本实装。`;

export default function ZhGuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          玩家攻略 / 结局与路线
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          怪诞马戏团有哪些结局——哪些是真的？
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">快速答案</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{endingsStatusSentence}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "名称未公开的结局"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {statusLabel[e.status] ?? e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">关联角色</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {e.characterId}
                      </Link>
                    ) : (
                      (e.characterId ?? "未关联")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">触发条件</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "社区流程攻略报告：在 Day 1 开场对峙中选择 \"Do nothing\"（什么都不做）即可触发。"
                      : "尚无独立验证。"}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">证据</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "官方开发日志（Day 2 发布前）+ 两份独立的 Day 1 流程攻略。内容日：Day 1。"
                      : "开发者列于 itch.io 官方 \"What is planned?\" 栏目，当前版本尚未实装。"}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  完整结局档案 →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          我们的{" "}
          <Link href="/endings" className="text-circus-red hover:underline">结局档案</Link>
          {" "}共追踪 {ENDING_REGISTRY.length} 个结局。规划中结局没有任何触发或路线数据——因为根本还不存在，我们不会凭空编造。
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            结局是如何串联的
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            结局 → 角色 → 路线 → 证据
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "结局", desc: "有哪些结局、各自状态如何", href: "/zh/guides/endings", current: true },
              { step: "角色", desc: "每个结局与谁相关", href: "/zh/characters" },
              { step: "路线", desc: "Day 1 和 Day 2 中如何到达", href: "/walkthroughs" },
              { step: "证据", desc: "每条说法的来源", href: "/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-10">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 10 月 8 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/guides" className="text-circus-red hover:opacity-80">
              ← 返回中文攻略
            </Link>
            <Link href="/guides/endings" className="text-faint-paper hover:text-paper">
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
