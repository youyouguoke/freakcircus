import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "ハーレクインルートガイド — コミュニティ攻略 | The Freak Circus 日本語",
  description:
    "The Freak Circus のハーレクインルートのコミュニティ攻略ガイド。デイ1での登場、バッドエンド「Missing」、そしてコミュニティがハーレクインの物語について明らかにしたことを網羅。",
  keywords: [
    "ハーレクイン ルート ガイド",
    "ハーレクイン 攻略",
    "The Freak Circus ハーレクイン",
    "Missing エンド",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ja/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "ハーレクインルートガイド — コミュニティ攻略 | The Freak Circus 日本語",
    description:
      "The Freak Circus のハーレクインルートのコミュニティ攻略ガイド。デイ1での登場、バッドエンド「Missing」、そしてコミュニティの発見を網羅。",
    type: "website",
    url: "https://freak-circus.com/ja/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "ハーレクインルートガイド — コミュニティ攻略 | The Freak Circus 日本語",
    description:
      "The Freak Circus のハーレクインルートのコミュニティ攻略ガイド。デイ1、バッドエンド「Missing」、コミュニティの発見を網羅。",
  },
};

export default function JaHarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // HARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            ハーレクインルート
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            魅惑のライバル — The Freak Circus の2大キャラクタールートのひとつ。
            確認済みバッドエンド「Missing」の所在。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">概要</h2>
              <p className="text-on-surface-variant text-sm">
                ハーレクインはデイ1でピエロのライバルとして登場する魅惑の男。
                物語には競争相手として入り込み、欲望と操縦、心理的緊張の三角関係を作り出す。
                彼のルートは2大メインストーリーラインのひとつ（もうひとつはピエロルート）である。
                確認済みバッドエンド「Missing」はハーレクインルートに紐づいている。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">確認されていること</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>ハーレクインはデイ1に登場する2大メインキャラクターのひとり</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>魅惑的で操縦的、執着心の強い人物として描写されている</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>バッドエンド「Missing」は彼のルートに紐づいていることが確認済み</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>YouTube に「バッドエンド」シーンを確認する動画があり、そのエンドが実在することがわかる</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>ピエロとのライバル関係はコロンビーナの伝説が駆動力となり、物語の中核要素</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">「Missing」 — 確認済みバッドエンド</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">エンド: 「Missing」</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>ステータス:</strong> <span className="text-green-500">確認済み</span> — 公式情報・wiki
                    のいずれかで名前が確認されている唯一のエンド。
                  </p>
                  <p>
                    <strong>入手方法:</strong> コミュニティの報告では、これはハーレクインルートを初めてプレイした
                    大半のプレイヤーが辿り着くデフォルトのエンドとのこと。具体的な選択肢の条件は
                    独立して検証されていない。
                  </p>
                  <p>
                    <strong>出典:</strong> YouTube のプレイ動画が「Missing」を唯一の名前付きエンドとして確認している。
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">コミュニティの報告（未検証）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  以下の詳細はコミュニティメンバーによる報告であり、独立した検証はされていない:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• プレイヤーはハーレクインのシーンに攻撃的な選択肢（aggressive：攻撃的）とコミカルな選択肢（comedic：滑稽）があると報告している</li>
                  <li>• 報告によると、デイ2ではテントが舞台のシーンにハーレクインが登場する</li>
                  <li>• 一部のプレイヤーは「コメディ vs 攻撃性」の選択システムがあると説明している</li>
                  <li>• ハーレクインに紐づくエンドの正確な数は「Missing」以外は不明</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">ヒント</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 重要な選択肢の前にセーブしておこう — 攻撃的な選択肢（aggressive：攻撃的）とコミカルな選択肢（comedic：滑稽）で結果が変わる可能性がある</li>
                  <li>• 「Missing」エンドはデフォルトのようだ — 別の選択肢を試して他のエンドを探してみよう</li>
                  <li>• 先にデイ1をクリアしておくと、デイ2のテントコンテンツがアンロックされる</li>
                  <li>• デイ2のコロンビーナの伝説を理解すると、ハーレクインの動機に文脈が加わる</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">出典</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube プレイ動画 — 「バッドエンド」シーンの確認</p>
                <p>• 最終確認: 2026年8月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 攻略ハブ (EN)
            </Link>
            <Link href="/ja/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              ハーレクインキャラクターページ →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {JA_FOOTER_NOTE} レビュー日: 2026年10月16日。
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ja/" className="text-circus-red hover:opacity-80">
                ← トップに戻る (JA)
              </Link>
              <Link href="/walkthroughs/harlequin-true-route" className="text-faint-paper hover:text-paper">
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
