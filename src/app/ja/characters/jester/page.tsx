import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ENDINGS_CONFIRMED, ENDINGS_TOTAL } from "@/lib/site-facts";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--jester)";

export const metadata: Metadata = {
  title: "The Freak CircusのJester — キャラクターガイド＆ルート状況 | 日本語",
  description:
    "JesterはThe Freak CircusのDay 2キャラクターで、プレイ可能なルートも確定したエンディングもありません。確認済みの登場、検証済みの状況、コミュニティの報告をご覧ください。",
  keywords: [
    "The Freak Circus Jester",
    "Jester キャラクター",
    "Jester ガイド",
    "Freak Circus キャラクター",
  ],
  openGraph: {
    title: "The Freak CircusのJester — キャラクターガイド＆ルート状況",
    description:
      "JesterはThe Freak CircusのDay 2キャラクターで、プレイ可能なルートも確定したエンディングもありません。確認済みの登場、検証済みの状況、コミュニティの報告をご覧ください。",
    type: "article",
    url: "https://freak-circus.com/ja/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/ja/characters/jester" },
};

/* ─── 信頼度ラベル（ラベルは日本語、クラスはENと同一） ─── */
const CONFIDENCE: Record<string, { label: string; cls: string }> = {
  verified: { label: "確認済み", cls: "text-status-verified border-status-verified/30 bg-status-verified/8" },
  "multi-source": { label: "複数ソース", cls: "text-gold-accent border-gold-accent/30 bg-gold-accent/8" },
  unverified: { label: "未確認", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
  "single-source": { label: "単一ソース", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
};

function ConfidenceBadge({ level }: { level: string }) {
  const info = CONFIDENCE[level] || CONFIDENCE.unverified;
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border ${info.cls}`}>
      {info.label}
    </span>
  );
}

/* ─── 証拠マトリクスのタグ（クラスはENと同一） ─── */
const EVIDENCE_STYLES: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNVERIFIED: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  THEORY: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const EVIDENCE_LABELS: Record<string, string> = {
  VERIFIED: "確認済み",
  SUPPORTED: "裏付けあり",
  COMMUNITY: "コミュニティ",
  UNVERIFIED: "未確認",
  THEORY: "理論",
  UNKNOWN: "不明",
};

/* ─── Day 2の目撃情報 ─── */
const day2Sightings = [
  {
    scene: "コミュニティ報告の目撃情報",
    detail:
      "プレイヤーはDay 2の複数のシーン——Mirror Hallの鏡像や周縁的な登場を含めて——Jesterに遭遇したと報告しています。具体的なシーンの詳細やメカニクスは、現行のゲームビルドではまだ検証されていません。",
    confidence: "unverified",
  },
  {
    scene: "物語上の存在感",
    detail:
      "Jesterは他のキャラクターの物語の周縁に存在し、直接行動する代わりにコメントを残しているように見えます。これが独立したルートを構成するのか、あるいはより大きな物語構造の一部なのかは確認されていません。",
    confidence: "unverified",
  },
];

/* ─── キャラクター間のつながり ─── */
const connections = [
  {
    name: "Ticket Taker",
    href: "/characters/ticket-taker",
    relation: "憶測されるつながり",
    detail:
      "コミュニティメンバーは、JesterとTicket Takerの双方が他のキャラクターのルートの周縁に現れるため、两者の間に可能性のあるつながりについて推測しています。同一の存在なのか、関連しているのか、完全に別なのかは検証されていません。",
    confidence: "unverified",
  },
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "未確認の相互作用",
    detail:
      "コミュニティの報告の一部では、JesterとThe DoctorがDay 2のコンテンツで相互作用する可能性があるとされています。つながりの性質や意味は検証されていません。",
    confidence: "unverified",
  },
  {
    name: "Columbina",
    href: "/characters/columbina",
    relation: "バックストーリーへの言及",
    detail:
      "JesterはColumbinaのバックストーリーに言及しているか、関連している可能性があります。それが意味のある物語上のつながりなのか、偶然なのかは検証されていません。",
    confidence: "unverified",
  },
  {
    name: "Harlequin",
    href: "/characters/harlequin",
    relation: "未確認の関係性",
    detail:
      "コミュニティメンバーはJesterとHarlequinの関係について推測しています。恐怖、敬意、対立関係、それとも特別な関係性がまったくないのかは検証されていません。",
    confidence: "unverified",
  },
];

/* ─── 証拠マトリクス ─── */
const evidenceRows = [
  {
    fact: "JesterはDay 2アップデートで新たなインタラクティブキャラクターとして導入された",
    status: "VERIFIED",
    detail:
      "公式devlog「Almost there!」（2025年11月）：Day 2アップデートはTicket Taker、Jester、The Doctorを正式に導入し、Jesterは新たなインタラクティブキャラクターとしてリストされています。Day 2は2025-12-03リリース。2026-09-18確認。",
  },
  {
    fact: "JesterはDay 1のバッドエンド「Missing」シーンに登場する",
    status: "SUPPORTED",
    detail:
      "devlogは、プレイヤーがDay 1の「バッドエンドMissing」の3人を覚えているかもしれないと述べています。Missingエンドは、独立した2つのDay 1ガイドによるとDay 2より前です。2026-09-18確認。",
  },
  {
    fact: "Jesterには専用ルートに結び付いた確定エンディングがない",
    status: "VERIFIED",
    detail:
      "itch.ioの「Current Features」セクションは、v0.2で正確に1つのバッドエンド（Day 1の「Missing」エンド）をリストし、計4つのエンディングが計画されています。Jesterのルートエンドはいずれも実装されていません。2026-09-18確認。",
  },
  {
    fact: "コミュニティ報告のDay 2目撃情報（Mirror Hallの鏡像、周縁的な登場）",
    status: "COMMUNITY",
    detail:
      "複数の独立したプレイヤー報告がありますが、現行のゲームビルドでは検証されていません。コミュニティ報告。",
  },
  {
    fact: "「JESTER_ROUTE」とラベル付けされたプレースホルダーの会話ファイルがゲームデータ内に存在するが、中身は空",
    status: "COMMUNITY",
    detail:
      "この件に関する表明どおり、コミュニティのデータマイニングに基づきます。開発者はルートを「計画中」とだけ記載しており、目標日はありません。コミュニティ報告。",
  },
  {
    fact: "Jesterはサーカスの中心的な演出者／繰り返されるループへの認識を持っている可能性がある",
    status: "THEORY",
    detail:
      "謎めいた台詞の解釈上の推測であり、公式の表明はどちらの方向にも存在しません。",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "The Freak CircusのJesterとは？",
    answer:
      "Jesterは物語の周縁で活動します——観察し、コメントし、考察の芽を育てる意味深な台詞を残します。他のキャラクターとは異なり、Jesterに確定したルートはなく、他のキャラクターの物語の周縁に現れます。コミュニティの一部ではJesterがサーカスの中心的な演出者かもしれないという理論がありますが、未確認のままです。",
  },
  {
    question: "Jesterにルートはある？",
    answer:
      "現行バージョンではJesterに確定したルートはありません。コミュニティのデータマイナーは「JESTER_ROUTE」とラベル付けされたプレースホルダーの会話ファイルを発見しましたが、中身は空です。開発者はJesterを現在のところ恋愛対象外としてリストしており、Ticket Taker、The Doctor、Bossと並んでいます。",
  },
  {
    question: "JesterとTicket Takerは同一人物？",
    answer:
      "コミュニティでの議論は続いています。一部の理論家は、JesterとTicket Takerは異なる姿をとった同一の存在だと考えており——重複する台詞のパターンや、双方が他のキャラクターのルートの周縁に現れるという事実を指摘しています。他の人々は、別々の役割を持つ独立した存在だと主張しています。公式の確認はどちらの方向にもありません。比較にはTicket Takerの完全プロフィール（EN）をご覧ください。",
  },
  {
    question: "Day 2でJesterに何が起こる？",
    answer:
      "Day 2の複数のシーンで、Jesterは周縁的ではあるものの注目すべき形で登場します。コミュニティの報告では、Mirror Hallの鏡像への登場、Jesterが画面にいる間のUIテキストの破損、Columbinaのバックストーリーの要素を明らかにする紫のテントでの人形劇が描かれています。⚠️ これらの詳細は複数のコミュニティ報告に由来し、現行のゲームビルドでは独立して検証されていません。",
  },
  {
    question: "Jesterは悪役・敵対者？",
    answer:
      "Jesterを単純な敵対者と分類するには証拠が不十分です。コミュニティの情報源の一部がJesterをサーカスの「リーダー」や「主犯」として記述している一方、これらの主張は性別や外見といった根本的な詳細で互いに矛盾する、未検証の第三者Wikiに由来します。Jesterの台詞には確かに操作的な含みがありますが、The Freak Circusの全キャラクターに当てはまります。「敵対者」というレッテルはコミュニティの解釈であり、確定した物語上の事実ではありません。",
  },
  {
    question: "Jesterの外見は？",
    answer:
      "開発者から公式に確認されたビジュアル描写は公開されていません。コミュニティの情報源は矛盾した報告をしており——一部は紫の目と長い黒髪、他は全く異なる外見を記述しています。ゲーム内のスプライトは仮面を被った姿を示していますが、それ以上の詳細は、公式のキャラクターアートや開発者の発言と照合して確認された場合にのみ信頼できます。",
  },
  {
    question: "Jesterと他のキャラクターの関係は？",
    answer:
      "Jesterの確認済みの相互作用は限られています。Jesterは他のキャラクターのシーンの周縁に現れ、直接行動する代わりにコメントを残します。コミュニティの理論ではThe Doctor（戦略的連携）、Harlequin（HarlequinがJesterを恐れ、あるいは従う可能性）、Ticket Taker（同一の可能性）との具体的なつながりが示唆されています。⚠️ 関係性の詳細の大半は推測的であり、1〜2件のコミュニティ報告に由来します。",
  },
  {
    question: "Jesterは第四の壁を破る？",
    answer:
      "一部のプレイヤーはJesterの台詞をメタ的認識と解釈しています——「見ている者」「あなたはここに来ることを選んだ」のような台詞は、主人公ではなくプレイヤーへの言及かもしれません。これが真の第四の壁の打破を構成するのか、それともただのJesterの道化師としての謎めいた話し方なのかは、議論があって未確認です。",
  },
  {
    question: "Jesterは時間ループに気づいている？",
    answer:
      "コミュニティメンバーは、Jesterの台詞に「またか？」「お前はいつもここから始まる」のような、繰り返されるサイクルへの認識を示唆する発言が含まれることに気づいています。しかし、これがループへの実際の認識を表しているのか、Jesterの道化師ペルソナの一部なのかは検証されていません。Pierrotとは異なり、Jesterが以前のプレイを明示的に覚えていると主張したことは一度もありません。",
  },
  {
    question: "Jesterのルートはいつゲームに追加される？",
    answer:
      "公式のスケジュールは発表されていません。Day 3のステータスページはJesterのルートを「計画中」としてリストしており、目標日はありません。プレースホルダーファイルは開発者が予備的な作業を始めたことを示唆していますが、空の会話ツリーは活発な開発が行われていないことを示しています。公式情報が公開され次第、このページを更新します。",
  },
  {
    question: "Jesterの仮面は何を象徴している？",
    answer:
      "仮面はThe Freak Circusで繰り返し登場するシンボルであり、「Masks Hide The Same Face」（仮面は同じ顔を隠している）という理論——全キャラクターが同一の存在の断片かもしれないという考え——につながっています。Jesterの仮面は全キャラクターの中で最も隠されていて、理論家はそれを「最も重要な正体を隠している」あるいは「隠すものが最も少ない」と解釈しています。詳細なシンボル分析は、Loreアーカイブ（EN）をご覧ください。",
  },
  {
    question: "The Freak Circusのエンディングはいくつある？",
    answer: `The Freak Circusには${ENDINGS_TOTAL}件の文書化されたエンディングがあります——${ENDINGS_CONFIRMED}件が確認済み、${ENDINGS_TOTAL - ENDINGS_CONFIRMED}件は未確認。Jesterには専用ルートに結び付いた確定エンディングはありません。全エンディングの一覧は、エンディングアーカイブ（EN）をご覧ください。`,
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://freak-circus.com/ja" },
        { "@type": "ListItem", position: 2, name: "キャラクター", item: "https://freak-circus.com/ja/characters" },
        { "@type": "ListItem", position: 3, name: "Jester", item: "https://freak-circus.com/ja/characters/jester" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function JaJesterPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/jester-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="transition-all duration-1000 opacity-100 translate-y-0">
              <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                CASE FILE 05
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                JESTER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                道化師
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-unverified border border-status-unverified/30 bg-status-unverified/8">
                  STATUS: 不明
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  ルート: 未確定
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
              {[
                { label: "役割", value: "道化師" },
                { label: "存在感", value: "周縁的" },
                { label: "ルート", value: "未確定" },
                { label: "意識", value: "★★★★☆" },
              ].map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {i.label}
                  </div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ JESTERとは ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span
                  className="inline-block w-6 h-px"
                  style={{ background: accent }}
                />
                対象分析
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Jesterとは？
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  簡単な答え
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Jester</strong>
                  は物語の周縁で活動します——観察し、コメントし、考察の芽を育てる意味深な台詞を残します。他のキャラクターとは異なり、Jesterに確定したルートはなく、他のキャラクターの物語の周縁に現れます。
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                JesterはThe Freak Circusで最も謎めいた存在です。他のキャラクターにはルートと確定したエンディングがある一方、Jesterは周縁に存在します——他のキャラクターのシーンに短く登場し、謎めいたコメントを残し、プレイヤーが実際に関わる前に姿を消します。コミュニティの一部ではJesterがサーカスの中心的な演出者かもしれないという理論がありますが、未確認のままです。
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/jester-hero-new.webp"
                  alt="Jesterの肖像"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    対象の肖像
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Day 2の目撃情報 ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              フィールド報告
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Day 2の目撃情報と確認済みシーン
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              コミュニティが報告したDay 2のJester登場シーン。複数の独立したプレイヤー報告に由来しますが、現行のゲームビルドでは独立して検証されていません。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {day2Sightings.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <ConfidenceBadge level={s.confidence} />
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ キャラクタープロフィール ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              対象プロフィール
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              キャラクタープロフィール
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  コミュニティ評価
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">ループ認識</div>
                    <p className="text-faint-paper text-sm">
                      コミュニティメンバーは、Jesterが繰り返されるサイクルへの認識を示す可能性があると報告していますが、未確認です。
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">脅威レベル</div>
                    <p className="text-faint-paper text-sm">
                      Jesterの脅威レベルは不確実です——無害と見る人もいれば、潜在的に危険と見る人もいます。
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">第四の壁への認識</div>
                    <p className="text-faint-paper text-sm">
                      一部のプレイヤーはJesterの台詞をメタ的認識と解釈していますが、未検証の推測のままです。
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  分類データ
                </div>
                <div className="space-y-4">
                  {[
                    { l: "呼称", v: "Jester" },
                    { l: "分類", v: "不明" },
                    { l: "役割", v: "道化師 / 観察者" },
                    { l: "ルート状況", v: "未確定" },
                    {
                      l: "既知の関連",
                      v: "全キャラクター（周縁）",
                    },
                  ].map((i) => (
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

        {/* ═══ キャラクター間のつながり ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              ネットワーク図
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              キャラクター間のつながり
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Jesterと他のキャラクター間の、確認済みおよび理論上の関係。信頼度レベルは、そのつながりを裏付ける独立した情報源の数を反映しています。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {connections.map((c) => (
                <Link
                  key={c.name}
                  href={c.href}
                  className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                      {c.name}
                    </div>
                    <ConfidenceBadge level={c.confidence} />
                  </div>
                  <div className="font-label text-[0.55rem] text-faint-paper">
                    {c.relation}
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {c.detail}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    プロフィールを見る（EN）→
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 証拠マトリクス ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              証拠マトリクス
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              実際にわかっていること
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                事実／ステータス — 行をクリックして根拠を表示
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${EVIDENCE_STYLES[r.status]}`}
                          data-evidence-status={r.status}
                        >
                          {EVIDENCE_LABELS[r.status]}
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
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 関連理論 ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              理論との関連
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              関連理論
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Jesterの行動や存在を参照する、あるいはそれに依存するコミュニティの理論。理論は理論ページで管理されています。
            </p>
            <div className="grid md:grid-cols-3 gap-4" />
          </div>
        </section>

        {/* ═══ すべてのエンディング ═══ */}
        <section className="bg-archive-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              エンディング状況
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              すべてのエンディング
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  確定エンディングなし
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jesterには専用ルートに結び付いた確定エンディングはありません。
                「JESTER_ROUTE」とラベル付けされたプレースホルダーの会話ファイルが
                ゲームデータ内に存在しますが、中身は空です。開発者はJesterのルートを
                「計画中」とリストしており、目標日はありません。
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circusには全キャラクターで{ENDINGS_TOTAL}件の文書化された
                エンディングがあります（{ENDINGS_CONFIRMED}件確認済み）。完全な一覧は{" "}
                <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                  エンディングアーカイブ（EN）
                </Link>{" "}
                をご覧ください。
              </p>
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
              {[
                { l: "すべてのキャラクター（JA）", h: "/ja/characters" },
                { l: "Ticket Taker", h: "/ja/characters/ticket-taker" },
                { l: "すべての理論", h: "/ja/theories" },
                { l: "エンディングアーカイブ", h: "/ja/endings" },
                { l: "Loreアーカイブ", h: "/ja/lore" },
                { l: "攻略ガイド", h: "/ja/walkthroughs" },
              ].map((lnk) => (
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

        {/* ═══ ここから何ができる？ ═══ */}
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
              {[
                { label: "すべてのキャラクター（JA）", href: "/ja/characters", note: "主要5キャラクターの検証済み概要" },
                { label: "Day 2ガイド", href: "/ja/walkthroughs/day-2", note: "Jesterがインタラクティブキャラクターとして導入されたDay 2のコンテンツ" },
                { label: "エンディング状況", href: "/ja/guides/endings", note: "ゲーム全体の確定済みと計画中のエンディング" },
                { label: "Day 1ガイド", href: "/ja/walkthroughs/day-1", note: "Jesterが最初に登場したバッドエンド「Missing」の文脈" },
              ].map((l) => (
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
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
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

      {/* ═══ 日本語版フッターバー ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {JA_FOOTER_NOTE} 2026年10月12日レビュー済み。
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ja/" className="text-circus-red hover:opacity-80">
                ← 日本語版トップ
              </Link>
              <Link href="/characters/jester" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }} />
    </main>
  );
}
