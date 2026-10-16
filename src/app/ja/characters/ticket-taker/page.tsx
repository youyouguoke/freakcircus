import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL, DAY2_RELEASE_DATE } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus のチケットテイカー — キャラクターガイド & ルートステータス | 日本語",
  description:
    "チケットテイカーは、The Freak Circus の入口で初めて遭遇する謎の番人です。確認済みの登場シーン、デイ1–2の情報、現在のルートステータスを確認しましょう。",
  keywords: [
    "The Freak Circus チケットテイカー",
    "チケットテイカー ガイド",
    "Freak Circus キャラクター",
    "番人",
    "キャラクター分析",
  ],
  openGraph: {
    title: "The Freak Circus のチケットテイカー — キャラクターガイド & ルートステータス",
    description:
      "チケットテイカーは、The Freak Circus の入口で初めて遭遇する謎の番人です。確認済みの登場シーン、デイ1–2の情報、現在のルートステータスを確認しましょう。",
    type: "article",
    url: "https://freak-circus.com/ja/characters/ticket-taker",
  },
  alternates: { canonical: "https://freak-circus.com/ja/characters/ticket-taker" },
};

const accent = "var(--ticket-taker)";

/* ─── Field Reports ─── */
const fieldReports = [
  {
    scene: "コミュニティから報告された目撃情報",
    detail:
      "プレイヤーは、チケットテイカーをサーカスの入口や、鏡に関連するシーンで見かけたと報告しています。これが専用ルートを示しているのか、あるいはより大きな物語構造の一部なのかは、検証されていません。",
    confidence: "未検証",
  },
  {
    scene: "鏡のシーン",
    detail:
      "コミュニティメンバーは、プレイヤーがチケットテイカーの仮面を身につけた姿を見るシーンがあると説明しています。これが確認済みのゲームメカニクスなのか、プレイヤーの解釈なのかは、現在のバージョンでは検証されていません。",
    confidence: "未検証",
  },
];

/* ─── Character connections ─── */
const connections = [
  {
    name: "ドクター",
    href: "/characters/doctor",
    relation: "未検証の繋がり",
    detail:
      "両キャラクターともデイ2のコンテンツに登場します。両者に物語上のより深い繋がりがあるかどうかは、コミュニティの未検証の憶測です。",
    confidence: "未検証",
  },
  {
    name: "ジェスター",
    href: "/characters/jester",
    relation: "憶測されている繋がり",
    detail:
      "コミュニティメンバーは、チケットテイカーとジェスターはどちらも他キャラクターのルートの境界に登場するため、何らかの繋がりがあるのではないかと憶測しています。同一の存在なのか、関連しているのか、完全に別なのかは、検証されていません。",
    confidence: "未検証",
  },
  {
    name: "全キャラクター",
    href: "/characters",
    relation: "物語上の存在",
    detail:
      "チケットテイカーは、サーカスの物語の境界上に存在しているようです。これが全キャラクターとの繋がりを構成しているのか、それとも独立した物語上の役割なのかは、検証されていません。",
    confidence: "未検証",
  },
];

/* ─── Evidence matrix rows ─── */
const evidenceRows = [
  {
    fact: `デイ2アップデート（${DAY2_RELEASE_DATE} リリース）で正式に導入`,
    status: "検証済み",
    detail:
      '公式devlog「Almost there!」（2025年11月）：デイ2アップデートでチケットテイカーがジェスターとドクターとともに正式に登場。デイ2のリリース日はサイトのファクト情報に準拠。出典：devlog-almost-there、site-facts。2026-09-18 検証。',
  },
  {
    fact: "デイ1のバッドエンディング「Missing」のシーンに登場",
    status: "裏付けあり",
    detail:
      '同じdevlogは、プレイヤーがチケットテイカーをMissingのバッドエンディングで「おそらく覚えている」と述べています。Missingエンディングは、独立した2つのガイドによって確認されたデイ1唯一のエンディングです。出典：devlog-almost-there、guide-day1-missing。2026-09-18 検証。',
  },
  {
    fact: "チケットテイカーの専用ルートに関連する確認済みエンディングは存在しない",
    status: "検証済み",
    detail:
      'itch.ioページ（「Current Features」）は、v0.2にちょうど1つのバッドエンディングのみを記載しています。サイトのエンディングステータスは、1件確認済み（デイ1「Missing」）＋4件計画中。チケットテイカールートのエンディングは実装されていません。出典：itch-page。2026-09-18 検証。',
  },
  {
    fact: "サーカスの入口や鏡に関連するシーンで発見される",
    status: "コミュニティ",
    detail:
      "このページのプレイヤーによる報告（フィールドレポートセクション）。現在のバージョンのゲームで独立して検証されていません。開発者からの言及もありません。コミュニティの報告です。",
  },
  {
    fact: "ジェスターまたはドクターとの同一性、あるいはより深い繋がり",
    status: "憶測",
    detail:
      "このページのコネクションセクションに記載されたコミュニティの憶測。公式声明はどちらの方向にも存在しません。",
  },
  {
    fact: "プレイヤーやゲーム構造に対するメタ認識",
    status: "憶測",
    detail:
      "キャラクターの境界的な立ち位置に基づく解釈上の憶測。公式声明はどちらの方向にも存在しません。",
  },
  {
    fact: "チケットテイカーに専用ルートがあるかどうか",
    status: "不明",
    detail:
      "プロフィールは ROUTE: 未確認 と記載。v0.2に専用ルートがあるかどうかを公式ソースが確認も否定もしていません。2026-09-18 検証。",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "The Freak Circus のチケットテイカーとは？",
    answer:
      "チケットテイカーは、The Freak Circus の物語の境界上に登場するキャラクターです。コミュニティメンバーは、チケットテイカーをサーカスの入口や鏡に関連するシーンで見かけたと報告しています。チケットテイカーに専用ルートや固有のエンディング、より深い物語上の意味があるかどうかは、検証されていません。",
  },
  {
    question: "チケットテイカーにルートはある？",
    answer:
      "チケットテイカーに固有のエンディングを持つプレイ可能な専用ルートがあるかどうかは、検証されていません。コミュニティメンバーは隠れたメカニクスについて憶測していますが、独立した検証は存在しません。開発者はチケットテイカーのルートを確認していません。",
  },
  {
    question: "チケットテイカーはドクターと関係がある？",
    answer:
      "両キャラクターともデイ2のコンテンツに登場します。より深い繋がりがあるかどうかは、コミュニティの未検証の憶測です。共通の身体的特徴や声のパターンに関する主張は、検証されていません。",
  },
  {
    question: "チケットテイカーはジェスターと同一？",
    answer:
      "コミュニティ内の議論は続いています。一部の考察者は、チケットテイカーとジェスターは異なる姿をとった同一の存在だと考えています。他の考察者は、別々の役割を持つ独立した存在だと主張しています。どちらの方向にも公式の確認はありません。",
  },
  {
    question: "鏡のシーンとは？",
    answer:
      "コミュニティメンバーは、プレイヤーがチケットテイカーの仮面を身につけた姿を見るシーンがあると説明しています。これが確認済みのゲームメカニクスなのか、プレイヤーの解釈なのかは、現在のバージョンでは検証されていません。一部のプレイヤーはこれを時間ループの考察と結びつけていますが、その繋がりは憶測的なものです。",
  },
  {
    question: "チケットテイカーにエンディングはある？",
    answer: `現在のビルドには確認済みエンディングが ${ENDINGS_CONFIRMED} 件（「Missing」）あります。開発者はitch.ioで ${ENDINGS_PLANNED} 件の計画中エンディングを記載していますが、いずれもまだ実装されていません。チケットテイカーに特別に関連するものがあるかどうかは検証されていません。完全なエンディング一覧については、エンディングアーカイブをご覧ください。`,
  },
  {
    question: "チケットテイカーの外見は？",
    answer:
      "開発者から公式に確認されたビジュアル描写は公開されていません。ゲームのスプライトはサーカスの入口に関連する姿を示していますが、それ以上の具体的な詳細は検証されていません。",
  },
  {
    question: "チケットテイカーの物語における役割は？",
    answer:
      "チケットテイカーは、境界上・しきい値上のキャラクターとして機能しているようです。その役割にさらに深い意味や、メタ的な物語上の意味、他キャラクターとの繋がりがあるかどうかは、コミュニティの未検証の憶測です。",
  },
];

export default function JaTicketTakerPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tickettaker-hero-new.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px" style={{ background: accent }} />
            ドシエ 06
          </div>
          <h1
            className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
            style={{ color: accent }}
          >
            チケットテイカー
          </h1>
          <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
            番人
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
              ステータス: 活動中
            </span>
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
              ルート: 未確認
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
            {[
              { label: "役割", value: "券売り" },
              { label: "存在", value: "境界" },
              { label: "ルート", value: "未確認" },
              { label: "認識度", value: "★★★★☆" },
            ].map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ チケットテイカーとは ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              対象の分析
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              チケットテイカーとは？
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                簡潔な回答
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">チケットテイカー</strong>は、The Freak Circus
                の物語の境界上に登場するキャラクターです。コミュニティメンバーは、チケットテイカーをサーカスの入口や鏡に関連するシーンで見かけたと報告しています。チケットテイカーに専用ルートや固有のエンディング、より深い物語上の意味があるかどうかは、検証されていません。
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              チケットテイカーは物語の境界上に存在しており、専用のストーリーシーケンスではなく、しきい値の瞬間に登場します。一部のコミュニティメンバーは、ジェスターやドクターとの繋がりを考察していますが、これらの繋がりは未検証の憶測のままです。
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/tickettaker-hero-new.webp"
                alt="チケットテイカーのポートレート"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">対象のポートレート</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ フィールドレポート ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            フィールドレポート
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            コミュニティが観察したシーン
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            コミュニティによって報告されたチケットテイカーを含むシーン。プレイヤーの報告に基づくものであり、現在のバージョンのゲームで独立して検証されていません。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {fieldReports.map((s) => (
              <div key={s.scene} className="archive-card flex flex-col gap-3" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.6rem] text-paper">{s.scene}</div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {s.confidence}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ キャラクタープロフィール ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            対象のプロフィール
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            キャラクタープロフィール
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                コミュニティの評価
              </div>
              <div className="space-y-3">
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">物語上の役割</div>
                  <p className="text-faint-paper text-sm">
                    チケットテイカーは、境界上・しきい値上のキャラクターとして機能しているようです。その役割にさらに深い意味があるかどうかは、検証されていません。
                  </p>
                </div>
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">認識度</div>
                  <p className="text-faint-paper text-sm">
                    一部のプレイヤーは、チケットテイカーの立ち位置をプレイヤーへのメタ認識として解釈していますが、これは未検証の憶測のままです。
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
                  { l: "名称", v: "チケットテイカー" },
                  { l: "分類", v: "サーカスの存在" },
                  { l: "役割", v: "券売り" },
                  { l: "確認済みエンディング", v: "なし" },
                  { l: "既知の登場", v: "デイ1の入口、デイ2のコンテンツ" },
                ].map((i) => (
                  <div key={i.l} className="flex items-baseline gap-4">
                    <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">{i.l}</span>
                    <span className="text-paper text-sm">{i.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ コネクション ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ネットワークマップ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            キャラクター間のコネクション
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            チケットテイカーと他のキャラクター間で考察された関係。すべてのコネクションは、コミュニティの未検証の憶測です。
          </p>
          <div className="grid md:grid-cols-3 gap-4">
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
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {c.confidence}
                  </span>
                </div>
                <div className="font-label text-[0.55rem] text-faint-paper">{c.relation}</div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.detail}</p>
                <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                  プロフィールを見る（EN） →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ エビデンスマトリックス ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            エビデンスマトリックス
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            実際に分かっていることは？
          </h2>
          <div className="space-y-3">
            {evidenceRows.map((r) => (
              <details key={r.fact} className="group archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none gap-4">
                  <span className="pr-4">{r.fact}</span>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8 shrink-0">
                    {r.status}
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {r.detail}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 全エンディング ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            エンディングステータス
          </div>
          <h2 className="font-heading text-2xl font-bold text-paper mb-4">全エンディング</h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                確認済みエンディングなし
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              チケットテイカーに、専用ルートに関連する確認済みエンディングはありません。チケットテイカーに特別に関連するエンディングがあるかどうかは、検証されていません。
            </p>
            <p className="text-muted-paper text-xs mt-3">
              The Freak Circus には、全キャラクターで {ENDINGS_TOTAL} 件のドキュメント化されたエンディングがあります（{ENDINGS_CONFIRMED}{" "}
              件が確認済み）。完全な一覧については、
              <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                エンディングアーカイブ
              </Link>
              {" "}をご覧ください。
            </p>
          </div>
        </div>
      </section>

      {/* ═══ 考察 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            考察のコネクション
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            ファンの考察
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              コミュニティメンバーは、時間ループ、他のキャラクターとの同一性、メタ的な物語上の意味などを含め、チケットテイカーの物語における役割について憶測しています。これらの考察のいずれかが正しいかどうかは、検証されていません。
            </p>
            <p className="text-faint-paper text-sm leading-relaxed">
              コミュニティの全考察リストについては、
              <Link href="/theories" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                考察ハブ
              </Link>
              をご覧ください。
            </p>
          </div>
        </div>
      </section>

      {/* ═══ 関連アーカイブ ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            関連アーカイブ
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { l: "全キャラクター", h: "/ja/characters" },
              { l: "ドクター", h: "/ja/characters/doctor" },
              { l: "ジェスター", h: "/ja/characters/jester" },
              { l: "全考察", h: "/ja/theories" },
              { l: "全エンディング", h: "/ja/endings" },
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
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ここから何ができる？
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            調査を続ける
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "ルート情報を見る",
                href: "/ja/walkthroughs/day-2",
                note: "チケットテイカーが正式に登場するデイ2のコンテンツ",
              },
              {
                label: "デイ1ガイド",
                href: "/ja/walkthroughs/day-1",
                note: "バッドエンディング「Missing」の文脈",
              },
              {
                label: "エンディングステータスを見る",
                href: "/ja/guides/endings",
                note: "ゲーム全体の確認済み・計画中エンディング",
              },
              {
                label: "証拠を送る",
                href: "/ja/contribute",
                note: "このキャラクターに関する主張の検証にご協力ください",
              },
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

      {/* ═══ FOOTER BAR ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年9月28日にレビュー。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/characters" className="text-circus-red hover:opacity-80">
              ← キャラクター（JA）
            </Link>
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              /JA/ に戻る
            </Link>
            <Link href="/characters/ticket-taker" className="text-faint-paper hover:text-paper">
              英語版
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
