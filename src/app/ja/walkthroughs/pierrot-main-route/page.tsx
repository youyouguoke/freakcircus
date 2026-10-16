import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "ピエロルート攻略ガイド — コミュニティ攻略 | The Freak Circus 日本語",
  description:
    "The Freak Circus のピエロルートのコミュニティ製ガイド。Day 1 の登場、Day 2 の展開、コミュニティが発見したピエロの物語について解説。",
  keywords: [
    "ピエロルート攻略",
    "ピエロ 攻略",
    "The Freak Circus ピエロ",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ja/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "ピエロルート攻略ガイド — コミュニティ攻略 | The Freak Circus 日本語",
    description:
      "The Freak Circus のピエロルートのコミュニティ製ガイド。Day 1 の登場、Day 2 の展開、コミュニティが発見したピエロの物語について解説。",
    type: "website",
    url: "https://freak-circus.com/ja/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "ピエロルート攻略ガイド — コミュニティ攻略 | The Freak Circus 日本語",
    description:
      "The Freak Circus のピエロルートのコミュニティ製ガイド。Day 1 の登場、Day 2 の展開、コミュニティの発見について。",
  },
};

export default function JaPierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            ピエロルート
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            憂鬱な道化師 — The Freak Circus の主要キャラクタールートのひとつ。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">概要</h2>
              <p className="text-on-surface-variant text-sm">
                ピエロは Day 1 に、静かで憂鬱な人物として登場する。彼のルートはゲームの
                主要な物語ラインのひとつ（もうひとつはハーレクイン）である。
                Day 2 ではテントルートとコルンビーナの伝説を通じて彼のキャラクターが
                深掘りされ、ピエロとハーレクインのライバル関係の裏にある物語が明かされる。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">確認済みの事実</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>ピエロは Day 1 に登場する主要キャラクターのひとり</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;ヤンデレ&quot; と表現されるキャラクター — 執着心が強く、独占欲がある</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Day 2 でコルンビーナの伝説が明かされ、ピエロとハーレクインのライバル関係が説明される</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>彼のルートには複数のエンディングが関連付けられている（具体的な名称は未確認）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Day 1 の物語ではハーレクインとともに登場する</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">コミュニティ報告（未確認）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  以下の詳細はコミュニティメンバーからの報告に基づくもので、独立した検証は
                  行われていない。具体的な選択肢の台詞、シーン名、およびメカニクスは
                  不正確な可能性がある。
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• コミュニティメンバーは、関係の結末に影響する選択肢の報告をしている</li>
                  <li>• 一部のプレイヤーは、Day 1 に &quot;comfort&quot;（慰める） vs &quot;confess&quot;（告白する）タイプの選択肢があると報告している</li>
                  <li>• 報告によると、Day 2 ではピエロを中心としたテント内のシーンが登場する</li>
                  <li>• 分岐点と分岐ルートの正確な数は不明</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">ヒント</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 主要な選択肢の前にセーブを — いくつかは他のルートを遮断する可能性がある</li>
                  <li>• Day 2 のテントコンテンツをアンロックするには、まず Day 1 を完了させよう</li>
                  <li>• Day 2 のコルンビーナの伝説に注意 — ピエロの行動の文脈を与えてくれる</li>
                  <li>• ピエロ関連の全コンテンツを見るには複数回のプレイが必要になる場合がある</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">情報源</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube プレイ動画（Tiffany L.、MrClockWorks）— Day 1 および Day 2 コンテンツの確認</p>
                <p>• 最終確認：2026年8月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/ja/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 攻略トップへ戻る
            </Link>
            <Link href="/ja/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              ピエロのキャラクターページ →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {JA_FOOTER_NOTE} 最終更新：2026年10月12日。
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ja/" className="text-circus-red hover:opacity-80">
                ← 日本語トップへ戻る /JA/
              </Link>
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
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
