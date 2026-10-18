import { Metadata } from "next";
import Link from "next/link";
import { CURRENT_VERSION, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Freak Circus Hub に貢献する | 理論、ガイド、コミュニティからの修正",
  description:
    "The Freak Circus アーカイブの拡大にご協力ください。理論の投稿、ガイドの修正、隠し要素の発見、ウォークスルーへの貢献を受け付けています。コミュニティがサーカスを生かし続けます。",
  keywords: [
    "The Freak Circus 貢献",
    "The Freak Circus コミュニティ",
    "理論を投稿",
    "ファンの理論",
    "The Freak Circus wiki",
    "The Freak Circus 修正",
    "コミュニティガイド",
  ],
  openGraph: {
    title: "Freak Circus Hub に貢献する",
    description:
      "理論を投稿し、ガイドを修正し、隠し要素の発見を共有してください。コミュニティがサーカスを生かし続けます。",
    type: "website",
    url: "https://freak-circus.com/ja/contribute",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ja/contribute",
  },
};

const contributionTypes = [
  {
    icon: "🧩",
    title: "理論を投稿",
    description:
      "サーカスのロア、キャラクター間のつながり、隠された意味についての理論はありますか？調査されたファンの理論を、フルクレジットで掲載します。",
    examples: [
      "コルンビーナと「サーカス最初の火事」のつながり",
      "ドクターの正体に関する理論",
      "なぜピエロは周回の間を記憶しているのか",
    ],
    link: "/ja/theories",
  },
  {
    icon: "📝",
    title: "ガイドを修正",
    description:
      "ウォークスルー、エンディング条件、キャラクター分析で間違いを見つけましたか？アーカイブの正確さを保つためにご協力ください。",
    examples: [
      "会話選択肢リストの誤り",
      "エンディング解除条件の更新",
      "不足している隠しトリガー",
    ],
    link: "/ja/walkthroughs",
  },
  {
    icon: "🔍",
    title: "発見を共有",
    description:
      "ゲームファイルの中に隠されたもの、新しい秘密、未文書化のインタラクションを見つけましたか？検証のうえクレジット付きで追加します。",
    examples: [
      "現在のバージョンで見つかった新しい隠しセリフ",
      "ゲームファイル内で発見された未使用スプライト",
      "新たに発見されたエンディング条件",
    ],
    link: "/ja/lore",
  },
  {
    icon: "📖",
    title: "ウォークスルーを書く",
    description:
      "特定のルートを詳しく知っていますか？まだカバーしていないキャラクタールートのデイ別ウォークスルーをご寄稿ください。",
    examples: [
      "コルンビーナの伝説の文書化",
      "ドクターの隠しファイルガイド",
      "チケットテイカーのルートに関する考察",
    ],
    link: "/ja/walkthroughs",
  },
];

const communityStats = [
  { label: "コミュニティの理論", value: "25+" },
  { label: "エンディングのバリエーション", value: "14" },
  { label: "キャラクタールート", value: "8+" },
  { label: "隠し秘密", value: "40+" },
];

export default function JaContributePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">投稿</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">検証</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">クレジット</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            サーカスはあなたを必要としています
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Freak Circus Hub はコミュニティによって維持されています。すべての理論、修正、発見はあなたのようなプレイヤーからのものです。発見を投稿して、アーカイブでクレジットを受け取ってください。
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {communityStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[Creepster] text-2xl text-primary">{stat.value}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Types */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">貢献の方法</h2>
          <p className="text-on-surface-variant text-sm mb-10 max-w-2xl">
            貢献の種類をお選びください。すべての投稿はレビューされ、クレジットが付与されます。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contributionTypes.map((type) => (
              <div key={type.title} className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <div>
                    <h3 className="font-[Epilogue] text-xl font-bold text-foreground">{type.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{type.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">例</div>
                  <ul className="space-y-1">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-on-surface-variant text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">›</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={type.link} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  関連ページを見る →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Guidelines */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">投稿ガイドライン</h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">必要な証拠</h3>
              <p className="text-on-surface-variant text-sm">
                すべての投稿には証拠が必要です：スクリーンショット、ゲームファイルデータ、動画のタイムスタンプ、再現可能な手順。検証されていない主張は「調査中」とマークされ、発見者にはフルクレジットが与えられます。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">クレジットと帰属</h3>
              <p className="text-on-surface-variant text-sm">
                投稿者は該当ページに氏名（またはハンドルネーム）でクレジットされます。重要な発見はコミュニティ発見セクションで特集されます。発見の所有権は完全に投稿者に残ります。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">警告なしのネタバレなし</h3>
              <p className="text-on-surface-variant text-sm">
                エンディングの詳細、秘密の条件、プロットの揭示はすべてネタバレ警告付きでなければなりません。初プレイの人を守りながら、コンプリート勢のためにすべてを文書化します。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">ゲームバージョン</h3>
              <p className="text-on-surface-variant text-sm">
                発見を報告する際は必ずゲームバージョンを明記してください。コンテンツはアップデートで変わる可能性があります。現在確認済みのバージョン：{CURRENT_VERSION}（最終確認：{LAST_VERIFIED_LABEL}）。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">投稿の準備はできましたか？</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">
            発見、理論、修正を私たちのチームにメールでお送りください。すべての投稿を48時間以内にレビューします。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@freak-circus.com?subject=Community Submission: [Your Topic]"
              className="px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors border-2 border-primary shadow-[4px_4px_0px_#000]"
            >
              メールで投稿する
            </a>
            <Link
              href="/ja/faq"
              className="px-8 py-4 border border-outline/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-[JetBrains_Mono] text-sm uppercase"
            >
              FAQ を読む
            </Link>
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">コミュニティに参加</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Reddit</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                r/visualnovels と r/horrorgaming のディスカッションに参加。あなたの理論と発見をコミュニティと共有しましょう。
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">r/visualnovels · r/horrorgaming</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tumblr</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                #freakcircus と #the-freak-circus をフォローして、ファンアート、理論、コミュニティコンテンツをチェック。
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">#freakcircus · #visualnovel</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">YouTube</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                プレイ動画、理論動画、エンディング集を視聴。あなた自身の動画を作り、アーカイブにリンクを貼りましょう。
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">Let&apos;s Play · 理論動画</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {JA_FOOTER_NOTE} 2026年10月13日にレビュー済み。
            </p>
            <div className="flex gap-5 font-[JetBrains_Mono] text-xs tracking-widest">
              <Link href="/ja/" className="text-primary hover:underline">
                ← /JA/ に戻る
              </Link>
              <Link href="/contribute" className="text-on-surface-variant hover:text-primary">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
