import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { ENDINGS_BAD, ENDINGS_PLANNED, ENDINGS_TOTAL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "全エンディングガイド — The Freak Circus（2026）のエンディング情報 | 日本語",
  description: `The Freak Circus のエンディングについてわかっていること。${ENDINGS_TOTAL} 件のエンディングが報告済み: ${ENDINGS_BAD} 件のバッドエンドが確認済み（"Missing"）、${ENDINGS_PLANNED} 件が計画中。名前が確認できているのは "Missing" のみです。`,
  keywords: [
    "The Freak Circus 全エンディング",
    "The Freak Circus エンディングガイド",
    "The Freak Circus Missing エンディング",
    "The Freak Circus エンディング攻略",
  ],
  openGraph: {
    title: "全エンディングガイド — The Freak Circus のエンディング情報",
    description: "The Freak Circus のエンディングについてわかっていること。名前が確認できているのは «Missing» のみです。",
    type: "article",
    url: "https://freak-circus.com/ja/walkthroughs/all-endings-guide",
  },
  alternates: {
    canonical: "https://freak-circus.com/ja/walkthroughs/all-endings-guide",
  },
};

export default function JaAllEndingsGuidePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-endings.webp" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-4 block">
            エンディングガイド
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            全エンディングガイド
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-6 leading-relaxed">
            現在のビルドには {ENDINGS_TOTAL} 個の確認済みエンディング（「Missing」）があります。開発者は itch.io に{" "}
            {ENDINGS_PLANNED} 個の計画中エンディングを挙げていますが、どれもまだ実装されていません。{" "}
            計画中のエンディングにアンロック手順は存在しません。
          </p>
        </div>
      </section>

      {/* Unverified Banner */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="high" />
      </div>

      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Summary */}
          <section>
            <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
              エンディング概要
            </h2>
            <div className="glass-card p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-display text-3xl text-primary">{ENDINGS_TOTAL}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">現在のビルドのエンディング</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-green-500">{ENDINGS_BAD}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">バッドエンド（名前あり）</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-yellow-500">{ENDINGS_PLANNED}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">計画中エンディング（未実装）</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-on-surface/30">—</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">トゥルー/シークレットエンド</div>
                </div>
              </div>
              <p className="text-on-surface/50 text-xs mt-4 text-center">
                出典: 開発者の公式発言 — 「バッドエンド {ENDINGS_BAD} 件」（現在のもの）と計画中 {ENDINGS_PLANNED} 件
              </p>
            </div>
          </section>

          {/* Confirmed Ending */}
          <section>
            <h2 className="font-display text-2xl text-green-500 uppercase tracking-widest mb-4">
              ✓ 確認済みエンディング
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <h3 className="font-display text-xl text-on-surface mb-2">&quot;Missing&quot; — バッドエンド</h3>
              <div className="space-y-3 text-on-surface/70 text-sm">
                <p>
                  YouTube には「バッドエンド」のシーンを収めた動画がいくつかあります。
                </p>
                <p>
                  <strong>到達方法:</strong> エンディング・レジストリによれば、「Missing」は
                  Day 1 のバッドエンドで、Day 1 冒頭の対峙で「do nothing」（何もしない）を
                  選ぶと発動します。
                </p>
                <p>
                  <strong>関連ルート:</strong> ハーレクインルート — 初回プレイで多くのプレイヤーが辿り着くエンディングです。
                </p>
                <p>
                  <strong>内容:</strong> このエンディングのナラティブ上の詳細は、私たちのチームによる独立検証はまだ完了していません。コミュニティの報告によると、ハーレクインの物語にとって暗い結末とされています。
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href="/ja/endings" className="font-mono text-xs text-primary uppercase hover:underline">
                  エンディングページを見る  →
                </Link>
              </div>
            </div>
          </section>

          {/* Planned Endings */}
          <section>
            <h2 className="font-display text-2xl text-yellow-500 uppercase tracking-widest mb-4">
              計画中のエンディング（未実装）
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500">
              <p className="text-on-surface/70 text-sm mb-4">
                開発者は itch.io で<strong>計画中 {ENDINGS_PLANNED} 件のエンディング</strong>（ピエロ、ハーレクイン、主人公、
                &quot;All together&quot;）を挙げていますが、<strong>現在のビルドにはいずれも実装されていません</strong>。
                開発者の発言: &quot;the script is still a work in progress, so no endings are
                fully planned yet&quot;（脚本はまだ制作途中であり、エンディングはまだ完全には決まっていない）。
                他の場所で見かける具体的なエンディング名は未検証であり、コミュニティの憶測や創作である可能性があります。
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Pierrot's ending（ピエロのエンディング）",
                    status: "計画中（ゲーム内なし）",
                    note: "itch.io の «What is planned?» に記載。",
                  },
                  {
                    label: "Harlequin's ending（ハーレクインのエンディング）",
                    status: "計画中（ゲーム内なし）",
                    note: "itch.io の «What is planned?» に記載。",
                  },
                  {
                    label: "Protagonist's ending（主人公のエンディング）",
                    status: "計画中（ゲーム内なし）",
                    note: "itch.io の «What is planned?» に記載。",
                  },
                  {
                    label: "All together",
                    status: "計画中（ゲーム内なし）",
                    note: "主人公がピエロとハーレクインとともにいる結末。itch.io に記載。",
                  },
                ].map((ending) => (
                  <div key={ending.label} className="bg-surface/50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-on-surface">{ending.label}</span>
                      <span className="font-mono text-[9px] text-yellow-500 uppercase">{ending.status}</span>
                    </div>
                    <p className="text-on-surface/50 text-xs">{ending.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What We Don't Know */}
          <section>
            <h2 className="font-display text-2xl text-on-surface/60 uppercase tracking-widest mb-4">
              まだわかっていないこと
            </h2>
            <div className="glass-card p-6">
              <ul className="space-y-3 text-on-surface/60 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>計画中の {ENDINGS_PLANNED} エンディングの具体的な内容（どれも未実装のため、アンロック手順は存在しない）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>各計画中エンディングに必要な選択肢の正確な組み合わせ（実装後）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>100% クリアを条件とする「トゥルーエンド」が存在するかどうか</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>リリース時に Day 3 で追加されるエンディングの数</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>ゲームファイルから抽出された（データマイニングされた）内容が通常プレイで実際に到達可能かどうか</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Sources */}
          <section>
            <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
              出典
            </h2>
            <div className="text-on-surface/40 text-xs space-y-1">
              <p>• itch.io（garula）— ゲームのダウンロードと公式情報</p>
              <p>• YouTube — コミュニティのプレイ動画とエンディングの確認</p>
              <p>• YouTube — 「バッドエンド」「グッドエンド」のシーンを収めた複数の動画が、エンディングの存在を裏付けています</p>
              <p>• 最終確認: 2026年8月</p>
            </div>
          </section>
        </div>
      </article>

      {/* ═══ フッターバー ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月12日にレビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← 日本語トップに戻る /JA/
            </Link>
            <Link href="/walkthroughs/all-endings-guide" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring
        title="さらに探す"
        items={[
          { label: "キャラクター", href: "/ja/characters", icon: "🎭", description: "サーカスの芸人をすべて知る" },
          { label: "攻略ガイド", href: "/ja/walkthroughs", icon: "🎮", description: "各ルートのデイ別ガイド" },
          { label: "エンディング", href: "/ja/endings", icon: "🎪", description: "アンロック条件つきで全エンディングを解説" },
          { label: "ロア・アーカイブ", href: "/ja/lore", icon: "📖", description: "年表、シンボル、隠された意味" },
          { label: "考察・理論", href: "/ja/theories", icon: "🧩", description: "コミュニティの調査とファン理論" },
          { label: "ダウンロード", href: "/ja/download", icon: "⬇️", description: "itch.io で公式デモを入手" },
          { label: "コントリビュート", href: "/ja/contribute", icon: "✏️", description: "理論・修正・発見を投稿" },
          { label: "リソース", href: "/ja/resources", icon: "🔗", description: "埋め込みグラフィック、SNS投稿、リンク用アセット" },
          { label: "Day 3 の状況", href: "/ja/day-3", icon: "📅", description: "Day 3 の公式ステータス、脚本、スケジュール" },
        ]}
      />

      <Footer />
    </main>
  );
}
