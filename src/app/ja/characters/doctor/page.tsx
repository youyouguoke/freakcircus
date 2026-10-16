import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--doctor)";

const jaEndingsSentence = `現在のバージョンでは ${ENDINGS_CONFIRMED} つのエンディングが確認済み（「Missing」）。開発者は itch.io で ${ENDINGS_PLANNED} つのエンディングを計画中としていますが、いずれもまだ実装されていません。`;

export const metadata: Metadata = {
  title: "The Doctor - The Freak Circus — キャラクターガイド & ルートステータス",
  description:
    "The Doctor は The Freak Circus に登場するサーカスの医師で、Day 2 のコンテンツに登場します。既知の登場シーン、キャラクター情報、ルートとエンディングの現在のステータスを確認できます。",
  keywords: [
    "The Freak Circus Doctor",
    "The Doctor キャラクター",
    "Freak Circus キャラクター",
    "Day 2 キャラクター",
    "The Doctor ガイド",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/characters/doctor" },
};

const statGrid = [
  { label: "役割", value: "サーカスの医師" },
  { label: "ステータス", value: "アクティブ" },
  { label: "エンディング", value: "確認済みなし" },
  { label: "知覚", value: "★★★★★" },
];

const classificationRows = [
  { l: "呼称", v: "The Doctor" },
  { l: "分類", v: "サーカスの存在" },
  { l: "役割", v: "サーカスの医師" },
  { l: "確認済みエンディング", v: "なし" },
  { l: "既知の登場", v: "Day 1 のバッドエンド「Missing」; Day 2 のテントルート" },
];

const evidenceRows = [
  {
    fact: "サーカスの医師; Day 2 のテントコンテンツで実際に登場",
    status: "確認済み",
    detail:
      "公式 Devlog「Almost there!」（2025年11月）: Day 2 アップデートは「…the Doctor を紹介する」。出典: devlog-almost-there。2026-09-18 確認。",
  },
  {
    fact: "Day 1 のバッドエンド「Missing」のシーンに登場",
    status: "裏付けあり",
    detail:
      "開発者は「バッドエンド Missing で彼を覚えている」プレイヤーに言及。Missing エンディングは Day 2 より前であることは、Day 1 の独立した 2 つのガイドが確認。2026-09-18 確認。",
  },
  {
    fact: "The Doctor 専用ルートに紐づく確認済みエンディングは存在しない",
    status: "確認済み",
    detail:
      "itch.io の「Current Features」にはバッドエンドが正確に 1 つだけ記載。The Doctor ルートのエンディングは v0.2 ではいずれも未実装。2026-09-18 確認。",
  },
  {
    fact: "異常な会話パターン / 予知の可能性",
    status: "コミュニティ",
    detail:
      "Day 2 プレイスルーでのプレイヤーからの報告。独立した検証はなく、開発者からの言及もない。",
  },
  {
    fact: "プレイヤーやゲーム構造へのメタ認識",
    status: "推測",
    detail: "解釈上の憶測。公式な発表はどちらの方向にも存在しない。",
  },
  {
    fact: "The Doctor に関連する隠しファイルやアイテム",
    status: "未確認",
    detail:
      "コミュニティメンバーによる憶測。特定の場所やコンテンツについて再現可能な証拠は存在しない。",
  },
];

const hiddenTriggers = [
  {
    title: "コミュニティが観察した挙動",
    desc: "プレイヤーは Day 2 コンテンツ内で The Doctor の異常な会話パターンを報告している。これらの観察が意図的なデザインを反映しているのか、プレイヤーの解釈に過ぎないのかは未検証。",
  },
  {
    title: "報告されている隠しコンテンツ",
    desc: "コミュニティメンバーは The Doctor に関連する隠しファイルやアイテムについて憶測している。特定の場所やコンテンツの独立検証は存在しない。",
  },
];

const personalityTraits = [
  {
    title: "臨床的な態度",
    text: "The Doctor は対話の中で冷淡で臨床的な振る舞いを見せる。それがより深い意識を隠しているのか、単なるキャラクターの原型なのかは未検証。",
  },
  {
    title: "傍観者の役割",
    text: "コミュニティメンバーは The Doctor が他のキャラクターや出来事を観察しているように見えると指摘している。それがメタ認識なのか、単なる標準的な叙事上の役割なのかは未検証。",
  },
  {
    title: "Ticket Taker との繋がり",
    text: "2 人のキャラクターは Day 2 のテントコンテンツに登場する。より深い叙事上の繋がりがあるかどうかは、コミュニティの未検証の憶測である。",
  },
];

const relatedLinks = [
  { l: "すべてのキャラクター", h: "/ja/characters" },
  { l: "Ticket Taker", h: "/ja/characters/ticket-taker" },
  { l: "すべての理論", h: "/ja/theories" },
  { l: "すべてのエンディング", h: "/ja/endings" },
];

const decisionLinks = [
  {
    label: "ルート情報を見る (EN)",
    href: "/walkthroughs/day-2",
    note: "The Doctor が登場する Day 2 のテントルート",
  },
  {
    label: "エンディングのステータスを見る (EN)",
    href: "/guides/endings",
    note: "ゲーム全体で確認済みと計画中のエンディング",
  },
  {
    label: "Day 1 ガイド (EN)",
    href: "/walkthroughs/day-1",
    note: "バッドエンド「Missing」の文脈",
  },
  {
    label: "証拠を送信する (EN)",
    href: "/contribute",
    note: "このキャラクターに関する主張の検証に協力する",
  },
];

const faqData = [
  {
    question: "The Freak Circus の The Doctor とは？",
    answer:
      "The Doctor は Day 2 で登場するサーカスの医師です。テント内のホラーシーンで Ticket Taker と共に登場します。振る舞いは臨床的で冷淡です。",
  },
  {
    question: "The Doctor にはルートがある？",
    answer:
      "The Doctor は Day 2 のテントルートに登場します。専用のプレイ可能なルートと固有のエンディングがあるかどうかは未検証。コミュニティメンバーは隠しメカニズムについて憶測しているが、独立した検証は存在しない。",
  },
  {
    question: "The Doctor は Ticket Taker と関係がある？",
    answer:
      "2 人は Day 2 のテントルートに登場します。2 人の間にさらに深い繋がりがあるかどうかは、コミュニティの未検証の憶測である。",
  },
  {
    question: "The Doctor にはエンディングがある？",
    answer: `${jaEndingsSentence} いずれかが The Doctor に紐づいているかどうかは未検証。`,
  },
  {
    question: "The Doctor の物語における役割は？",
    answer:
      "The Doctor は Day 2 アップデートで追加された 3 人のキャラクターのうちの 1 人です。Jester と Ticket Taker と共にテントコンテンツに登場します。",
  },
];

export default function JaDoctorPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article>
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/doctor-hero-new.webp"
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
                FILE 03
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                THE DOCTOR
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                医師
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  ステータス: アクティブ
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  初登場: Day 1（「Missing」エンドシーン）; Day 2（テントルート）
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {statGrid.map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                対象の分析
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                The Doctor とは？
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  クイックアンサー
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">The Doctor</strong> は Day 2
                  のテントコンテンツに登場するサーカスの医師です。臨床的で冷淡な振る舞いを見せます。それがより深い叙事上の意味を持つのか、メタ認識を持つのかは、コミュニティの未検証の憶測である。
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                コミュニティの報告では、The Doctor
                は出来事が起こる前にそれを言及している可能性があるとされている。それが意図的なデザインなのか、プレイヤーの解釈なのかは未検証のままである。
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/doctor-hero-new.webp"
                  alt="The Doctor のポートレート"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    対象のポートレート
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              対象のプロファイル
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              キャラクタープロファイル
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  コミュニティ評価
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      脅威レベル
                    </div>
                    <p className="text-faint-paper text-sm">
                      The Doctor
                      の脅威レベルは不明瞭です。臨床的な態度は一部のプレイヤーを不安にさせますが、それが危険を示しているかどうかは未検証。
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">知覚</div>
                    <p className="text-faint-paper text-sm">
                      一部のプレイヤーは The Doctor
                      のセリフをメタ認識として解釈するが、これは未検証の憶測のままである。
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  分類データ
                </div>
                <div className="space-y-4">
                  {classificationRows.map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              証拠マトリクス
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              実際に分かっていることは？
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                事実 / ステータス — 行をクリックすると根拠が表示されます
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r, i) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${evidenceStatusStyle(r.status)}`}
                        >
                          {r.status}
                        </span>
                        <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                          [+]
                        </span>
                        <span
                          className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                          style={{ color: accent }}
                        >
                          [−]
                        </span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              隠しメカニズム
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              隠しセリフトリガー
            </h2>
            <div className="space-y-4">
              {hiddenTriggers.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{ color: accent, border: `1px solid ${accent}33`, background: `${accent}0D` }}
                  >
                    証拠 {String(i + 1).padStart(3, "0")}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              エンディングカタログ
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              The Doctor ルートのエンディング
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  確認済みエンディングなし
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                The Doctor
                には専用ルートに紐づく確認済みエンディングは存在しません。特定のエンディングが
                The Doctor に紐づいているかどうかは未検証。
              </p>
              <p className="text-muted-paper text-xs mt-3">{jaEndingsSentence}</p>
            </div>
          </div>
        </section>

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

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              理論の関連性
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              ファン理論
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                コミュニティメンバーは叙事における The Doctor
                の役割について憶測しており、メタ認識やサーカスの性質との繋がりに関する理論を含む。これらの理論のいずれかが正しいかどうかは未検証。
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                コミュニティの全理論リストは、
                <Link
                  href="/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  理論センター (EN)
                </Link>
                を参照。
              </p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              関連アーカイブ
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

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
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

        <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {JA_FOOTER_NOTE} 2026年9月28日にレビュー。
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ja/characters" className="text-circus-red hover:opacity-80">
                ← /JA/CHARACTERS に戻る
              </Link>
              <Link href="/characters/doctor" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </section>
      </article>
      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}

function evidenceStatusStyle(status: string): string {
  switch (status) {
    case "確認済み":
      return "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8";
    case "裏付けあり":
      return "text-status-likely border-status-likely/30 bg-status-likely/8";
    case "コミュニティ":
    case "未確認":
      return "text-status-unverified border-status-unverified/30 bg-status-unverified/8";
    case "推測":
      return "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8";
    default:
      return "text-faint-paper border-dark-border bg-dark-border/20";
  }
}
