import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { CURRENT_VERSION } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "セーブとコンティニュー — The Freak Circus のセーブファイル、バックアップ、移行 | 日本語",
  description:
    "The Freak Circus のセーブの仕組み：ブラウザでのセーブと Export Saves によるバックアップ、デスクトップ版の Ren'Py 既定フォルダ、Android のセーブ場所。各項目は「確認済み」「コミュニティ報告」「未確認」のいずれかで明示。",
  keywords: [
    "The Freak Circus セーブ",
    "The Freak Circus セーブファイル 場所",
    "The Freak Circus セーブ バックアップ",
    "The Freak Circus セーブ エクスポート",
    "The Freak Circus コンティニュー",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/guides/save-resume" },
  openGraph: {
    title: "セーブとコンティニュー — The Freak Circus のセーブファイル、バックアップ、移行",
    description:
      "ブラウザのセーブ、デスクトップのセーブフォルダ、Android のセーブ場所 — 各項目にエビデンスラベルを付け、不明点は率直に記載。",
    type: "website",
    url: "https://freak-circus.com/ja/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "セーブとコンティニュー — The Freak Circus のセーブファイル、バックアップ、移行",
    description:
      "ブラウザのセーブ、デスクトップのセーブフォルダ、Android のセーブ場所 — 各項目にエビデンスラベルを付けて解説。",
  },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusKeyByLabel: Record<string, string> = {
  確認済み: "VERIFIED",
  裏付けあり: "SUPPORTED",
  コミュニティ報告: "COMMUNITY",
  未確認: "UNKNOWN",
};

function StatusTag({ label }: { label: string }) {
  const key = statusKeyByLabel[label] ?? "UNKNOWN";
  return (
    <span className={`font-label text-[0.55rem] px-2 py-0.5 border ${statusBadge[key] ?? statusBadge.UNKNOWN}`}>
      {label}
    </span>
  );
}

const confirmed = [
  {
    claim: "本作はブラウザ（HTML5）版に加え、公式 itch.io ページで Windows・macOS・Linux・Android 向けのスタンドアロン版が配布されています。",
    status: "確認済み",
    source: "公式 itch.io ページ",
  },
  {
    claim: "ゲームは Ren'Py エンジン製のため、セーブ動作は Ren'Py の規約に従います（ゲーム内の Save/Load メニュー、およびセーブと併存する persistent 永続データファイル）。",
    status: "裏付けあり",
    source: "複数のコミュニティ情報源で一致；公式ページには明記なし",
  },
];

const browser = [
  "進行状況はブラウザのストレージに保存されます — アカウントもクラウド同期もありません。サイトデータを消去したり別のブラウザに切り替えると、エクスポートしていない限りセーブは失われます。",
  "いつでもゲーム内の Save（セーブ）メニューからスロットへ保存できます。",
  "バックアップ方法：ブラウザ版で左上のドロワーメニューを開き、Export Saves を選択します。すると .save ファイルと persistent ファイル（既読テキストとアンロック状態）を含む savegames.zip がダウンロードされます。",
  "復元や別ブラウザへの移行：Import Saves でお使いの savegames.zip を読み込みます。",
];

const desktop = [
  "スタンドアロン版は、OS ごとの Ren'Py 既定フォルダにセーブを保存します：Windows — %APPDATA%/RenPy/<ゲームフォルダ>/; macOS — ~/Library/Application Support/RenPy/<ゲームフォルダ>/; Linux — ~/.local/share/RenPy/<ゲームフォルダ>/。",
  "サブフォルダの正確な名前はビルドごとに異なります — RenPy/ 内で最終更新日が最も新しいフォルダを探してください。",
  "バックアップはフォルダ全体（persistent ファイルを含む）を安全な場所へコピーしてください。復元は元の場所へコピーし戻してから、ゲーム内の Load（ロード）メニューを使います。",
  "ブラウザのセーブをデスクトップ版へ移行するには：ブラウザ版から savegames.zip をエクスポートし、.save ファイルと persistent ファイルをデスクトップの Ren'Py セーブフォルダに入れてから、Load メニューで読み込みます。",
];

const android = [
  "Android のセーブは /Android/data/garula.thefreakcircus/files/saves/ に保存されるとコミュニティで報告されています（パッケージ名は公式 itch.io の APK と一致）。",
  "注意：Android 11 以降では、スコープ付きストレージ（scoped storage）のため、このパスは回避策なしではアクセスしにくくなっています。Android でのエクスポート／バックアップは未検証です。",
];

const unknowns = [
  "公式の手動セーブ・オートセーブのスロット数（開発者は文書化していません）。",
  "ブラウザのセーブが、ゲームのバージョン間でデスクトップ版へ確実に移行されるかどうか。",
  `将来の Day 3 ビルドが現在のビルド（${CURRENT_VERSION}）のセーブを読み込むかどうか。`,
];

export default function JaSaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          プレイヤーガイド / セーブとコンティニュー
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          進行状況を守るには？
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">クイック回答</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            ブラウザ版では、セーブはブラウザのストレージに保存されます — バックアップコピーをダウンロードするには、左上のドロワーメニューにある{" "}
            <strong>Export Saves</strong> を使います。デスクトップ版では、セーブはお使いの OS の
            Ren&rsquo;Py 既定フォルダに保存されます。Android のパスとスロット数は公式文書ではなく
            コミュニティ報告です。
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          修正注記：これまでのファン製セーブガイド（当サイトの以前の版も含む）は、「ファイルの
          オフセット 0x4A20 にある隠しカウンター」や具体的なセーブスロット数などを記載していました。
          これらの主張はどの情報源でも検証できなかったため、当サイトのエビデンスポリシーに基づき
          削除しました。
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            確認されていること
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">出典: {f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">ブラウザ（HTML5）</h2>
            <StatusTag label="コミュニティ報告" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {browser.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Desktop */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">デスクトップ（Windows / macOS / Linux）</h2>
            <StatusTag label="コミュニティ報告" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {desktop.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
            <p className="text-faint-paper text-xs mt-5 leading-relaxed">
              根拠：Ren&rsquo;Py エンジンの既定の動作を、このゲームについてコミュニティが観察
              （2026-06 時点で確認）。開発者は公式ドキュメントを公開していません。
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="コミュニティ報告" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {android.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Unknowns */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">わからないこと</h2>
            <StatusTag label="未確認" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {unknowns.map((u) => (
                <li key={u} className="flex items-start gap-2 text-paper/70 text-sm leading-relaxed">
                  <span className="text-faint-paper mt-0.5">—</span>
                  <span>{u}</span>
                </li>
              ))}
            </ul>
            <p className="text-faint-paper text-xs mt-5">
              こうした空白を推測で埋めることはしません。検証可能なエビデンスをお持ちの場合は、{" "}
              <Link href="/contribute" className="text-circus-red hover:underline">お寄せください（EN）→</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">出典とレビュー</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• 公式 itch.io ページ（ビルドとプラットフォーム）— 確認済み</p>
            <p>• thefreakcircus.my セーブ＆バックアップガイド（コミュニティ、2026-05）— ブラウザでのエクスポート／インポート手順</p>
            <p>• freakcircusguide.click セーブ場所リファレンス（コミュニティ観察、2026-06 時点で確認）— Ren&rsquo;Py 既定パス</p>
            <p>• freakcircus.online ダウンロードガイド（コミュニティ）— Android のパス</p>
            <p>• 最終レビュー: 2026-09-21</p>
          </div>
        </section>

        {/* JA footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年9月21日にレビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/guides" className="text-circus-red hover:opacity-80">
              ← ガイド一覧に戻る (JA)
            </Link>
            <Link href="/guides/save-resume" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </article>

      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
