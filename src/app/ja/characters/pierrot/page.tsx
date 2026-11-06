import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  PIERROT_HEIGHT,
  PIERROT_EYES,
  PIERROT_ARCHETYPE,
  BIRTHDAY_STATUS_LABEL,
  PLAYTIME_LABEL,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--pierrot)";

export const metadata: Metadata = {
  title: "ザ・フリーク・サーカスのピエロ — キャラクターガイド＆ルート解説 | 日本語",
  description:
    "ピエロはザ・フリーク・サーカスの2人の主要キャラクターのうちの1人。Day 1–2 のルート、確認済みの事実、エンディングの状況、ハーレクインとのライバル関係の背後にある物語。",
  keywords: [
    "The Freak Circus ピエロ",
    "ピエロ",
    "ピエロ キャラクター",
    "ピエロ ルート 攻略",
    "ヤンデレ",
    "198cm",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/characters/pierrot" },
  openGraph: {
    title: "ザ・フリーク・サーカスのピエロ — キャラクターガイド＆ルート解説",
    description:
      "ピエロはザ・フリーク・サーカスの2人の主要キャラクターのうちの1人。Day 1–2 のルート、確認済みの事実、エンディングの状況、ハーレクインとのライバル関係の背後にある物語。",
    type: "website",
    url: "https://freak-circus.com/ja/characters/pierrot",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "ピエロ — キャラクタープロフィール＆ルートガイド | Freak Circus Hub",
    description:
      "ザ・フリーク・サーカスのピエロのプロフィール。身長198cm、金色の瞳、静かなヤンデレ。2本のメインルートのうちの1本。",
  },
};

const charNavItems = [
  { label: "プロフィール", href: "#profile" },
  { label: "ルート", href: "#route" },
  { label: "エンディング", href: "#endings" },
  { label: "性格", href: "#personality" },
  { label: "理論", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const heroStats = [
  { label: "身長", value: PIERROT_HEIGHT },
  { label: "瞳", value: PIERROT_EYES === "Golden" ? "ゴールデン" : PIERROT_EYES },
  { label: "エンディング", value: "確認済み0（計画中1）" },
  { label: "アーキタイプ", value: PIERROT_ARCHETYPE === "Silent Yandere" ? "静かなヤンデレ" : PIERROT_ARCHETYPE },
  { label: "誕生日", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "公式に公開されていません" : BIRTHDAY_STATUS_LABEL },
];

const personalityTraits = [
  {
    title: "静かな観察者",
    text: 'ピエロのデフォルトの状態は静かな観察だ。彼は参加するよりも見守り、断片的に話し、プレイヤーの選択に遅れた感情反応で応える。公式の描写は "quiet, watchful, and deeply possessive"（静かで、警戒深く、深く独占欲の強い）。',
  },
  {
    title: "独占欲の強い愛着",
    text: "プレイヤーが他のキャラクターと関わると、ピエロの台詞は変化する。プレイヤーの不在に言及し、その忠誠を問い、後のシーンでは他の関係についてプレイヤーを直接問い詰めることもある。",
  },
  {
    title: "ヤンデレ的傾向",
    text: "コミュニティの分析はクラシックなヤンデレのパターンを指摘する：強迫的な行動を隠す初期的な優しさ、支配的になる感情的依存。これは公式のレッテルではなく、コミュニティの解釈である。",
  },
  {
    title: "コルンビーナの伝説に駆動",
    text: "Day 2 のコルンビーナの伝説はピエロの行動の文脈を与える。MC がコルンビーナ（ハーレクインに殺された）に似ているため、ピエロはその執着を MC に移した。",
  },
];

const evidenceRows: { fact: string; status: string; statusClass: string; detail: string }[] = [
  {
    fact: "ピエロは2本のメインルートのうちの1つ（ハーレクインと並び）、Day 1 で登場",
    status: "✓ 確認済み",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "2つの独立した Day 1 攻略が、Day 1 のピエロ／ハーレクインのコンテンツを通過する。出典：guide-day1-missing。2026-09-18 確認。",
  },
  {
    fact: "Day 2 のコルンビーナの伝説がハーレクインとのライバル関係を説明する（コルンビーナはハーレクインに殺された）",
    status: "◐ 部分的",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "Day 2 テントのコンテンツは公式 devlog で確認済み（Day 2 アップデートは 2025-12-03 公開、出典：devlog-almost-there）。ただし伝説の物語自体は公式ソースからの直接引用ではなく、本ページとコミュニティの攻略で記録されている。2026-09-18 確認。",
  },
  {
    fact: `現在のビルドは確認済みのエンディングが ${ENDINGS_CONFIRMED} つ（"Missing"）に加え ${ENDINGS_PLANNED} つが計画中。ピエロ専用のエンディングは計画中だが未実装`,
    status: "✓ 確認済み",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail: `itch.io 公式ページ：${CURRENT_VERSION} は現行機能にバッドエンド 1 つ、計画中のエンディング 4 つを掲載。ピエロのエンディングは "What is planned?"（今後の予定）に記載。出典：itch-page。site-facts の ENDINGS_STATUS_SENTENCE と一致。2026-09-18 確認。`,
  },
  {
    fact: '唯一確認済みのエンディング "Missing"（Day 1）はハーレクインのルートに関連し、ピエロのルートではない',
    status: "◐ 部分的",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      '2つの独立した Day 1 攻略が、"Missing" エンディングが Day 1 の選択で発動すること、および Day 2 にエンディングがないことを確認。出典：guide-day1-missing。2026-09-18 確認。',
  },
  {
    fact: "ピエロの台詞は繰り返しプレイの間で変化することがある（リプレイ認識型の挙動）",
    status: "◐ コミュニティ",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "コミュニティの報告のみ — 独立検証も、開発者からの言及もない。",
  },
  {
    fact: "隠しカウンターやセーブファイルの仕組みがピエロの挙動を制御している",
    status: "🧠 理論",
    statusClass: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail: "再現可能な証拠も、公式の声明もない解釈的な憶測（例：具体的なメモリオフセット）。",
  },
];

const communityTips = [
  "重要な選択肢の前にセーブを — いくつかは特定のルートに固定してしまう可能性がある",
  "文脈を理解するために Day 2 のコルンビーナの伝説に注意",
  "Day 1 がピエロ対ハーレクインの力学を確立する — 注意して選べ",
  "複数回プレイで異なる台詞の変化が見えるかもしれない（未確認）",
];

const theories = [
  {
    title: "ピエロは前のプレイを覚えている",
    status: "△ 未確認",
    statusClass: "text-status-unverified border border-status-unverified/30 bg-status-unverified/8",
    desc: "プレイヤーによっては、ピエロの台詞が繰り返しプレイ後に変化すると報告されている。具体的なセーブファイルの仕組み（例：オフセット 0x4A20 にある隠しカウンター）に関する主張は、未確認のコミュニティ憶測である。完全な議論は /theories（EN）を参照。",
  },
  {
    title: "コルンビーナの死がすべてを動かす",
    status: "◐ 部分的",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "コルンビーナの伝説が Day 2 に登場することは確認済み。ハーレクインがコルンビーナ（ピエロの元パートナー）を殺したという話が、ピエロとハーレクインのライバル関係を説明する。物語を動かす中心的な出来事である。",
  },
];

const relatedFiles = [
  { label: "ハーレクインのキャラクターページ", href: "/ja/characters/harlequin" },
  { label: "コルンビーナ（故人）", href: "/ja/characters/columbina" },
  { label: "全エンディング", href: "/ja/endings" },
  { label: "理論", href: "/ja/theories" },
  { label: "ピエロルート攻略", href: "/ja/walkthroughs/pierrot-main-route" },
];

const decisionLinks = [
  { label: "ルート情報を見る", href: "/ja/walkthroughs/pierrot-main-route", note: "ピエロルートのステップバイステップ攻略" },
  { label: "エンディング状況を見る", href: "/ja/guides/endings", note: "ゲーム全体の確認済み／計画中エンディング" },
  { label: "関連攻略", href: "/ja/walkthroughs/day-2", note: "コルンビーナの伝説が登場する Day 2 テントルート" },
  { label: "キャラクターガイド", href: "/ja/characters", note: "日本語で読める5人の主要キャラクター" },
];

const faqData = [
  {
    question: "ザ・フリーク・サーカスのピエロは誰？",
    answer:
      `ピエロは身長 ${PIERROT_HEIGHT}、金色の瞳を持つ芸人で、静かなヤンデレと表現される。プレイヤーがサーカスのビラ配りをしていた彼を襲撃者から守った後、MC に執着する。`,
  },
  {
    question: "ピエロとハーレクインの間に何があった？",
    answer:
      "ピエロはハーレクインを5回刺した。ハーレクインはコルンビーナ（ピエロの元パートナー）を殺して食べた。MC がコルンビーナに似ているため、ピエロは MC に執着した。",
  },
  {
    question: "ピエロは前のプレイを覚えている？",
    answer:
      "一部のプレイヤーは、ピエロの台詞が繰り返しプレイ後に変化し、以前の選択を参照しているように見えると報告している。しかしこれは独立に検証されておらず、具体的なセーブファイルの仕組み（隠しカウンターなど）に関する主張は未確認のコミュニティ憶測である。",
  },
  {
    question: "ピエロに確認済みのエンディングはある？",
    answer:
      'ない。現在のビルドで唯一確認済みのエンディングは "Missing"（ハーレクインのルートに関連）。開発者は itch.io にピエロの計画中エンディングを記載しているが、未だに実装されていない。',
  },
  {
    question: "ピエロはヤンデレ？",
    answer:
      "コミュニティの分析では、ピエロはヤンデレ的な傾向 — 独占的で保護的、プレイヤーが他のキャラクターと関わると強まる感情的依存 — を示しているとされる。これはコミュニティの解釈であり、公式のレッテルではない。",
  },
];

export default function JaPierrotPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* アンカーナビ（静的） */}
      <nav className="max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-32">
        <div className="flex flex-wrap gap-2 border-b border-dark-border pb-4">
          {charNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[0.55rem] tracking-widest px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pierrot-hero.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              記録ファイル 01
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              PIERROT
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">道化師</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                状態：アクティブ
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                ルート：利用可能
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
            {heroStats.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ピエロとは誰か ═══ */}
      <section id="profile" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                対象者分析
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                ピエロとは誰か？
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  簡潔な答え
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">ピエロ</strong> は身長 {PIERROT_HEIGHT}、金色の瞳を持つ芸人で、
                  静かなヤンデレと表現される。プレイヤーに襲撃者から守られた後、MC に執着する。
                  元パートナーのコルンビーナはハーレクインに殺された（毒殺され、食べられた）。
                  開発者はピエロ専用のエンディングを計画しているが、未だに実装されていない。
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                ピエロはザ・フリーク・サーカスの2人の主要キャラクターのうちの1人で、Day 1 に登場する。
                静かで、警戒深く、深く独占欲が強いと描写される。Day 2 のコルンビーナの伝説が、
                ハーレクインとのライバル関係の背後にある物語を明かす。
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                コミュニティの一部では、ピエロの台詞がプレイの間で変化し、リプレイ認識型の挙動の可能性が
                あると報告されている。ただし、隠しカウンターなどの具体的な仕組みは
                未確認のコミュニティ憶測のままである。
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pierrot-hero.webp" alt="ピエロの肖像" className="w-full object-cover img-cinematic" />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">対象者の肖像</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ルート概要 ═══ */}
      <section id="route" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ルートデータ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            ピエロのルート
          </h2>
          <div className="space-y-4 max-w-3xl">
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ✓ 確認済み
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• ピエロは2本のメインルートのうちの1つ（ハーレクインと並ぶ）</li>
                <li>• Day 1 に登場。物語は Day 2 テントルートで深まる</li>
                <li>• Day 2 のコルンビーナの伝説がハーレクインとのライバル関係を説明する</li>
                <li>• コミュニティのプレイヤーは、2日合計で約 {PLAYTIME_LABEL} と報告している</li>
              </ul>
            </div>
            <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                ? 未確認
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• 現在のビルドでピエロに複数のエンディング経路があるかどうかは不明</li>
                <li>• 具体的な台詞のトリガーとシーン番号は独立に確認されていない</li>
                <li>• 「リプレイ認識型の台詞」が存在するかどうかはコミュニティ内で議論中</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ エンディング ═══ */}
      <section id="endings" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            エンディング状況
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            ピエロのエンディング
          </h2>

          <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-3">
              計画中 — ゲーム内未実装
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">ピエロのエンディング</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              開発者は itch.io 公式ページの &quot;What is planned?&quot;（今後の予定）に、ピエロの
              計画中のエンディングを記載している。このエンディングは現在のビルド
              （{CURRENT_VERSION}）では<strong>未だに実装されていない</strong>。
              開発者はまた次のようにも述べている：&quot;the script is still a work in progress,
              so no endings are fully planned yet&quot;（脚本はまだ制作中のため、
              どのエンディングも完全には決定していない）。
            </p>
            <p className="text-dim-paper text-xs mt-3">出典：itch.io（{ITCH_IO_URL}）</p>
          </div>

          <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
            <div className="font-label text-[0.55rem] mb-2 text-status-unverified">注記</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              現在のビルドで存在が確認済みのエンディングは &quot;Missing&quot;（バッドエンド）のみで、
              ピエロではなく<strong>ハーレクイン</strong>のルートに関連する。ピエロのルートに
              現在のビルドでエンディングがあるかどうかは未確認。
            </p>
          </div>
        </div>
      </section>

      {/* ═══ 性格 ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            行動分析
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            性格分析
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((trait, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{trait.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{trait.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ エビデンスマトリクス ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            エビデンスマトリクス
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            実際に分かっていることは？
          </h2>
          <div className="archive-card">
            <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
              事実／ステータス — 行をクリックすると根拠を表示
            </div>
            <div className="divide-y divide-dark-border/50">
              {evidenceRows.map((row) => (
                <details key={row.fact} className="group">
                  <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none group">
                    <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                      {row.fact}
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${row.statusClass}`}>
                        {row.status}
                      </span>
                      <span className="text-faint-paper text-xs group-open:hidden">+</span>
                      <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <div className="pb-4 pl-1">
                    <p
                      className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                      style={{ borderColor: `${accent}55` }}
                    >
                      {row.detail}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ コミュニティのヒント ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            コミュニティのヒント
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            ピエロのルートでプレイするには
          </h2>
          <div className="grid md:grid-cols-2 gap-3 max-w-3xl">
            {communityTips.map((step, i) => (
              <div key={i} className="archive-card flex items-start gap-3 py-3 px-4">
                <span className="font-label text-[0.5rem] shrink-0 mt-0.5" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-faint-paper text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 理論 ═══ */}
      <section id="theories" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            コミュニティの理論
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            関連理論
          </h2>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between mb-3 gap-4">
                  <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">
              すべての理論を見る（EN）→
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 関連ファイル ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            関連ファイル
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedFiles.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ デシジョンリンク ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ここから何ができる？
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
      <section id="faq" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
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

      {/* ═══ フッターバー ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 検証日：2026年10月16日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← 日本語トップへ戻る /JA/
            </Link>
            <Link href="/characters/pierrot" className="text-faint-paper hover:text-paper">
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
