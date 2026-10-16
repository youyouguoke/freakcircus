import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--columbina)";

export const metadata: Metadata = {
  title: "コルンビーナ — ロアの死亡キャラクター（非プレイアブル）| 日本語",
  description:
    "コルンビーナは The Freak Circus で死亡済み：ハーレクインに殺されました。プレイアブルルートもエンディングもありません。このページでは物語上の役割を解説し、以前の誤情報を訂正します。",
  keywords: [
    "コルンビーナ ザ・フリーク・サーカス",
    "コルンビーナ 死亡",
    "コルンビーナ 非プレイアブル",
    "コルンビーナ ロア",
  ],
  openGraph: {
    title: "コルンビーナ — 死亡キャラクターとロアの分析",
    description:
      "コルンビーナは死亡済み（ハーレクインに殺害）。コミュニティの理論とロアの分析。",
    type: "article",
    url: "https://freak-circus.com/ja/characters/columbina",
  },
  alternates: { canonical: "https://freak-circus.com/ja/characters/columbina" },
};

const stats = [
  { label: "役割", value: "バレリーナ（ロア）" },
  { label: "状態", value: "死亡" },
  { label: "ルート", value: "なし" },
  { label: "エンディング", value: "0" },
];

const legend = [
  "コルンビーナはピエロの元パートナーだった",
  "ハーレクインはコルンビーナを毒殺し、喰らった",
  "最後の言葉は「save me」で、ハーレクインはこれを自分を食べる許可と誤解した",
  "MCはコルンビーナに似ているため、ピエロはその執着をMCに移した",
  "この背景設定はDay 2のコンテンツで言及されている",
];

const corrections = [
  "「3ループのアライメントルート」— コルンビーナにプレイアブルルートは存在しない",
  "「エンディング『コルンビーナの真実』」— そのようなエンディングは存在しない",
  "「3ループ後に4番目のドアが出現」— 作り上げられたメカニクス",
  "「ルート間の意識」— ゲームで検証された機能ではない",
  "状態が「ACTIVE」、ルートが「AVAILABLE」と表示 — コルンビーナは死亡している",
];

const faqData = [
  {
    question: "The Freak Circus のコルンビーナとは？",
    answer:
      "コルンビーナは The Freak Circus の死亡キャラクターです。ピエロの元パートナーで、ハーレクインに殺害（毒殺・喰らわれ）されました。プレイアブルキャラクターではありません — 背景設定と追憶の中にのみ登場します。",
  },
  {
    question: "コルンビーナはプレイアブルキャラクター？",
    answer:
      "いいえ。コルンビーナは死亡済みです。ハーレクインはゲームのイベントより前に彼女を殺害しました。彼女は背景設定、追憶、およびDay 2で言及される「コルンビーナ伝説」にのみ登場します。",
  },
  {
    question: "コルンビーナに何が起きたの？",
    answer:
      "開発者のAMAと複数のソースによると：ハーレクインはコルンビーナを毒殺し、喰らいました。最後の言葉は「save me」で、ハーレクインはこれを自分を食べる許可と誤解しました。",
  },
  {
    question: "ピエロはなぜMCに執着するの？",
    answer:
      "MCがコルンビーナに似ているからです。ピエロはコルンビーナへの執着をMCに移しました。",
  },
];

export default function JaColumbina() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/columbina-hero-new.png"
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
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              ドシエ 04
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              コルンビーナ
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              バレリーナ
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-corrupted border border-status-corrupted/30 bg-status-corrupted/8">
                状態: 死亡
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                ルート: なし
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
            {stats.map((i) => (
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
              対象者分析
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              コルンビーナとは？
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ⚠️ 死亡キャラクター — 非プレイアブル
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">コルンビーナ</strong> は The Freak
                Circus の死亡キャラクターです。ピエロの元パートナーで、ハーレクインに殺害（毒殺・喰らわれ）されました。プレイアブルルートも、インタラクティブな登場も、関連するエンディングもありません。Day
                2で言及される背景設定と「コルンビーナ伝説」の中にのみ存在します。
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              以前、このサイトはコルンビーナを「3ループのルート」とエンディングを持つプレイアブルキャラクターとして誤って紹介していました。これは訂正済みです。コルンビーナはロア専用のキャラクターで、ピエロの背景設定とハーレクインとの対立構造に文脈を与えます。
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/columbina-hero-new.png"
                alt="コルンビーナの肖像"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">
                  対象者の肖像（ロアのみ）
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
            コルンビーナに何が起きたのか
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            コルンビーナ伝説
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              コミュニティのソースとYouTubeのプレイ動画によると：
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {legend.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              出典：YouTubeのプレイ動画、コミュニティの報告
            </p>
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
            訂正のお知らせ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            このサイトの以前の誤り
          </h2>
          <div className="archive-card border border-red-500/30">
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              このページには以前、以下のような虚構のコンテンツが含まれていました：
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {corrections.map((item) => (
                <li key={item}>❌ {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              これらの誤りは訂正済みです。コルンビーナは死亡したロア専用のキャラクターで、プレイアブルルートもエンディングもありません。
            </p>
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
            Q&amp;A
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
                    [-]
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
            {JA_FOOTER_NOTE} 2026年9月28日に確認。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/characters" className="text-circus-red hover:opacity-80">
              ← キャラクター一覧へ（JA）
            </Link>
            <Link href="/characters/columbina" className="text-faint-paper hover:text-paper">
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
