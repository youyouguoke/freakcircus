import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import QuickPeek from "@/components/QuickPeek";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  LAST_VERIFIED_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus をオンラインでプレイ — itch.io の公式ソース | 日本語",
  description:
    "The Freak Circus は itch.io の公式ソースでプレイできます。現在のビルド、プラットフォーム、コンテンツの状態、安全に関する注意、ネタバレ対策つきの初心者ガイド。",
  keywords: [
    "The Freak Circus",
    "オンラインプレイ",
    "公式ソース",
    "itch.io",
    "ホラービジュアルノベル",
    "ブラウザゲーム",
  ],
  openGraph: {
    title: "The Freak Circus をオンラインでプレイ — itch.io の公式ソース",
    description:
      "The Freak Circus の現在のビルド、プラットフォーム、コンテンツの状態、安全に関する注意、初心者向けガイド。",
    type: "website",
    url: "https://freak-circus.com/ja/play-online",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus をオンラインでプレイ — itch.io の公式ソース",
    description: "現在のビルド、プラットフォーム、コンテンツの状態、安全に関する注意。",
  },
  alternates: {
    canonical: "https://freak-circus.com/ja/play-online",
  },
};

export default function JaPlayOnline() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[60vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | 最終確認日: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus をオンラインでプレイ
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            公式デモをブラウザですぐ体験。ダウンロード不要。心理ホラーと不穏な叙事コンテンツを含むため 18+ 指定です。
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ITCH_IO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
            >
              公式デモをプレイ →
            </a>
            <Link
              href="/ja/download"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              ゲームをダウンロード
            </Link>
            <Link
              href="/android-installation"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Android インストール（EN）
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            本作について
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            The Freak Circus（ザ・フリーク・サーカス）は、見せるよりも隠すことを重んじる 18+ 心理ホラービジュアルノベルです。現在リリースされているコンテンツは {RELEASED_DAYS.join(" と ")} で、Day 3 は計画中です。ゲームは選択駆動型のシーンで構成され、コミュニティの報告ではリプレイを意識した挙動があるとされていますが、具体的な技術的仕組みはまだ独立検証されていません。
          </p>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            現在のビルドは、心理ホラーや不穏な叙事コンテンツを含む成人向けテーマのため 18+ に分類されます。ルート構造は現在も調査中です。特定のルート完走に関する主張は、対応するガイドページで確認済みと明示されていない限り、コミュニティの報告として扱ってください。
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">無料</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">価格</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">{PLAYTIME_VALUE}</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">デモの長さ（◐ コミュニティ報告）</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">ブラウザ</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">プラットフォーム</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">18+</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">レイティング</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            プレイの流れ
          </h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                1. ルートを選ぶ
              </h3>
              <p className="text-on-surface-variant text-sm">
                まずはピエロのルートから始めるのがおすすめです。新規プレイヤーに最も取っつきやすく、会話の選択システムや comfort/confess（なぐさめる／告白する）のダイナミクスを含む中核システムを紹介します。デモではハーレクインのルートにも部分的にアクセスできます。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                2. 会話の選択をする
              </h3>
              <p className="text-on-surface-variant text-sm">
                ゲームには、キャラクター間の関係やルートの結末に影響する会話の選択肢が登場します。一部の選択肢は複数回プレイした後にのみ出現します。ゲームがプレイ履歴を記録しているように見えますが、具体的な技術的詳細は独自に検証されていません。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                3. 隠されたコンテンツを発掘する
              </h3>
              <p className="text-on-surface-variant text-sm">
                The Freak Circus は何度でもプレイするほど報われます。コミュニティの報告では、キャラクターが以前の選択を参照することがあるとされています。デモには Day 1 と Day 2 のコンテンツが含まれ、確認済みのエンディングは {ENDINGS_CONFIRMED} つです。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            操作方法
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                キーボード
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>テキストを進める</span>
                  <span className="font-[JetBrains_Mono] text-primary">Space / Enter</span>
                </div>
                <div className="flex justify-between">
                  <span>選択肢を選ぶ</span>
                  <span className="font-[JetBrains_Mono] text-primary">1 / 2 / 3 / 4</span>
                </div>
                <div className="flex justify-between">
                  <span>オートモード</span>
                  <span className="font-[JetBrains_Mono] text-primary">A</span>
                </div>
                <div className="flex justify-between">
                  <span>スキップ（早送り）</span>
                  <span className="font-[JetBrains_Mono] text-primary">Ctrl</span>
                </div>
                <div className="flex justify-between">
                  <span>セーブ / ロード</span>
                  <span className="font-[JetBrains_Mono] text-primary">S / L</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                マウス / タッチ
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>テキストを進める</span>
                  <span className="font-[JetBrains_Mono] text-primary">クリック / タップ</span>
                </div>
                <div className="flex justify-between">
                  <span>選択肢を選ぶ</span>
                  <span className="font-[JetBrains_Mono] text-primary">オプションをクリック</span>
                </div>
                <div className="flex justify-between">
                  <span>メニューを開く</span>
                  <span className="font-[JetBrains_Mono] text-primary">右クリック</span>
                </div>
                <div className="flex justify-between">
                  <span>履歴をスクロール</span>
                  <span className="font-[JetBrains_Mono] text-primary">マウスホイール</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            デモの長さ
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            コミュニティのプレイヤーは、{RELEASED_DAYS.join(" と ")} 合計で {PLAYTIME_VALUE} 程度と報告しています。現在のビルドには確認済みエンディングが {ENDINGS_CONFIRMED} つ（「Missing」）あります。開発者は {ENDINGS_PLANNED} つのエンディングを計画として挙げていますが、まだ実装されていません。
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">デモ収録内容 ✓確認済み</div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• Day 1 と Day 2 のコンテンツ</li>
              <li>• ピエロとハーレクインのルート</li>
              <li>• 確認済みエンディング {ENDINGS_CONFIRMED} つ（「Missing」）</li>
              <li>• コロンビーナの伝説（背景ストーリー、プレイ不可）</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            プレイか、ダウンロードか
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            デモの体験方法を選びましょう。ブラウザ版は即座に動作し、ダウンロード版は PC、Mac、Linux、Android でオフラインでもプレイできます。どちらも itch.io の公式チャンネルでのみ提供されています。第三者のミラーは存在せず、「完全版」や第三者製 APK を提供するサイトは、古いビルド・改変されたビルド、あるいはマルウェアを含んでいる可能性があります。
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                ブラウザでプレイ
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                ダウンロード不要。進行状況はブラウザ内に自動で保存されます。
              </p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline"
              >
                オンラインでプレイ →
              </a>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                ダウンロード
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                itch.io の公式ページから、Windows、macOS、Linux 向けデモを入手できます。
              </p>
              <Link href="/ja/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                ダウンロードガイド →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Android
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Android に APK をインストール。ステップバイステップの設定手順と既知の問題を収録。
              </p>
              <Link href="/android-installation" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Android にインストール（EN）→
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            関連ガイド
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            デモをプレイしたら、以下のガイドで隠されたコンテンツを掘り起こし、フルバージョンへの準備を整えましょう。
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                エンディング
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                確認済みのエンディングと解除条件をすべて掲載。デモには、フルバージョンで全開放されるエンディングの先行プレビューが含まれます。
              </p>
              <Link href="/ja/endings" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                エンディングを見る →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                キャラクター
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                ピエロ、ハーレクイン、ドクター、ジェスター、チケットテイカーという 5 人の主要キャラクターを紹介。コロンビーナは背景ストーリー上で死亡しているキャラクターです。
              </p>
              <Link href="/ja/characters" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                キャラクターを見る →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                攻略（ウォークスルー）
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                各キャラクターごとのルート攻略をステップバイステップで解説。真エンド向けの選択肢、隠しトリガーの場所、選択肢のマッピングを収録。
              </p>
              <Link href="/ja/walkthroughs" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                攻略を見る →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            サーカスに入る準備はできましたか？
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            デモは無料で、ブラウザ上で直接動作します。アカウント不要。進行状況は自動で保存されます。itch.io の公式チャンネル経由でのみプレイしてください。
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            公式デモをプレイ →
          </a>
        </div>
      </section>

      <section className="bg-surface py-10 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 bg-surface-container p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月18日にレビュー済み。
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/ja/" className="text-primary hover:opacity-80">
              ← トップ（JA）
            </Link>
            <Link href="/play-online" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <QuickPeek theme="surface" />

      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
