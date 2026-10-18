import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_LEGEND, JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_HEIGHT,
  ITCH_IO_URL,
  PLAYTIME_LABEL,
  PLAYTIME_VALUE,
  PIERROT_HEIGHT,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus 日本語ガイド — キャラクター・ダウンロード・攻略",
  description:
    "The Freak Circus（ゲームであって映画ではありません）の日本語ガイド： 作品の概要、Windows / macOS / Linux / Android での入手方法、キャラクター、エンディング、Day 3 の実際の開発状況。ファン制作、公式ソースベース。",
  keywords: [
    "The Freak Circus 日本語",
    "The Freak Circus ガイド",
    "The Freak Circus ダウンロード",
    "The Freak Circus Day 3",
    "The Freak Circus 攻略",
    "ホラービジュアルノベル",
  ],
  openGraph: {
    title: "The Freak Circus 日本語ガイド — キャラクター・ダウンロード・攻略",
    description:
      "The Freak Circus の日本語ガイド： 公式ダウンロード、キャラクター、エンディング、Day 3 の状況。ファン制作、公式ソースベース。",
    type: "website",
    url: "https://freak-circus.com/ja",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — 日本語ガイド" }],
  },
  alternates: { canonical: "https://freak-circus.com/ja" },
};

const taskCards = [
  {
    title: "ダウンロード＆プレイ",
    desc: "Windows、macOS、Linux、Android（公式 APK）。入手は itch.io のみ — 第三者ミラーは使いません。",
    href: "/ja/download/",
    cta: "ダウンロードへ",
  },
  {
    title: "ガイド",
    desc: "Day 1・Day 2 の攻略、エンディング、セーブの仕組み。",
    href: "/ja/guides/",
    cta: "ガイドを見る",
  },
  {
    title: "キャラクター",
    desc: "ピエロ、ハーレクイン、ドクター、ジェスター、チケットテイカー、コロンビーナ — 確認済みの事実と理論を区別して紹介。",
    href: "/ja/characters/",
    cta: "キャラクターを見る",
  },
  {
    title: "DAY 3",
    desc: "いつ出る？ 公式発表に基づく実際の開発状況 — 噂なし。",
    href: "/ja/day-3/",
    cta: "Day 3 の状況",
  },
];

const spoilerQuestions = [
  "どんなゲーム？",
  "最初に進めるべきルートは？",
  "1周どのくらいかかる？",
  "無料で遊べる？",
  "（ネタバレなし）どんな感じ？",
];

const latestUpdates = [
  {
    date: "2026年9月",
    tag: "グッズ",
    tagColor: "var(--status-info, #60a5fa)",
    title: "公式グッズ — ピエロのぬいぐるみとパートナーシップ",
    desc: "Garula が The Freak Circus の公式グッズを発表。期間限定のピエロのぬいぐるみを含み、itch.io ページから購入可能。",
    href: "https://garula.itch.io/the-freak-circus/devlog/1585532/official-merch-plush-and-partnership",
    source: "itch.io デブログ",
  },
  {
    date: "2026年8月",
    tag: "アップデート",
    tagColor: "var(--status-confirmed)",
    title: "サイト全体のコンテンツ確認が完了",
    desc: "キャラクター、理論、ロア、エンディングの各ページを itch.io の公式データと照合。創作コンテンツは削除済み。すべてのページが整合性のある検証済み情報を使用しています。",
    href: "/ja/endings/",
    source: "サイトアップデート",
  },
];

const popularPages = [
  {
    num: "01",
    title: "ピエロ キャラクターガイド",
    desc: "ピエロ（悲しげな道化）の完全解説。2本のメインルートのうちの1つ。",
    href: "/ja/characters/pierrot/",
    tag: "キャラクター",
  },
  {
    num: "02",
    title: "ハーレクイン キャラクターガイド",
    desc: "ピエロのライバルであり魅惑の道化。確認済みのバッドエンド「Missing」が存在するルート。",
    href: "/ja/characters/harlequin/",
    tag: "キャラクター",
  },
  {
    num: "03",
    title: "「Missing」エンディングガイド",
    desc: "現在のビルドで唯一確認済みのエンディング。発動条件とストーリー詳細。",
    href: "/ja/endings/",
    tag: "エンディング",
  },
  {
    num: "04",
    title: "Day 1 攻略",
    desc: "Day 1 のコミュニティ製攻略。自己紹介、喫茶店のシーン、最初の出会い。",
    href: "/ja/walkthroughs/day-1/",
    tag: "攻略",
  },
  {
    num: "05",
    title: "コロンビーナ — 故人のロアキャラクター",
    desc: "プレイ不可。ハーレクインに殺害。彼女の物語は Day 2 のコロンビーナの伝説で語られる。",
    href: "/ja/characters/columbina/",
    tag: "ロア",
  },
  {
    num: "06",
    title: "コミュニティ理論",
    desc: "リプレイに反応するセリフ、ループ理論、動機についてのファン分析。大半は未検証のまま。",
    href: "/ja/theories/",
    tag: "理論",
  },
];

const endingsList = [
  {
    name: "Missing",
    type: "バッドエンド",
    desc: "現在のビルドで唯一確認済みのエンディング。プレイヤーキャラクターが行方不明となり、発見されないまま。ハーレクインのルートに関連。",
    href: "/ja/endings/",
  },
];

const plannedEndings = [
  "ピエロのエンディング",
  "ハーレクインのエンディング",
  "主人公のエンディング",
  "全員集合（主人公とピエロ＆ハーレクイン）",
];

const cast = [
  {
    name: "ピエロ",
    role: "道化",
    caseFile: "01",
    image: "/Pierrot.jpg",
    accent: "var(--pierrot)",
    status: "登場",
    desc: `${PIERROT_HEIGHT}、金色の瞳。静かなヤンデレで独占欲が強い。多くのプレイヤーが最初に進めるルート。計画中のエンディングが1つ存在するが、未実装。`,
    href: "/ja/characters/pierrot/",
  },
  {
    name: "ハーレクイン",
    role: "芸術家",
    caseFile: "02",
    image: "/Harlequin.jpg",
    accent: "var(--harlequin)",
    status: "登場",
    desc: `${HARLEQUIN_HEIGHT}、毒々しい緑の瞳。ピエロのライバルであり魅惑の道化。コロンビーナを殺害。確認済みのバッドエンド「Missing」が存在するルート。`,
    href: "/ja/characters/harlequin/",
  },
  {
    name: "ドクター",
    role: "医師",
    caseFile: "03",
    image: "/Doctor.jpg",
    accent: "var(--doctor)",
    status: "不明",
    desc: "Day 2 のキャラクター。サーカスの医師でカルテを持つ。ルートや固有のエンディングがあるかは △ 未確認。",
    href: "/ja/characters/doctor/",
  },
  {
    name: "ジェスター",
    role: "悪戯者",
    caseFile: "04",
    image: "/Jester2.png",
    accent: "var(--jester)",
    status: "不明",
    desc: "Day 2 のキャラクター。物語の境界で活動 — 観察し、コメントし、二重の意味を持つ発言を残す。",
    href: "/ja/characters/jester/",
  },
  {
    name: "チケットテイカー",
    role: "門番",
    caseFile: "05",
    image: "/tickettaker.jpg",
    accent: "var(--ticket-taker)",
    status: "登場",
    desc: "Day 1 でプレイヤーが最初に出会うキャラクター。サーカスの入口に佇む謎めいた番人。",
    href: "/ja/characters/ticket-taker/",
  },
];

const relationships = [
  {
    from: "ピエロ",
    to: "ハーレクイン",
    label: "ライバル",
    desc: "コロンビーナの伝説が敵対の起源を明かす： ハーレクインはピエロのかつての相棒、コロンビーナを殺害した。これが物語の中心となる対立である。",
    source: "Day 2 のコロンビーナの伝説（検証済み）",
    href: "/ja/characters/",
  },
];

const aboutCards = [
  {
    title: "The Freak Circus とは？",
    content:
      "The Freak Circus は、Neko Bueno 制作の 18+ サイコロジカルホラー・ビジュアルノベル。喫茶店の店員が旅芸人サーカス — サーカス・オブ・ホラーズ — に引きずり込まれ、そこで執着、ライバル関係、生存が交錯する。本作は伝統的なジャンプスケアを使わない。静寂と反復、そして「キャラクターたちが知るはずのないことを知っている」という高まる違和感で恐怖を組み立てる。",
    extra: "このファンアーカイブは複数のソースで検証された情報を集め、確認済みの事実と憶測を分けて提示する。",
  },
  {
    title: "なぜこのゲームは機能するのか？",
    content:
      "ほとんどのホラービジュアルノベルとは対照的に、The Freak Circus は反復と静寂で心理的な緊張を構築する。コミュニティでは、ゲームがプレイスルー間でプレイヤーの行動を追跡しているかどうかが議論されている — 複数周回後にセリフが変化したという報告があるが、これは △ 未確認。",
    extra: "🧠 理論 — ゲームが実際に「過去の選択を記憶している」のか、それともプレイヤーの錯覚なのかは、コミュニティで最も活発な論争の1つ。",
  },
  {
    title: "エンディングはいくつ？",
    content: `現在のビルド（${CURRENT_VERSION}）には確認済みエンディングが ${ENDINGS_CONFIRMED} つ： 「Missing」（バッドエンド）。開発者は itch.io で ${ENDINGS_PLANNED} つのエンディングを計画中としているが、未実装。`,
    link: { label: "すべてのエンディングを見る", href: "/ja/endings/" },
  },
  {
    title: "どこで遊べる",
    content: `公式の入手先は itch.io（${ITCH_IO_URL}）。コミュニティのプレイヤーは ${PLAYTIME_LABEL}（${RELEASED_DAYS_LABEL} 合計）を報告。18+ 指定（サイコロジカルホラー）。`,
    link: { label: "ダウンロード / プレイ", href: "/ja/download/" },
  },
];

const theories = [
  {
    id: "T_03",
    title: "コロンビーナの死がすべてを動かす",
    status: "◐ 部分的に検証済み",
    desc: "コロンビーナの伝説は Day 2 で確認されており、ピエロとハーレクインのライバル関係を説明する。コロンビーナはハーレクインに殺害された — これが物語の中心となる出来事である。",
    href: "/ja/theories/",
  },
  {
    id: "T_05",
    title: "ピエロは過去のプレイスルを覚えている",
    status: "△ 未確認",
    desc: "複数周回後にピエロのセリフが変化したというプレイヤーの報告がある。特定のセーブメカニズム（例： 隠しカウンター）に関する主張は、コミュニティの未確認の憶測。",
    href: "/ja/theories/pierrot-remembers-routes/",
  },
  {
    id: "T_06",
    title: "サーカスはループしている",
    status: "🧠 理論",
    desc: "サーカス全体が反復ループとして機能し、キャラクターが周回間で記憶の断片を保持しているという理論。公式の確認なし。",
    href: "/ja/theories/",
  },
];

const archiveIndex = [
  {
    title: "キャラクター",
    items: [
      { name: "ピエロ", href: "/ja/characters/pierrot/" },
      { name: "ハーレクイン", href: "/ja/characters/harlequin/" },
      { name: "ドクター", href: "/ja/characters/doctor/" },
      { name: "ジェスター", href: "/ja/characters/jester/" },
      { name: "チケットテイカー", href: "/ja/characters/ticket-taker/" },
    ],
  },
  {
    title: "エンディング",
    items: [
      { name: "「Missing」（確認済み）", href: "/ja/endings/" },
      { name: "エンディング概要", href: "/ja/guides/endings/" },
    ],
  },
  {
    title: "ロア",
    items: [
      { name: "ロアアーカイブ", href: "/ja/lore/" },
      { name: "ミラーホール", href: "/ja/lore/mirror-hall/" },
    ],
  },
  {
    title: "理論",
    items: [
      { name: "ピエロはルートを覚えている", href: "/ja/theories/pierrot-remembers-routes/" },
      { name: "すべての理論", href: "/ja/theories/" },
    ],
  },
];

const faqs = [
  {
    q: "The Freak Circus は映画ですか？",
    a: "いいえ。ゲームです： Neko Bueno 開発の 18+ サイコロジカルホラー・ビジュアルノベル。「映画」を探しているなら、探すべきは itch.io の公式ゲームです。",
  },
  {
    q: "どこでダウンロードできますか？",
    a: `公式の itch.io ページのみ（${ITCH_IO_URL}）。APK やインストーラーを提供するその他のサイトはすべて非公式ミラー — 古い版または改変版の可能性があります。`,
  },
  {
    q: "Day 3 はいつ出ますか？",
    a: "公式の日付はありません。2026年8月28日の AMA で、開発者は「今年中」の更新を希望していると述べましたが、これは確約ではなく目標として示されました。公式ブログの週次更新（2026年9月18日）では、1つのルートがほぼ完全に動作しているとされています。",
  },
];

export default function JaLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            非公式ガイド · ファン制作 · 公式ソース： ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">日本語ガイド</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus は、<strong className="text-paper">Neko Bueno</strong>{" "}
            開発の 18+ サイコロジカルホラー・ビジュアルノベルです。映画でもドラマでもなく、itch.io
            で配布されているゲームです。現在のバージョンは{" "}
            <strong className="text-paper">{CURRENT_VERSION}</strong> で、Day 1 と Day 2
            が収録。Day 3 はまだリリースされていません。
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ DAY 1 + DAY 2", `◐ 約${PLAYTIME_VALUE}（コミュニティ報告）`, "18+ · 無料"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/ja/download/" className="btn-archive btn-archive--filled">
              ゲームをダウンロード
            </Link>
            <Link href="/ja/guides/" className="btn-archive btn-archive--ghost">
              ガイドを見る
            </Link>
          </div>
        </div>
      </section>

      {/* SpoilerFreeGuide — PT 順 #2 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <div className="border border-dark-border bg-archive-black p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="font-label text-[0.6rem] text-circus-red mb-4">初心者向けブリーフィング</p>
              <h2 className="font-archive text-2xl md:text-3xl mb-4">ネタバレなしで始める</h2>
              <p className="text-faint-paper text-sm mb-6 leading-relaxed">
                The Freak Circus
                をはじめてプレイする方へ。このクイックスタートガイドでは、ゲームの概要、最初に進めるべきルート、プレイ時間、期待できることを、ストーリーの詳細やエンディング条件を一切明かさずに解説します。
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/ja/characters/pierrot/" className="btn-archive btn-archive--filled">
                  ピエロから始める
                </Link>
                <Link href="/ja/characters/" className="btn-archive btn-archive--ghost">
                  キャラクターを見る
                </Link>
              </div>
              <p className="text-dim-paper text-xs mt-4">
                注意： アーカイブの残りの部分は完全なネタバレを含みます。さらに掘り下げる前に、少なくとも1つのルートを完了してください。
              </p>
            </div>
            <div className="md:w-56 shrink-0">
              <div className="space-y-2.5">
                {spoilerQuestions.map((q) => (
                  <div key={q} className="flex items-center gap-2.5">
                    <span className="text-circus-red text-xs">▸</span>
                    <span className="text-faint-paper text-sm">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LatestDiscoveries — PT 順 #3 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">最近のアップデート</span>
          最新アップデート
        </h2>
        <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
          {latestUpdates.map((d, i) => (
            <Link key={i} href={d.href} className="border border-dark-border bg-archive-black p-6 hover:border-circus-red/50 transition-colors block">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[9px] text-faint-paper/60">{d.date}</span>
                <span
                  className="font-mono text-[9px] px-2 py-0.5 uppercase"
                  style={{ color: d.tagColor, background: "var(--surface-container)" }}
                >
                  {d.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm leading-relaxed">{d.desc}</p>
              <p className="text-dim-paper text-[10px] mt-3 font-mono">出典： {d.source}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* PopularPages — PT 順 #4 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">アクセス数上位</span>
          人気ページ
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPages.map((page) => (
            <Link
              key={page.num}
              href={page.href}
              className="group border border-dark-border bg-archive-black p-5 hover:border-circus-red/60 transition-colors block"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-faint-paper/50">{page.num}</span>
                <span className="font-mono text-[9px] px-2 py-0.5 border border-dark-border text-faint-paper">
                  {page.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2 group-hover:text-circus-red transition-colors">{page.title}</h3>
              <p className="text-faint-paper text-xs leading-relaxed">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* EndingHubPreview — PT 順 #5 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            エンディングカタログ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">エンディング</h2>
          <p className="text-faint-paper text-sm max-w-lg mb-10">
            確認済み {ENDINGS_CONFIRMED} つ。開発者が itch.io で公開予定としているエンディング{" "}
            {ENDINGS_PLANNED} つ（未実装）。
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {endingsList.map((ending, i) => (
              <Link key={i} href={ending.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-blood-red/30 text-blood-red bg-blood-red/10">
                      {ending.type}
                    </span>
                    <span className="ml-auto font-label text-[0.5rem] px-1.5 py-0.5 border border-status-confirmed/30 text-status-confirmed bg-status-confirmed/5">
                      ✓ 確認済み
                    </span>
                  </div>
                  <h3 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors duration-300">
                    {ending.name}
                  </h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{ending.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    詳しく見る{" "}
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </div>
              </Link>
            ))}

            <div className="border border-dark-border bg-void-black p-6">
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/10 inline-block mb-4">
                計画中 — ゲーム内未収録
              </div>
              <ul className="space-y-2">
                {plannedEndings.map((name) => (
                  <li key={name} className="text-faint-paper text-sm flex items-center gap-2">
                    <span className="text-amber-400">📋</span> {name}
                  </li>
                ))}
              </ul>
              <p className="text-dim-paper text-xs mt-4">出典： itch.io「What is planned?」</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/ja/endings/" className="btn-archive">
              エンディングの詳細を見る
            </Link>
          </div>
        </div>
      </section>

      {/* MainCharacters — PT 順 #6 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          キャラクタードッシエ
        </p>
        <h2 className="font-archive text-2xl md:text-3xl mb-3">キャラクターを知る</h2>
        <p className="text-faint-paper text-sm max-w-lg mb-10">
          The Freak Circus の5人の主要キャラクター。コロンビーナは故人のロアキャラクターでプレイ不可。
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cast.map((char) => (
            <Link key={char.name} href={char.href} className="group block">
              <div
                className="border border-dark-border bg-archive-black relative overflow-hidden transition-all duration-300 h-full"
                style={{ borderLeft: `3px solid ${char.accent}` }}
              >
                <div className="flex items-center justify-between mb-4 p-5 pb-0">
                  <span className="font-label text-[0.55rem] text-faint-paper">ドッシエ {char.caseFile}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5"
                    style={
                      char.status === "登場"
                        ? {
                            color: "var(--status-confirmed)",
                            border: "1px solid rgba(76,175,110,0.3)",
                            background: "rgba(76,175,110,0.08)",
                          }
                        : {
                            color: "var(--status-unverified)",
                            border: "1px solid rgba(138,128,120,0.3)",
                            background: "rgba(138,128,120,0.08)",
                          }
                    }
                  >
                    {char.status}
                  </span>
                </div>
                <div className="relative mb-4 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={char.image} alt={char.name} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-archive-black via-transparent to-transparent" />
                </div>
                <div className="p-5 pt-0">
                  <h3 className="font-archive text-xl mb-0.5" style={{ color: char.accent }}>
                    {char.name}
                  </h3>
                  <p className="font-label text-[0.6rem] text-faint-paper mb-3">{char.role}</p>
                  <p className="text-faint-paper text-xs leading-relaxed mb-4">{char.desc}</p>
                  <div className="font-label text-[0.6rem] flex items-center gap-2" style={{ color: char.accent }}>
                    ドッシエを見る
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CharacterRelationshipMap — PT 順 #7 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">キャラクターの関係</h2>
          <p className="text-faint-paper text-sm mb-8">ゲームの物語で検証済みの関係</p>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((rel, i) => (
              <Link key={i} href={rel.href} className="group block">
                <div className="border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-xs text-circus-red">{rel.from}</span>
                    <span className="text-faint-paper">↔️</span>
                    <span className="font-mono text-xs text-circus-red">{rel.to}</span>
                    <span className="ml-auto font-mono text-[10px] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {rel.label}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm mb-2 leading-relaxed">{rel.desc}</p>
                  <span className="font-mono text-[10px] text-status-confirmed">✓ {rel.source}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-faint-paper/50 text-xs mt-6">
            その他の関係（ドクター、ジェスター、チケットテイカー）は独立して検証されておらず、ここでは扱いません。
          </p>
        </div>
      </section>

      {/* AboutTheGame — PT 順 #8 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">ゲームについて</span>
          知っておくべきこと
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {aboutCards.map((card, i) => (
            <div key={i} className="border border-dark-border bg-archive-black p-6">
              <h3 className="font-archive text-lg mb-3">{card.title}</h3>
              <p className="text-faint-paper text-sm mb-3 leading-relaxed">{card.content}</p>
              {card.extra && <p className="text-faint-paper/60 text-xs leading-relaxed">{card.extra}</p>}
              {card.link && (
                <Link href={card.link.href} className="text-circus-red font-mono text-xs hover:underline mt-3 inline-block">
                  {card.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* QuickNav — taskCards（PT 順 #9） */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">何をお探しですか？</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TrendingTheories — PT 順 #10 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            理論バンク
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">コミュニティ理論</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {theories.map((t) => (
              <Link key={t.id} href={t.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-label text-[0.55rem] text-faint-paper">{t.id}</span>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {t.status}
                    </span>
                  </div>
                  <h3 className="font-archive text-base mb-3 group-hover:text-circus-red transition-colors">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    理論を見る <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/ja/theories/" className="btn-archive">
              すべての理論を見る
            </Link>
          </div>
        </div>
      </section>

      {/* TrustSection — 現在のステータス（PT 順 #11） */}
      <section className="border-b border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">現在のゲームステータス</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">バージョン</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ 公式ソース： itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">収録日数</p>
              <p className="font-archive text-2xl">Day 1 と Day 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ 確認済み（Day 2 は 2025年12月3日リリース）</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">プレイ時間</p>
              <p className="font-archive text-2xl">約{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ コミュニティ報告（Day 1 + Day 2 合計）</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">エンディング</p>
              <p className="font-archive text-2xl">
                確認済み {ENDINGS_CONFIRMED} つ · 計画中 {ENDINGS_PLANNED} つ
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ 「Missing」はゲーム内に存在、残り {ENDINGS_PLANNED} つは未実装
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">DAY 3</span>
              公式の日付なし。2026年8月28日の AMA: 開発者は「今年中」の更新を希望していると発言（期待であり確約ではない）。2026年9月18日の週次更新：
              1つのルートがほぼ完全に動作。公開ビルドもオープンベータも存在しない。
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ ゲームの公式言語は英語、ポルトガル語（BR）、中国語。スペイン語、ロシア語、インドネシア語のファン翻訳が存在します。日本語でのプレイは △
            未確認（日本語のファン翻訳は公式には確認されていません）。
          </p>
        </div>
      </section>

      {/* 証拠の凡例 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">証拠の評価方法</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          このガイドのすべての主張にはラベルが付いています。確認されていないことは、事実として提示しません。
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {JA_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQSection */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">よくある質問</p>
        <div className="space-y-4 max-w-3xl">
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
      </section>

      {/* ArchiveIndex — PT 順 #13 */}
      <section className="border-t border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            完全索引
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">アーカイブ索引</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {archiveIndex.map((section) => (
              <div key={section.title}>
                <h3 className="font-archive text-sm mb-4 pb-2 border-b border-dark-border">
                  {section.title.toUpperCase()}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-faint-paper text-sm hover:text-paper transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 最終確認： 2026年10月18日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja" className="text-circus-red hover:opacity-80">
              日本語版トップへ
            </Link>
            <Link href="/" className="text-circus-red hover:opacity-80">
              ENGLISH VERSION →
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              公式 ITCH.IO
            </a>
            <Link href="/ja/contribute/" className="text-faint-paper hover:text-paper">
              このページを修正する
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
