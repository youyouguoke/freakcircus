import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "ピエロ ルートガイド — コミュニティ攻略 | The Freak Circus 日本語版",
  description:
    "The Freak Circus のピエロルートのコミュニティガイド。1日目の登場、2日目の展開、コミュニティが発見したピエロのストーリーについて解説。",
  keywords: [
    "The Freak Circus ピエロ ルート",
    "ピエロ 攻略",
    "The Freak Circus ピエロ",
    "ピエロ ガイド",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ja/characters/pierrot-route-guide",
  },
};

export default function JaPierrotRouteGuidePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            ピエロ ルートガイド
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            The Freak Circus のピエロルートのコミュニティガイド。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                概要
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                ピエロは The Freak Circus の2人の主要キャラクターの1人で、1日目に
                静かで悲しげな人物として登場する。彼のルートは2つの主要な
                物語ラインの1つ（もう1つはハーレクイン）。2日目ではテントのルートと
                コロンビーナの伝説を通じて、彼のキャラクターが深く掘り下げられる。
              </p>
              <p className="text-on-surface-variant text-sm">
                ゲームには複数のエンディングがあり、悪いエンディングが {ENDINGS_CONFIRMED} つ
                (&quot;Missing&quot;) 確認済み。開発者はさらに {ENDINGS_PLANNED} つのエンディング
                （ピエロ、ハーレクイン、主人公、それから1セット）を計画していたが、
                まだ実装されていない。ピエロのルートは未実装のエンディングの少なくとも
                1つと関連していると考えられているが、具体的な条件は
                独立して検証されていない。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                確認済みの情報
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>ピエロは1日目にハーレクインと一緒に登場する</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>「ヤンデレ」キャラクター—執着心が強く、束縛する—と描写されている</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>2日目にコロンビーナの伝説が明かされ、ハーレクインとのライバル関係が説明される</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>2日目にはピエロが登場するテントのシーンが含まれる</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>複数のエンディングが彼のルートに関連付けられている（具体的な名称は未確認）</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                コミュニティのヒント（未確認）
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 重要な選択肢の前にセーブしておこう — 一部の選択肢で特定のルートに固定される可能性がある</li>
                  <li>• コミュニティのメンバーは、1日目に &quot;comfort&quot;（なぐさめる）vs &quot;confess&quot;（告白する）タイプの選択肢があると報告している</li>
                  <li>• 2日目のテントのコンテンツはピエロのストーリー展開の鍵のようだ</li>
                  <li>• ピエロ関連のコンテンツをすべて見るには複数周回が必要な場合がある</li>
                  <li>• コロンビーナの伝説はピエロを理解する上で重要な文脈を与える</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                出典
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube 実況プレイ（Tiffany L.、MrClockWorks）— 1日目と2日目のコンテンツを確認</p>
                <p>• 最終確認：2026年8月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 攻略センター (EN)
            </Link>
            <Link href="/characters/pierrot/" className="font-mono text-xs text-secondary uppercase hover:underline">
              ピエロのキャラクターページ (EN) →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {JA_FOOTER_NOTE} 2026年10月12日にレビュー済み。
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ja/" className="text-circus-red hover:opacity-80">
                ← トップに戻る (JA)
              </Link>
              <Link href="/characters/pierrot-route-guide" className="text-faint-paper hover:text-paper">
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
