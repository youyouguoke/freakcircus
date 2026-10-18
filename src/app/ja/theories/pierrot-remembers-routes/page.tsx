import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "キャラクター分析 ピエロ — コミュニティの考察 | Freak Circus Hub",
  description:
    "The Freak Circus のキャラクター ピエロに関するコミュニティの分析。ヤンデレな性質、ハーレクインとの関係、コルンビーナの伝説について考察。",
  keywords: [
    "ピエロ 理論",
    "ピエロ キャラクター分析",
    "The Freak Circus ピエロ",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ja/theories/pierrot-remembers-routes",
  },
  openGraph: {
    title: "キャラクター分析 ピエロ — コミュニティの考察 | Freak Circus Hub",
    description:
      "The Freak Circus のキャラクター ピエロに関するコミュニティの分析。ヤンデレな性質、ハーレクインとの関係、コルンビーナの伝説について考察。",
    type: "article",
    url: "https://freak-circus.com/ja/theories/pierrot-remembers-routes",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "キャラクター分析 ピエロ — コミュニティの考察 | Freak Circus Hub",
    description:
      "The Freak Circus のキャラクター ピエロに関するコミュニティの分析。ヤンデレな性質、ハーレクインとの関係、コルンビーナの伝説について考察。",
  },
};

export default function JaPierrotAnalysisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            コミュニティ分析 // ピエロ
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            ピエロ — コミュニティの考察
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            The Freak Circus のキャラクター ピエロに関するコミュニティの議論と分析。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                ピエロとは？
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                ピエロは The Freak Circus の二人の主要キャラクターの一人で、Day 1
                に静かで憂いを帯びた姿で登場する。「ヤンデレ」なキャラクター —
                プレイヤーキャラクターへの執着と独占欲を持つ。ライバルはハーレクインで、
                その対立は Day 2 のコルンビーナの伝説によって説明される。
              </p>
              <p className="text-on-surface-variant text-sm">
                これらは公式ソースと YouTube のプレイ動画から確認済みの事実です。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                検証済みのキャラクターの特徴
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>ヤンデレな性格 — 執着心が強く独占的、最初は穏やか</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>コルンビーナの伝説が起因のハーレクインとのライバル関係</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Day 1 に登場；物語は Day 2 のテントルートで深まる</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>主要キャラクタールートの一つ（ハーレクインと並ぶ）</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                コミュニティの理論（未検証）
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  以下は検証されていないコミュニティの憶測です：
                </p>
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• 一部のプレイヤーは、複数回のリピートプレイ後にピエロのセリフが変わると報告しており、おそらく「リプレイ認識」の可能性を示唆している — ただし隠しカウンターや記憶メカニズムは独立して検証されていない</li>
                  <li>• コミュニティメンバーは、ゲームがセーブ間でプレイヤーの行動を追跡する「ループ」メカニズムについて憶測している — これは依然として未検証</li>
                  <li>• 具体的なセーブファイルのオフセット（例：「0x4A20」）や各ビルド固有の動作に関する主張は、確認されていないコミュニティの報告である</li>
                  <li>• ピエロに「真」のエンディングや秘密のルートがあるかどうかは不明</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                出典
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• YouTube プレイ動画 — Day 1 および Day 2 のコンテンツ</p>
                <p>• 最終確認：2026年8月</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/theories" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 理論に戻る (EN)
            </Link>
            <Link href="/ja/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              キャラクター ピエロ →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {JA_FOOTER_NOTE} 2026年10月13日にレビュー済み。
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ja/" className="text-circus-red hover:opacity-80">
                ← /JA/ 日本語トップへ戻る
              </Link>
              <Link href="/theories/pierrot-remembers-routes" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION →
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
