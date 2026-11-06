import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  LAST_VERIFIED_LABEL,
  MAIN_CHARACTERS,
  PIERROT_ARCHETYPE,
  PIERROT_DESCRIPTION,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "ピエロルート攻略ガイド — コミュニティ攻略 | The Freak Circus 日本語",
  description:
    `The Freak Circus のピエロルートのコミュニティ製ガイド（${CURRENT_VERSION}）。ピエロ自身のエンディングは開発者により計画中としてリストされているが、まだ実装されていない —— 現在のビルドで確認済みのエンディングは ${ENDINGS_CONFIRMED} 個（「Missing」）のみ。`,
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
      `The Freak Circus のピエロルートのコミュニティ製ガイド。ピエロのエンディングは計画中で、${CURRENT_VERSION} ではまだ実装されていない —— 確認済みは「Missing」のみ。`,
    type: "website",
    url: "https://freak-circus.com/ja/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "ピエロルート攻略ガイド — コミュニティ攻略 | The Freak Circus 日本語",
    description:
      "The Freak Circus のピエロルートのコミュニティ製ガイド。ピエロのエンディングは計画中でまだ未実装 —— 確認済みは「Missing」のみ。",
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
          <p className="text-on-surface-variant text-lg mb-4">
            憂鬱な道化師 — The Freak Circus の {CHARACTERS_COUNT} 人の主要キャラクターのうちの 1 人。
          </p>

          {/* 現在のビルドの状況 —— ENDING_REGISTRY 準拠 */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">現在のビルド（{CURRENT_VERSION}）:</strong>{" "}
              ゲーム内に存在するエンディングは {ENDINGS_CONFIRMED} 個だけ —— 「{missingEnding?.name}」
              （{missingEnding?.day}、バッドエンド）。ピエロ自身のエンディングは開発者により{" "}
              <strong>計画中だがまだ実装されていない</strong>としてリストされている。詳細は{" "}
              <Link href="/ja/endings" className="text-primary hover:underline">
                エンディングページ
              </Link>{" "}
              または{" "}
              <Link href="/ja/day-3" className="text-primary hover:underline">
                今後の予定
              </Link>{" "}
              をご覧ください。
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">概要</h2>
              <p className="text-on-surface-variant text-sm">
                ピエロは The Freak Circus の {CHARACTERS_COUNT} 人の主要キャラクターのうちの 1 人（
                {MAIN_CHARACTERS.join("、")}）。アーキタイプは「{PIERROT_ARCHETYPE}」——{" "}
                {PIERROT_DESCRIPTION} 開発者は公式 itch.io ページに「{pierrotEnding?.name}」を{" "}
                {ENDINGS_PLANNED} 個の計画中エンディングのうちの 1 つとしてリストしており、
                コミュニティのガイドがピエロを 2 つの主要キャラクターパスのうちの 1 つ
                （もう 1 つはハーレクイン）として扱う理由となっている。注：
                キャラクター分岐を含む日ごとのルート構造は公式だが、正確な分岐の構成は
                開発者から正式に詳述されていない。
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">確認済みの事実</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    ピエロはゲームの {CHARACTERS_COUNT} 人の主要キャラクターのうちの 1 人（出典:
                    公式サイト／itch.io）
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    公式アーキタイプは「{PIERROT_ARCHETYPE}」—— &quot;quiet, watchful, and deeply
                    possessive&quot;（出典: thefreakcircus.my）
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    開発者は公式 itch.io ページに「{pierrotEnding?.name}」を計画中（PLANNED）として
                    リストしている —— 現在のビルドでは実装されていない
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    {CURRENT_VERSION} で唯一確認済みのエンディングは「{missingEnding?.name}」
                    （{missingEnding?.day}、バッドエンド）—— エンディング・レジストリはこれを
                    ピエロではなくハーレクインに紐づけている
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Day 1 の物語ではハーレクインとともに登場する（出典:
                    公式 devlog「Almost there!」、2025年11月）
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">計画中のエンディング（未実装）</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  公式 itch.io ページは &quot;What is planned?&quot; の下に {ENDINGS_PLANNED} 個の計画中エンディングを
                  リストしている。現在のビルド {CURRENT_VERSION} にはどれも含まれていない ——
                  開発者は脚本がまだ制作中であることを指摘している。
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} — 計画中</li>
                  ))}
                </ul>
              </div>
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
                  <li>• コミュニティメンバーは、ピエロとハーレクインの関係の背景を提供するコルンビーナの伝説を含む Day 2 のシーンを記述している —— 公式には確認されていない</li>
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
                  <li>• セーブデータは残しておこう —— 開発者はピエロのエンディングを計画中としてリストしており、将来のビルドで分岐が変わる可能性がある</li>
                  <li>• 現在のビルドには Day 1 と Day 2 のみが含まれる。それ以降は計画中で、プレイできない</li>
                  <li>• 唯一の確認済みエンディング（「Missing」、Day 1）を見たい場合は、コミュニティ報告の発動条件をエンディングページで確認しよう</li>
                  <li>• 詳細なステップバイステップの攻略は注意して扱おう —— 日ごとの構造を超えたルートメカニクスはコミュニティ報告に基づくものだ</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">情報源</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• 公式 itch.io ページ（Garula）— ビルド状況 {CURRENT_VERSION}、確認済みエンディング 1 個、計画中エンディング {ENDINGS_PLANNED} 個</p>
                <p>• 公式 devlog「Almost there!」（2025年11月）— Day 1 の物語におけるピエロとハーレクインの登場</p>
                <p>• コミュニティのプレイヤー報告 —— 未検証のルート詳細（選択肢、テントのシーン）</p>
                <p>• 最終確認：{LAST_VERIFIED_LABEL}</p>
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
