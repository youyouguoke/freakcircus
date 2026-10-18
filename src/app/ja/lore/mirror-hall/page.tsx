import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "鏡のシーン — Day 2 の重要な瞬間 | 日本語版 The Freak Circus ガイド",
  description:
    "The Freak Circus Day 2 の鏡のシーンについて — 確認済みの物語の瞬間として何がわかっているか、そしてコミュニティの解釈を解説。",
  keywords: [
    "The Freak Circus 鏡のシーン",
    "The Freak Circus Day 2 鏡",
    "The Freak Circus ロア",
    "Mirror Scene The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/lore/mirror-hall" },
  openGraph: {
    title: "鏡のシーン — Day 2 の重要な瞬間 | 日本語版 The Freak Circus ガイド",
    description:
      "The Freak Circus Day 2 の鏡のシーンについて — 確認済みの物語の瞬間として何がわかっているか、そしてコミュニティの解釈を解説。",
    type: "article",
    url: "https://freak-circus.com/ja/lore/mirror-hall",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "鏡のシーン — Day 2 の重要な瞬間 | 日本語版 The Freak Circus ガイド",
    description:
      "The Freak Circus Day 2 の鏡のシーンについて — 確認済みの物語の瞬間として何がわかっているか、そしてコミュニティの解釈を解説。",
  },
};

const confirmedFacts = [
  <>鏡のシーンは Day 2 に存在する — YouTube の複数プレイ動画（24万回以上の視聴）で確認済み</>,
  <>物語の中心的な転換点であるように見える</>,
  <>Day 2 のテントルートのコンテンツの一部</>,
];

const communityReads = [
  <>コミュニティの一部は、鏡を自己反省や二重性の象徴と解釈している</>,
  <>他の者はピエロとハーレクインのライバル関係やアイデンティティのテーマと結びつけている</>,
  <>鏡に隠しギミックがあるかどうか（例：選択によって異なる反射を見せるなど）は未検証</>,
  <>コミュニティメンバーが報告する具体的なシーン番号や技術的詳細は独立して確認されていない</>,
];

export default function JaMirrorHallPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            ロア // 鏡のシーン
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            鏡のシーン
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Mirror Scene — Day 2 の重要な瞬間
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            The Freak Circus Day 2 における物語の重要な瞬間。
          </p>
        </div>
      </section>

      {/* 検証の注意書き */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            △ このページには確認済みの事実とコミュニティの解釈が明確に分離して含まれています。分類は英語版に準拠し、カテゴリの変更はありません。
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-12">
          {/* 確認済み */}
          <div>
            <h2 className="font-archive text-2xl mb-4">わかっていること（検証済み）</h2>
            <ul className="space-y-3">
              {confirmedFacts.map((fact, i) => (
                <li key={i} className="flex items-start gap-2 text-faint-paper text-sm leading-relaxed">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* コミュニティの解釈 */}
          <div>
            <h2 className="font-archive text-2xl mb-4">コミュニティの解釈（未検証）</h2>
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

          {/* 出典 */}
          <div>
            <h2 className="font-label text-faint-paper text-xs tracking-widest uppercase mb-4">
              出典
            </h2>
            <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
              <p>• YouTube — Tiffany L. &quot;The Freak Circus (Day 1 &amp; 2) Full Walkthrough&quot;（24万回視聴）</p>
              <p>• YouTube — MrClockWorks &quot;The Freak Circus Day 2 All Routes&quot;（17万回視聴）</p>
              <p>• 最終確認：2026年8月</p>
            </div>
          </div>
        </div>

        {/* フッターバー */}
        <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月13日にレビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/lore" className="text-circus-red hover:opacity-80">
              ← ロアに戻る
            </Link>
            <Link href="/ja/theories" className="text-faint-paper hover:text-paper">
              コミュニティの理論 →
            </Link>
            <Link href="/lore/mirror-hall" className="text-faint-paper hover:text-paper">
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
