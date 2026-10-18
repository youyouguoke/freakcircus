import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { CURRENT_VERSION, ITCH_IO_URL, LAST_VERIFIED_LABEL, PLATFORMS } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Android — APK ダウンロードとインストール | 日本語",
  description:
    "Android に The Freak Circus をインストール。itch.io で公式 APK をダウンロードし、提供元不明アプリを許可してステップバイステップでインストール。既知の問題とセキュリティ警告付き。",
  keywords: [
    "The Freak Circus Android",
    "APK ダウンロード",
    "インストール",
    "Android",
    "itch.io",
    "スマホ",
    "ビジュアルノベル",
  ],
  openGraph: {
    title: "The Freak Circus Android — APK ダウンロードとインストール",
    description:
      "itch.io 経由で The Freak Circus の公式 APK を Android にダウンロード・インストール。",
    type: "website",
    url: "https://freak-circus.com/ja/android-installation",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Android — APK ダウンロードとインストール",
    description: "Android に公式 APK をダウンロード・インストール。",
  },
  alternates: {
    canonical: "https://freak-circus.com/ja/android-installation",
  },
};

const fileInfo = [
  { label: "公式ソース", value: "itch.io", href: ITCH_IO_URL },
  { label: "現在のビルド", value: CURRENT_VERSION },
  { label: "プラットフォーム", value: PLATFORMS.join(", ") },
  { label: "最終確認", value: LAST_VERIFIED_LABEL },
];

const steps = [
  {
    step: "01",
    title: "APK をダウンロード",
    description:
      "itch.io の公式ページにアクセスし、Android 用 APK ファイルをスマホにダウンロードします。",
  },
  {
    step: "02",
    title: "提供元不明のアプリを許可",
    description:
      "設定 → セキュリティ（またはアプリ）→「提供元不明のアプリのインストール」を有効化。正確な手順はメーカーによって異なります。",
  },
  {
    step: "03",
    title: "APK をインストール",
    description:
      "通知バーまたは「ダウンロード」フォルダからダウンロードしたファイルを開き、指示に従ってインストールします。",
  },
  {
    step: "04",
    title: "起動して設定",
    description:
      "ゲームを開き、設定でお好みの言語を選択します。進行状況はデバイス内にローカル保存されます。",
  },
];

const knownIssues = [
  { issue: "Android での名前入力エラー", status: "既知" },
  { issue: "Android でテキストが画面からはみ出る", status: "既知" },
];

const faqs = [
  {
    question: "Android 版のサイズは？",
    answer:
      "ダウンロード前に itch.io の公式ページで現在のファイルサイズを確認してください。このアーカイブはアップデートごとに APK サイズを独立して検証していません。",
  },
  {
    question: "iOS でプレイできる？",
    answer:
      "できません。The Freak Circus は現在 iOS では提供されていません。対応は Android、Windows、macOS、Linux です。",
  },
  {
    question: "Android 版にバグはある？",
    answer:
      "はい。Android 版には既知の問題があり、名前入力のエラーや、一部の画面サイズでのテキストのはみ出しが含まれます。これらの問題は開発者によって認識されています。",
  },
];

export default function JaAndroidInstallationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[50vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | 最終確認: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus — Android 版
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            スマホへのインストールガイド。itch.io で公式 APK をダウンロードして Android にインストールします。
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            itch.io の公式ページへ →
          </a>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {fileInfo.map((item) => (
              <div key={item.label} className="bg-surface-container border border-outline/20 p-4">
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mb-1">{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[Epilogue] text-sm font-bold text-primary hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="font-[Epilogue] text-sm font-bold text-foreground">{item.value}</div>
                )}
              </div>
            ))}
          </div>

          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            インストール手順
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="font-[JetBrains_Mono] text-2xl text-primary">{s.step}</div>
                  <div>
                    <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-1">{s.title}</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Android の既知の問題
          </h2>
          <div className="space-y-3 mb-8">
            {knownIssues.map((item) => (
              <div key={item.issue} className="flex justify-between items-center bg-surface-container border border-outline/20 p-4">
                <span className="text-on-surface-variant text-sm">{item.issue}</span>
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase">{item.status}</span>
              </div>
            ))}
          </div>

          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2 uppercase tracking-widest">セキュリティ警告</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              APK は必ず itch.io の公式ページからダウンロードしてください。他サイトからダウンロードした版は改変されているか、マルウェアを含んでいる可能性があります。
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-surface-container border border-outline/20">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-[Epilogue] text-lg font-semibold text-foreground list-none">
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant text-sm border-t border-outline/10">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            関連ページ
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">全プラットフォームのダウンロード</h3>
              <p className="text-on-surface-variant text-sm mb-4">Windows、macOS、Linux 用デモをダウンロード。</p>
              <Link href="/ja/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">ダウンロードガイド →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">ブラウザでプレイ</h3>
              <p className="text-on-surface-variant text-sm mb-4">何もインストールせずに即座にデモを実行。</p>
              <Link href="/ja/play-online" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">オンラインでプレイ →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">FAQ</h3>
              <p className="text-on-surface-variant text-sm mb-4">ゲームとアーカイブに関する一般的な質問。</p>
              <Link href="/ja/faq" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">FAQ を見る →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Android にインストール
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            itch.io で公式 APK をダウンロードし、上記の手順に従ってください。無料、アカウント不要。
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            itch.io の公式ページへ →
          </a>
        </div>
      </section>

      {/* JA footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月13日にレビュー済み。
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/ja/" className="text-primary hover:underline">
              ← /JA/ 日本語トップへ戻る
            </Link>
            <Link href="/android-installation" className="text-on-surface-variant hover:text-foreground">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
