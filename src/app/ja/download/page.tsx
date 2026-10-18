import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import QuickPeek from "@/components/QuickPeek";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus ダウンロード — Windows、macOS、Linux、Android | 日本語ガイド",
  description:
    "The Freak Circus を安全にダウンロードする方法：itch.io 公式ページ、Windows / macOS / Linux / Android（APK）版、ステップバイステップのインストール、非公式ミラーサイトに関する警告。",
  keywords: [
    "The Freak Circus ダウンロード",
    "The Freak Circus APK",
    "The Freak Circus Android",
    "The Freak Circus itch.io",
    "The Freak Circus 無料",
    "The Freak Circus 日本語",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/download" },
};

const platforms = [
  {
    name: "Windows",
    note: "itch.io の公式ページから Windows 版をダウンロード。Windows Defender の SmartScreen 警告が出た場合は、ファイルが garula.itch.io からのものか確認してください。",
  },
  {
    name: "macOS",
    note: "itch.io で macOS 版が提供されています。macOS が未確認の開発者について警告した場合は、開く前に入手元を確認してください。",
  },
  {
    name: "Linux",
    name: "Linux",
    note: "itch.io で Linux 版が提供されています。ダウンロード後に実行権限を確認してください。",
  },
  {
    name: "Android (APK)",
    note: "公式 APK は itch.io にあります。インストール方法：このファイルのみ「提供元不明のアプリのインストール」を有効化し、インストール後に再度無効化。第三者製 APK は絶対に使用しないでください。",
  },
];

const steps = [
  "itch.io のゲーム公式ページにアクセス（下のリンク）。唯一の公式ソースです。",
  "「Download」をクリックし、プラットフォームを選択：Windows、macOS、Linux、または Android。",
  "ゲームは無料です（開発者への支援オプションあり）。ダウンロードにアカウントは不要です。",
  "ダウンロードしたファイルを実行。Windows/macOS ではセキュリティ警告が出ることがあります — インディーゲームでは一般的ですが、ソースが itch.io であることは常に確認してください。",
  "Android では、公式 APK をインストールするために一時的に「提供元不明のアプリ」を有効化し、完了後に無効化してください。",
];

const warnings = [
  "公式ミラーサイトは存在しません。「The Freak Circus APK」やインストーラーを提供するサイトは、古い版・改変版・マルウェアを含んでいる可能性があります。",
  "ゲームは心理ホラーのため 18+ です。",
  "現在のバージョンは v0.2（Prototype）：Day 1 と Day 2。Day 3 はまだリリースされていません — 「Day 3 完全版」をうたうサイトはすべて疑ってください。",
];

const faqs = [
  {
    question: "ここは公式ダウンロードソース？",
    answer: `いいえ。このページは itch.io の公式ページ（${ITCH_IO_URL}）を指し示しています。ゲームのホスティング・ミラーリング・再配布は一切行っていません。`,
  },
  {
    question: "ダウンロードにお金はかかる？",
    answer:
      "いいえ。公式公開ビルドは itch.io 経由で無料です。「価格を決める」オプションが表示された場合は $0 と入力できます。",
  },
  {
    question: "本物のゲームをダウンロードしたかどうか確認するには？",
    answer:
      "itch.io の公式ページからのみダウンロードし、制作者名を確認し、APK・ミラーサイト・再公開ビルド・Day 3 のリークコンテンツをうたうサイトは避けてください。",
  },
  {
    question: "現在のビルドには何が含まれる？",
    answer: `現在のビルドは ${CURRENT_VERSION} で、${RELEASED_DAYS_LABEL} が利用可能。確認済みエンディングが ${ENDINGS_CONFIRMED} つ、計画中のエンディングが ${ENDINGS_PLANNED} つありますが、後者はまだ実装されていません。`,
  },
];

export default function JaDownload() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            唯一の公式ソース · ITCH.IO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">THE FREAK CIRCUS をダウンロード</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            Windows、macOS、Linux、Android（公式 APK）。無料。{" "}
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-circus-red hover:opacity-80">
              garula.itch.io
            </a>{" "}
            のみ — 開発者 Neko Bueno の公式ページです。
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="btn-archive btn-archive--filled">
              公式 ITCH.IO を開く
            </a>
            <Link href="/ja/faq/" className="btn-archive btn-archive--ghost">
              よくある質問
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red mb-8">プラットフォーム</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {platforms.map((p) => (
            <div key={p.name} className="border border-dark-border p-6">
              <h2 className="font-archive text-xl mb-3">{p.name}</h2>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">{p.note}</p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
              >
                ITCH.IO でダウンロード ↗
              </a>
            </div>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">インストール手順</p>
        <ol className="max-w-3xl space-y-4 mb-12">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4 border border-dark-border p-5">
              <span className="font-archive text-circus-red text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-faint-paper text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <p className="font-label text-circus-red mb-8">ダウンロード前に — 必読</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {warnings.map((w) => (
            <p key={w} className="border border-circus-red/40 bg-circus-red/5 p-4 text-sm text-faint-paper leading-relaxed">
              ⚠ {w}
            </p>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">よくある質問</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {faqs.map((faq, i) => (
            <details key={i} className="group border border-dark-border p-5">
              <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                <span className="pr-4">{faq.question}</span>
                <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span>
                <span className="font-label text-[0.55rem] text-circus-red hidden group-open:inline shrink-0">[−]</span>
              </summary>
              <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">プレイ前に</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--pierrot)" }}>
            <h2 className="font-archive text-lg mb-3">初回プレイにおすすめのルート</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              ピエロのルートから始めましょう：基本メカニズムを紹介し、コミュニティのドキュメントが最も豊富です。
            </p>
            <Link href="/ja/characters/pierrot" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              ピエロガイド →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--harlequin)" }}>
            <h2 className="font-archive text-lg mb-3">セーブのコツ</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              重要な選択肢の前には必ずセーブ。一部の会話オプションは一度しか現れず、複数のエンディングに影響します。
            </p>
            <Link href="/ja/walkthroughs" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              ステップバイステップガイド →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--blood-red)" }}>
            <h2 className="font-archive text-lg mb-3">コンテンツ警告</h2>
            <p className="text-faint-paper text-sm leading-relaxed">
              The Freak Circus には心理ホラーのテーマ、不穏な画像、成人向けコンテンツが含まれます。18+ に分類されています。
            </p>
          </div>
        </div>

        <p className="font-label text-circus-red mb-8">次のステップ</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <Link href="/ja/characters" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">📋</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">キャラクターガイド</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                各キャラクターのルート、性格分析、隠しトリガー、エンディングをステップバイステップで。
              </p>
            </div>
          </Link>
          <Link href="/ja/endings" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🎭</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">物語を完成させる</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                全エンディング、秘密のルート、隠しコンテンツとその解除条件を解説。
              </p>
            </div>
          </Link>
          <Link href="/ja/theories" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🧩</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">コミュニティの理論</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                ファンの調査、理論、そしてコミュニティで最も深いロア分析。
              </p>
            </div>
          </Link>
        </div>

        <div className="border border-dark-border p-8 text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">公式デモをダウンロード</h2>
          <p className="text-faint-paper text-sm mb-8 leading-relaxed">
            最新版を itch.io の公式ページから安全にダウンロード。無料、アカウント不要。
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive btn-archive--filled text-base py-3 px-8"
          >
            公式 ITCH.IO ページへ →
          </a>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年9月28日にレビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← 日本語トップ (JA)
            </Link>
            <Link href="/download" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
