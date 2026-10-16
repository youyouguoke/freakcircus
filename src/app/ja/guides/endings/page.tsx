import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "エンディングとルート — The Freak Circus：確認済み vs 計画中 | 日本語",
  description:
    "The Freak Circus のすべてのエンディングとその状態：確認済み 1 つ（Day 1「Missing」）、公式リストの計画中 4 つ。各カードには関連キャラクター、トリガーの根拠、情報源を記載。",
  keywords: [
    "The Freak Circus エンディング",
    "The Freak Circus エンディング 攻略",
    "The Freak Circus ルート",
    "The Freak Circus Missing エンディング",
    "The Freak Circus エンディング数",
  ],
  openGraph: {
    title: "エンディングとルート — The Freak Circus：確認済み vs 計画中",
    description:
      "確認済み 1 つ（Day 1「Missing」）＋ 計画中 4 つ。各カードに状態、キャラクター、トリガーの根拠、情報源を記載。",
    type: "website",
    url: "https://freak-circus.com/ja/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "エンディングとルート — The Freak Circus：確認済み vs 計画中",
    description:
      "確認済み 1 つ（Day 1「Missing」）＋ 計画中 4 つ。各カードに状態、キャラクター、トリガーの根拠、情報源を記載。",
  },
  alternates: { canonical: "https://freak-circus.com/ja/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusLabel: Record<string, string> = {
  CONFIRMED: "✓ 確認済み",
  PLANNED: "計画中",
  UNVERIFIED: "△ 未検証",
  UNKNOWN: "不明",
};

const characterLinks: Record<string, string> = {
  pierrot: "/ja/characters/pierrot",
  harlequin: "/ja/characters/harlequin",
  mc: "/ja/characters",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

const endingsStatusSentence = `現在のビルドには確認済みのエンディングが ${ENDINGS_CONFIRMED} つ（「Missing」）あります。開発者は itch.io で計画中のエンディングを ${ENDINGS_PLANNED} つ発表していますが、いずれもまだ実装されていません。`;

export default function JaGuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          プレイヤーガイド / エンディングとルート
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          どんなエンディングがあるのか — そしてどれが本物か
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">クイックアンサー</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{endingsStatusSentence}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "名称未定のエンディング"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {statusLabel[e.status] ?? e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">関連キャラクター</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {e.characterId}
                      </Link>
                    ) : (
                      (e.characterId ?? "関連キャラクターなし")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">トリガー</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "コミュニティの攻略情報によると、Day 1 序盤の対決で「何もしない（Do nothing）」を選ぶと発生します。"
                      : "独立した検証はありません。"}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">根拠</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "公式 devlog（Day 2 公開前）＋ 独立した Day 1 攻略 2 件。コンテンツ公開日：Day 1。"
                      : "開発者が itch.io の公式セクション「What is planned?」で発表。現在のビルドでは未実装。"}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/ja/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  エンディング完全アーカイブへ  →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          当サイトの{" "}
          <Link href="/endings" className="text-circus-red hover:underline">エンディングレジストリー</Link>{" "}
          は {ENDING_REGISTRY.length} 件のエンディングを追跡しています。計画中のエンディングはまだ存在しないため、
          トリガーやルートの情報はありません — 創り上げることはしません。
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            エンディングのつながり
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            エンディング → キャラクター → ルート → 根拠
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "エンディング", desc: "どんなエンディングがあり、状態はどうか", href: "/ja/guides/endings", current: true },
              { step: "キャラクター", desc: "各エンディングに関係するのは誰か", href: "/ja/characters" },
              { step: "ルート", desc: "Day 1・Day 2 でどう辿り着くか", href: "/ja/walkthroughs" },
              { step: "根拠", desc: "各主張を裏付ける情報源はどれか", href: "/ja/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-10">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月12日に確認。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/guides" className="text-circus-red hover:opacity-80">
              ← ガイド一覧へ戻る（日本語）
            </Link>
            <Link href="/guides/endings" className="text-faint-paper hover:text-paper">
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
