import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import { JA_FOOTER_NOTE, JA_LEGEND } from "@/i18n/ja";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  PLAYTIME_VALUE,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const JA_CHARACTER_NAMES: Record<string, string> = {
  Pierrot: "ピエロ",
  Harlequin: "ハーレクイン",
  "The Doctor": "ドクター",
  Doctor: "ドクター",
  Jester: "ジェスター",
  "Ticket Taker": "チケットテイカー",
  Columbina: "コルンビーナ",
};

function jaNames(names: readonly string[]): string {
  return names.map((n) => JA_CHARACTER_NAMES[n] ?? n).join("、");
}

export const metadata: Metadata = {
  title: "The Freak Circus ロア百科 — 物語、シンボル、年表、隠された意味 | 日本語",
  description:
    "Neko Bueno 作 The Freak Circus の物語について分かっていること。検証済みロア、キャラクター間の繋がり、Circus of Horrors の舞台、デイ1・2のナラティブ要素、コルンビーナの伝説。公式情報とコミュニティの憶測を明確に区別。",
  keywords: [
    "The Freak Circus ロア",
    "The Freak Circus 物語",
    "The Freak Circus 世界観",
    "The Freak Circus 年表",
    "The Freak Circus シンボル",
    "The Freak Circus 意味",
    "コルンビーナの伝説",
    "ピエロ ハーレクイン ライバル関係",
    "鏡の間のシーン",
    "デイ3 いつ公開",
    "The Freak Circus どんなゲーム",
  ],
  alternates: { canonical: "https://freak-circus.com/ja/lore" },
  openGraph: {
    title: "The Freak Circus ロア百科 — 物語、シンボル、年表、隠された意味",
    description:
      "ザ・フリーク・サーカスの物語について分かっていること。検証済みロアとキャラクター間の繋がり。",
    type: "website",
    url: "https://freak-circus.com/ja/lore",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus ロア百科 — 物語、シンボル、年表、隠された意味",
    description: "ザ・フリーク・サーカスの物語と世界観の決定版ガイド。",
  },
};

const timeline = [
  {
    label: "デイ 1 — 通りと最初の出会い",
    desc: "プレイヤーは最初にピエロ、次にハーレクインと出会う。物語はカフェから始まる：ここでプレイヤーはピンクのチケットを受け取る。チケットテイカーとドクターもこのデイに登場する。",
    verified: true,
  },
  {
    label: "デイ 2 — テントとルート",
    desc: "物語はテント別のルート構造へ移行する。コルンビーナの伝説がここで明かされ、ピエロとハーレクインがなぜ敵対しているかを説明する。ジェスター、ドクター、チケットテイカーの役割が大きく膨らむ。鏡の間のシーンはこの章の中心的なナラティブ・モメントである。",
    verified: true,
  },
  {
    label: "コルンビーナの伝説",
    desc: "コルンビーナは故人で、ハーレクインに殺害されたキャラクター。彼女の死はピエロとハーレクインの敵対を動かす中心的事件であり、今日までで最も重要な確認済みロア情報である。",
    verified: true,
  },
  {
    label: "デイ 3 — 計画中（未公開）",
    desc: "デイ 3 は開発計画で確認済み。開発者によると脚本は完成し、プログラミングは進行中だが、まだ公開されていない。",
    verified: false,
  },
];

const symbols = [
  {
    name: "ピンクのチケット",
    desc: "デイ1のカフェのシーンで初登場。チケットはプレイヤーがサーカスへ入るきっかけ（触媒）となる。ナラティブ上の役割以外に、色や深い意味は不明である。",
    verified: true,
  },
  {
    name: "鏡",
    desc: "デイ2の鏡の間のシーンは複数の YouTube 実況で確認されており、中心的なナラティブ・モメントである。コミュニティはこれを内省や二重性のシンボルと解釈することが多い — これは憶測である。",
    verified: true,
  },
  {
    name: "テント",
    desc: "デイ2はテント別のルート構造を導入し、各テントに別のキャラクターの物語が収められている。テントは分岐型物語の骨格である。",
    verified: true,
  },
  {
    name: "仮面（コミュニティの憶測）",
    desc: "コミュニティのメンバーは、キャラクターがフェイスペイントや仮面を身につけていることに気づいている。キャラクターデザインを超えた象徴的な意味があるかどうかは未確認である。",
    verified: false,
  },
];

const storyElements = [
  { title: "カフェ（デイ1）", desc: "出発点：プレイヤーはここでピンクのチケットを受け取り、サーカスの世界と初めて接触する。" },
  { title: "サーカスの入り口", desc: "チケットテイカーがここでプレイヤーを迎える。この移行は日常からサーカスへの転落を象徴する。" },
  { title: "テントのルート（デイ2）", desc: "デイ2の分岐コンテンツは、それぞれキャラクターの物語を収めた別々のテントで構成されている。" },
  { title: "鏡の間のシーン（デイ2）", desc: "複数の YouTube 実況で確認された中心的ナラティブ・モメント。物語上の意味はコミュニティでいまも議論されている。" },
  { title: "コルンビーナの伝説（デイ2）", desc: "確認済みロアの中心作品：ピエロとハーレクインが敵対する理由を説明する。" },
];

const characterLore = [
  {
    name: "ピエロ",
    role: "主要キャラクター（デイ1）",
    desc: "憂鬱なピエロ。クラシックなヤンデレ：所有欲が強く執着的。ハーレクインとの敵対はコルンビーナの伝説によって動かされている。",
    points: ["デイ1のカフェ/通りのシーンで初登場", "ピエロ–ハーレクインの敵対の中心人物", "デイ2のテントのルートで彼の物語が深まる"],
    href: "/ja/characters/pierrot",
  },
  {
    name: "ハーレクイン",
    role: "主要キャラクター（デイ1）",
    desc: "危険なライバル。狡猾で執着的。コルンビーナを殺害し、物語の中心的な対立の発生源である。",
    points: ["デイ1でピエロの敵として初登場", "バッドエンド \"Missing\" は彼のルートに関連付けられている", "コルンビーナの伝説が彼と彼女の死との関係を明らかにする"],
    href: "/ja/characters/harlequin",
  },
  {
    name: "ドクター",
    role: "デイ2のキャラクター",
    desc: "デイ2に登場するサーカスの医師。テントのルートのホラー・シーンでチケットテイカーと共に姿を見せる。",
    points: ["デイ2のテントのルートに登場", "デイ2アップデートで追加された3人のキャラクターのうちの1人", "コミュニティは彼が隠された情報を握っていると推測 — 未確認"],
    href: "/ja/characters/doctor",
  },
  {
    name: "ジェスター",
    role: "デイ2のキャラクター",
    desc: "デイ2に登場する語り部キャラクターで、テントのルートのコンテンツの一部。",
    points: ["ドクターとチケットテイカーと共にデイ2で初登場", "テントのルートの語り部として描かれる"],
    href: "/ja/characters/jester",
  },
  {
    name: "チケットテイカー",
    role: "デイ1-2のキャラクター",
    desc: "デイ1のカフェのシーンで最初に登場するキャラクター。デイ2のテントのルートで彼の役割が拡大する。",
    points: ["デイ1でプレイヤーが最初に出会うキャラクター", "デイ1とデイ2の両方のコンテンツに登場"],
    href: "/ja/characters/ticket-taker",
  },
];

const verifiedFacts = [
  { fact: `ゲームバージョン: ${CURRENT_VERSION}`, source: "itch.io" },
  { fact: "デイ1・デイ2公開、デイ3は計画中", source: "itch.io" },
  { fact: `主要キャラクター ${CHARACTERS_COUNT} 名: ${jaNames(MAIN_CHARACTERS)}`, source: "VNDB" },
  { fact: "コルンビーナは故人 — ハーレクインに殺害された", source: "YouTube 実況" },
  { fact: `確認済みエンディング ${ENDINGS_CONFIRMED} つ: \"Missing\"（バッドエンド）`, source: "YouTube 実況" },
  { fact: `開発者が計画中のエンディングは ${ENDINGS_PLANNED} つ（未実装）`, source: "itch.io" },
  { fact: "コルンビーナの伝説はピエロ–ハーレクインの敵対を説明する", source: "YouTube、wiki" },
  { fact: "デイ2に鏡の間のシーンが存在する", source: "YouTube（コミュニティ報告、24万回・17万回視聴）" },
];

const questions = [
  {
    q: "コルンビーナの伝説とは？",
    a: "コルンビーナは故人で、ハーレクインに殺害されたキャラクター。彼女の死はピエロとハーレクインの敵対を説明し、今日までで最も重要な確認済みロア情報である。",
    verified: true,
  },
  {
    q: "サーカスは実在の場所？",
    a: "ゲーム内ではサーカスは物語の中の実在の舞台として描かれている。より深い形而上学的な意味があるかどうかは、コミュニティの未確認の憶測に過ぎない。",
    verified: false,
  },
  {
    q: "計画中のエンディング4つとは？",
    a: "開発者は itch.io で計画中のエンディングを4つ挙げている：ピエロエンド、ハーレクエンド、主人公エンド、そして \"All together\"（主人公がピエロとハーレクインと共にいる結末）。どれも現行バージョンでは実装されていない。",
    verified: true,
  },
  {
    q: "デイ3でさらに物語が明らかになる？",
    a: "デイ3は計画中だが未公開。開発者によると脚本は完成し、プログラミングは進行中。具体的な詳細はまだ公式に明らかにされていない。",
    verified: true,
  },
  {
    q: "キャラクターは前の周回を覚えている？",
    a: "コミュニティの未確認の憶測である。一部のプレイヤーは繰り返しプレイ後にセリフの変化を報告しているが、隠された記憶メカニクスは確認されていない。",
    verified: false,
  },
  {
    q: "鏡の間のシーンは何を意味する？",
    a: "デイ2の鏡の間のシーンの存在は確認済み。より深い物語上の意味はコミュニティでいまも議論されている。",
    verified: false,
  },
];

const exploreLinks = [
  { label: "キャラクター", desc: "サーカスの各メンバーを知る", href: "/ja/characters" },
  { label: "エンディング", desc: "エンディングについて分かっていること", href: "/ja/endings" },
  { label: "ガイド", desc: "デイ1・デイ2の攻略ガイド", href: "/ja/walkthroughs" },
  { label: "ダウンロード", desc: "ゲームを入手", href: "/ja/download" },
  { label: "よくある質問", desc: "FAQ とクイック回答", href: "/ja/faq" },
  { label: "鏡の間", desc: "鏡の間のロア分析", href: "/ja/lore/mirror-hall" },
];

const archiveIndex = [
  {
    title: "キャラクター",
    items: [
      { name: "ピエロ", href: "/ja/characters/pierrot" },
      { name: "ハーレクイン", href: "/ja/characters/harlequin" },
      { name: "ドクター", href: "/ja/characters/doctor" },
      { name: "ジェスター", href: "/ja/characters/jester" },
      { name: "チケットテイカー", href: "/ja/characters/ticket-taker" },
    ],
  },
  {
    title: "エンディング",
    items: [
      { name: "Missing（確認済み）", href: "/ja/endings" },
      { name: "全エンディングの概要", href: "/ja/endings" },
    ],
  },
  {
    title: "ロア",
    items: [
      { name: "鏡の間", href: "/ja/lore/mirror-hall" },
      { name: "ロア・アーカイブのトップ", href: "/ja/lore" },
    ],
  },
  {
    title: "理論",
    items: [
      { name: "ピエロは覚えている", href: "/ja/theories/pierrot-remembers-routes" },
      { name: "全理論", href: "/ja/theories" },
    ],
  },
];

function statusLabel(verified: boolean, planned = false): string {
  if (verified) return "✓確認済み";
  return planned ? "◐コミュニティ" : "🧠理論";
}

export default function JaLore() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE ARCHIVE · ロアアーカイブ
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">ロア百科</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            ザ・フリーク・サーカスの物語について分かっていること — Neko Bueno による18禁心理ホラー
            ビジュアルノベル。プレイヤーはカフェの店員として、Circus of Horrors に引きずり込まれる。
          </p>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">2</div>
              <div className="font-label text-xs text-faint-paper uppercase">公開済みデイ</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{CHARACTERS_COUNT}</div>
              <div className="font-label text-xs text-faint-paper uppercase">主要キャラクター</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">◐</div>
              <div className="font-label text-xs text-faint-paper uppercase">プレイ時間 約 {PLAYTIME_VALUE}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">物語の構造：分かっていること</h2>
        <p className="text-faint-paper text-sm mb-8">
          ザ・フリーク・サーカスには、ゲーム内で公式に公開された年表はない。以下はコミュニティの
          情報源に基づいて検証された物語の構造である。
        </p>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.label}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {statusLabel(item.verified, true)}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">シンボルとモチーフ</h2>
        <p className="text-faint-paper text-sm mb-8">
          コミュニティがザ・フリーク・サーカスで特定した、繰り返し登場するビジュアル・ナラティブ
          要素。特記がない限り、解釈は憶測である。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {symbols.map((s) => (
            <div key={s.name} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{s.name}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    s.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {statusLabel(s.verified)}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">中心的なナラティブ要素</h2>
        <p className="text-faint-paper text-sm mb-8">コミュニティの情報源で確認された、中心的なナラティブ要素。</p>
        <div className="space-y-4">
          {storyElements.map((doc, i) => (
            <div key={doc.title} className="border border-dark-border p-5 flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-archive text-base mb-1">{doc.title}</h3>
                <p className="text-faint-paper text-xs leading-relaxed">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">キャラクターとロア</h2>
        <p className="text-faint-paper text-sm mb-8">
          検証済みのコミュニティ情報源による、各キャラクターの物語上の役割。完全なキャラクター
          プロフィールは{" "}
          <Link href="/ja/characters/" className="text-circus-red hover:opacity-80">
            /ja/characters/
          </Link>
          にある。
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {characterLore.map((c) => (
            <Link key={c.name} href={c.href} className="border border-dark-border p-6 hover:border-circus-red transition-colors flex flex-col">
              <h3 className="font-archive text-lg mb-1">{c.name}</h3>
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red uppercase mb-3">{c.role}</div>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1 mt-auto">
                {c.points.map((item) => (
                  <li key={item} className="text-faint-paper text-xs flex items-start gap-2 leading-relaxed">
                    <span className="text-circus-red mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <h3 className="font-archive text-lg text-faint-paper mb-1">コルンビーナ</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper uppercase mb-3">故人 · 過去</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              サーカスの過去の中心人物。確認済み：ゲームの出来事より前にハーレクインに殺害
              された。彼女の死がピエロ–ハーレクインの敵対のすべての発端であり、最も重要な
              確認済みロア情報である。
            </p>
            <p className="text-circus-red text-xs mt-4">✓確認済み</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">検証済みの事実</h2>
        <p className="text-faint-paper text-sm mb-8">複数の情報源を突き合わせて検証された、ザ・フリーク・サーカスの事実。</p>
        <div className="grid md:grid-cols-2 gap-4">
          {verifiedFacts.map((item) => (
            <div key={item.fact} className="border border-dark-border p-4 flex items-start gap-3">
              <span className="text-circus-red mt-0.5">✓</span>
              <div>
                <span className="text-faint-paper text-sm">{item.fact}</span>
                <div className="font-label text-[0.55rem] tracking-widest text-faint-paper/60 mt-1 uppercase">
                  出典: {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">ロアに関する質問</h2>
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.q}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {statusLabel(item.verified)}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">さらに掘る</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <h3 className="font-archive text-base mb-1">{link.label}</h3>
              <p className="text-faint-paper text-xs">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            完全な索引
          </p>
          <h2 className="font-archive text-2xl md:text-3xl">アーカイブ索引</h2>
        </div>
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
      </section>

      <ContinueExploring lang="ja" />

      <section className="max-w-4xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5">
          <p className="text-faint-paper text-xs leading-relaxed mb-4">
            エビデンスの凡例：
            {JA_LEGEND.map((l) => (
              <span key={l.label} className="inline-block mr-3">
                {l.icon} {l.label}
              </span>
            ))}
          </p>
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月13日にレビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest mt-4">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← /JA/ 日本語トップへ戻る
            </Link>
            <Link href="/lore" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
