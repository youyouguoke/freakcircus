import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_TOTAL,
  PLANNED_ENDINGS_LIST,
  CURRENT_VERSION,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const endingsFaqData = [
  {
    question: "The Freak Circus のエンディングは全部でいくつありますか？",
    answer: `現在のバージョンには ${ENDINGS_TOTAL} 個の確認済みエンディングがあります: ${ENDINGS_BAD} 個のバッドエンド（「Missing」）。開発者はさらに ${ENDINGS_PLANNED} 個のエンディング（${PLANNED_ENDINGS_LIST.join(", ")}）を計画していますが、まだ実装されていません。開発者の声明: "the script is still a work in progress, so no endings are fully planned yet."（スクリプトはまだ制作中のため、どのエンディングも完全には決定していません）。`,
  },
  {
    question: "The Freak Circus のトゥルーエンドはどれですか？",
    answer:
      "どのエンディングもトゥルーエンドとして公式に認められていません。開発者は正史となるエンディングを確認していません。",
  },
  {
    question: "確認済みのバッドエンドはどれですか？",
    answer:
      "「Missing」が、現在のバージョンで存在が確認されている唯一のエンディングです。バッドエンドです。発動条件確認済み: Day 1 冒頭の対峙で「Do nothing」（何もしない）を選択（公式 devlog「Almost there!」+ コミュニティ攻略）。",
  },
  {
    question: "計画中のエンディングはデモに存在しますか？",
    answer: `いいえ。${ENDINGS_PLANNED} 個の計画中エンディング（Pierrot's、Harlequin's、Protagonist's、"All together"）は、itch.io の公式ページの "What is planned?" に記載されているだけです。現在のバージョン ${CURRENT_VERSION} ではまだ実装されていません。`,
  },
  {
    question: "今後さらにエンディングが追加されますか？",
    answer:
      'はい。開発者は具体的に 4 つの計画中エンディングと Day 3 のコンテンツを挙げています。ただし開発者はまた次のように警告しています: "the script is still a work in progress, so no endings are fully planned yet."（スクリプトはまだ制作中のため、どのエンディングも完全には決定していません）。',
  },
];

const endingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: endingsFaqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "The Freak Circus エンディング — 全エンディング・ルート・条件ガイド | 日本語",
  description:
    "The Freak Circus のエンディングガイド（日本語）: 確認済み 1 個（「Missing」、バッドエンド）と、開発者が計画しているが未実装の 4 個のエンディング。ルート分析、コミュニティの発見、タイムライン付き。",
  keywords: [
    "The Freak Circus エンディング",
    "The Freak Circus エンディングガイド",
    "The Freak Circus Missing エンディング",
    "The Freak Circus エンディング一覧",
    "The Freak Circus ルート",
    "トゥルーエンド",
    "エンディングの解放方法",
    "ピエロのエンディング",
    "ハーレクインのエンディング",
    "シークレットエンディング",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/endings" },
};

const tocSections = [
  { name: "確認済みエンディング", href: "#confirmed" },
  { name: "計画中のエンディング（未実装）", href: "#planned" },
  { name: "エンディング分析", href: "#explained" },
];

const discoveries = [
  {
    title: "「Missing」がエンディングとして確認",
    desc: "コミュニティは「Missing」がゲーム内で名前が確認できる唯一のエンディングであることを検証しました。",
    tags: ["✓ 確認済み", "バッドエンド"],
    source: "YouTube プレイ動画",
  },
  {
    title: "1 個確認 + 4 個計画中",
    desc: '現在のバージョンには確認済みバッドエンドが 1 個（「Missing」）。開発者はさらに 4 個（Pierrot\'s、Harlequin\'s、Protagonist\'s、All together）を計画していますが、"the script is still a work in progress, so no endings are fully planned yet." と明言しています。',
    tags: ["✓ 確認済み", "開発者声明"],
    source: "itch.io",
  },
  {
    title: "鏡の間シーン（Day 2）",
    desc: "複数の YouTube プレイ動画が、Day 2 に鏡の間（Mirror Scene）のシーンが含まれることを確認しており、プロットの重要な瞬間と思われます。",
    tags: ["◐ コミュニティ", "Day 2"],
    source: "YouTube（24 万回以上再生）",
  },
  {
    title: "コロンビーナは死亡している",
    desc: "コミュニティの情報源は、コロンビーナは（ハーレクインに殺された）故人のキャラクターであり、選択可能なルートではないことを確認しています。",
    tags: ["◐ 根拠あり", "背景ストーリー"],
    source: "YouTube プレイ動画",
  },
];

const timelineEvents = [
  { date: "2024", event: "The Freak Circus リリース — Day 1 コンテンツが利用可能に" },
  { date: "2024–25", event: "Day 2 アップデート — テントルート、新キャラクター（ジェスター、ドクター、チケット係）、コロンビーナの物語" },
  { date: "2025", event: "コミュニティが「Missing」をバッドエンドの名前として確認" },
  { date: "2025–26", event: "開発者が itch.io で 4 個の計画中エンディングを公開（Pierrot's、Harlequin's、Protagonist's、All together）" },
  { date: "2026", event: "Day 3 は計画中だが、まだ公開されていない" },
];

const routeConfirmed = [
  <>「<strong>Missing</strong>」— バッドエンド、ハーレクインルートに関連</>,
  <>開発者が発表した <strong>4 個の計画中エンディング</strong>（未実装）</>,
  <>メインルートは <strong>ピエロとハーレクイン</strong></>,
  <>「<strong>Day 1</strong>」で主要キャラクターの紹介が完結</>,
  <>「<strong>Day 2</strong>」にテントルートとコロンビーナの物語が含まれる</>,
];

const routeUnverified = [
  <>どのルートがどの具体的なエンディングに対応するか</>,
  <>100% コンプリートを要求する「トゥルーエンド」が存在するか</>,
  <>各エンディングの正確な選択肢の組み合わせ</>,
  <>ドクターとジェスターに独自のエンディングがあるか</>,
  <>Day 3 がエンディング構造に何を追加するか</>,
];

const guides = [
  { name: "全エンディング解放ガイド", href: "/ja/walkthroughs/all-endings-guide" },
  { name: `すべてのエンディング（${ENDINGS_TOTAL} 個）を一覧`, href: "/ja/endings" },
  { name: "Day 1 ウォークスルー", href: "/ja/walkthroughs/pierrot-main-route" },
  { name: "Day 2 ウォークスルー", href: "/ja/walkthroughs/day-2" },
  { name: "セーブ・引き継ぎガイド", href: "/ja/guides/save-resume" },
];

const exploreItems = [
  { label: "キャラクター", href: "/ja/characters/", icon: "🎭", description: "サーカスの芸人をひとりずつ紹介" },
  { label: "日本語ガイド", href: "/ja/guides/", icon: "🧭", description: "必要なガイドを見つけよう" },
  { label: "ダウンロード", href: "/ja/download/", icon: "⬇️", description: "itch.io で公式デモをダウンロード" },
  { label: "Day 3 の進捗", href: "/ja/day-3", icon: "📅", description: "公式の進捗と Day 3 のスクリプト" },
  { label: "ウォークスルー", href: "/ja/walkthroughs", icon: "🎮", description: "1 日ごとの選択肢付きガイド" },
];

export default function JaEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(endingsJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            確認済み {ENDINGS_CONFIRMED} 個 + 計画中 {ENDINGS_PLANNED} 個
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            エンディングガイド
          </h1>
          <h2 className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Freak Circus Endings — What We Know So Far
          </h2>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Neko Bueno 制作の The Freak Circus には、現在 {ENDINGS_CONFIRMED} 個の確認済み
            エンディングがあります:「Missing」（バッドエンド）。開発者はさらに {ENDINGS_PLANNED} 個
            （Pierrot&apos;s、Harlequin&apos;s、Protagonist&apos;s、&quot;All together&quot;）を計画していますが、
            どれもまだ実装されていません。開発者の声明:
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            （スクリプトはまだ制作中のため、どのエンディングも完全には決定していません）。
          </p>
        </div>
      </section>

      {/* Unverified banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <span className="text-circus-red font-label tracking-widest">⚠ 未検証のコンテンツ多数・高リスク</span>
            <span className="mx-2">—</span>
            「Missing」以外にネット上で出回るエンディング名は公式に確認されていません。このページは検証済みの内容と憶測を厳密に区別しています。
          </p>
        </div>
      </section>

      {/* Step-by-step guides banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/ja/walkthroughs/all-endings-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">ステップバイステップ</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">全エンディング解放ガイド</div>
            <p className="text-faint-paper text-sm mt-1">各エンディングの詳細なウォークスルー</p>
          </Link>
          <Link href="/ja/guides/save-resume" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">必読</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">セーブ・引き継ぎガイド</div>
            <p className="text-faint-paper text-sm mt-1">重要なセーブポイント、隠しカウンター、複数周回の戦略</p>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <h2 className="font-label text-xs tracking-widest text-faint-paper mb-4">このページの目次</h2>
        <div className="flex flex-wrap gap-3">
          {tocSections.map((s) => (
            <Link key={s.name} href={s.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 px-3 py-1 border border-dark-border transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Confirmed ending comparison table */}
      <section id="confirmed" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">確認済みエンディング</h2>
        <p className="text-faint-paper text-sm mb-8">
          現時点では、{ENDINGS_CONFIRMED} 個のエンディングのみが複数の独立した情報源で検証されています。
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left p-3 text-paper">エンディング</th>
                <th className="text-left p-3 text-paper">タイプ</th>
                <th className="text-left p-3 text-paper">条件</th>
                <th className="text-left p-3 text-paper">出典</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-border">
                <td className="p-3 text-paper font-bold">Missing</td>
                <td className="p-3">
                  <span className="font-label text-[0.6rem] tracking-widest px-2 py-1 border border-circus-red text-circus-red">バッドエンド</span>
                </td>
                <td className="p-3 text-faint-paper text-xs">
                  ハーレクインルートに関連。プレイヤーキャラクターが姿を消します。発動条件確認済み: Day 1 冒頭の対峙で「Do nothing」（何もしない）を選択（公式 devlog「Almost there!」+ 2 本のコミュニティ攻略）。
                </td>
                <td className="p-3 text-faint-paper text-xs">itch.io · devlog「Almost there!」</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 border border-dark-border p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <strong className="text-paper">注記:</strong> 開発者は itch.io で 4 個の計画中エンディング
            （Pierrot&apos;s、Harlequin&apos;s、Protagonist&apos;s、All together）を挙げていますが、現在のバージョンではどれも実装されていません。開発者の声明:
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            「Missing」以外のエンディング名は、ネット上に出てきても検証されていない憶測です。
          </p>
        </div>
      </section>

      {/* Ending archive grid */}
      <section id="archive" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-8">
          // エンディングアーカイブ — {ENDINGS_TOTAL} 個確認済み
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">確認済みエンディング</div>
            <h3 className="font-archive text-lg text-paper mb-2">Missing</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">バッドエンド</div>
            <p className="text-faint-paper text-sm mb-4">
              プレイヤーキャラクターが姿を消し、二度と見つかりません。ハーレクインルートに関連。発動条件確認済み: Day 1 冒頭の対峙で「Do nothing」（何もしない）を選択。
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">出典</div>
              <p className="text-faint-paper text-xs">itch.io · devlog「Almost there!」（2025年11月）· YouTube プレイ動画</p>
            </div>
          </div>
        </div>

        <div id="planned" className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">⚠ 計画中エンディング {ENDINGS_PLANNED} 個 — まだ未実装</div>
          <p className="text-faint-paper text-sm leading-relaxed">
            開発者は itch.io で 4 個の計画中エンディングを挙げています: <strong>Pierrot&apos;s ending</strong>、<strong>Harlequin&apos;s ending</strong>、
            <strong> Protagonist&apos;s ending</strong>、<strong>&quot;All together&quot;</strong>（主人公がピエロとハーレクインの両方と）。
            ただし開発者はまた次のように警告しています: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            <strong>これらのエンディングは現在のバージョン {CURRENT_VERSION} には存在しません。</strong>
          </p>
          <p className="text-faint-paper text-xs mt-3">
            キャラクター別の状況: ピエロ — 確認済み 0（計画中 1）; ハーレクイン — 確認済み 1（「Missing」）+ 計画中 1; 主人公 — 確認済み 0（計画中 1）;「All together」— 計画中。
          </p>
          <p className="text-faint-paper text-xs mt-3">
            出典: itch.io（garula.itch.io/the-freak-circus）— 「What is planned?」セクション
          </p>
        </div>
      </section>

      {/* Ending analysis */}
      <section id="explained" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">エンディング分析</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl">
          現在のバージョンでは「Missing」という 1 つのエンディングのみが確認されており、未実装の計画中エンディングが 4 個あります。
        </p>

        <div className="space-y-6 mb-12">
          <div className="border border-dark-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-archive text-lg text-paper">Missing（バッドエンド）</h3>
              <span className="font-label text-[0.55rem] tracking-widest text-green-500">✓ 確認済み</span>
            </div>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
              関連キャラクター: ハーレクイン
            </div>
            <p className="text-faint-paper text-sm mb-3">
              現在のバージョンで存在が確認されている唯一のエンディングです。コミュニティの報告では、ハーレクインの物語の不気味な結末として描かれ: プレイヤーキャラクターが姿を消します。発動条件確認済み: Day 1 冒頭の対峙で「Do nothing」（何もしない）を選択。それ以上の物語の詳細はコミュニティ報告の範囲です。
            </p>
            <p className="text-faint-paper text-xs italic">
              ハーレクインルートで初めてプレイする多くのプレイヤーが辿り着くエンディングです。
            </p>
          </div>
        </div>

        <div className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">⚠ 計画中エンディング — ゲーム内ではまだ出現しない</div>
          <p className="text-faint-paper text-sm mb-4">
            開発者は itch.io の公式ページの「What is planned?」セクションで 4 個の計画中エンディングを挙げています。
            開発者はまた次のように警告しています: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
          </p>
          <ul className="space-y-2">
            {PLANNED_ENDINGS_LIST.map((name) => (
              <li key={name} className="flex items-center gap-3 text-faint-paper text-sm">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red">計画中</span>
                {name}
              </li>
            ))}
          </ul>
          <p className="text-faint-paper text-xs mt-4">
            出典: itch.io（garula.itch.io/the-freak-circus）— 「What is planned?」セクション
          </p>
        </div>
      </section>

      {/* Route graph */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">エンディングルートについて分かっていること</h2>
        <p className="text-faint-paper text-sm mb-8">
          ルートとエンディングの正確な対応関係は、まだ完全には検証されていません。コミュニティの情報源が確認しているのは以下の通りです:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-green-500 mb-3">✓ 確認済み</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeConfirmed.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-yellow-500 mb-3">△ 未検証</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeUnverified.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">?</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-dark-border border-l-circus-red p-6">
          <h3 className="font-archive text-lg text-paper mb-2">なぜルートマップが存在しないのか</h3>
          <p className="text-faint-paper text-sm leading-relaxed">
            多くのビジュアルノベルと異なり、The Freak Circus の完全なルートツリーは公開文書化
            されていません。ゲームは現在も（バージョン {CURRENT_VERSION}）鋭意開発中で、
            Day 3 はまだ公開されていません。コミュニティのメンバーが部分的な発見を共有していますが、完全な「ルート → エンディング」表が
            独自に検証されたことはありません。
          </p>
        </div>
      </section>

      {/* Community discoveries */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">コミュニティの発見</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {discoveries.map((d, i) => (
            <div key={i} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {d.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-green-500 border border-dark-border px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-label text-[0.55rem] text-faint-paper">{d.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">タイムライン</h2>
        <div className="space-y-4">
          {timelineEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-20">{e.date}</span>
              <span className="text-faint-paper text-sm">{e.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">エンディングに関するよくある質問</h2>
        <div className="space-y-4">
          {endingsFaqData.map((faq, i) => (
            <details key={i} className="border border-dark-border p-6 group">
              <summary className="font-archive text-lg text-paper cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <span className="text-circus-red text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-faint-paper text-sm leading-relaxed mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Popular guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">エンディングガイド</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link key={i} href={guide.href} className="border border-dark-border p-4 hover:border-circus-red/60 transition-colors">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">ガイド</div>
              <div className="text-paper text-sm font-medium">{guide.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Archive index */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            完全索引
          </div>
          <h2 className="font-archive text-2xl md:text-3xl text-paper">アーカイブ索引</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">キャラクター</h3>
            <ul className="space-y-2">
              <li><Link href="/ja/characters/pierrot" className="text-faint-paper text-sm hover:text-paper transition-colors">ピエロ</Link></li>
              <li><Link href="/ja/characters/harlequin" className="text-faint-paper text-sm hover:text-paper transition-colors">ハーレクイン</Link></li>
              <li><Link href="/ja/characters/doctor" className="text-faint-paper text-sm hover:text-paper transition-colors">ドクター</Link></li>
              <li><Link href="/ja/characters/jester" className="text-faint-paper text-sm hover:text-paper transition-colors">ジェスター</Link></li>
              <li><Link href="/ja/characters/ticket-taker" className="text-faint-paper text-sm hover:text-paper transition-colors">チケット係</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">エンディング</h3>
            <ul className="space-y-2">
              <li><Link href="/ja/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">「Missing」（確認済み）</Link></li>
              <li><Link href="/ja/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">全エンディングの概要</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">LORE</h3>
            <ul className="space-y-2">
              <li><Link href="/ja/lore/mirror-hall" className="text-faint-paper text-sm hover:text-paper transition-colors">鏡の間</Link></li>
              <li><Link href="/ja/lore" className="text-faint-paper text-sm hover:text-paper transition-colors">ロアの概要</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">理論</h3>
            <ul className="space-y-2">
              <li><Link href="/ja/theories/pierrot-remembers-routes" className="text-faint-paper text-sm hover:text-paper transition-colors">ピエロは覚えている</Link></li>
              <li><Link href="/ja/theories" className="text-faint-paper text-sm hover:text-paper transition-colors">すべての理論</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Continue exploring */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-6">さらに探す</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors group">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors">{item.label}</h3>
                  <p className="text-faint-paper text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月12日に更新。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← 日本語トップへ戻る /JA/
            </Link>
            <Link href="/endings" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
