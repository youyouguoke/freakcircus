import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  DEVELOPER,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--circus-red)";

export const metadata: Metadata = {
  title: "The Freak Circus 理論 — 年表と隠された世界観の分析 | 日本語",
  description:
    "The Freak Circus の理論完全ガイド。ピエロのループ理論、ドクターのメタ認識理論、年表の破損、隠された世界観、記憶のグリッチ、コミュニティの調査を探索。すべてのファン理論を証拠と分析付きで解説。",
  keywords: [
    "The Freak Circus 理論",
    "The Freak Circus 世界観",
    "The Freak Circus 年表",
    "The Freak Circus 隠された意味",
    "ピエロ 理論",
    "ドクター 理論",
    "年表の破損",
    "記憶のグリッチ",
    "隠された世界観",
    "ファン理論",
    "ループ理論",
    "リプレイ異常",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/theories" },
  openGraph: {
    title: "The Freak Circus 理論 — 年表と隠された世界観の分析",
    description:
      "The Freak Circus の理論完全ガイド。ピエロのループ理論、ドクターのメタ認識、年表の破損、隠された世界観、コミュニティの調査。",
    type: "website",
    url: "https://freak-circus.com/ja/theories",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus 理論 — 世界観とファン理論ガイド | Freak Circus Hub",
    description:
      "The Freak Circus の理論完全ガイド。すべてのファン理論を証拠と分析付きで解説。",
  },
};

const heroStats = [
  { label: "コミュニティ理論", value: "6" },
  { label: "部分的に確認済み", value: "1" },
  { label: "開発者確認済み", value: "0" },
];

const evidenceWall = [
  { id: "T_04", title: "ピエロのループ", href: "#theorias" },
  { id: "T_11", title: "ドクターは知っている？", href: "#theorias" },
  { id: "T_07", title: "記憶のグリッチ", href: "#theorias" },
  { id: "T_15", title: "全エンディングガイド", href: "/ja/walkthroughs/all-endings-guide" },
  { id: "T_22", title: "仮面理論", href: "#theorias" },
  { id: "T_??", title: "破損", href: "#theorias" },
];

const theories = [
  {
    id: "T_01",
    title: "ピエロとハーレクインは鏡",
    status: "🧠 理論",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "ピエロ / ハーレクイン",
    desc: "一部のファンは、ピエロとハーレクインが同じ人格の二面を表していると考察しています。片方は痛みを内側に、もう片方は外側に向けます。Day 2 のコルンビーナの伝説はこれをある程度裏付けますが、依然として未確認の憶測です。",
    tags: ["キャラクター理論", "未確認"],
  },
  {
    id: "T_02",
    title: "サーカスはループ",
    status: "🧠 理論",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "全員",
    desc: "一部のプレイヤーは、ゲームの構造（Day 1 → Day 2 → エンディング → リプレイ）が物語上のループを示唆していると考えています。ゲームメカニクスなのか、世界内の現象なのかは不明です。公式ソースによる確認も否定もありません。",
    tags: ["メタ理論", "未確認"],
  },
  {
    id: "T_03",
    title: "コルンビーナの死がすべてを動かす",
    status: "◐ 部分的に確認済み",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    character: "コルンビーナ",
    desc: "Day 2 にコルンビーナの伝説が存在し、ピエロとハーレクインの対立を説明していることは確認済みです。ただし、彼女の死の具体的な詳細と、対立以外の物語上の意味については、独立した検証がされていません。",
    tags: ["世界観理論", "部分的に確認済み"],
  },
  {
    id: "T_04",
    title: "ドクターは見せている以上のことを知っている",
    status: "🧠 理論",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "ドクター",
    desc: "コミュニティのメンバーは、ドクターがゲームのイベントにメタな認識を持っているのではないかと憶測しています。これは Day 2 のコンテンツでの観察者としての役割に基づいています。具体的な台詞やゲームデータにより、第四の壁を破る挙動は検証されていません。",
    tags: ["キャラクター理論", "未確認"],
  },
  {
    id: "T_05",
    title: "計画中のエンディングはひとつのパターンを形成する（未検証のコミュニティ理論）",
    status: "🧠 理論",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "全員",
    desc: `開発者が挙げた計画中のエンディング（${ENDINGS_PLANNED} 件、まだゲーム内なし）について、一部のファンはサーカスへの異なるテーマ的な応答（受容、拒絶、超越）を表しているのではないかと考察しています。これは純粋な憶測です。公式ソースはエンディングの名前も内容も明らかにしていません。`,
    tags: ["エンディング理論", "未確認"],
  },
  {
    id: "T_06",
    title: "Day 3 が真実を明らかにする",
    status: "🧠 理論",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "全員",
    desc: "Day 3 は計画中と確認されていますが、未リリースです。一部のファンは、Day 1 と Day 2 の未回答の疑問を解決してくれることを期待しています。開発者は脚本が完成し、プログラミングが進行中と発表しています。コンテンツの具体的な詳細は公式に公開されていません。",
    tags: ["今後のコンテンツ", "未確認"],
  },
];

const relatedEndings = [
  { name: "Missing（バッドエンド）", status: "確認済み", statusClass: "text-status-confirmed" },
  { name: "ピエロエンド", status: "計画中", statusClass: "text-amber-400" },
  { name: "ハーレクインエンド", status: "計画中", statusClass: "text-amber-400" },
  { name: "主人公エンド", status: "計画中", statusClass: "text-amber-400" },
  { name: "全員集合", status: "計画中", statusClass: "text-amber-400" },
];

const relatedFiles = [
  { label: "コルンビーナ（JA）", href: "/ja/characters/columbina" },
  { label: "全キャラクター（JA）", href: "/ja/characters" },
  { label: "全エンディング（JA）", href: "/ja/endings" },
  { label: "攻略ガイド（JA）", href: "/ja/walkthroughs" },
  { label: "ピエロはルートを覚えている", href: "/ja/theories/pierrot-remembers-routes" },
  { label: "世界観（ロア）", href: "/ja/lore" },
];

const faqData = [
  {
    question: "開発者は理論を確認したことがありますか？",
    answer: `いいえ。開発者はコミュニティの理論を直接確認も否定もしていません。ゲームは活発に開発中（${CURRENT_VERSION}）で、Day 3 は計画中ですが未リリースです。`,
  },
  {
    question: "ピエロは前のプレイを覚えていますか？",
    answer:
      "これは未確認のコミュニティの憶測です。複数回プレイするとピエロの台詞が変わると報告するプレイヤーがいますが、隠しカウンターや記憶メカニズムは独立して検証されていません。セーブファイルの具体的なオフセットに関する主張は確認されていません。",
  },
  {
    question: "コルンビーナの伝説とは何ですか？",
    answer:
      "コルンビーナの伝説が Day 2 に登場することは確認済みです。ピエロとハーレクインの対立の背後にある物語を説明しています。コルンビーナは故人で、ハーレクインに殺害されました。YouTube のプレイ動画で検証済みです。",
  },
  {
    question: "Day 3 は未回答の疑問に答えますか？",
    answer:
      "Day 3 は計画中と確認されていますが、まだリリースされていません。開発者は脚本が完成し、プログラミングが進行中と発表しています。コンテンツの具体的な詳細は公式に公開されていません。コミュニティの未解決の疑問を解決するかどうかは不明です。",
  },
  {
    question: "エンディングはいくつありますか？",
    answer: `現在のビルドには ${ENDINGS_CONFIRMED} 件の確認済みエンディングがあります。「Missing」（バッドエンド）。開発者は itch.io で ${ENDINGS_PLANNED} 件の計画中エンディングを挙げています（ピエロ、ハーレクイン、主人公、全員集合）が、いずれもまだ実装されていません。開発者の発言：\\\"the script is still a work in progress, so no endings are fully planned yet\\\"（脚本はまだ制作中のため、エンディングはまだ完全には計画されていません）。`,
  },
];

export default function JaTheoriesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-theories.webp"
            alt=""
            className="w-full h-full object-cover opacity-30 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void-black/60 via-void-black/70 to-void-black" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              コミュニティ理論
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              理論
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              憶測とファン分析
            </p>
            <p className="text-faint-paper text-sm leading-relaxed max-w-2xl mb-8">
              The Freak Circus — {DEVELOPER} による 18 禁サイコホラービジュアルノベル —
              に関するコミュニティの理論。これらの理論はどれも確認されていません。
              Day 3 は計画中ですが未リリースです。
            </p>
            <div className="grid grid-cols-3 gap-px bg-dark-border max-w-2xl">
              {heroStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-display text-3xl mb-1" style={{ color: accent }}>
                    {item.value}
                  </div>
                  <div className="font-label text-[0.5rem] text-faint-paper">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 証拠の壁 ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            証拠の壁 // 極秘
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {evidenceWall.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="block bg-archive-black border border-dark-border p-6 hover:border-circus-red transition-colors group"
              >
                <div className="font-label text-xs text-faint-paper mb-2">search</div>
                <div className="font-label text-2xl mb-1" style={{ color: accent }}>
                  {t.id}
                </div>
                <div className="font-heading text-sm font-bold text-paper">{t.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 注目の理論 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            注目の理論
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            コルンビーナの死が鍵
          </h2>
          <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-6">
            ◐ 部分的に確認済み
          </div>
          <p className="text-faint-paper text-sm leading-relaxed mb-6">
            検証済みの裏付けを持つ唯一の理論：Day 2 のコルンビーナの伝説は、ピエロと
            ハーレクインの対立の説明として確認されています。コルンビーナはハーレクインに
            殺害され、この事件がゲームの中核的な対立を動かしています。
          </p>
          <div className="archive-card">
            <h3 className="font-heading text-lg font-bold text-paper mb-3">わかっていること</h3>
            <ul className="space-y-2 text-faint-paper text-sm">
              <li>• コルンビーナは故人 — 開発者が確認</li>
              <li>• コルンビーナの伝説は Day 2 に登場 — YouTube プレイ動画で確認</li>
              <li>• ピエロとハーレクインが対立している理由の説明 — 複数ソースで確認</li>
              <li>• 彼女の死の具体的な詳細とそれ以上の意味は未検証のまま</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ 理論アーカイブ ═══ */}
      <section id="theorias" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            理論アーカイブ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            コミュニティの6つの理論
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            The Freak Circus に関するファン理論。どれも開発者により確認されていません。
            ゲームプレイ観察に基づくコミュニティの憶測です。ラベル{" "}
            <strong className="text-paper">🧠 理論</strong> はコミュニティの解釈です：
            <strong className="text-paper"> 事実として扱ってはいけません</strong>。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {theories.map((t) => (
              <div key={t.id} className="archive-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-label text-xs" style={{ color: accent }}>
                    {t.id}
                  </span>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                <div className="font-label text-[0.55rem] text-faint-paper mb-3">
                  対象: {t.character}
                </div>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[0.5rem] text-faint-paper border border-dark-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 理論間の接続 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            接続マップ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            理論間の接続
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            主要なコミュニティ理論がどう相互に関連しているか。検証済みと明記されている
            接続を除き、すべての接続は憶測です。
          </p>
          <div className="archive-card">
            <div className="space-y-4">
              {[
                { from: "コルンビーナの死", to: "ピエロ–ハーレクインの対立", relation: "説明", verified: true },
                { from: "ピエロ–ハーレクインの対立", to: "マルチエンド理論", relation: "示唆", verified: false },
                { from: "Day 2 のテントルート", to: "キャラクター別エンディング", relation: "支持", verified: false },
                { from: `計画中のエンディング ${ENDINGS_PLANNED} 件（まだゲーム内なし）`, to: "ルート別エンド理論", relation: "暗示", verified: false },
                { from: "Day 3 計画中", to: "さらなるエンディングが今後", relation: "開発者が確認", verified: true },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-faint-paper flex-1 text-right">{c.from}</span>
                  <span
                    className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${
                      c.verified
                        ? "text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8"
                        : "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                    }`}
                  >
                    {c.verified ? "✓ 確認済み" : "◐ 推測ベース"}
                  </span>
                  <span className="text-faint-paper flex-1">{c.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 事実としてわかっていること ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            検証済み事実ボード
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            事実としてわかっていること
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            コミュニティの理論の基盤となる、The Freak Circus に関する検証済みの事実。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { category: "キャラクター", fact: "ピエロとハーレクインが2人の主要キャラクター（Day 1）" },
              { category: "キャラクター", fact: "ジェスター、ドクター、チケットテイカーが Day 2 に登場" },
              { category: "世界観", fact: "コルンビーナは故人 — ハーレクインに殺害" },
              { category: "世界観", fact: "コルンビーナの伝説はピエロとハーレクインの対立を説明" },
              { category: "エンディング", fact: `確認済みエンディング ${ENDINGS_CONFIRMED} 件：「Missing」（バッドエンド）` },
              { category: "エンディング", fact: `itch.io に掲載の計画中エンディング ${ENDINGS_PLANNED} 件（ピエロ、ハーレクイン、主人公、全員集合）— まだ未実装` },
              { category: "構造", fact: `${RELEASED_DAYS_LABEL} リリース済み、Day 3 計画中` },
              { category: "構造", fact: `ゲームはバージョン ${CURRENT_VERSION}、活発に開発中` },
            ].map((item, i) => (
              <div key={i} className="archive-card flex items-start gap-3">
                <span className="font-label text-[0.5rem] text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8 px-2 py-0.5 uppercase shrink-0">
                  ✓ {item.category}
                </span>
                <span className="text-faint-paper text-sm">{item.fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 未検証の主張 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            破損アーカイブ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            未検証の主張
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            コミュニティで流れているが、独立した検証がされていない主張。
            懐疑的に扱ってください。
          </p>
          <div className="space-y-4">
            {[
              {
                claim: "セーブファイルの隠しメカニズム",
                desc: "一部のプレイヤーは、ゲームがセーブファイル内の隠しカウンターを使ってプレイ間のデータを追跡していると主張しています。具体的なオフセット（例えばオフセット 0x4A20 のカウンター）に関する主張は、コミュニティの未確認の憶測であり — 独立した検証は存在しません。",
              },
              {
                claim: "第四の壁を破る台詞",
                desc: "キャラクターがプレイヤー（主人公ではなく）や前のプレイについて言及するという報告。誤記憶の台詞か、コミュニティの作り話かもしれません。",
              },
              {
                claim: "ファイルから発掘された未使用コンテンツ",
                desc: "ゲームの未使用ファイルにカットされたエンディング、隠しルート、開発者からのメッセージが含まれているという主張。検証済みのデータマイニング結果は公開されていません。",
              },
              {
                claim: "プレイ間の環境変化",
                desc: "一部のプレイヤーは、複数回プレイするとゲーム環境が変化すると報告しています。確証バイアスか、本物の隠しメカニクスかもしれません — 独立した検証なし。",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card border-l-4" style={{ borderLeftColor: "rgba(245,158,11,0.3)" }}>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-heading text-lg font-bold text-paper">{item.claim}</h3>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 text-faint-paper border border-dark-border">
                    △ 未確認
                  </span>
                </div>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ シンボル分析 ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            象徴の解釈
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            シンボル分析
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            コミュニティが特定した The Freak Circus の繰り返されるシンボル。
            解釈は憶測です（△ 未確認）。ただし物語上の瞬間自体が確認済みの場合を除きます。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "鏡",
                desc: "Day 2 の鏡のシーンは確認済みの物語上の瞬間です。コミュニティのメンバーは、鏡を自己反映、同一性の二面性、ピエロ–ハーレクインの対立として解釈しています — 解釈は △ 未確認。",
              },
              {
                title: "ピンクのメモ",
                desc: "ピンクのメモは Day 1 のカフェのシーンに登場します。プロット要素以上の意味は不明です。コミュニティの色の象徴に関する憶測は検証されていません。",
              },
              {
                title: "サーカスのテント",
                desc: "Day 2 ではテントベースのルートが導入されます。各テントには異なるキャラクターコンテンツが含まれているようです。テントに物語上の機能以上の象徴的意味があるかどうかは不明です。",
              },
              {
                title: "コルンビーナの伝説",
                desc: "コルンビーナの物語は、ゲーム内で確認済みの中で最も象徴的に豊かな要素です。ハーレクインによる彼女の死が中核的な対立を動かしており、失われた無垢さの象徴として解釈されてきました — 解釈は △ 未確認。",
              },
            ].map((s, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{s.title}</h3>
                <p className="text-faint-paper text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 未解決の疑問 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            未解決案件
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            未解決の疑問
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            コミュニティが未だに調査している、The Freak Circus に関する未回答の疑問。
          </p>
          <div className="space-y-4">
            {[
              `計画中のエンディング ${ENDINGS_PLANNED} 件とは何？`,
              "ゲームはプレイヤーの行動をプレイ間で追跡している？",
              "Day 3 は物語に何を追加する？",
              "全ルートの完了が必要な「真の」エンディングは存在する？",
              "Day 2 の鏡のシーンの意味は？",
              "まだ発見されていない隠しメカニクスは存在する？",
            ].map((q, i) => (
              <div key={i} className="archive-card p-4 flex items-center gap-3">
                <span className="font-label text-xs text-faint-paper shrink-0">Q{i + 1}</span>
                <span className="text-faint-paper text-sm">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 検証済み年表 ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            タイムライン // 検証済み
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            検証済み年表
          </h2>
          <div className="space-y-4">
            {[
              { year: "2024", event: "The Freak Circus 最初のリリース — ピエロとハーレクインの Day 1 コンテンツ公開" },
              { year: "2024-25", event: "Day 2 アップデート — テントルート、コルンビーナの伝説、ジェスター/ドクター/チケットテイカーを追加" },
              { year: "2025", event: "コミュニティが「Missing」を唯一の名前付きエンディングとして確認" },
              { year: "2025-26", event: `開発者が itch.io に計画中エンディング ${ENDINGS_PLANNED} 件を掲載 — いずれもまだ未実装` },
              { year: "2026", event: "Day 3 は計画中だが未リリース — 開発者は脚本完成、プログラミング進行中と発表" },
            ].map((e, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-label text-xs shrink-0 w-16" style={{ color: accent }}>
                  {e.year}
                </span>
                <span className="text-faint-paper text-sm">{e.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ コミュニティの議論 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            調査室
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            コミュニティの議論
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            The Freak Circus のコミュニティは Reddit（r/TheFreakCircus）、YouTube、
            Discord で活動中。主な議論トピックはこちら：
          </p>
          <div className="space-y-4">
            {[
              {
                topic: `計画中のエンディング ${ENDINGS_PLANNED} 件とは何？`,
                desc: `最も議論されている質問。開発者は itch.io に計画中エンディング ${ENDINGS_PLANNED} 件を掲載（ピエロ、ハーレクイン、主人公、全員集合）。現在のビルドにはいずれも実装されていません。`,
              },
              {
                topic: "鏡のシーンの意味",
                desc: "Day 2 の鏡のシーンの存在は確認済みです。コミュニティはその物語上の意味と、隠しメカニクスを秘めているかどうかを議論しています。",
              },
              {
                topic: "Day 3 への期待",
                desc: "Day 3 が計画中と確認されたことで、コミュニティはどんなコンテンツ、エンディング、明らかになることが来るかを憶測しています。",
              },
              {
                topic: "コルンビーナの完全な物語",
                desc: "コルンビーナの死は確認済みですが、彼女の物語の完全な詳細と物語への影響は、コミュニティの調査対象のままです。",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{item.topic}</h3>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 関連エンディング ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            関連エンディング
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            エンディングのステータス
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {relatedEndings.map((e) => (
              <Link
                key={e.name}
                href="/ja/endings"
                className="archive-card flex items-center justify-between hover:border-circus-red transition-colors"
              >
                <span className="font-heading text-sm font-bold text-paper">{e.name}</span>
                <span className={`font-label text-[0.55rem] ${e.statusClass}`}>{e.status}</span>
              </Link>
            ))}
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

      {/* ═══ 新規調査の投稿 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            アーカイブに新規エントリ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            新しい調査を投稿
          </h2>

          <div className="border border-dark-border bg-void-black p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  理論タイトル
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="理論のタイトルを入力..."
                />
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  中心キャラクター
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="どのキャラクター？"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  信頼度レベル
                </label>
                <select className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none">
                  <option>コミュニティで受容</option>
                  <option>議論中</option>
                  <option>未確認</option>
                  <option>破損</option>
                </select>
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  再現条件（該当する場合）
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="ループ回数、ルート条件..."
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                証拠の要約
              </label>
              <textarea
                className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none h-32 resize-none"
                placeholder="証拠と観察を記述..."
              ></textarea>
            </div>

            <button className="px-6 py-3 border border-circus-red text-circus-red hover:bg-circus-red hover:text-void-black transition-colors font-label text-[0.6rem] tracking-widest">
              調査を投稿
            </button>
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
            理論 FAQ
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
          <p className="text-dim-paper text-xs mt-6">
            エンディングとバージョンのデータソース：itch.io（{ITCH_IO_URL}）。
          </p>
        </div>
      </section>

      {/* ═══ クロージング ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              BRANCH_09
            </span>
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              LOOP_FAILED
            </span>
          </div>
          <h2
            className="font-archive text-3xl md:text-5xl mb-4"
            style={{ color: accent }}
          >
            一部の理論は説明しすぎている
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl mx-auto">
            The Freak Circus のアーカイブに埋め込まれた隠しルート、リプレイ異常、
            心理的パターンを調査してください。
          </p>
          <Link
            href="/ja/lore"
            className="inline-block px-6 py-3 border border-circus-red font-label text-[0.6rem] tracking-widest hover:bg-circus-red hover:text-void-black transition-colors"
          >
            調査を続ける →
          </Link>
        </div>
      </section>

      {/* ═══ フッターバー ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月18日にレビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← /JA/ 日本語トップへ戻る
            </Link>
            <Link href="/theories" className="text-faint-paper hover:text-paper">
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
