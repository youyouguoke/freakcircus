import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Day 3 はいつ出る？開発状況の実態 | 日本語",
  description:
    "The Freak Circus Day 3 はまだ公式発表日なし。実態：2026-08-28 の AMA（開発者は「今年中」の抱負、約束ではない）、2026-09-18 の週次アップデート、オープンベータ・プレイ可能ビルドなし。",
  keywords: [
    "The Freak Circus Day 3",
    "The Freak Circus Day 3 発売日",
    "The Freak Circus いつ出る",
    "The Freak Circus アップデート",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/day-3" },
};

const confirmed = [
  "開発は活発。公式ブログでは週次の進捗アップデートが公開されている。",
  "2026年9月18日のアップデート：1 つのルートがほぼ完成して機能している；視覚的なバグと会話の誤りが修正済み；少なくとも 3-4 つの新しいプレースホルダースケッチ（シーンのバリエーション付き）。",
  "2026年8月28日の AMA で、開発者はベータテストにかなり時間がかかっていると述べ、アップデートを「今年中に」リリースしたいとの抱負を語った。",
];

const unconfirmed = [
  "正確な発売日 — 存在しない。",
  "オープンベータの期間 — 未発表。",
  "Day 3 のプレイ可能ビルド — 公開版は一切存在しない。",
  "Day 3 のルートやエンディングの具体的な変更点。",
  "「Day 3 完全版」をうたうあらゆる APK やミラーサイト。",
];

export default function JaDay3() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            開発状況 · 2026-09-28 レビュー済み
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            Day 3 は出た？
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">出ていない — 公式発表日なし</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            現在のゲームバージョン（<strong className="text-paper">v0.2 Prototype</strong>）には Day 1 と Day 2
            が含まれます。Day 3 は開発中。発売日もオープンベータもプレイ可能なビルドもありません。それと異なることを約束するものはすべて偽です。
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-circus-red tracking-widest mb-5">✓ 確認済み</p>
            <ul className="space-y-4">
              {confirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="text-circus-red shrink-0">✓</span>
                  {item}
                </li>
              ))}
              <li className="text-faint-paper text-sm leading-relaxed flex gap-3">
                <span className="text-circus-red shrink-0">✓</span>
                「今年中」という発言は約束ではなく抱負として述べられたもの。
              </li>
            </ul>
          </div>
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-faint-paper tracking-widest mb-5">✗ 未確認 / 存在しない</p>
            <ul className="space-y-4">
              {unconfirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="shrink-0">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-circus-red/40 bg-circus-red/5 p-5 mb-12">
          <p className="text-sm text-faint-paper leading-relaxed">
            ⚠ <strong className="text-paper">偽のネタバレに注意。</strong>Day 3 の公式スクリーンショットも
            確認済みの日付もありません。SNS で流通する「Day 3 のトレイラー」や「リーク」は、公式素材ではなく
            ファンコンテンツか憶測です。
          </p>
        </div>

        <div className="max-w-3xl mb-12">
          <p className="font-label text-circus-red mb-6">Day 3 についてのよくある質問</p>
          <div className="space-y-4">
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                今すぐ Day 3 をプレイできる？
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                できません。現在の公開ビルドは Day 2 の終わりで終了します。オープンベータも早期アクセスもありません。
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                開発者は日付について具体的に何と述べた？
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                2026年8月28日の AMA（TFC 公式ブログ、AMA 2、パート 24）で：ベータテストにかなり時間がかかっており、
                アップデートを「今年中に」リリースしたいが、何も約束できないと明言した。日付ではありません。
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                発売の発表はどこで行われる？
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                公式チャンネルで：itch.io のゲームページと TFC 公式ブログ。発表がそこに載るまでは、
                それ以外のソースはすべて二次情報です。
              </p>
            </details>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年9月28日にレビュー済み · 出典：TFC 公式ブログ（週次アップデートおよび AMA）。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← 日本語トップ (JA)
            </Link>
            <Link href="/day-3" className="text-faint-paper hover:text-paper">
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
