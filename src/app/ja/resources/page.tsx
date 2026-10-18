import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Freak Circus リソース | 埋め込みグラフ、共有用ガイド、リンク集",
  description:
    "Freak Circus コンテンツクリエイター向けの無料埋め込みリソース：エンディンググラフ、キャラクターガイド、ティアリスト、SNS カード。アーカイブへのリンク付き。",
  keywords: [
    "Freak Circus リソース",
    "Freak Circus 埋め込み",
    "Freak Circus グラフ",
    "Freak Circus ティアリスト",
    "Freak Circus インフォグラフィック",
    "ビジュアルノベル リソース",
    "埋め込みガイド",
  ],
  openGraph: {
    title: "Freak Circus リソース — 無料の埋め込みコンテンツ",
    description:
      "コンテンツクリエイター向けの無料埋め込みリソース：エンディンググラフ、キャラクターガイド、SNS カード。",
    type: "website",
    url: "https://freak-circus.com/ja/resources",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ja/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freak Circus リソース — 無料の埋め込みコンテンツ | Freak Circus Hub",
    description:
      "エンディンググラフ、キャラクターガイド、SNS カード。アーカイブへのリンク付き。",
  },
};

const endingsStatusJa = `現在のビルドには確認済みエンディングが ${ENDINGS_CONFIRMED} つ（「Missing」）あります。開発者は itch.io で計画中エンディング ${ENDINGS_PLANNED} つを掲載していますが、どれもまだ実装されていません。`;

const embeddableCharts = [
  {
    title: "全エンディングの概要",
    description: `The Freak Circus のエンディングに関する検証済み情報。確認済みエンディング ${ENDINGS_CONFIRMED} つ（Missing）＋開発者が掲載する計画中エンディング ${ENDINGS_PLANNED} つ。`,
    url: "https://freak-circus.com/endings",
    pageHref: "/ja/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Endings Guide\">Freak Circus Endings Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["エンディング", "ガイド", "検証済み"],
  },
  {
    title: "キャラクタールートマップ",
    description: "すべてのルート、依存関係、隠れたつながりを示すキャラクター関係のインタラクティブマップ。",
    url: "https://freak-circus.com/characters",
    pageHref: "/ja/characters",
    embedCode: `<a href=\"https://freak-circus.com/characters\" title=\"Freak Circus Character Guide\">Freak Circus Characters</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["キャラクター", "ルート", "マップ"],
  },
  {
    title: "エンディング難易度ティアリスト",
    description: "検証ステータス付きのエンディング情報。「Missing」のみが確認済み — 計画中のエンディングは明確にラベル付け済み。",
    url: "https://freak-circus.com/endings",
    pageHref: "/ja/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Ending Guide\">Ending Verification Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["エンディング", "検証", "ガイド"],
  },
  {
    title: "セーブポイントガイド",
    description: "隠しカウンターの解説付き、すべてのルートに必須のセーブ位置。",
    url: "https://freak-circus.com/walkthroughs/save-guide",
    pageHref: "/ja/guides/save-resume",
    embedCode: `<a href=\"https://freak-circus.com/walkthroughs/save-guide\" title=\"Freak Circus Save Guide\">Save Points Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["セーブ", "ガイド", "必須"],
  },
];

const socialCards = [
  {
    platform: "Reddit",
    title: "The Freak Circus のエンディング — 実際に確認済みと計画中の境界線",
    body: `The Freak Circus のエンディング状況を追っています。${endingsStatusJa}\\n\\n検証済みガイド: https://freak-circus.com/endings\\n\\nファン運営のアーカイブで、開発者とは無関係です。修正は歓迎します！`,
    subreddit: "r/visualnovels",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus はプレイを追跡する？コミュニティの観察",
    body: "一部のプレイヤーは、The Freak Circus でリピートプレイ後にセリフが変わるように感じると報告しています。意図的なデザインかプレイヤーの錯覚かが議論されています。\\n\\nコミュニティの観察: https://freak-circus.com/theories/pierrot-remembers-routes\\n\\n気づいた人はいますか？ゲームは itch.io で無料です。",
    subreddit: "r/horrorgaming",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus — ピエロの周回間の振る舞いに関するコミュニティ分析",
    body: "複数回のプレイにわたってピエロのセリフを記録してきました。一部のプレイヤーは、前のプレイへの言及を含む変化を報告していますが、これは独立して検証されていません。\\n\\nコミュニティの分析: https://freak-circus.com/theories/pierrot-remembers-routes\\n\\nご自身で確かめたい方は、ゲームは itch.io で無料です。",
    subreddit: "r/visualnovels",
  },
  {
    platform: "Tumblr",
    title: "The Freak Circus のエンディング — 確認済みと計画中を整理した検証ガイド",
    body: `The Freak Circus のエンディングが気になる方へ:\\n\\n✅ 確認済みエンディング 1 つ（'Missing' — バッドエンディング）\\n📋 開発者が掲載する計画中エンディング 4 つ（まだゲーム内にはなし）\\n⚠️ ゲームはまだ ${CURRENT_VERSION}\\n\\n検証済みガイド: https://freak-circus.com/endings\\nキャラクターガイド: https://freak-circus.com/characters\\n\\n#freakcircus #the-freak-circus #visualnovel #horrorgame #indiegame`,
    tags: ["freakcircus", "visualnovel", "horrorgame"],
  },
  {
    platform: "Tumblr",
    title: "キャラクター分析 ピエロ — なぜ彼が最も複雑なホラーVNの主人公なのか",
    body: "The Freak Circus のピエロは、ただの悲しいピエロではありません — 周回の間にあなたの選択を「覚えている」ように見えるキャラクターです。コミュニティは前のプレイへの言及を含むセリフの変化を記録しています。\\n\\n完全な分析: https://freak-circus.com/characters/pierrot\\n\\nこのゲームのメタナラティブは本当に不穏です。itch.io で無料。\\n\\n#freakcircus #pierrot #visualnovel #horrorgame #characteranalysis",
    tags: ["freakcircus", "pierrot", "characteranalysis"],
  },
];

const quickLinks = [
  { label: "エンディングガイド", href: "/ja/endings", description: `確認済み ${ENDINGS_CONFIRMED} つ + 計画中 ${ENDINGS_PLANNED} つ` },
  { label: "キャラクターガイド", href: "/ja/characters", description: "各キャラクターのルートウォークスルー" },
  { label: "ウォークスルー", href: "/ja/walkthroughs", description: "すべてのルートのデイ別ガイド" },
  { label: "ロアアーカイブ", href: "/ja/lore", description: "年表、シンボル、隠された意味" },
  { label: "コミュニティの理論", href: "/ja/theories", description: "ファンの調査と分析" },
  { label: "セーブガイド", href: "/ja/guides/save-resume", description: "重要セーブ位置と隠しカウンター" },
];

export default function JaResourcesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[40vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">埋め込み</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">共有</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">リンク</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            リンクと共有用リソース
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            コンテンツクリエイター、wiki 編集者、コミュニティメンバー向けの無料埋め込みコンテンツ。アーカイブにリンクを戻し、プレイヤーが必要な情報を見つけられるようにしましょう。
          </p>
        </div>
      </section>

      {/* 埋め込みグラフとガイド */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">埋め込みグラフとガイド</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            HTML スニペットをコピーして、wiki、ブログ、フォーラム投稿にこれらのリソースを埋め込んでください。以下のスニペットはサードパーティサイトでリンクが機能するようアンカーテキストが英語です；Freak Circus Hub へのリンクバックだけお願いします。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {embeddableCharts.map((chart) => (
              <div key={chart.title} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">{chart.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{chart.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {chart.tags.map((tag) => (
                    <span key={tag} className="font-[JetBrains_Mono] text-xs px-2 py-1 border border-outline/30 text-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-surface border border-outline/20 p-3 mb-4">
                  <code className="text-xs text-on-surface-variant break-all">{chart.embedCode}</code>
                </div>
                <Link href={chart.pageHref} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  ページを見る →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* そのまま使える投稿 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">そのまま使える投稿</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Reddit、Tumblr など向けの事前作成投稿。コピーしてカスタマイズして公開するだけ — あなた自身の体験を追加してください。
          </p>
          <div className="space-y-6">
            {socialCards.map((card) => (
              <div key={card.title} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-[JetBrains_Mono] text-xs px-3 py-1 bg-primary text-surface">{card.platform}</span>
                  {card.subreddit && (
                    <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{card.subreddit}</span>
                  )}
                </div>
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <div className="bg-surface border border-outline/20 p-4 mb-4">
                  <pre className="text-sm text-on-surface-variant whitespace-pre-wrap font-sans">{card.body}</pre>
                </div>
                {card.tags && (
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span key={tag} className="font-[JetBrains_Mono] text-xs text-primary">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* クイックリンクディレクトリ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">クイックリンクディレクトリ</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-surface-container border border-outline/20 p-4 hover:border-primary transition-colors group"
              >
                <div className="font-[JetBrains_Mono] text-xs text-primary mb-1">ダイレクトリンク</div>
                <div className="font-[Epilogue] text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </div>
                <div className="text-on-surface-variant text-sm mt-1">{link.description}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mt-2 break-all">
                  freak-circus.com{link.href}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* フッターバー */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月13日にレビュー済み。
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/ja/" className="text-primary hover:underline">
              ← /JA/ に戻る
            </Link>
            <Link href="/resources" className="text-on-surface-variant hover:text-primary">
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
