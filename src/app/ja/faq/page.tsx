import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_DESCRIPTION,
  ITCH_IO_URL,
  PIERROT_DESCRIPTION,
  PLAYTIME_VALUE,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus よくある質問 | 日本語",
  description:
    "日本語版 FAQ：ゲーム（映画ではない）かどうか、無料ダウンロード先、プラットフォーム、プレイ時間、エンディング、セーブ、翻訳、Day 3 の発売時期。",
  keywords: [
    "The Freak Circus 質問",
    "The Freak Circus FAQ",
    "The Freak Circus 無料",
    "The Freak Circus 映画かゲームか",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/faq" },
};

const faqs = [
  {
    q: "The Freak Circus は映画？",
    a: "いいえ。ゲームです：Neko Bueno 開発の心理ホラー 18+ ビジュアルノベル。「映画」を探しているなら、itch.io の公式ゲームがお探しのものです。",
  },
  {
    q: "ゲームは無料？",
    a: "はい。公式 itch.io ページから無料でダウンロードでき、開発者への任意の支援オプションがあります。料金を取ったり登録を求めたりするサイトは不要 — そして不審です。",
  },
  {
    q: "どのプラットフォームで遊べる？",
    a: "Windows、macOS、Linux、Android（公式 APK）があり、すべて itch.io 経由。itch.io ページではブラウザで直接遊べるバージョンもあります。ガイド：/ja/download/。",
  },
  {
    q: "現在のバージョンは？",
    a: `✓ 現在の公開ビルドは ${CURRENT_VERSION} で、${RELEASED_DAYS_LABEL} が利用可能。Day 3 は計画中（日付は未発表）。`,
  },
  {
    q: "The Freak Circus は 18+？",
    a: "✓ はい。心理ホラー、成熟したテーマ、不穏な画像、関連コンテンツのため 18+ に分類されています。",
  },
  {
    q: "プレイ時間はどのくらい？",
    a: `◐ コミュニティの報告では Day 1 + Day 2 合わせて約 ${PLAYTIME_VALUE}。これは推定であって公式データではありません。`,
  },
  {
    q: "チャプター2（Day 2）はありますか？",
    a: "はい。現在の公開ビルドには Day 1 と Day 2 が完全収録されています。Day 3 は開発中です。Day 2 を進めたい場合は、日本語のステップバイステップ攻略が /ja/walkthroughs/day-2/ にあります。",
  },
  {
    q: "選択肢はどう機能する？",
    a: "◐ ゲームは会話とルートの選択肢を提示します。コミュニティの報告では、一部の選択肢がシーンやルートの結末に影響することが示唆されていますが、正確なメカニズムや隠しトリガーは現在のビルドで完全には検証されていません。",
  },
  {
    q: "選択肢はエンディングに影響する？",
    a: `◐ 現在のビルドには確認済みエンディングが ${ENDINGS_CONFIRMED} つ（「Missing」）あります。コミュニティの報告では選択肢がルートの結末に影響しうることが示唆されていますが、エンディング発動の正確な条件は未検証のままです。`,
  },
  {
    q: "エンディングはいくつある？",
    a: `現在のバージョンでは実装済みエンディングは ${ENDINGS_CONFIRMED} つ（「Missing」— Day 1 の冒頭で「何もしない」を選ぶと得られるバッドエンディング）。開発者はあと ${ENDINGS_PLANNED} つを発表済みですが、どれもまだゲームには実装されていません。`,
  },
  {
    q: "計画中のエンディングは？",
    a: `✓ 開発者が計画中として挙げているエンディングは ${ENDINGS_PLANNED} つ：ピエロのエンディング；ハーレクインのエンディング；主人公のエンディング；そして「全員集合」（主人公とピエロとハーレクイン）。どれも現在のビルドでは実装されていません。`,
  },
  {
    q: "ピエロとは？",
    a: `✓ ${PIERROT_DESCRIPTION} ゲームの主要キャラクターの一人です。`,
  },
  {
    q: "ハーレクインとは？",
    a: `✓ ${HARLEQUIN_DESCRIPTION} ピエロの舞台のライバルです。彼のルートのコンテンツは現在のビルドに含まれていますが、コミュニティが報告するシーンの詳細（◐）の一部はまだ検証されていません。`,
  },
  {
    q: "ジェスターとは？",
    a: "△ ジェスターは Day 2 の周辺シーンに登場する、イタズラ好きな観察者キャラクター。具体的なメカニズム、ルートの有無、メタ的な意味付けは未検証のままです。",
  },
  {
    q: "チケットテイカーとは？",
    a: "✓ チケットテイカーはサーカスの入場門の番人で、Day 1 に登場し Day 2 で掘り下げられます。専用ルートや固有エンディングがあるかどうかは未検証（△）。",
  },
  {
    q: "セーブはどう機能する？",
    a: "◐ コミュニティの報告：ブラウザ版はローカルストレージを使用、PC 版はゲームフォルダ内のセーブファイル（Ren'Py エンジン）。正確な詳細（スロット数、バージョン間互換性）は未確認。詳細ガイド：/ja/guides/save-resume/。",
  },
  {
    q: "日本語の翻訳はある？",
    a: "△ いいえ、公式の日本語版はありません（公式言語は英語・ポルトガル語・中国語）。日本語の同人翻訳がコミュニティで流通している可能性はありますが、これらはファン製で未検証です。",
  },
  {
    q: "Day 3 はいつ出る？",
    a: "公式発表の日付はありません。2026-08-28 の AMA：開発者はアップデートを「今年中に」リリースしたいとの抱負を語っています。2026-09-18 の週次アップデート：ほぼ完成したルートの存在。詳細な状況：/ja/day-3/。",
  },
  {
    q: "他サイトの APK をダウンロードしても安全？",
    a: `安全ではありません。公式ソースは ${ITCH_IO_URL} のみです。APK のミラーサイトには古い版や改変版が含まれる可能性があります。他サイトからダウンロード済みの場合は、ファイル名を公式ページのものと照合してください。`,
  },
  {
    q: "このサイトにネタバレはある？",
    a: "✓ はい。このアーカイブは、すでにゲームを始めた人、あるいは明示的にネタバレと理論の分析を求める人向けです。",
  },
];

export default function JaFaq() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            よくある質問 · 2026-09-28 レビュー済み
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">FAQ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            証拠ラベル付きの率直な回答：{" "}
            <span className="text-circus-red">✓ 確認済み</span>、{" "}
            <span className="text-circus-red">◐ コミュニティの報告</span>。
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-4 mb-12">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">{JA_FOOTER_NOTE} 2026年9月28日にレビュー済み。</p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← 日本語トップ (JA)
            </Link>
            <Link href="/faq" className="text-faint-paper hover:text-paper">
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
