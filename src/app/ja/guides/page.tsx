import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus ガイド — ウォークスルー、エンディング、セーブ | 日本語",
  description:
    "日本語版 The Freak Circus ガイド：Day 1 と Day 2 のウォークスルー、エンディング「Missing」の取り方、セーブの仕組み、キャラクターガイド。証拠レベル付き。",
  keywords: [
    "The Freak Circus ガイド",
    "The Freak Circus ウォークスルー",
    "The Freak Circus エンディング",
    "The Freak Circus Missing エンディング",
    "The Freak Circus セーブ",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/guides" },
};

const intents = [
  {
    title: "プレイしたい",
    desc: "Windows / macOS / Linux / Android 向け公式ダウンロードとセキュリティ警告付き。",
    href: "/ja/download/",
    cta: "ダウンロード",
    lang: null,
  },
  {
    title: "プレイ中",
    desc: "Day 1 と Day 2 の選択肢ごとの完全ウォークスルー。",
    href: "/ja/walkthroughs/",
    cta: "ウォークスルーを開く",
    lang: null,
  },
  {
    title: "エンディングが欲しい",
    desc: "確認済みエンディング「Missing」の取り方と、計画中のエンディング一覧。",
    href: "/ja/guides/endings/",
    cta: "エンディングガイド",
    lang: null,
  },
  {
    title: "キャラクターを知りたい",
    desc: "ピエロ、ハーレクイン、ドクター、ジェスター、チケットテイカー：確認済みと憶測を分離。",
    href: "/ja/characters/",
    cta: "キャラクターを見る",
    lang: null,
  },
  {
    title: "今後の展開を知りたい",
    desc: "Day 3 の実際の状況：公式発表の日付はなく、開発者の最新発言を掲載。",
    href: "/ja/day-3/",
    cta: "Day 3 の状況",
    lang: null,
  },
];

export default function JaGuides() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ガイド · ファン製 · 出典付き
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">ゲームガイド</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            何をお探しですか？各ガイドは検証済みの内容とコミュニティの報告だけを明確に分離しています。すべて日本語で利用可能です。
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {intents.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors flex items-center gap-2">
                {card.title}
                {card.lang && (
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5">
                    {card.lang}
                  </span>
                )}
              </h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="border border-dark-border p-5 mb-12">
          <p className="font-label text-circus-red text-xs tracking-widest mb-3">エンディング「Missing」— クイック概要</p>
          <p className="text-faint-paper text-sm leading-relaxed">
            現在のバージョンで実装されている唯一のエンディング。{" "}
            <strong className="text-paper">Day 1</strong> で発生：最初の対決で{" "}
            <strong className="text-paper">「何もしない」を選ぶ</strong>とこのバッドエンディングになります。その他 4 つのエンディング
            （ピエロ、ハーレクイン、主人公、全員集合）は開発者が発表済みですが、{" "}
            <strong className="text-paper">まだゲームには実装されていません</strong>。{" "}
            <Link href="/ja/guides/endings/" className="text-circus-red hover:opacity-80">
              完全なエンディングガイド →
            </Link>
          </p>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年9月28日にレビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← 日本語トップ (JA)
            </Link>
            <Link href="/guides/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
