import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  CHARACTERS_COUNT,
  CHARACTER_PROFILES,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus のキャラクター — ピエロ、ハーレクイン、ドクターほか | 日本語",
  description:
    "The Freak Circus の 5 人の主要キャラクター：ピエロ、ハーレクイン、ドクター、ジェスター、チケット・テイカー、そしてコロンビーナ。公式ソースで確認済みの事実と、コミュニティの考察を分けて紹介。",
  keywords: [
    "The Freak Circus キャラクター",
    "ピエロ The Freak Circus",
    "ハーレクイン The Freak Circus",
    "ドクター The Freak Circus",
    "ジェスター The Freak Circus",
    "チケット・テイカー",
    "フリークサーカス キャラクター 身長",
    "フリークサーカス キャラクター 誕生日",
    "フリークサーカス キャラクター 名前",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/characters" },
};

// ファクト・レジストリの値は英語リテラル。プレゼンテーション用にのみ日本語へ変換する。
// 公式ソースのない項目は正直に「公式に公開されていません」と表記する。
const JA_VALUE_MAP: Record<string, string> = {
  Golden: "ゴールデン",
  "Poisonous Green": "毒々しい緑",
  Male: "男性",
  "Silent Yandere": "寡黙なヤンデレ",
  "Seductive Rival": "妖艶なライバル",
  "The Clown": "道化師",
  "The Rival": "ライバル",
  "The Trickster": "トリックスター",
  "The Circus Physician": "サーカスの医師",
  "The Gatekeeper": "門番",
  "Deceased Performer": "故人の芸人",
};
const jaValue = (v?: string) => (v ? (JA_VALUE_MAP[v] ?? v) : undefined);

const JA_NOT_DISCLOSED = "公式に公開されていません";

function FactCell({ value }: { value?: string }) {
  const v = jaValue(value);
  if (v) {
    return (
      <span className="text-paper">
        {v}{" "}
        <span className="text-green-500" title="公式ソースまたは複数ソースの検証により確認">✓</span>
      </span>
    );
  }
  return <span className="text-faint-paper">{JA_NOT_DISCLOSED}</span>;
}

const characters = [
  {
    name: "ピエロ",
    archetype: "寡黙なヤンデレ",
    status: "✓ 確認済み",
    desc: "静かで観察力が鋭く、深い執着心を持つ。必要最低限以上はほとんど口にしないが、その存在感は見過ごせない。身長：198 cm。金色の瞳。",
    enHref: "/ja/characters/pierrot",
  },
  {
    name: "ハーレクイン",
    archetype: "妖艶なライバル",
    status: "✓ 確認済み",
    desc: "カリスマあふれるライバルで、あらゆるやり取りを危険な試練に変える。毒々しい緑の瞳。Day 1 の「Missing」エンディングと関連。",
    enHref: "/ja/characters/harlequin",
  },
  {
    name: "ドクター",
    archetype: "サーカスの医師",
    status: "✓ 確認済み",
    desc: "Day 1 の「Missing」エンディングシーンと、Day 2 の医療テントルートに登場。役割の全貌はまだ開発中。",
    enHref: "/ja/characters/doctor",
  },
  {
    name: "ジェスター",
    archetype: "道化師",
    status: "✓ 確認済み",
    desc: "5 人の主要キャラクターのうちの 1 人。「Missing」シーンではドクターとチケット・テイカーと共に登場。ルートの詳細は未確認。",
    enHref: "/ja/characters/jester",
  },
  {
    name: "チケット・テイカー",
    archetype: "切符売り",
    status: "✓ 確認済み",
    desc: "5 人目の主要キャラクター。専用ルートはコミュニティで最も記録が少ないもののひとつで、広く流通している内容の多くは憶測。",
    enHref: "/ja/characters/ticket-taker",
  },
];

const relationships = [
  {
    pair: "ピエロ ↔ ハーレクイン",
    tag: "✓ 確認済み",
    desc: "本作の中核となる対立関係。Day 2 で明かされるコロンビーナの伝説が、2 人がライバルである理由を説明する — ハーレクインはコロンビーナを殺しており、それが物語を動かす中心の葛藤。",
  },
  {
    pair: "ピエロ ↔ コロンビーナ",
    tag: "✓ 確認済み",
    desc: "コロンビーナの死はピエロに深い影響を与える。彼女の死の前に 2 人がどういう関係だったかは、まだ完全には確認されていない。",
  },
  {
    pair: "ハーレクイン ↔ コロンビーナ",
    tag: "✓ 確認済み",
    desc: "コロンビーナはハーレクインに殺された。本作で確認済みの中で最も重要なプロットポイント。",
  },
  {
    pair: "ドクター ↔ チケット・テイカー",
    tag: "△ 未確認",
    desc: "2 人とも Day 2 のテントルートに登場する。2 人の間にさらに深いつながりがあるかどうかは、コミュニティの憶測で確認は取れていない。",
  },
  {
    pair: "ジェスター ↔ 全キャラクター",
    tag: "△ 未確認",
    desc: "ジェスターは Day 2 のテントルートで他キャラクターと共に登場する。具体的な関係性はまだ十分に記録されていない。",
  },
];

const communityInterest = [
  { char: "ピエロ", interest: "最も話題 — コロンビーナの伝説とピエロ–ハーレクインの対立の中心。" },
  { char: "ハーレクイン", interest: "話題度 2 位 — 確認済みのバッドエンド「Missing」の所在。" },
  { char: "コロンビーナ", interest: "故人ながら関心は高い — 彼女の伝説が物語を導く。" },
  { char: "ドクター", interest: "中程度の関心 — Day 2 のホラーシーンが議論を呼んでいる。" },
  { char: "ジェスター", interest: "関心が上昇中 — Day 2 で語り部の役割。他キャラより記録は少ない。" },
  { char: "チケット・テイカー", interest: "中程度の関心 — 最初に出会うキャラクター。ピンクの切符の意味は議論が分かれる。" },
];

const routes = [
  {
    name: "ピエロ",
    status: "ルート確認済み",
    desc: "悲しき道化。Day 1 で登場し、Day 2 のテントルートとコロンビーナの伝説を通じて物語が深まる。",
    href: "/ja/characters/pierrot",
  },
  {
    name: "ハーレクイン",
    status: "ルート確認済み",
    desc: "妖艶なライバル。確認済みのバッドエンド「Missing」を持ち、攻撃的なギャグの両方に分岐する会話がある。",
    href: "/ja/characters/harlequin",
  },
  {
    name: "ドクター",
    status: "Day 2 のキャラクター",
    desc: "サーカスの医師で、Day 2 で登場。チケット・テイカーと共にテントの恐怖シーンに登場する。",
    href: "/ja/characters/doctor",
  },
  {
    name: "ジェスター",
    status: "Day 2 のキャラクター",
    desc: "Day 2 で登場する語り部のキャラクター。テントルートの内容の一部を担う。",
    href: "/ja/characters/jester",
  },
];

const endingsByChar = [
  {
    name: "ピエロ",
    tag: "◐ 報告あり",
    desc: `開発者は${ENDINGS_PLANNED}個のエンディングを計画しているが、現バージョンではいずれも実装されていない。具体的な条件は不明。`,
  },
  {
    name: "ハーレクイン",
    tag: "✓ 確認済み",
    desc: `バッドエンド「Missing」が確認済み。さらに開発者はハーレクイン向けの計画中エンディング（${ENDINGS_PLANNED}本のPLANNEDのうち1本）を発表していますが、詳細は未公開です。`,
  },
  {
    name: "ドクター",
    tag: "△ 未確認",
    desc: "確認済みのエンディングはない。開発者が発表した計画中エンディングとドクターの関係は未公開。",
  },
  {
    name: "ジェスター",
    tag: "△ 未確認",
    desc: "確認済みのエンディングはない。Day 3 でジェスター専用のコンテンツが追加される可能性がある。",
  },
];

const theories = [
  {
    char: "ピエロ",
    theory: "複数回プレイすると会話が変わるという報告があり、「リプレイ認識」の可能性を示唆している — ただし隠しシステムの実在は確認されていない。",
  },
  {
    char: "ハーレクイン",
    theory: "コミュニティの一部に「攻撃的 vs. コメディ」という選択肢システムがあるという説がある。これが異なるエンディングにつながるかどうかは未確認。",
  },
  {
    char: "ドクター",
    theory: "ドクターにゲームについてのメタ的な認識があるという憶測がある。Day 2 における彼の傍観者的な役割に基づくが、具体的な会話文は確認されていない。",
  },
  {
    char: "コロンビーナ",
    theory: "彼女の死は確認済み。物語にさらなる層（例：彼女があの世から見守っているなど）があるかどうかは、未確認の憶測。",
  },
];

const searchedQuestions = [
  {
    q: "The Freak Circus のキャラクターは何人？",
    a: `主要キャラクターは${CHARACTERS_COUNT}人：${MAIN_CHARACTERS.join("、")}。コロンビーナはロアで言及される故人のキャラクター。`,
  },
  {
    q: "ピエロは悪役？",
    a: "ピエロはヤンデレ — 執着し、独占欲の強いキャラクターとして描かれている。「悪役か」どうかは解釈次第。彼の行動はコロンビーナの伝説に駆動されている。",
  },
  {
    q: "ハーレクインは男性？女性？",
    a: "ハーレクインは男性。VNDB により確認済み。",
  },
  {
    q: "コロンビーナに何が起きた？",
    a: "コロンビーナはハーレクインに殺された。複数のソースで確認されており、ピエロ–ハーレクインの対立を動かす中心的な出来事。",
  },
  {
    q: "ドクターにルートはある？",
    a: "ドクターは Day 2 のテントルートに登場する。専用のプレイ可能なルートや固有のエンディングがあるかどうかは未確認。",
  },
  {
    q: "Day 3 でキャラクターは増える？",
    a: "Day 3 は計画中で、未リリース。新しいキャラクターが追加されるかどうかは不明。",
  },
];

const faqs = [
  {
    q: "主要キャラクターは誰？",
    a: "ピエロとハーレクインが Day 1 で登場する 2 人の主要キャラクター。ドクター、ジェスター、チケット・テイカーは Day 2 のアップデートで追加された。コロンビーナは故人のキャラクター（プレイ不可）。",
  },
  {
    q: "コロンビーナはプレイできる？",
    a: "できない。コロンビーナは故人で、ハーレクインに殺されている。彼女の物語は Day 2 のコロンビーナの伝説を通じて語られる。",
  },
  {
    q: "キャラクターごとのエンディング数は？",
    a: `名前が確認済みなのは「Missing」（ハーレクインに関連）だけ。現バージョンでは確認済みのエンディングは${ENDINGS_CONFIRMED}つで、開発者が挙げた計画中の${ENDINGS_PLANNED}つのエンディングはいずれも未実装。どのキャラクターがどの計画中のエンディングに対応するかは未確認。`,
  },
  {
    q: "最初にどのキャラクターのルートから始めるべき？",
    a: "ピエロとハーレクインは Day 1 から利用可能。コミュニティにどちらから始めるべきかの合意はなく、両方のルートが入口として設計されている。",
  },
  {
    q: "Day 3 で新しいキャラクターは追加される？",
    a: "Day 3 は計画中で、未リリース。新しいキャラクターが追加されるのか、既存キャラクターが拡張されるのかは不明。",
  },
];

const recommendations = [
  {
    from: "ピエロ",
    text: "ピエロがお気に入りならこちらも読んでみて：",
    links: [
      { name: "ハーレクイン ガイド", href: "/ja/characters/harlequin" },
      { name: "ドクター ガイド", href: "/ja/characters/doctor" },
    ],
  },
  {
    from: "ハーレクイン",
    text: "ハーレクインがお気に入りならこちらも読んでみて：",
    links: [
      { name: "ピエロ ガイド", href: "/ja/characters/pierrot" },
      { name: "ドクター ガイド", href: "/ja/characters/doctor" },
    ],
  },
  {
    from: "ドクター",
    text: "ドクターがお気に入りならこちらも読んでみて：",
    links: [
      { name: "ピエロ ガイド", href: "/ja/characters/pierrot" },
      { name: "ハーレクイン ガイド", href: "/ja/characters/harlequin" },
    ],
  },
];

export default function JaCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            主要キャラクター 5 人 + コロンビーナ
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">キャラクター</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            本作には主要キャラクターが 5 人いる。それぞれ日本語の完全ガイド（証拠マトリクス付き）を用意している —{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              または英語版の完全アーカイブを参照
            </Link>。
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((c) => (
            <div key={c.name} className="border border-dark-border p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-archive text-xl">{c.name}</h2>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 shrink-0">
                  {c.archetype}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.desc}</p>
              <p className="text-faint-paper text-xs mt-4">{c.status}</p>
              <Link
                href={c.enHref}
                className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
              >
                完全ガイド →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">コロンビーナ</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                故人
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              サーカスの過去を象徴する重要なキャラクター。ゲームの出来事より前にハーレクインに殺害されたことが確認されている。プレイ可能な主要キャラクターではなく — 物語の一部。
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ 確認済み</p>
            <Link
              href="/ja/characters/columbina"
              className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
            >
              完全ガイド →
            </Link>
          </div>
        </div>

        {/* ═══ キャラクター事実比較表（CHARACTER_PROFILES データ） ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            出典ありのデータのみ —— 創作なし
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-4">
            身長・目・誕生日 —— 実際に確認されていること
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-3xl leading-relaxed">
            ファンの wiki には、これらのキャラクターの誕生日、年齢、サイズの作り話が出回っています。
            この表は公式ソースまたは複数ソースの根拠に遡るものだけを掲載し —— それ以外は推測で
            埋めずに <em>公式に公開されていません</em> と表記しています。データはサイト全体の
            ファクト・レジストリ（英語版と同じソース）に由来します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-dark-border">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">キャラクター</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">身長</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">目</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">性別</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">アーキタイプ</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">誕生日</th>
                </tr>
              </thead>
              <tbody>
                {CHARACTER_PROFILES.map((ch) => (
                  <tr key={ch.id} className="border-b border-dark-border">
                    <td className="p-3">
                      <Link href={`/ja/characters/${ch.id}`} className="text-paper font-bold hover:text-circus-red transition-colors">
                        {ch.name}
                      </Link>
                      <span className="block text-faint-paper text-xs">{jaValue(ch.role) ?? ch.role}</span>
                    </td>
                    <td className="p-3 text-xs"><FactCell value={ch.height} /></td>
                    <td className="p-3 text-xs"><FactCell value={ch.eyes} /></td>
                    <td className="p-3 text-xs"><FactCell value={ch.gender} /></td>
                    <td className="p-3 text-xs"><FactCell value={ch.archetype} /></td>
                    <td className="p-3 text-xs">
                      <span className="text-faint-paper">{JA_NOT_DISCLOSED}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-faint-paper text-xs mt-4 leading-relaxed">
            どのキャラクターの誕生日も、開発者から公式に公開されたものはありません。公式ソースを
            見つけた場合は、<Link href="/ja/contribute" className="text-circus-red hover:opacity-80">投稿ページ</Link>からお知らせください。
          </p>
        </section>

        {/* ═══ キャラクター間の関係 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            確認済みソースに基づく
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">キャラクター間の関係</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((r) => (
              <div key={r.pair} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-archive text-sm">{r.pair}</h3>
                  <span
                    className={`font-label text-[0.55rem] tracking-widest ${
                      r.tag.startsWith("✓") ? "text-circus-red" : "text-faint-paper"
                    }`}
                  >
                    {r.tag}
                  </span>
                </div>
                <p className="text-faint-paper text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ コミュニティの関心 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            コミュニティの議論と YouTube 再生数に基づく
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">コミュニティの関心</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {communityInterest.map((item) => (
              <div key={item.char} className="border border-dark-border p-4 flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 mt-0.5">
                  {item.char}
                </span>
                <span className="text-faint-paper text-xs leading-relaxed">{item.interest}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ キャラクタールート ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            確認済みルートと Day 2 のキャラクター
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">キャラクタールート</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {routes.map((r) => (
              <div key={r.name} className="border border-dark-border p-6 flex flex-col">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 mb-3 self-start">
                  {r.status}
                </span>
                <h3 className="font-archive text-xl mb-2">{r.name}</h3>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{r.desc}</p>
                <Link href={r.href} className="font-label text-[0.6rem] tracking-widest text-circus-red mt-4 hover:opacity-80">
                  キャラクターを見る →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ キャラクターのエンディング ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            キャラクターごとのエンディングに関する既知の情報
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">キャラクターのエンディング</h2>
          <div className="border border-dark-border p-6 space-y-4">
            {endingsByChar.map((e) => (
              <div key={e.name} className="flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 w-24 mt-0.5">
                  {e.name}
                </span>
                <span className="text-faint-paper text-sm leading-relaxed">{e.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ コミュニティの考察 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            いずれも開発者による確認なし
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">コミュニティの考察</h2>
          <div className="space-y-4">
            {theories.map((t) => (
              <div key={t.char} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-label text-[0.6rem] tracking-widest text-circus-red">{t.char}</span>
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper">🧠 考察</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.theory}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ さらにキャラクターを探す ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            見落としているかもしれないつながり
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">さらにキャラクターを探す</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.from} className="border border-dark-border p-6">
                <p className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
                  {rec.from.toUpperCase()}がお気に入りならこちらも：
                </p>
                <div className="flex flex-wrap gap-3">
                  {rec.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ よく検索される質問 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            まっすぐな回答
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">よく検索される質問</h2>
          <div className="space-y-4">
            {searchedQuestions.map((item) => (
              <div key={item.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{item.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ キャラクター FAQ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            よくある質問
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">キャラクター FAQ</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{faq.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年9月28日にレビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← トップ（JA）
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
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
