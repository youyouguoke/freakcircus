import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  HARLEQUIN_HEIGHT,
  HARLEQUIN_EYES,
  HARLEQUIN_GENDER,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  BIRTHDAY_STATUS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--harlequin)";

export const metadata: Metadata = {
  title: "The Freak Circus の Harlequin — エンディング «Missing» とキャラクターガイド | 日本語",
  description:
    "Harlequin は The Freak Circus の主要キャラクターの一人で、確認済みエンディング «Missing» に関連するルートを持つキャラクターです。検証済みの事実、Day 1–2 での登場、ルート情報を確認できます。",
  keywords: [
    "The Freak Circus Harlequin",
    "Harlequin",
    "Harlequin ルートガイド",
    "Harlequin キャラクター",
    "Freak Circus キャラクター",
    "Missing エンディング",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/characters/harlequin" },
};

const profile = {
  role: "THE ARTIST",
  status: "アクティブ",
  route: "利用可能",
  firstEncounter: "Day 1",
  endings: "1 確認済み (Missing) + 1 計画中",
};

const stats = [
  { label: "身長", value: HARLEQUIN_HEIGHT },
  { label: "目", value: HARLEQUIN_EYES === "Poisonous Green" ? "毒々しい緑" : HARLEQUIN_EYES },
  { label: "エンディング", value: profile.endings },
  { label: "性別", value: HARLEQUIN_GENDER === "Male" ? "男性" : HARLEQUIN_GENDER },
  { label: "アーキタイプ", value: HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "妖艶なライバル" : HARLEQUIN_ARCHETYPE },
  { label: "誕生日", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "公式に公開されていません" : BIRTHDAY_STATUS_LABEL },
];

const endings = [
  {
    name: "Missing (バッドエンド)",
    type: "確認済み",
    desc: "名前が確認されている唯一のエンディング。Harlequin のルートに関連付けられています。多くのプレイヤーは初回プレイでこのエンディングに到達します。",
  },
  {
    name: "Harlequin エンディング (計画中)",
    type: "計画中",
    desc: "開発者が itch.io の «What is planned?» に掲載しているエンディング。現在のビルドではまだ実装されていません。",
  },
];

const verifiedFacts = [
  {
    title: "Harlequin は主要キャラクターの一人",
    desc: "Day 1 で Pierrot と共に登場。ゲームの主要キャラクタールートのうちの一つです。",
  },
  {
    title: "エンディング «Missing» は Harlequin に関連付けられている",
    desc: "公式ソースや Wiki で名前が確認されている唯一のエンディング。コミュニティの報告や YouTube のプレイ動画がこれを裏付けています。",
  },
  {
    title: "Harlequin は Columbina を殺害した",
    desc: "Harlequin は Columbina (Pierrot の元パートナー) を毒殺して食べました。この出来事が Pierrot と Harlequin のライバル関係の中心となるイベントです。",
  },
  {
    title: "Day 2 にテントのシーンが存在する",
    desc: "Harlequin は Day 2 にテントでのシーンを持っています。具体的な発動条件や分岐ダイアログは検証されていません。",
  },
];

const unverifiedReports = [
  {
    title: "繰り返しプレイでの «You again» ダイアログ",
    desc: "一部のプレイヤーは、繰り返しプレイで Harlequin が «You again» と言うと報告しています。それが実際のゲーム内セリフなのか、コミュニティの創作なのかは検証されていません。",
  },
  {
    title: "攻撃的かつコミカルな選択肢システム",
    desc: "コミュニティのメンバーは、茶目っ気のあるトーンと攻撃的なトーンの間を揺れるダイアログ選択肢を説明しています。それらが異なる結果に繋がるかどうかは検証されていません。",
  },
  {
    title: "複数のエンディングルート",
    desc: "Harlequin のルートが現在のビルドで複数のエンディングを持つかどうか (確認済みの «Missing» を除く) は不明です。",
  },
];

const evidenceRows = [
  {
    fact: "主要キャラクターの一人で、プロトタイプ v0.2 の Day 1 から登場",
    status: "✓ 確認済み",
    detail:
      "itch.io の公式ページはプロトタイプ v0.2 に Day 1 のコンテンツが含まれると記載しており、Harlequin は Day 1 から Pierrot と共に登場します。ソース: itch-page。2026-09-18 レビュー済み。",
  },
  {
    fact: "Day 2 にテントでのシーンを持つ",
    status: "✓ 確認済み",
    detail:
      "Day 2 は 2025-12-03 に公式リリースされ、このページは Day 2 の Harlequin のテントコンテンツを文書化しています。2026-09-18 レビュー済み。",
  },
  {
    fact: "Columbina を殺害 (毒殺して食べた)。Pierrot とのライバル関係の原点",
    status: "◐ 根拠あり",
    detail:
      "Day 2 (2025-12-03 リリース) の Columbina の伝説を通じてゲーム内で提示されています。ゲーム自体以外に開発者からの声明はありません。2026-09-18 レビュー済み。",
  },
  {
    fact: "Harlequin の計画中エンディングが itch.io に掲載されている",
    status: "✓ 確認済み",
    detail:
      "itch.io の «What is planned?» セクションに Harlequin のエンディングが記載されています。現在のビルドではまだ実装されていません。ソース: itch-page。2026-09-18 レビュー済み。",
  },
  {
    fact: "男性、187cm、Poisonous Green の目",
    status: "◐ 根拠あり",
    detail:
      "このページで引用されている身体的特徴 (性別は VNDB の記録によるもので、開発者の公式ソースではありません)。コミュニティの報告であり、公式素材に対して独立して検証されていません。",
  },
  {
    fact: "エンディング «Missing» は Harlequin のルートに関連している",
    status: "△ コミュニティ",
    detail:
      "このサイトのガイドページは、その関連付けをコミュニティの観察として記述しています。公式ソースによる確認はありません。ソース: このサイト内のガイド/コミュニティ報告。",
  },
  {
    fact: "繰り返しへの認識 — «You again» のセリフと繰り返しプレイでの変動ダイアログ",
    status: "△ 未検証",
    detail:
      "プレイヤーの報告のみ。そのセリフが実際のゲームコンテンツかコミュニティの創作かは検証されていません。コミュニティの報告。",
  },
];

const personalityTraits = [
  {
    title: "カオスなエネルギー",
    text: "Harlequin のダイアログは、茶目っ気のある喜劇と本物の脅威の間を予測不能に揺れ動きます。プレイヤーは常に、今どちらの顔と話しているのか確信が持てません。",
  },
  {
    title: "魅惑的なライバル",
    text: "«すべての相互作用を危険な試験に変えるカリスマ的なライバル» と描写されています。プレイヤーの注目を Pierrot と競い合います。",
  },
  {
    title: "Columbina の伝説に突き動かされる",
    text: "Day 2 の Columbina の伝説が、Harlequin が Columbina を殺害したこと (毒殺して食べた) を明らかにします。この出来事が Pierrot と Harlequin のライバル関係の原点です。",
  },
  {
    title: "男性キャラクター",
    text: "Harlequin は男性です (VNDB により確認)。«魅惑的なライバル» という描写から、コミュニティの一部のメンバーは当初逆だと想定していました。",
  },
];

const theories = [
  {
    title: "Harlequin は過去のプレイを覚えている",
    status: "未検証",
    desc: "一部のプレイヤーは、繰り返しプレイでダイアログが変化すると報告しています。Harlequin が Pierrot と同様の «繰り返しへの認識» を持つかどうかは検証されていません。",
  },
  {
    title: "Columbina の死がすべてを動かしている",
    status: "部分的に確認済み",
    desc: "Columbina の伝説が Day 2 に登場することが確認されています。Harlequin は Columbina を殺害しており、それが Pierrot との中心的なライバル関係を説明します。これはゲームの物語構造について最も裏付けのある説です。",
  },
];

const faqData = [
  {
    question: "The Freak Circus の Harlequin は誰?",
    answer:
      "Harlequin は The Freak Circus の主要キャラクターの一人で、Day 1 に Pierrot の魅惑的なライバルとして登場します。操作的で執着的なキャラクターとして描写され、プレイヤーキャラクターとの間に欲望のトライアングルを作り出します。",
  },
  {
    question: "Harlequin に関連付けられているエンディングは?",
    answer:
      "確認済みのバッドエンド «Missing» が Harlequin のルートに関連付けられています。これは公式ソースで名前が確認されている唯一のエンディングです。開発者は Harlequin 向けの計画中エンディングも発表していますが、名前や条件などの詳細は未公開です。",
  },
  {
    question: "Harlequin と恋愛関係になれる?",
    answer:
      "Harlequin は The Freak Circus の主要キャラクタールートの一つです。ゲームにはプレイヤーの選択に基づく分岐ルートがあり、Harlequin のルートは Pierrot のルートと並ぶ主要な物語の経路の一つです。",
  },
  {
    question: "ミラーシーンとは?",
    answer:
      "ミラーシーンは Day 2 の物語の重要な瞬間で、複数の YouTube プレイ動画により確認されています。Pierrot と Harlequin のライバル関係に関わる物語の転換点と思われます。",
  },
  {
    question: "Harlequin と Pierrot の関係は?",
    answer:
      "Harlequin と Pierrot はライバル関係です。Day 2 の Columbina の伝説が、二人の敵意の背後にある物語を明らかにします。このライバル関係はゲームのプロットの中心的な要素です。",
  },
];

const relatedLinks = [
  { l: "Pierrot キャラクター", h: "/ja/characters/pierrot" },
  { l: "Columbina (故人)", h: "/ja/characters/columbina" },
  { l: "全エンディング", h: "/ja/endings" },
  { l: "考察", h: "/ja/theories" },
  { l: "Harlequin ルートガイド", h: "/ja/walkthroughs/harlequin-true-route" },
];

const decisionLinks = [
  { label: "ルート情報を見る", href: "/ja/walkthroughs/harlequin-true-route", note: "Harlequin ルートのコミュニティ製ウォークスルーと «Missing» エンディングの文脈" },
  { label: "エンディングの状況を見る", href: "/ja/guides/endings", note: "ゲーム全体の確認済みと計画中のエンディング" },
  { label: "関連ウォークスルー", href: "/ja/walkthroughs/day-1", note: "バッドエンド «Missing» へ繋がる Day 1 の選択肢" },
  { label: "証拠を送信", href: "/ja/contribute", note: "このキャラクターに関する主張の検証にご協力ください" },
];

export default function JaHarlequinPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/harlequin-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} /> 記録 02
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              HARLEQUIN
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                STATUS: {profile.status}
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ルート: {profile.route}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
              {stats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                  <div className="text-paper text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                対象分析
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Harlequin とは誰か?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  簡単な答え
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Harlequin</strong> は {HARLEQUIN_HEIGHT}、
                  Poisonous Green の目を持つ。Pierrot の魅惑的なライバルで、確認済みのバッドエンド
                  «Missing» に関連するキャラクター。Harlequin は Columbina を殺害 (毒殺して食べ)
                  しており、これが Pierrot と Harlequin のライバル関係の中心となるイベントです。
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Harlequin は The Freak Circus の主要キャラクターの一人で、Day 1 に登場。{HARLEQUIN_DESCRIPTION}
                Day 2 の Columbina の伝説が、Pierrot との対立の背後にある物語を明らかにします。
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                確認済みエンディング «Missing» は Harlequin のルートに関連付けられています。開発者は
                itch.io に Harlequin の計画中エンディングも掲載していますが、まだ実装されていません。
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/harlequin-hero-new.webp"
                  alt="Harlequin の肖像"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">対象の肖像</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ VERIFIED FACTS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              検証済みの事実
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              わかっていること
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {verifiedFacts.map((fact, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="font-label text-[0.55rem] mb-2 text-status-confirmed">
                    ✓ 確認済み
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{fact.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{fact.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ UNVERIFIED ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              未検証の報告
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              コミュニティの報告
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500 mb-6">
              <p className="text-on-surface/60 text-sm">
                以下の詳細はコミュニティのメンバーによる報告であり、独立して検証されて「いない」ことに注意してください。
              </p>
            </div>
            <div className="space-y-4">
              {unverifiedReports.map((r, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{ borderLeft: "3px solid var(--status-unverified)" }}
                >
                  <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                    △ 未検証
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              証拠マトリックス
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              実際に何がわかっているのか?
            </h2>
            <div className="space-y-4">
              {evidenceRows.map((row, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div
                    className={`font-label text-[0.55rem] mb-2 ${
                      row.status.startsWith("✓")
                        ? "text-status-confirmed"
                        : row.status.startsWith("◐")
                          ? "text-status-likely"
                          : "text-status-unverified"
                    }`}
                  >
                    {row.status}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{row.fact}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ENDINGS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              エンディング一覧
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Harlequin ルートのエンディング
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {endings.map((e, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{
                    borderLeft: `3px solid ${
                      e.type === "確認済み" ? "var(--status-confirmed)" : "var(--status-likely)"
                    }`,
                  }}
                >
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{
                      color:
                        e.type === "確認済み" ? "var(--status-confirmed)" : "var(--status-likely)",
                      border: `1px solid ${
                        e.type === "確認済み"
                          ? "rgba(76,175,110,0.3)"
                          : "rgba(196,154,60,0.3)"
                      }`,
                      background:
                        e.type === "確認済み"
                          ? "rgba(76,175,110,0.08)"
                          : "rgba(196,154,60,0.08)",
                    }}
                  >
                    {e.type}
                  </span>
                  <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-dim-paper text-xs mt-6">
              ソース: itch.io (garula.itch.io/the-freak-circus) — «Current Features» と «What is
              planned?»
            </p>
          </div>
        </section>

        {/* ═══ PERSONALITY ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              行動分析
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              性格分析
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ THEORIES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              コミュニティの考察
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              関連する考察
            </h2>
            <div className="space-y-4">
              {theories.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.status === "部分的に確認済み"
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/theories"
                className="font-label text-[0.55rem] text-primary hover:underline"
              >
                すべての考察を見る (EN) →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ RELATED ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              関連ファイル
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
                <Link
                  key={lnk.h}
                  href={lnk.h}
                  className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
                >
                  {lnk.l}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 次の行動 ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              ここから何ができる?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              調査を続ける
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {decisionLinks.map((l) => (
                <Link key={l.href + l.label} href={l.href} className="group block">
                  <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                        {l.label}
                      </span>
                      <span className="text-circus-red text-sm">→</span>
                    </div>
                    {l.note && (
                      <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              よくある質問
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              質問と回答
            </h2>
            <div className="space-y-3">
              {faqData.map((f, i) => (
                <details key={i} className="group archive-card">
                  <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                    <span className="pr-4">{f.question}</span>
                    <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                      [+]
                    </span>
                    <span
                      className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                      style={{ color: accent }}
                    >
                      [−]
                    </span>
                  </summary>
                  <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                    {f.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </article>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年9月28日 レビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← /JA/ に戻る
            </Link>
            <Link href="/characters/harlequin" className="text-faint-paper hover:text-paper">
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
