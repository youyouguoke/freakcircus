import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ZH_FOOTER_NOTE } from "@/i18n/zh";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "怪胎马戏团（The Freak Circus）角色介绍 — Pierrot、Harlequin、The Doctor 等",
  description:
    "怪胎马戏团（The Freak Circus）五位主要角色：Pierrot、Harlequin、The Doctor、Jester 和 Ticket Taker，以及 Columbina。官方确认信息与社区推测严格分开。",
  keywords: [
    "The Freak Circus 角色",
    "Pierrot The Freak Circus",
    "Harlequin The Freak Circus",
    "The Doctor The Freak Circus",
    "Jester The Freak Circus",
    "Ticket Taker",
  ],
  alternates: { canonical: "https://freak-circus.com/zh/characters" },
};

const characters = [
  {
    name: "Pierrot",
    archetype: "沉默的病娇",
    status: "✓ 已确认",
    desc: "安静、观察力强，占有欲极强。话很少，但存在感无法忽视。身高 198 cm。金色的眼睛。",
    enHref: "/zh/characters/pierrot",
  },
  {
    name: "Harlequin",
    archetype: "危险的对手",
    status: "✓ 已确认",
    desc: "魅力十足的对手，把每次互动都变成危险的试探。毒绿色的眼睛。与 Day 1 的“Missing”结局相关。",
    enHref: "/zh/characters/harlequin",
  },
  {
    name: "The Doctor",
    archetype: "马戏团医生",
    status: "✓ 已确认",
    desc: "出现在“Missing”结局（Day 1）和 Day 2 医疗帐篷路线中。他的完整设定仍在开发中。",
    enHref: "/zh/characters/doctor",
  },
  {
    name: "Jester",
    archetype: "小丑帮成员",
    status: "✓ 已确认",
    desc: "五位主要角色之一。与 The Doctor、Ticket Taker 一同出现在“Missing”场景。其个人路线详情：尚未确认。",
    enHref: "/zh/characters/jester",
  },
  {
    name: "Ticket Taker",
    archetype: "检票员",
    status: "✓ 已确认",
    desc: "第五位主要角色。他的专属路线是社区记录最少的一条——网上流传的很多内容都是猜测。",
    enHref: "/zh/characters/ticket-taker",
  },
];

export default function ZhCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5 位主要角色 + COLUMBINA
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">角色介绍</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            游戏共有五位主要角色。每个角色的完整指南（含证据矩阵）{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              中文完整版已上线
            </Link>{" "}
            ——这里先给出已核实的基本信息。
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((c) => (
            <div key={c.name} className="border border-dark-border p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-archive text-xl">{c.name}</h2>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 shrink-0">
                  {c.archetype}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.desc}</p>
              <p className="text-faint-paper text-xs mt-4">{c.status}</p>
              <Link
                href={c.enHref}
                className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
              >
                查看完整指南 →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">Columbina</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                已故
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              马戏团过去故事中的关键人物。已确认：她在游戏剧情开始前被 Harlequin 杀害。她不是可操作的主要角色——属于故事背景。
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ 已确认</p>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {ZH_FOOTER_NOTE} 复核于 2026 年 9 月 30 日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/zh/" className="text-circus-red hover:opacity-80">
              ← 返回中文首页
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
