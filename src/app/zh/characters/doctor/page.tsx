import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--doctor)";

const endingsStatusZh = `当前版本共有 ${ENDINGS_CONFIRMED} 个已确认结局（"Missing"）。开发者在 itch.io 上列出了 ${ENDINGS_PLANNED} 个计划结局，但都尚未实装。`;

export const metadata: Metadata = {
  title: "The Doctor 角色深挖 — 怪胎马戏团（The Freak Circus）角色指南与路线状态 | 中文",
  description:
    "The Doctor 是怪胎马戏团（The Freak Circus）Day 2 内容中的马戏团医生。查看他的已知出场、角色信息，以及当前的路线与结局状态。",
  keywords: [
    "The Freak Circus Doctor",
    "怪胎马戏团 The Doctor",
    "The Doctor 角色",
    "Freak Circus 角色",
    "Day 2 角色",
    "The Doctor 指南",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/characters/doctor" },
};

const profile = {
  role: "马戏团医生",
  status: "ACTIVE",
  firstEncounter: "Day 1（“Missing”结局场景）；Day 2（帐篷路线）",
};

const heroStats = [
  { label: "角色", value: "Circus Physician（马戏团医生）" },
  { label: "状态", value: "活跃" },
  { label: "结局", value: "暂无已确认结局" },
  { label: "觉察度", value: "★★★★★" },
];

const classificationData = [
  { l: "代号", v: "The Doctor" },
  { l: "分类", v: "马戏团实体（Circus Entity）" },
  { l: "角色", v: "马戏团医生" },
  { l: "已确认结局", v: "无" },
  { l: "已知出场", v: "Day 1“Missing”结局；Day 2 帐篷路线" },
];

const evidenceRows = [
  {
    fact: "马戏团医生；在 Day 2 帐篷内容中被正式介绍",
    status: "VERIFIED",
    statusLabel: "✓ 已确认",
    style: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "官方开发日志《Almost there!》（2025 年 11 月）：Day 2 更新将“正式向你介绍……The Doctor”。来源：devlog-almost-there。核对于 2026-09-18。",
  },
  {
    fact: "出现在 Day 1“Missing”坏结局场景中",
    status: "SUPPORTED",
    statusLabel: "◐ 社区报告",
    style: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "开发日志提到玩家“从 Missing 坏结局中就记得他”；据两份独立的 Day 1 攻略，Missing 结局早于 Day 2 存在。核对于 2026-09-18。",
  },
  {
    fact: "没有与专属 Doctor 路线绑定的已确认结局",
    status: "VERIFIED",
    statusLabel: "✓ 已确认",
    style: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "itch.io“Current Features”恰好列出 1 个坏结局；v0.2 中未实装任何 Doctor 路线结局。核对于 2026-09-18。",
  },
  {
    fact: "异常的对话模式 / 可能的伏笔暗示",
    status: "COMMUNITY",
    statusLabel: "◐ 社区报告",
    style: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "来自玩家对 Day 2 流程的报告。未经独立核实；开发者未置评。",
  },
  {
    fact: "对玩家或游戏结构的元觉察（meta-awareness）",
    status: "THEORY",
    statusLabel: "🧠 推测",
    style: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail: "解读性猜想。官方没有任何方向的声明。",
  },
  {
    fact: "与 The Doctor 相关的隐藏文件或物品",
    status: "UNVERIFIED",
    statusLabel: "△ 未证实",
    style: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "社区成员的猜想；没有任何具体位置或内容可复现的证据。",
  },
];

const hiddenTriggers = [
  {
    title: "社区观察到的行为",
    desc: "有玩家报告 The Doctor 在 Day 2 内容中表现出异常的对话模式。这些观察究竟是有意的设计还是玩家的解读，尚未证实。",
  },
  {
    title: "被报告的隐藏内容",
    desc: "社区成员猜测存在与 The Doctor 相关的隐藏文件或物品。具体位置和内容均无独立核实。",
  },
];

const personalityTraits = [
  {
    title: "临床式举止",
    text: "The Doctor 在互动中表现得疏离而临床化。这究竟是更深觉察的掩饰，还是仅仅是他的角色原型，尚未证实。",
  },
  {
    title: "观察者角色",
    text: "有社区成员注意到 The Doctor 似乎在观察其他角色和事件。这属于元觉察还是常规叙事功能，尚未证实。",
  },
  {
    title: "与 Ticket Taker 的关联",
    text: "两个角色都出现在 Day 2 帐篷内容中。他们之间是否存在更深的叙事关联，只是社区层面的未证实猜测。",
  },
];

const relatedLinks = [
  { l: "全部角色", h: "/characters" },
  { l: "Ticket Taker", h: "/characters/ticket-taker" },
  { l: "全部理论", h: "/theories" },
  { l: "全部结局", h: "/endings" },
];

const decisionLinks = [
  { label: "查看路线信息", href: "/walkthroughs/day-2", note: "The Doctor 出场的 Day 2 帐篷路线" },
  { label: "查看结局状态", href: "/guides/endings", note: "全游戏已确认与计划中的结局" },
  { label: "Day 1 攻略", href: "/walkthroughs/day-1", note: "“Missing”坏结局的背景" },
  { label: "提交证据", href: "/zh/contribute", note: "帮助我们核实关于该角色的说法" },
];

const faqData = [
  {
    question: "The Doctor 在 The Freak Circus 中是谁？",
    answer:
      "The Doctor 是 Day 2 中登场的马戏团医生。他与 Ticket Taker 一同出现在帐篷恐怖场景中。角色气质疏离、临床化。",
  },
  {
    question: "The Doctor 有专属路线吗？",
    answer:
      "The Doctor 出现在 Day 2 的帐篷路线中。他是否拥有带特定结局的可玩专属路线，尚未证实。社区成员对隐藏机制有诸多猜测，但不存在独立核实。",
  },
  {
    question: "The Doctor 与 Ticket Taker 有关联吗？",
    answer: "两人都出现在 Day 2 帐篷路线中。他们之间是否存在更深的关联，属于尚未证实的社区猜测。",
  },
  {
    question: "The Doctor 有结局吗？",
    answer: `${endingsStatusZh} 是否有结局与 The Doctor 绑定，尚未证实。`,
  },
  {
    question: "The Doctor 在故事中扮演什么角色？",
    answer:
      "The Doctor 是 Day 2 更新新增的三名角色之一。他与 Jester、Ticket Taker 一同出现在帐篷内容中。",
  },
];

export default function ZhDoctorPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/doctor-hero-new.webp" alt="" className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              CASE FILE 03
            </div>
            <h1 className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2" style={{ color: accent }}>
              THE DOCTOR
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                状态：{profile.status}
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                首次出场：{profile.firstEncounter}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
            {heroStats.map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subject Analysis */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              对象分析
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">The Doctor 是谁？</h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                快速回答
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">The Doctor</strong>{" "}
                是出现在 Day 2 帐篷内容中的马戏团医生。他表现得疏离而临床化。他是否具有更深的叙事意义或元觉察，属于尚未证实的社区猜测。
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              社区报告称 The Doctor 可能会提及尚未发生的事件。这究竟是有意设计还是玩家解读，尚未证实。
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/doctor-hero-new.webp" alt="The Doctor 角色立绘" className="w-full object-cover img-cinematic" />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">对象立绘</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Character Profile */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            对象档案
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">角色档案</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                社区评估
              </div>
              <div className="space-y-3">
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">威胁等级</div>
                  <p className="text-faint-paper text-sm">
                    The Doctor 的威胁等级不明——他临床式的举止让部分玩家不安，但这是否意味着危险，尚未证实。
                  </p>
                </div>
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">觉察度</div>
                  <p className="text-faint-paper text-sm">
                    有玩家把 The Doctor 的解读为具有元觉察，但这仍属于未证实的猜测。
                  </p>
                </div>
              </div>
            </div>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                分类数据
              </div>
              <div className="space-y-4">
                {classificationData.map((i) => (
                  <div key={i.l} className="flex items-baseline gap-4">
                    <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">{i.l}</span>
                    <span className="text-paper text-sm">{i.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Evidence Matrix */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            证据矩阵
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">我们究竟知道什么？</h2>
          <div className="archive-card">
            <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
              事实 / 状态 —— 点击行查看依据
            </div>
            <div className="divide-y divide-dark-border/50">
              {evidenceRows.map((r) => (
                <details key={r.fact} className="group">
                  <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none">
                    <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">{r.fact}</span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${r.style}`}>
                        {r.statusLabel}
                      </span>
                      <span className="text-faint-paper text-xs group-open:hidden">+</span>
                      <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <div className="pb-4 pl-1">
                    <p
                      className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                      style={{ borderColor: `${accent}55` }}
                    >
                      {r.detail}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hidden Mechanics */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            隐藏机制
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">隐藏对话触发</h2>
          <div className="space-y-4">
            {hiddenTriggers.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <span
                  className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                  style={{ color: accent, border: `1px solid ${accent}33`, background: `${accent}0D` }}
                >
                  证据 {String(i + 1).padStart(3, "0")}
                </span>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Catalogue */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            结局目录
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Doctor 路线的结局</h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                暂无已确认结局
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              The Doctor 没有任何与专属路线绑定的已确认结局。是否有结局专门与 The Doctor 相关，尚未证实。
            </p>
            <p className="text-muted-paper text-xs mt-3">{endingsStatusZh}</p>
          </div>
        </div>
      </section>

      {/* Behavioral Analysis */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            行为分析
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">性格分析</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((t, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theory Connections */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            理论关联
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">粉丝理论</h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              社区成员对 The Doctor 在叙事中的角色有过诸多猜测，包括关于元觉察以及他与马戏团本质之间关联的理论。这些理论是否正确，尚未证实。
            </p>
            <p className="text-faint-paper text-sm leading-relaxed">
              社区理论的完整列表，请见
              <Link href="/zh/theories" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                理论中心（Theories Hub）
              </Link>
              。
            </p>
          </div>
        </div>
      </section>

      {/* Related Files */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            相关档案
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedLinks.map((lnk) => (
              <Link
                key={lnk.h}
                href={lnk.h}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {lnk.l}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Decision Links */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            从这里可以继续什么？
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">继续你的调查</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {decisionLinks.map((l) => (
              <Link key={l.href + l.label} href={l.href} className="group block">
                <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                      {l.label}
                    </span>
                    <span className="text-circus-red text-sm">→</span>
                  </div>
                  <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            常见问题
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">问答</h2>
          <div className="space-y-3">
            {faqData.map((f, i) => (
              <details key={i} className="group archive-card">
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                  <span className="pr-4">{f.question}</span>
                  <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span>
                  <span className="font-label text-[0.55rem] hidden group-open:inline shrink-0" style={{ color: accent }}>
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

      {/* Footer note bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link href="/characters/doctor" className="text-faint-paper hover:text-paper">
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
