import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";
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
          <p className="text-on-surface-variant text-lg mb-4">
            {HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "魅惑的なライバル" : HARLEQUIN_ARCHETYPE}
            {" "}—— ピエロのステージ上のライバルで、Day 1 に登場。確認済みバッドエンド「Missing」の所在。
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            現在のビルド: {CURRENT_VERSION} — Day 1 と Day 2 が利用可能。Day 3 は計画中。現在のビルドには
            {ENDINGS_CONFIRMED} 個の確認済みエンディング（「Missing」）があります。開発者は itch.io に
            {ENDINGS_PLANNED} 個の計画中エンディングを挙げていますが、どれもまだ実装されていません。
            {CURRENT_VERSION} には「トゥルールート」もトゥルーエンドも存在しません：ハーレクイン自身のエンディングは
            開発者により計画中（{ENDINGS_PLANNED} 個の計画中エンディングのうちの 1 つ:
            {" "}{PLANNED_ENDINGS_LIST.join("、")}）としてリストされており、どれも現在のビルドでは実装されていません。
            存在する唯一のエンディングは「Missing」、Day 1 のバッドエンドです。
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">概要</h2>
              <p className="text-on-surface-variant text-sm">
                ハーレクインはデイ1でピエロのライバルとして登場する。{HARLEQUIN_DESCRIPTION}
                {" "}デイ2のコロンビーナの伝説は、ピエロとの対立の背景を明らかにする。注：
                「Missing」はデイ1のエンディング —— エンディング・レジストリではハーレクインのルートに
                紐づけられているが、どのルート分岐よりも前のデイ1冒頭の対峙で発動する。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">確認されていること</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>ハーレクインは2人の主要キャラクターのうちの1人で、デイ1に登場（{HARLEQUIN_ARCHETYPE}）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>「Missing」は{ENDINGS_CONFIRMED}個の確認済みエンディング —— デイ1のバッドエンドで、エンディング・レジストリではハーレクインのルートに紐づけられている</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>「Missing」はデイ1冒頭の対峙で「Do nothing」（何もしない）を選ぶと発動（公式 devlog + 2本の独立した攻略）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>公式の itch.io ページには{ENDINGS_PLANNED}個の計画中エンディング —— ハーレクインのエンディングを含む —— がリストされているが、{CURRENT_VERSION}ではどれも実装されていない</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>デイ2のコロンビーナの伝説は、ピエロとの対立の背景を明らかにする</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">「Missing」 — 確認済みバッドエンド</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">エンド: 「Missing」</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>ステータス:</strong> <span className="text-green-500">確認済み</span> —{" "}
                    現在のビルドで実装されている唯一のエンディング（計画を含めた合計{" "}
                    {ENDINGS_CONFIRMED + ENDINGS_PLANNED} 個のうち {ENDINGS_CONFIRMED} 個）。
                  </p>
                  <p>
                    <strong>種類:</strong> バッドエンド、デイ1。
                  </p>
                  <p>
                    <strong>入手方法:</strong> デイ1冒頭の対峙で「Do nothing」（何もしない）を選択。
                    エンディングはサーカスで決着し、ドクター、ジェスター、チケット・テイカーが登場する
                    —— Day 2 前の開発者の公式 devlog「Almost there!」で確認され、
                    2 本の独立したファン攻略が裏付けている。
                  </p>
                  <p>
                    <strong>出典:</strong> 公式 itch.io ページ（「1 bad ending」）·
                    devlog「Almost there!」（2025年11月）· 独立したデイ1攻略。
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">コミュニティの報告（未検証）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  以下の詳細はコミュニティメンバーによる報告（◐ コミュニティ報告）であり、
                  公式情報源や現行ビルドに対して検証されていない。手がかりとして扱い、事実として扱わないこと：
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ プレイヤーはハーレクインのシーンに攻撃的な選択肢とコミカルな選択肢があると報告している</li>
                  <li>◐ 一部のプレイヤーは「コメディ vs 攻撃性」の選択システムがあると説明している —— このメカニクスを確認する公式情報源はない</li>
                  <li>◐ デイ2のテントを舞台にしたハーレクインのシーンはコミュニティのプレイ動画で記述されている</li>
                  <li>◐ ハーレクインの計画中エンディングが現行ビルドで発動データを持っているかどうかは不明</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">ヒント</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• デイ1冒頭の対峙の前にセーブしておこう —— そこで「Do nothing」を選ぶと「Missing」バッドエンドに至る</li>
                  <li>• デイ1とデイ2はリリース済み。デイ3（およびハーレクインのエンディングを含むすべての計画中エンディング）はまだ未リリース —— {CURRENT_VERSION}ではどのガイドもアンロックできない</li>
                  <li>• 初回プレイで「Missing」を避けるには、何もしないのではなく対峙に関わろう</li>
                  <li>• コミュニティ報告：主要なハーレクインの選択肢の前にセーブを —— シーンのバリアントが後で重要になる場合がある（未検証）</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">出典</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• 公式 itch.io ページ（Garula）—「1 bad ending」、計画中エンディング 4 個</p>
                <p>• devlog「Almost there!」（2025年11月）—「Missing」はデイ2以前から存在。ドクター／ジェスター／チケット・テイカーが登場</p>
                <p>• 2 本の独立したファン攻略 ——「Do nothing」発動条件の裏付け</p>
                <p>• 最終確認: {LAST_VERIFIED_LABEL}</p>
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
