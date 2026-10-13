import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import {
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_CONFIRMED,
  CURRENT_VERSION,
  RELEASED_DAYS_LABEL,
  PLAYTIME_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "The Freak Circus（怪胎马戏团）攻略中心 — 逐日流程、角色路线与结局 | 中文",
  description:
    "The Freak Circus（怪胎马戏团）中文攻略中心：Day 1 与 Day 2 逐日流程、Pierrot 与 Harlequin 路线情报、已确认结局“Missing”详情，以及社区实用提示。",
  keywords: [
    "The Freak Circus 攻略",
    "怪胎马戏团 攻略",
    "Day 1 攻略",
    "Day 2 攻略",
    "路线指南",
    "结局指南",
  ],
  alternates: {
    canonical: "https://freak-circus.com/zh/walkthroughs",
  },
};

export default function ZhWalkthroughsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-walkthroughs.webp"
            alt=""
            className="w-full h-full object-cover opacity-40"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-surface/30 to-surface" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-6">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
              攻略中心 · Walkthrough Hub
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            怪胎马戏团攻略中心
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            The Freak Circus（怪胎马戏团）的社区攻略 —— Neko Bueno 开发的
            18+ 心理恐怖视觉小说。当前版本 {CURRENT_VERSION}，已开放{" "}
            {RELEASED_DAYS_LABEL}，Day 3 正在规划中。
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                版本
              </span>
              <span className="font-display text-primary">{CURRENT_VERSION}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                已发布天数
              </span>
              <span className="font-display text-primary">{RELEASED_DAYS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                预计游玩时长
              </span>
              <span className="font-display text-primary">{PLAYTIME_LABEL}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Unverified Content Banner */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="medium" />
      </div>

      {/* Quick Navigation */}
      <section className="py-12 px-4 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "逐日攻略",
              desc: "Day 1 与 Day 2（已发布）的社区攻略",
              href: "#day-guides",
              icon: "calendar_today",
            },
            {
              title: "路线攻略",
              desc: "Pierrot 与 Harlequin 路线 —— Doctor 路线开发中",
              href: "#route-guides",
              icon: "route",
            },
            {
              title: "结局情报",
              desc: "已确认的结局“Missing”，以及关于开放结局的已知信息",
              href: "#ending-guides",
              icon: "flag",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass-card p-8 hover:border-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </span>
              <h3 className="font-display text-xl text-on-surface mb-2">
                {card.title}
              </h3>
              <p className="text-on-surface/60 text-sm">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Day Guides — Only Day 1 & 2 */}
      <section
        className="py-16 px-4 md:px-16 border-t border-outline/10"
        id="day-guides"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              逐日攻略
            </h2>
            <span className="text-primary">★★★★★</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                day: "DAY 1",
                title: "街道与初遇",
                image: "/ticket-taker-cafe.png",
                chars: ["Ticket Taker", "Doctor", "Pierrot"],
                events: [
                  "咖啡馆场景",
                  "粉色门票",
                  "首次遭遇 Pierrot 与 Harlequin",
                  "Ticket Taker 登场",
                ],
                href: "/zh/walkthroughs/day-1",
                cta: "开始攻略 →",
                verified: true,
              },
              {
                day: "DAY 2",
                title: "帐篷与路线",
                image: "/ticket-taker-mirror-scene.png",
                chars: ["Pierrot", "Harlequin", "Jester", "Doctor", "Ticket Taker"],
                events: [
                  "帐篷路线",
                  "Columbina 传说",
                  "镜子场景",
                  "Jester / Doctor / Ticket Taker 的剧情",
                ],
                href: "/zh/walkthroughs/day-2",
                cta: "继续 →",
                verified: true,
              },
              {
                day: "DAY 3",
                title: "已规划 — 尚未发布",
                image: "/ticket-taker-entrance.png",
                chars: ["待定"],
                events: ["更高的风险", "路线锁定", "结局兑现"],
                href: "/zh/day-3-release-date",
                cta: "发布后推出",
                verified: false,
              },
            ].map((d) => (
              <Link
                key={d.day}
                href={d.href}
                className={`glass-card overflow-hidden hover:border-primary transition-colors group ${!d.verified ? "opacity-60" : ""}`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.day} — ${d.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-surface/90 px-3 py-1">
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                      {d.day}
                    </span>
                  </div>
                  {!d.verified && (
                    <div className="absolute top-3 right-3 bg-red-900/80 px-2 py-1">
                      <span className="font-mono text-[9px] text-red-300 uppercase">
                        未发布
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-on-surface mb-2">
                    {d.title}
                  </h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        角色
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.chars.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        关键事件
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.events.join(", ")}
                      </span>
                    </div>
                  </div>
                  <span className="text-primary font-mono text-xs uppercase hover:underline">
                    {d.cta}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Route Guides — Only confirmed routes */}
      <section
        className="py-16 px-4 md:px-16 border-t border-outline/10"
        id="route-guides"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              路线攻略
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            The Freak Circus 采用基于角色的路线分支，由你的选择推进。Pierrot
            和 Harlequin 是两条主要路线。Doctor 和 Jester 出现在 Day 2
            的内容中。下方列出的具体路线机制来自社区报告，可能不完全准确。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Pierrot 路线",
                desc: "忧郁的小丑。Day 1 展现了他的脆弱；Day 2 深化了这段关系。社区报告称存在多条结局路径。",
                href: "/walkthroughs/pierrot-main-route",
                verified: true,
              },
              {
                name: "Harlequin 路线",
                desc: "危险的对手。包含强势与喜剧风格的对话分支。坏结局“Missing”与该路线相关。",
                href: "/walkthroughs/harlequin-true-route",
                verified: true,
              },
            ].map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="glass-card p-6 hover:border-primary transition-colors"
              >
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {route.name}
                </h3>
                <p className="text-on-surface/60 text-sm mb-3">{route.desc}</p>
                <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                  社区攻略可用
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Info */}
      <section
        className="py-16 px-4 md:px-16 border-t border-outline/10"
        id="ending-guides"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              结局情报
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/zh/endings"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                “Missing” — 已确认的坏结局
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                唯一已确认名称的结局。与 Harlequin
                路线相关。这是大多数玩家首次游玩就会遇到的结局。
              </p>
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                ✓ 已确认
              </span>
            </Link>
            <Link
              href="/zh/walkthroughs/all-endings-guide"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                全结局指南
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                {ENDINGS_BAD} 已确认 · {ENDINGS_PLANNED}{" "}
                已规划（尚未实装）—— 关于每个结局的已知信息与达成方法。
              </p>
              <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                查看指南
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Tips — Only verified tips */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-on-surface uppercase tracking-widest">
              社区提示
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "勤存档",
                desc: "在重要对话选项前存档。某些分支会把你锁定在其他路径之外。",
              },
              {
                title: "和所有人交谈",
                desc: "Day 2 引入了 Jester、Doctor 和 Ticket Taker —— 和他们全部对话才能看到他们的内容。",
              },
              {
                title: "多周目游玩",
                desc: `当前版本有 ${ENDINGS_CONFIRMED} 个已确认结局（“Missing”）。开发者在 itch.io 上公布了 ${ENDINGS_PLANNED} 个规划结局，但都尚未实装。你可能需要多周目来探索不同路线。`,
              },
            ].map((tip) => (
              <div key={tip.title} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {tip.title}
                </h3>
                <p className="text-on-surface/60 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            相关指南
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "角色", href: "/zh/characters" },
              { label: "结局", href: "/endings" },
              { label: "理论推测", href: "/zh/theories" },
              { label: "设定档案", href: "/zh/lore" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Continue Exploring */}
      <ContinueExploring lang="zh" />

      {/* Footer note bar */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link
              href="/walkthroughs"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
