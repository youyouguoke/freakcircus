import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "ピエロのエンディング — わかっていること | 日本語版 The Freak Circus",
  description:
    "The Freak Circus でピエロに関連するエンディングについてわかっていること。名前で確認されているのは「Missing」のみ——残りは未実装の計画中エンディング（PLANNED）です。",
  keywords: [
    "ピエロ エンディング",
    "The Freak Circus ピエロ エンディング",
    "ピエロ ルート エンディング",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ja/characters/pierrot-endings",
  },
  openGraph: {
    title: "ピエロのエンディング — わかっていること | 日本語版 The Freak Circus",
    description:
      "The Freak Circus でピエロに関連するエンディングについてわかっていること。名前で確認されているのは「Missing」のみ——残りは未実装の計画中エンディング（PLANNED）です。",
    type: "website",
    url: "https://freak-circus.com/ja/characters/pierrot-endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "ピエロのエンディング — わかっていること | 日本語版 The Freak Circus",
    description:
      "The Freak Circus でピエロに関連するエンディングについてわかっていること。名前で確認されているのは「Missing」のみ——残りは未実装の計画中エンディング（PLANNED）です。",
  },
};

export default function JaPierrotEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            キャラクターエンディング // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            ピエロのエンディング
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            The Freak Circus でピエロに関連するエンディングについてわかっていること。
          </p>

          <div className="bg-red-950/30 border-circus-red/40 border rounded-lg px-4 py-3 mb-6">
            <p className="font-[JetBrains_Mono] text-xs font-bold text-paper mb-1">
              🔴 未検証のコンテンツ
            </p>
            <p className="text-paper/70 text-xs leading-relaxed">
              このページには、公式ソースやクロスデータベースで確認されていないゲームデータが含まれています。以下に記載されているエンディング名、ルートの詳細、キャラクター情報は、推測・コミュニティ報告・誤りを含む可能性があります。現時点で独立検証済みなのは、Day 1 のバッドエンド「Missing」のみです。
            </p>
            <p className="text-paper/50 text-[10px] mt-2 font-[JetBrains_Mono]">
              ソース：VNDB · itch.io · YouTube · 最終確認：2026年8月
            </p>
          </div>

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">わかっていること</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      現在のビルドでピエロに関連するエンディングのうち、確認済みは 0 本です。開発者は itch.io の計画エンディングリストに「ピエロのエンディング」を 1 本掲載していますが、いずれも未実装です。
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>開発者は「ピエロのエンディング」を計画中と発表していますが、名前・条件などの詳細は未公開です</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>ピエロ関連のエンディングの具体的な名前と条件は不明です</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">✗</span>
                    <span>以前掲載されていたエンディング名（&quot;Open Ending B&quot;、&quot;Open Ending C&quot;）は未検証のため削除されました。「オープンエンディング」というカテゴリは公式には存在しません。</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">コミュニティ報告（未検証）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• 一部のプレイヤーは、ピエロルートでの異なる会話の選択肢が異なる結果につながると報告しています</li>
                  <li>• コミュニティメンバーは「慰める」vs「告白する」タイプの選択肢について言及していますが、詳細は未検証です</li>
                  <li>• 特定の条件に関連付けられた「シークレット」エンディングが存在するかどうかは不明です</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">ソース</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• 最終確認：2026年8月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/ja/characters/pierrot" className="font-mono text-xs text-primary uppercase hover:underline">← ピエロのキャラクターページ</Link>
            <Link href="/endings" className="font-mono text-xs text-secondary uppercase hover:underline">すべてのエンディング（EN）→</Link>
          </div>

          <div className="mt-12 border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {JA_FOOTER_NOTE} 2026年10月12日にレビュー済み。
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/ja/" className="text-primary hover:underline">
                ← /JA/ に戻る
              </Link>
              <Link href="/characters/pierrot-endings" className="text-on-surface/40 hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
